import Stripe from "stripe";
import { findPack, type Pack } from "@/lib/shop";

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  return key
    ? new Stripe(key, { httpClient: Stripe.createFetchHttpClient() })
    : null;
}

export type Order =
  | { status: "paid" | "pending" | "refunded"; pack: Pack }
  | { status: "invalid" };

/**
 * Which pack a Checkout Session bought, and whether it can be downloaded. The session id is the buyer's
 * download key: Stripe makes it unguessable, and asking Stripe each time means
 * a refunded order stops working without us storing anything.
 */
export async function orderStatus(
  stripe: Stripe,
  sessionId: string | null | undefined
): Promise<Order> {
  if (!sessionId || !/^cs_[A-Za-z0-9_]{10,200}$/.test(sessionId)) {
    return { status: "invalid" };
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
      return { status: "invalid" };
    }
    throw error;
  }

  const pack = findPack(session.metadata?.pack);
  if (!pack || session.status !== "complete") return { status: "invalid" };
  if (session.payment_status === "unpaid") return { status: "pending", pack };

  const intent = session.payment_intent;
  const charge = typeof intent === "object" ? intent?.latest_charge : null;
  if (charge && typeof charge === "object" && charge.refunded) {
    return { status: "refunded", pack };
  }
  return { status: "paid", pack };
}

export const downloadPath = (sessionId: string) =>
  `/api/download?session_id=${encodeURIComponent(sessionId)}`;
