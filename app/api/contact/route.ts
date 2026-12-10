import { Resend } from "resend";
import { NextResponse } from "next/server";

const MAX_BODY_BYTES = 20_000;
const LIMITS = { name: 100, email: 254, message: 5000 } as const;
const ALLOWED_TYPES = new Set(["inquiry", "call", "general"]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort rate limit (per server instance). On serverless this resets on
// cold starts, so for hard guarantees use Upstash/Vercel KV or Vercel WAF.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 1000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return recent.length > MAX_REQUESTS;
}

// Strip control characters, trim and cap the length.
function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

export async function POST(req: Request) {
  try {
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;

    if (!resendApiKey || !contactEmail) {
      console.error("Missing RESEND_API_KEY or CONTACT_EMAIL env variable");
      return NextResponse.json(
        { error: "Contact form is not configured." },
        { status: 500 }
      );
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Message too large." }, { status: 413 });
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    // Honeypot: real users never fill this hidden field. Pretend success.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ success: true });
    }

    const name = oneLine(clean(body.name, LIMITS.name));
    const email = oneLine(clean(body.email, LIMITS.email));
    const message = clean(body.message, LIMITS.message);
    const requestedType = clean(body.type, 20);
    const type = ALLOWED_TYPES.has(requestedType) ? requestedType : "general";

    if (!email || !message) {
      return NextResponse.json(
        { error: "Email and message are required." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const resend = new Resend(resendApiKey);

    // Set CONTACT_FROM (e.g. "Koyote <contact@koyote.studio>") once the domain
    // is verified in Resend. The fallback is Resend's test sender.
    const from =
      process.env.CONTACT_FROM ?? "Koyote Contact <onboarding@resend.dev>";

    const result = await resend.emails.send({
      from,
      to: contactEmail,
      subject: `New ${type} inquiry`,
      replyTo: email,
      text: `Name: ${name || "Not provided"}
Email: ${email}
Type: ${type}

Message:
${message}
`,
    });

    if (result.error) {
      console.error("Email provider rejected the contact message:", result.error.name);
      return NextResponse.json({ error: "Failed to send email" }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("EMAIL ERROR:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
