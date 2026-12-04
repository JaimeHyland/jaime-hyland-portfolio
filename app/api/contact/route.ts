import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Nodemailer needs Node's `net`/`tls` modules, so this route must run on the
// Node.js runtime rather than the Edge runtime.
export const runtime = "nodejs";

const MAX_NAME_LENGTH = 100;
const MAX_SUBJECT_LENGTH = 150;
const MAX_MESSAGE_LENGTH = 5000;
const MAX_EMAIL_LENGTH = 254;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

// Best-effort, in-memory, per-IP rate limiting. This Map only lives for as
// long as a single warm serverless instance stays alive: it resets on cold
// starts and is NOT shared across concurrent instances. It is a simple
// deterrent against casual/scripted abuse, not a robust defence - see the
// completion report for details and possible upgrades (e.g. Vercel KV /
// Upstash) if real abuse appears.
const submissionTimestampsByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recentTimestamps = (submissionTimestampsByIp.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );
  recentTimestamps.push(now);
  submissionTimestampsByIp.set(ip, recentTimestamps);
  return recentTimestamps.length > RATE_LIMIT_MAX_REQUESTS;
}

// Deliberately simple: good enough to catch obviously malformed addresses
// and, combined with the line-break check below, to stop header injection.
const EMAIL_PATTERN = /^[^\s@<>"\r\n]+@[^\s@<>"\r\n]+\.[^\s@<>"\r\n]+$/;

function containsLineBreak(value: string): boolean {
  return /[\r\n]/.test(value);
}

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

type FieldErrorCode = "required" | "tooLong" | "invalidEmail";
type FieldName = "name" | "email" | "subject" | "message";

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  hp_field?: unknown; // honeypot - real visitors never fill this in
}

export async function POST(request: NextRequest) {
  let body: ContactRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_request" },
      { status: 400 }
    );
  }

  // Honeypot: bots that blindly fill every field get a fake success
  // response, and no email is sent. Logged (without the field's content)
  // since a legitimate submission tripping this would otherwise fail
  // silently - see e.g. the autofill-triggered false positive fixed
  // alongside this comment.
  if (typeof body.hp_field === "string" && body.hp_field.trim() !== "") {
    console.warn(
      `Contact form: honeypot field was non-empty (length ${body.hp_field.trim().length}); skipping email delivery.`
    );
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Partial<Record<FieldName, FieldErrorCode>> = {};

  if (!name) fieldErrors.name = "required";
  else if (name.length > MAX_NAME_LENGTH || containsLineBreak(name)) fieldErrors.name = "tooLong";

  if (!email) fieldErrors.email = "required";
  else if (email.length > MAX_EMAIL_LENGTH) fieldErrors.email = "tooLong";
  else if (containsLineBreak(email) || !EMAIL_PATTERN.test(email)) fieldErrors.email = "invalidEmail";

  if (!subject) fieldErrors.subject = "required";
  else if (subject.length > MAX_SUBJECT_LENGTH || containsLineBreak(subject)) fieldErrors.subject = "tooLong";

  if (!message) fieldErrors.message = "required";
  else if (message.length > MAX_MESSAGE_LENGTH) fieldErrors.message = "tooLong";

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "validation", fieldErrors },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 }
    );
  }

  const smtpHost = process.env.CONTACT_SMTP_HOST;
  const smtpPort = process.env.CONTACT_SMTP_PORT;
  const smtpUser = process.env.CONTACT_SMTP_USER;
  const smtpPassword = process.env.CONTACT_SMTP_PASSWORD;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL || "info@language-landscapes.com";
  const fromName = process.env.CONTACT_FROM_NAME || "Jaime Hyland Portfolio";

  if (!smtpHost || !smtpPort || !smtpUser || !smtpPassword) {
    // Never leak configuration/internal details to the visitor.
    console.error("Contact form: missing one or more CONTACT_SMTP_* environment variables.");
    return NextResponse.json(
      { ok: false, error: "server_error" },
      { status: 500 }
    );
  }

  const port = Number(smtpPort);
  // Default to a secure (SSL/TLS) connection, matching STRATO's port-465
  // configuration; allow an explicit override for other setups.
  const secure = process.env.CONTACT_SMTP_SECURE !== "false";

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port,
    secure,
    auth: {
      user: smtpUser,
      pass: smtpPassword,
    },
  });

  try {
    await transporter.sendMail({
      // The authenticated mailbox is always the sender; most SMTP providers
      // (including STRATO) require this for anti-spoofing reasons.
      from: { name: fromName, address: smtpUser },
      to: recipient,
      replyTo: { name, address: email },
      subject: `[Portfolio contact] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
  } catch (error) {
    console.error("Contact form: failed to send email via SMTP.", error);
    return NextResponse.json(
      { ok: false, error: "delivery_failed" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
