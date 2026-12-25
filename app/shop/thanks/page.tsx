import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { EMAIL } from "@/lib/cv";
import { pack } from "@/lib/shop";
import { downloadPath, getStripe, orderStatus } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Your download — Gafar Aleshe",
  robots: { index: false },
};

export default async function ThanksPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const { session_id } = await searchParams;
  const id = typeof session_id === "string" ? session_id : undefined;
  const stripe = getStripe();
  const status = stripe
    ? await orderStatus(stripe, id).catch(() => "error" as const)
    : "invalid";

  if (id && status === "paid") {
    return (
      <SimplePage
        title="Thank you"
        intro={`${pack.name} is ready. I've also emailed you the link from ${EMAIL}, so you can download it again later.`}
      >
        <a
          href={downloadPath(id)}
          className="mt-8 inline-block rounded-md bg-white px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-wide text-black transition-opacity hover:opacity-85"
        >
          Download the pack
        </a>
      </SimplePage>
    );
  }

  return (
    <SimplePage
      title={status === "pending" ? "Almost there" : "No order here"}
      intro={
        status === "pending"
          ? "Your payment is still going through. Your download link will be emailed as soon as it clears."
          : status === "refunded"
            ? "This order was refunded, so its download has closed."
            : `I couldn't find a paid order for this page. If you've just bought the pack, check your inbox or email ${EMAIL}.`
      }
    />
  );
}
