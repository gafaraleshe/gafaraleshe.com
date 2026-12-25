import { head } from "@vercel/blob";
import { NextResponse } from "next/server";
import { pack, shopIsOpen } from "@/lib/shop";
import { getStripe } from "@/lib/stripe";

/** The Buy button posts here and is sent on to Stripe's checkout page. */
export async function POST(request: Request) {
  const { origin } = new URL(request.url);
  const stripe = getStripe();
  if (!stripe || !shopIsOpen()) {
    return NextResponse.redirect(`${origin}/shop`, 303);
  }

  try {
    // Throws if the zip isn't in the store, so nobody pays for a missing file.
    await head(pack.blobPath);

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      // Stripe is the merchant of record: it handles VAT, receipts and disputes.
      managed_payments: { enabled: true },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "gbp",
            unit_amount: pack.pricePence,
            tax_behavior: "inclusive",
            product_data: {
              name: pack.name,
              description: pack.detail,
              // Digital images, downloaded, kept for good.
              tax_code: "txcd_10501000",
            },
          },
        },
      ],
      metadata: { pack: pack.slug },
      success_url: `${origin}/shop/thanks?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/shop`,
    });
    if (!session.url) throw new Error("Stripe returned no checkout URL");
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.redirect(`${origin}/shop?checkout=failed`, 303);
  }
}
