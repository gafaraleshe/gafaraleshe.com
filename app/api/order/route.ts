import { NextResponse } from "next/server";
import { getStripe, orderStatus } from "@/lib/stripe";

/** Tells the thank-you page whether its order is paid. */
export async function GET(request: Request) {
  const stripe = getStripe();
  const id = new URL(request.url).searchParams.get("session_id");
  const headers = { "Cache-Control": "no-store" };
  if (!stripe) return NextResponse.json({ status: "invalid" }, { headers });
  try {
    const status = await orderStatus(stripe, id);
    return NextResponse.json({ status }, { headers });
  } catch (error) {
    console.error("Order lookup error:", error);
    return NextResponse.json({ status: "error" }, { status: 502, headers });
  }
}
