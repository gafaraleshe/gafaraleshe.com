import { NextResponse } from "next/server";
import { packIsUploaded } from "@/lib/pack-file";
import { deepglass, findPack, shopIsOpen, wallpaperCount } from "@/lib/shop";
import { getStripe } from "@/lib/stripe";

/** Stripe fetches the logo itself, so it needs the public address. */
const SITE = "https://www.gafaraleshe.com";

/** The Buy buttons post here and are sent on to Stripe's checkout. */
export async function POST(request: Request) {
  const page = `${new URL(request.url).origin}/shop`;
  const form = await request.formData().catch(() => null);
  const pack = findPack(form?.get("pack") ?? deepglass.slug);
  const stripe = getStripe();
  if (!pack || !stripe || !shopIsOpen()) {
    return NextResponse.redirect(page, 303);
  }

  const code = String(form?.get("code") ?? "")
    .trim()
    .toUpperCase();

  try {
    // Nobody pays for a file that hasn't been uploaded.
    if (!(await packIsUploaded(pack))) {
      throw new Error("The pack's zip is missing");
    }

    let promotion: string | undefined;
    if (code) {
      const found = await stripe.promotionCodes.list({
        code,
        active: true,
        limit: 1,
      });
      promotion = found.data[0]?.id;
      if (!promotion) {
        const back = new URLSearchParams({ checkout: "code", code });
        return NextResponse.redirect(`${page}?${back}`, 303);
      }
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      // Stripe is the merchant of record: it handles VAT, receipts and disputes.
      managed_payments: { enabled: true },
      // The Stripe account has another brand's logo, so ours is set here.
      branding_settings: {
        display_name: "Gafar Aleshe",
        logo: { type: "url", url: `${SITE}/brand/ga-logo.png` },
        icon: { type: "url", url: `${SITE}/brand/ga-icon.png` },
        background_color: "#000000",
        button_color: "#000000",
        border_style: "pill",
      },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "gbp",
            unit_amount: pack.pricePence,
            tax_behavior: "inclusive",
            product_data: {
              name: pack.name,
              description: `${wallpaperCount} wallpapers in ${pack.shades.length} shades, MacBook + iPhone sizes`,
              // Digital images, downloaded, kept for good.
              tax_code: "txcd_10501000",
            },
          },
        },
      ],
      // Without a code from our page, Stripe's page still offers a box for one.
      ...(promotion
        ? { discounts: [{ promotion_code: promotion }] }
        : { allow_promotion_codes: true }),
      metadata: { pack: pack.slug },
      success_url: `${page}/thanks?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: page,
    });
    if (!session.url) throw new Error("Stripe returned no checkout URL");
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.redirect(`${page}?checkout=failed`, 303);
  }
}
