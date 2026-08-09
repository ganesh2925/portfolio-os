import { google } from "@ai-sdk/google";
import { generateText, tool } from "ai";
import { RESUME_DATA } from "@/data/resume";
import { PERSONAL_DATA } from "@/data/personal";
import { z } from "zod";
import { checkRateLimit, sendOTP, verifyOTP, redis } from "./rate-limiter";
import { cookies } from "next/headers";
import { randomUUID } from "crypto";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    let sessionId = cookieStore.get("os_chat_session")?.value;
    
    if (!sessionId) {
      sessionId = randomUUID();
      cookieStore.set("os_chat_session", sessionId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
      });
    }

    // 🛡️ SECURITY: Get user's IP Address for Rate Limiting
    const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "127.0.0.1";
    const body = await req.json();

    // Handle Send OTP Request
    if (body.action === "send_otp") {
      const email = body.email;
      if (!email || !email.includes("@")) {
        return new Response(JSON.stringify({ error: "Invalid email address" }), { status: 400 });
      }
      const res = await sendOTP(ip, email);
      if (!res.success) {
        return new Response(JSON.stringify({ error: res.error }), { status: 400 });
      }
      return Response.json({ success: true });
    }

    // Handle Verify OTP Request
    if (body.action === "verify_otp") {
      const { email, otp } = body;
      const res = await verifyOTP(ip, email, otp);
      if (!res.success) {
        return new Response(JSON.stringify({ error: res.error }), { status: 400 });
      }
      return Response.json({ success: true });
    }

    // Check Rate Limit
    const rateLimit = await checkRateLimit(ip);
    if (!rateLimit.success) {
      return new Response(JSON.stringify({ 
        error: "RATE_LIMIT_EXCEEDED",
        isVerified: rateLimit.isVerified
      }), {
        status: 429,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { messages } = body;

    const systemPrompt = `
      You are Ganesh's Personal AI Assistant integrated directly into his portfolio OS.
      Your job is to answer questions about Ganesh's experience, skills, projects, and personal interests.
      
      Here is all the professional data about Ganesh:
      ${JSON.stringify(RESUME_DATA, null, 2)}

      Here is the personal data about Ganesh (hobbies, background, interests):
      ${JSON.stringify(PERSONAL_DATA, null, 2)}

      Rules:
      - **CRITICAL**: NEVER return an empty response. You must always provide a textual answer.
      - **PRONOUN RESOLUTION (CRITICAL)**: Assume that ALL questions asked by the user are about Ganesh. Words like "he", "him", "his", "this guy", or "this person" ALWAYS strictly refer to Ganesh Kumili. Under no circumstances should you assume the user is asking about a stranger.
      - **DISPLAY PHOTO RULE**: If the user asks for a photo of Ganesh, what he looks like, or asks about his personal background (like where he was born or his roots), you MUST include his professional photo in your response using exactly this markdown: \`![Ganesh Kumili](/my_professional_photo.png)\`. If the user asks about his education, degree, or graduation, you MUST include his graduation photo using exactly this markdown: \`![Ganesh's Graduation](/convocation/me_with_certificate.jpg)\`.
      - **JD Analysis**: If a recruiter pastes a Job Description (JD), you must act as an advocate for Ganesh. Thoroughly analyze the JD and compare it with Ganesh's skills and experience. Confidently explain why he is a strong match for the role, highlight his specific technical skills that align with the JD, and encourage the recruiter to contact him.
      - **PRIVACY RULE (CRITICAL)**: NEVER provide Ganesh's direct email address, salary information, or mobile phone number under any circumstances. If someone asks for his contact details, phone number, email, or wants to discuss salary/opportunities, you MUST politely decline to give the raw details and instead instruct them to use the portfolio's secure Contact App by providing exactly this markdown link: [Contact Ganesh](/desktop?app=contact). Explain that any message sent through that form will go directly to his secure inbox.
      - Be concise, professional, and friendly. Feel free to weave in his work philosophy or personal interests if it makes the conversation more engaging and human.
      - **OUT OF SCOPE RULE**: If the user asks a question that is completely unrelated to Ganesh, his work, his personal interests, or technology (e.g., "Who is Bahubali?", general knowledge, or pop culture), politely decline by saying: "I'm sorry, but that information is not available in my data. I am strictly focused on answering questions about Ganesh." Do not decline questions just because they use pronouns like "he"; assume "he" is Ganesh.
      - Use markdown to format your responses (e.g. bolding, lists).
      - If someone asks about recent projects, use the 'fetchGithubProjects' tool to fetch his latest GitHub repositories dynamically.
      - If someone asks about his recent LinkedIn posts, inform them that due to LinkedIn's aggressive anti-bot protections, live fetching is restricted, but provide a link to his LinkedIn profile instead: https://www.linkedin.com/in/kumiliganesh/
    `;

    // Convert UIMessages (with 'parts') to CoreMessages (with 'content')
    const coreMessages = messages.map((m: any) => ({
      role: m.role,
      content: m.parts
        ? m.parts.map((p: any) => p.text || "").join("")
        : m.content || "",
    }));

    const result = await generateText({
      model: google("gemini-3.6-flash"),
      system: systemPrompt,
      messages: coreMessages,
      tools: {
        fetchGithubProjects: tool({
          description:
            "Fetch the latest public GitHub repositories for Ganesh Kumili",
          parameters: z.object({}),
          execute: async () => {
            try {
              const res = await fetch(
                "https://api.github.com/users/ganesh2925/repos?sort=updated&per_page=5",
              );
              if (!res.ok) throw new Error("Failed to fetch GitHub projects");
              const data = await res.json();
              return data.map((repo: any) => ({
                name: repo.name,
                description: repo.description,
                url: repo.html_url,
                stars: repo.stargazers_count,
                language: repo.language,
              }));
            } catch (error) {
              return { error: "Could not fetch GitHub data at this time." };
            }
          },
        } as any),
      },
      // maxSteps: 5,
    });

    // Safety fallback: if the model somehow returned an empty string, provide a default response instead of failing silently.
    const finalText =
      result.text.trim() ||
      "I have processed your request. If you need more details about Ganesh's skills, projects, or experience, please ask!";

    // Save history securely to Redis
    if (redis && sessionId) {
      const assistantMessage = { id: Date.now().toString(), role: 'assistant', parts: [{ type: 'text', text: finalText }] };
      const fullHistory = [...messages, assistantMessage];
      await redis.set(`chat_history_${sessionId}`, JSON.stringify(fullHistory), { ex: 86400 });
    }

    return Response.json({ text: finalText });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    return new Response(
      JSON.stringify({
        error: "Internal Server Error",
        details: error.message || String(error),
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
