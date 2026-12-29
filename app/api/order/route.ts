import { NextResponse } from "next/server";
import { getStripe, orderStatus } from "@/lib/stripe";

/** Tells the thank-you page whether its order is paid. */
export async function GET(request: Request) {
  const stripe = getStripe();
  const id = new URL(request.url).searchParams.get("session_id");
  const headers = { "Cache-Control": "no-store" };
  if (!stripe) return NextResponse.json({ status: "invalid" }, { headers });
  try {
    const order = await orderStatus(stripe, id);
    const pack = "pack" in order ? order.pack.name : undefined;
    return NextResponse.json({ status: order.status, pack }, { headers });
  } catch (error) {
    console.error("Order lookup error:", error);
    return NextResponse.json({ status: "error" }, { status: 502, headers });
  }
}
