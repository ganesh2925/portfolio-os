import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import nodemailer from "nodemailer";
import disposableDomains from "disposable-email-domains";

// Fallback in-memory map if Upstash is not configured
const inMemoryCache = new Map<string, number>();
const whitelistedIPs = new Set<string>();

let freeRatelimit: Ratelimit | null = null;
let verifiedRatelimit: Ratelimit | null = null;
export let redis: Redis | null = null;

if (
  process.env.UPSTASH_REDIS_REST_URL &&
  process.env.UPSTASH_REDIS_REST_TOKEN
) {
  try {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
    freeRatelimit = new Ratelimit({
      redis: redis,
      limiter: Ratelimit.fixedWindow(3, "1 d"),
      prefix: "free_limit",
    });
    verifiedRatelimit = new Ratelimit({
      redis: redis,
      limiter: Ratelimit.fixedWindow(10, "1 d"),
      prefix: "verified_limit",
    });
  } catch (error) {
    console.warn(
      "Failed to initialize Upstash Redis, falling back to in-memory cache.",
      error,
    );
  }
}

// Ensure SMTP is only initialized if env vars exist
let transporter: nodemailer.Transporter | null = null;
if (process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD) {
  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  });
}

export async function checkRateLimit(
  ip: string,
): Promise<{ success: boolean; limit: number; isVerified: boolean }> {
  const isVerified = await isWhitelisted(ip);

  if (redis) {
    const limiter = isVerified ? verifiedRatelimit : freeRatelimit;
    if (limiter) {
      const { success, limit } = await limiter.limit(`ratelimit_${ip}`);
      return { success, limit, isVerified };
    }
  }

  // In-memory fallback
  const currentCount = inMemoryCache.get(ip) || 0;
  const maxLimit = isVerified ? 10 : 3;
  if (currentCount >= maxLimit) {
    return { success: false, limit: maxLimit, isVerified };
  }
  inMemoryCache.set(ip, currentCount + 1);
  return { success: true, limit: maxLimit, isVerified };
}

export async function sendOTP(ip: string, email: string): Promise<{ success: boolean; error?: string }> {
  const domain = email.split('@')[1];
  if (disposableDomains.includes(domain)) {
    return { success: false, error: "Disposable email addresses are not allowed. Please use a genuine professional email." };
  }

  if (!transporter) {
    return { success: false, error: "SMTP credentials are not configured on the server." };
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  if (redis) {
    await redis.set(`otp_${ip}`, otp, { ex: 600 }); // 10 minutes expiry
  } else {
    return { success: false, error: "Redis database is required for OTP verification." };
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_EMAIL,
      to: email,
      subject: "Security Code for Ganesh's AI Assistant",
      text: `Hello,\n\nYour one-time security code is: ${otp}\n\nThis code will expire in 10 minutes.\n\nBest regards,\nGanesh's OS`,
    });
    return { success: true };
  } catch (err: any) {
    console.error("Nodemailer error:", err);
    return { success: false, error: "Failed to send email. Ensure you are using a Gmail App Password, not your standard login password." };
  }
}

export async function verifyOTP(ip: string, email: string, otp: string): Promise<{ success: boolean; error?: string }> {
  if (!redis) return { success: false, error: "Redis database is required." };
  
  const storedOtp = await redis.get(`otp_${ip}`);
  if (!storedOtp) {
    return { success: false, error: "OTP expired or not found. Please request a new one." };
  }
  
  if (String(storedOtp) === String(otp)) {
    await redis.set(`whitelisted_ip_${ip}`, email);
    await redis.del(`otp_${ip}`); // Burn the OTP
    return { success: true };
  }
  
  return { success: false, error: "Invalid Security Code." };
}

export async function isWhitelisted(ip: string): Promise<boolean> {
  if (redis) {
    const email = await redis.get(`whitelisted_ip_${ip}`);
    return !!email;
  } else {
    return whitelistedIPs.has(ip);
  }
}
