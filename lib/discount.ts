import type Stripe from "stripe";

/** What joining the newsletter gets you. */
export const PERCENT_OFF = 20;
const COUPON = `newsletter-${PERCENT_OFF}`;

/** Always the same code for the same address, so signing up again gains nothing. */
async function codeFor(email: string, secret: string) {
  const text = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    text.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const hash = await crypto.subtle.sign("HMAC", key, text.encode(email));
  // No 0, 1, I or O, which are easy to mistype.
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const tail = Array.from(new Uint8Array(hash).slice(0, 8));
  return `GAFAR${PERCENT_OFF}${tail.map(b => letters[b % 32]).join("")}`;
}

/** Makes sure this subscriber's one-use code exists in Stripe, and returns it. */
export async function discountCode(
  stripe: Stripe,
  email: string,
  secret: string
): Promise<string> {
  const code = await codeFor(email, secret);
  const existing = await stripe.promotionCodes.list({ code, limit: 1 });
  if (existing.data.length > 0) return code;

  const create = () =>
    stripe.promotionCodes.create({
      code,
      max_redemptions: 1,
      promotion: { type: "coupon", coupon: COUPON },
    });
  try {
    await create();
  } catch (error) {
    // The very first sign-up sets the coupon up.
    if ((error as { code?: string }).code !== "resource_missing") throw error;
    await stripe.coupons.create({
      id: COUPON,
      name: `Newsletter ${PERCENT_OFF}% off`,
      percent_off: PERCENT_OFF,
      duration: "once",
    });
    await create();
  }
  return code;
}
