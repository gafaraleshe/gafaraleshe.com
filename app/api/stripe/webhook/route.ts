import { NextResponse } from "next/server";
import { Resend } from "resend";
import type Stripe from "stripe";
import { EMAIL } from "@/lib/cv";
import { emailHtml } from "@/lib/email";
import { wallpaperCount } from "@/lib/shop";
import { downloadPath, getStripe, orderStatus } from "@/lib/stripe";

/** Stripe calls this once a payment lands; it emails the buyer their link. */
export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const resendKey = process.env.RESEND_API_KEY;
  if (!stripe || !secret || !resendKey) {
    return NextResponse.json({ error: "Not configured." }, { status: 503 });
  }

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      await request.text(),
      request.headers.get("stripe-signature") ?? "",
      secret
    );
  } catch {
    return NextResponse.json({ error: "Bad signature." }, { status: 400 });
  }

  // The second event covers payment methods that settle later.
  if (
    event.type !== "checkout.session.completed" &&
    event.type !== "checkout.session.async_payment_succeeded"
  ) {
    return NextResponse.json({ received: true });
  }

  const session = event.data.object;
  const to = session.customer_details?.email;
  const order = await orderStatus(stripe, session.id);
  if (order.status !== "paid" || !to) {
    return NextResponse.json({ received: true });
  }
  const { pack } = order;

  const link = new URL(downloadPath(session.id), request.url).toString();
  const { error } = await new Resend(resendKey).emails.send(
    {
      from: `Gafar Aleshe <${EMAIL}>`,
      to: [to],
      replyTo: EMAIL,
      subject: `Your download: ${pack.name}`,
      text: `Thanks for buying ${pack.name}.\n\nDownload it here:\n${link}\n\nKeep this email, the link works again if you need it. Your receipt comes separately from Link, Stripe's checkout.\n\nAny trouble, just reply.\n\nGafar Aleshe`,
      html: emailHtml({
        preview: `All ${wallpaperCount} wallpapers are ready to download.`,
        title: `${pack.name} is yours`,
        intro: `Thanks for buying. All ${wallpaperCount} wallpapers are here, in ${pack.shades.length} shades, sized for your MacBook and iPhone.`,
        button: { label: "Download your wallpapers", href: link },
        sections: [
          {
            heading: "On your MacBook",
            text: "Open the zip and choose a shade. Then go to System Settings, Wallpaper, Add Photo and pick a file from its MacBook folder.",
          },
          {
            heading: "On your iPhone",
            text: "Save a picture from the iPhone folder to Photos. Open it, tap Share, then Use as Wallpaper.",
          },
        ],
        footer:
          "Keep this email, the link works again if you need it. Your receipt comes separately from Link, Stripe's checkout.<br><br>Any trouble, just reply.<br>Gafar Aleshe",
      }),
    },
    // Stripe can deliver an event twice; the buyer still gets one email.
    { idempotencyKey: `download/${session.id}` }
  );
  if (error) {
    console.error("Download email error:", error);
    // A 500 makes Stripe try again later.
    return NextResponse.json({ error: "Email failed." }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
