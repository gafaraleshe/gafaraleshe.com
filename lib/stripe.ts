import Stripe from "stripe";
import { pack } from "@/lib/shop";

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  return key
    ? new Stripe(key, { httpClient: Stripe.createFetchHttpClient() })
    : null;
}

export type Order = "paid" | "pending" | "refunded" | "invalid";

/**
 * Whether a Checkout Session bought the pack. The session id is the buyer's
 * download key: Stripe makes it unguessable, and asking Stripe each time means
 * a refunded order stops working without us storing anything.
 */
export async function orderStatus(
  stripe: Stripe,
  sessionId: string | null | undefined
): Promise<Order> {
  if (!sessionId || !/^cs_[A-Za-z0-9_]{10,200}$/.test(sessionId)) {
    return "invalid";
  }

  let session: Stripe.Checkout.Session;
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["payment_intent.latest_charge"],
    });
  } catch (error) {
    if (
      error instanceof Stripe.errors.StripeError &&
      error.code === "resource_missing"
    ) {
      return "invalid";
    }
    throw error;
  }

  if (session.metadata?.pack !== pack.slug) return "invalid";
  if (session.status !== "complete") return "invalid";
  if (session.payment_status === "unpaid") return "pending";

  const intent = session.payment_intent;
  const charge = typeof intent === "object" ? intent?.latest_charge : null;
  if (charge && typeof charge === "object" && charge.refunded) {
    return "refunded";
  }
  return "paid";
}

export const downloadPath = (sessionId: string) =>
  `/api/download?session_id=${encodeURIComponent(sessionId)}`;
