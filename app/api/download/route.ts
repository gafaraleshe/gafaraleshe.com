import { get } from "@vercel/blob";
import { NextResponse } from "next/server";
import { EMAIL } from "@/lib/cv";
import { pack } from "@/lib/shop";
import { getStripe, orderStatus } from "@/lib/stripe";

const fail = (message: string, status: number) =>
  new NextResponse(`${message} Any trouble, email ${EMAIL}.`, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

/** Streams the zip to anyone holding a paid order's link. */
export async function GET(request: Request) {
  const stripe = getStripe();
  if (!stripe) return fail("Downloads aren't switched on yet.", 503);

  const id = new URL(request.url).searchParams.get("session_id");
  try {
    const status = await orderStatus(stripe, id);
    if (status === "pending") {
      return fail("Your payment is still going through. Try again soon.", 402);
    }
    if (status === "refunded") {
      return fail("This order was refunded, so its link has closed.", 403);
    }
    if (status !== "paid") return fail("This download link isn't valid.", 403);

    const file = await get(pack.blobPath, { access: "private" });
    if (file?.statusCode !== 200) throw new Error("Pack missing from Blob");
    return new NextResponse(file.stream, {
      headers: {
        "Content-Type": "application/zip",
        "Content-Length": String(file.blob.size),
        "Content-Disposition": `attachment; filename="${pack.fileName}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Download error:", error);
    return fail("Something went wrong with the download.", 500);
  }
}
