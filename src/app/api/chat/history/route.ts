import { cookies } from "next/headers";
import { redis } from "../rate-limiter";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("os_chat_session")?.value;

    if (!sessionId || !redis) {
      return Response.json({ messages: [] });
    }

    const history = await redis.get(`chat_history_${sessionId}`);
    return Response.json({ messages: history || [] });
  } catch (error) {
    console.error("Failed to fetch history:", error);
    return Response.json({ messages: [] });
  }
}

export async function DELETE() {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("os_chat_session")?.value;

    if (sessionId && redis) {
      await redis.del(`chat_history_${sessionId}`);
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Failed to clear history:", error);
    return Response.json({ success: false }, { status: 500 });
  }
}
