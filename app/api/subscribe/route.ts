import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let email: unknown;
  try {
    ({ email } = await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (typeof email !== "string" || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  const apiKey = process.env.BUTTONDOWN_API_KEY;

  if (apiKey) {
    const res = await fetch("https://api.buttondown.com/v1/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Token ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email_address: email, tags: ["lead-magnet"] }),
    });

    // 409 = already subscribed, which is a success from the reader's perspective
    if (!res.ok && res.status !== 409) {
      return NextResponse.json({ error: "Subscription failed" }, { status: 502 });
    }
  } else {
    // TODO: set BUTTONDOWN_API_KEY in Railway env vars (or swap in another provider)
    // to actually store subscribers. Until then, submissions validate and succeed
    // but are only logged server-side.
    console.log(`[subscribe] no email provider configured — received: ${email}`);
  }

  return NextResponse.json({ ok: true });
}
