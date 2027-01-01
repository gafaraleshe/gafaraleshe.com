import { NextResponse } from "next/server";
import { Resend } from "resend";
import { EMAIL } from "@/lib/cv";
import { discountCode, PERCENT_OFF } from "@/lib/discount";
import { emailHtml } from "@/lib/email";
import { getStripe } from "@/lib/stripe";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// shotbygafar.com signs people up to the same list, cross-origin.
const ALLOWED_ORIGINS = new Set([
  "https://shotbygafar.com",
  "https://www.shotbygafar.com",
]);

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("origin") ?? "";
  const allowed =
    ALLOWED_ORIGINS.has(origin) ||
    (process.env.NODE_ENV !== "production" &&
      /^http:\/\/localhost:\d+$/.test(origin));
  return allowed
    ? {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        Vary: "Origin",
      }
    : {};
}

export function OPTIONS(request: Request) {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}

export async function POST(request: Request) {
  const headers = corsHeaders(request);
  let email = "";
  try {
    const body = await request.json();
    email = String(body?.email ?? "")
      .trim()
      .toLowerCase();
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400, headers }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400, headers }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!apiKey || !audienceId) {
    return NextResponse.json(
      { error: "The newsletter isn't switched on yet." },
      { status: 503, headers }
    );
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.contacts.create({
    email,
    audienceId,
    unsubscribed: false,
  });

  if (error) {
    console.error("Resend contacts.create error:", error);
    return NextResponse.json(
      { error: "Couldn't subscribe right now — please try again." },
      { status: 502, headers }
    );
  }

  // shotbygafar.com shares this list but has no shop, so no code there.
  const origin = request.headers.get("origin") ?? "";
  const discount = ALLOWED_ORIGINS.has(origin)
    ? false
    : await sendDiscount(resend, email);

  return NextResponse.json({ ok: true, discount }, { headers });
}

/** Emails a new subscriber their code. They're on the list even if it fails. */
async function sendDiscount(resend: Resend, email: string) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return false;
  try {
    const code = await discountCode(stripe, email, secret);
    const shop = `https://www.gafaraleshe.com/shop?code=${code}`;
    const { error } = await resend.emails.send(
      {
        from: `Gafar Aleshe <${EMAIL}>`,
        to: [email],
        replyTo: EMAIL,
        subject: `Your ${PERCENT_OFF}% off code`,
        text: `Thanks for joining the list.\n\nYour code for ${PERCENT_OFF}% off one wallpaper pack: ${code}\n\nUse it here: ${shop}\n\nI'll email you when a new pack drops. To leave the list, reply and say so.\n\nGafar Aleshe`,
        html: emailHtml({
          preview: `Use ${code} at checkout.`,
          title: `${PERCENT_OFF}% off Deepglass`,
          intro:
            "Thanks for joining the list. Here's your code, it works once. The button below adds it at checkout.",
          code,
          button: { label: `Use my ${PERCENT_OFF}% off`, href: shop },
          footer:
            "I'll email you when new wallpapers drop. To leave the list, reply and say so.<br><br>Gafar Aleshe",
        }),
      },
      // Signing up twice in a day still sends one email.
      { idempotencyKey: `discount/${code}` }
    );
    if (error) throw new Error(error.message);
    return true;
  } catch (error) {
    console.error("Discount email error:", error);
    return false;
  }
}
