import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot check (mirrors rcvitc.in ContactForm contract)
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const fullName =
    typeof body.fullName === "string"
      ? body.fullName.replace(/\s+/g, " ").trim()
      : "";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const message =
    typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};

  if (!fullName) {
    errors.fullName = "Please enter your name.";
  } else if (fullName.length > 80) {
    errors.fullName = "Name must be 80 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > 254 || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length > 1000) {
    errors.message = "Message must be 1000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  // Standalone contact form response.
  // In production on rcvitc.in, wire this handler to the existing Supabase/mail transport.
  return NextResponse.json(
    {
      ok: true,
      message:
        "Thanks for reaching out. Your message has been received. You can also email us directly at contact@rcvitc.in.",
    },
    { status: 200 }
  );
}
