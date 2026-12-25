import type { Metadata } from "next";
import { PackHero } from "@/components/PackHero";
import { SimplePage } from "@/components/SimplePage";
import { EMAIL } from "@/lib/cv";
import { pack, preview, shopIsOpen } from "@/lib/shop";
import NewsletterForm from "../newsletter-form";

export const metadata: Metadata = {
  title: "Shop — Gafar Aleshe",
  description: `${pack.name}, wallpapers by Gafar Aleshe: ${pack.detail}, ${pack.price}.`,
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const failed = (await searchParams).checkout === "failed";

  return (
    <SimplePage
      title="Wallpapers"
      intro={`${pack.drop}: ${pack.name}. Six ribbed-glass wallpapers in one deep teal, for your MacBook and iPhone.`}
    >
      <PackHero className="mt-8" />

      <div className="mt-6 flex items-center justify-between gap-4 border-y border-white/10 py-5">
        <div>
          <h2 className="font-mono text-[13px] font-semibold uppercase tracking-wide text-white">
            {pack.name}
          </h2>
          <p className="mt-1 font-mono text-[11px] leading-relaxed text-white/60">
            {pack.detail}
          </p>
          <p className="font-mono text-[11px] leading-relaxed text-white/60">
            <a
              href="#terms"
              className="underline underline-offset-2 hover:text-white"
            >
              All sales are final
            </a>
          </p>
        </div>
        {shopIsOpen() ? (
          <form action="/api/checkout" method="post" className="shrink-0">
            <button
              type="submit"
              className="rounded-md bg-white px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-wide text-black transition-opacity hover:opacity-85"
            >
              Buy {pack.price}
            </button>
          </form>
        ) : (
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-wide text-white/60">
            Coming soon
          </span>
        )}
      </div>
      {failed && (
        <p role="alert" className="mt-3 font-mono text-[12px] text-red-400">
          Checkout didn&apos;t open and you haven&apos;t been charged. Please
          try again.
        </p>
      )}

      <ul className="mt-8 grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2">
        {pack.wallpapers.map(name => (
          <li key={name}>
            <div className="flex gap-2">
              <img
                src={preview(name, "macbook")}
                alt={`${name} for MacBook`}
                loading="lazy"
                className="aspect-[3456/2234] min-w-0 flex-[3.36] rounded-md object-cover"
              />
              <img
                src={preview(name, "iphone")}
                alt={`${name} for iPhone`}
                loading="lazy"
                className="aspect-[1320/2868] min-w-0 flex-1 rounded-md object-cover"
              />
            </div>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-white/70">
              {name}
            </p>
          </li>
        ))}
      </ul>

      <section aria-labelledby="terms" className="mt-9">
        <h2
          id="terms"
          className="font-mono text-[13px] font-semibold uppercase tracking-wide text-white"
        >
          Terms
        </h2>
        <ul
          role="list"
          className="mt-3 space-y-2 font-mono text-[11px] leading-relaxed text-white/60"
        >
          <li>
            All sales are final. This is a digital product, so I don&apos;t
            offer refunds if you change your mind.
          </li>
          <li>
            If a file is faulty, a link is broken or you were charged twice,
            email{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="underline underline-offset-2 hover:text-white"
            >
              {EMAIL}
            </a>{" "}
            and I&apos;ll sort it. This doesn&apos;t affect your legal rights.
          </li>
          <li>
            Checkout is by Stripe, sold through Link, who email your receipt.
            Your download link comes from me.
          </li>
          <li>The wallpapers are for your own devices, not for resale.</li>
        </ul>
      </section>
      <NewsletterForm />
    </SimplePage>
  );
}
