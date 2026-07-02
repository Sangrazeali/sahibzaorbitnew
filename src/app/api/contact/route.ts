import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

/**
 * Contact submissions. Validates server-side, then hands off to your email /
 * CRM provider. Wire the TODO below to Resend, Postmark, a webhook, etc.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  // TODO: deliver parsed.data to email/CRM (e.g. Resend, Postmark, HubSpot).
  // Keep keys out of source — read them from environment variables.
  console.info("[contact] new submission", {
    name: parsed.data.name,
    email: parsed.data.email,
    help: parsed.data.help,
  });

  return NextResponse.json({ ok: true }, { status: 200 });
}
