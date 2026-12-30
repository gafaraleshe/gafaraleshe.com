import { NextResponse } from "next/server";
import { openPack } from "@/lib/pack-file";
import { featured, findPack, shopIsOpen } from "@/lib/shop";
import { getStripe } from "@/lib/stripe";

/** A Buy button posts its pack here and is sent on to Stripe's checkout. */
export async function POST(request: Request) {
  const { origin } = new URL(request.url);
  // Pages cached before there were several packs don't say which one.
  const form = await request.formData().catch(() => null);
  const pack = findPack(form?.get("pack") ?? featured.slug);
  const stripe = getStripe();
  if (!pack?.sale || !stripe || !shopIsOpen()) {
    return NextResponse.redirect(`${origin}/shop`, 303);
  }
  const page = `${origin}/shop/${pack.slug}`;

  try {
    // Nobody pays for a file that hasn't been uploaded.
    const file = await openPack(pack);
    if (!file) throw new Error("The pack's zip is missing");
    await file.cancel();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      // Stripe is the merchant of record: it handles VAT, receipts and disputes.
      managed_payments: { enabled: true },
      branding_settings: { display_name: "Gafar Aleshe" },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "gbp",
            unit_amount: pack.sale.pricePence,
            tax_behavior: "inclusive",
            product_data: {
              name: pack.name,
              description: `${pack.wallpapers.length} wallpapers, MacBook + iPhone sizes`,
              // Digital images, downloaded, kept for good.
              tax_code: "txcd_10501000",
            },
          },
        },
      ],
      // Newsletter codes are typed in on Stripe's page.
      allow_promotion_codes: true,
      metadata: { pack: pack.slug },
      success_url: `${origin}/shop/thanks?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: page,
    });
    if (!session.url) throw new Error("Stripe returned no checkout URL");
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.redirect(`${page}?checkout=failed`, 303);
  }
}
