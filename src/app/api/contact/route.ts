import { NextResponse } from "next/server";
import { PROFILE } from "@/data/signalLineData";

const RATE_WINDOW_MS = 60_000;
const recentSubmissions = new Map<string, number>();

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      message?: string;
      company?: string;
    };

    // Honeypot check
    if (body.company && body.company.trim().length > 0) {
      return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !email || !message || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, a valid email, and a message." },
        { status: 400 }
      );
    }

    // Simple in-memory rate limit by IP
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const lastTime = recentSubmissions.get(ip);
    const now = Date.now();
    if (lastTime && now - lastTime < RATE_WINDOW_MS) {
      return NextResponse.json(
        {
          ok: false,
          error: `Please wait a moment before sending again, or email ${PROFILE.email} directly.`,
        },
        { status: 429 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return NextResponse.json(
        {
          ok: false,
          error: `Email delivery is not configured on this server. Please email ${PROFILE.email} directly.`,
        },
        { status: 503 }
      );
    }

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Signal Line <onboarding@resend.dev>",
        to: [PROFILE.email],
        reply_to: email,
        subject: `[Signal Line] Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: `Could not deliver message right now. Please email ${PROFILE.email} directly.`,
        },
        { status: 502 }
      );
    }

    recentSubmissions.set(ip, now);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Unexpected error. Please email ${PROFILE.email} directly.`,
      },
      { status: 500 }
    );
  }
}
