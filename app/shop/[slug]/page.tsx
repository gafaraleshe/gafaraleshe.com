import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckoutFailed } from "@/components/CheckoutFailed";
import { PackCard } from "@/components/PackCard";
import { PackGallery } from "@/components/PackGallery";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { EMAIL } from "@/lib/cv";
import { findPack, packs, preview } from "@/lib/shop";
import NewsletterForm from "../../newsletter-form";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => packs.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pack = findPack((await params).slug);
  if (!pack) return {};
  return {
    title: `${pack.name} — Gafar Aleshe`,
    description: `${pack.tagline}. ${pack.wallpapers.length} wallpapers for MacBook and iPhone.`,
    openGraph: { images: [preview(pack, pack.wallpapers[0], "macbook")] },
  };
}

export default async function PackPage({ params }: Props) {
  const pack = findPack((await params).slug);
  if (!pack) notFound();
  const { sale } = pack;
  const others = packs.filter(p => p !== pack);

  const details = [
    ["Wallpapers", `${pack.wallpapers.length}, each in both sizes`],
    ["MacBook", "3456 × 2234"],
    ["iPhone", "1320 × 2868"],
    ["Format", "JPG, in one zip"],
    ...(sale ? [["Delivery", "Download link straight after you pay"]] : []),
  ];

  return (
    <div className="min-h-screen px-4 py-5 sm:px-8 sm:py-8">
      <SiteNav cta={{ href: "/links", label: "Links" }} className="max-w-5xl" />
      <main className="mx-auto max-w-5xl px-1 pb-14 pt-2">
        <a
          href="/shop"
          className="inline-block py-2 text-[14px] text-white/70 hover:text-white"
        >
          ← Shop
        </a>

        <div className="mt-3 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <PackGallery pack={pack} />

          <div className="lg:sticky lg:top-8 lg:self-start">
            <h1 className="text-[32px] font-medium leading-tight tracking-[-0.03em] text-white">
              {pack.name}
            </h1>
            <p className="mt-1.5 text-[20px] text-white">
              {sale?.price ?? "Coming soon"}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">
              {pack.about}
            </p>

            {sale && (
              <>
                <form action="/api/checkout" method="post" className="mt-6">
                  <input type="hidden" name="pack" value={pack.slug} />
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-white px-5 py-3.5 text-[15px] font-medium text-black transition-opacity hover:opacity-85"
                  >
                    Buy for {sale.price}
                  </button>
                </form>
                <CheckoutFailed />
                <p className="mt-2.5 text-[13px] leading-relaxed text-white/60">
                  VAT included. All sales are final, see the{" "}
                  <a
                    href="#terms"
                    className="underline underline-offset-2 hover:text-white"
                  >
                    terms
                  </a>
                  .
                </p>
              </>
            )}

            <dl className="mt-7 divide-y divide-white/10 border-y border-white/10 text-[14px]">
              {details.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 py-2.5">
                  <dt className="text-white/60">{label}</dt>
                  <dd className="text-right text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {sale ? (
          <section
            id="terms"
            aria-labelledby="terms-title"
            className="mt-14 max-w-2xl"
          >
            <h2 id="terms-title" className="text-[17px] font-medium text-white">
              Terms
            </h2>
            <ul
              role="list"
              className="mt-3 space-y-2 text-[14px] leading-relaxed text-white/70"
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
                and I&apos;ll sort it. This doesn&apos;t affect your legal
                rights.
              </li>
              <li>
                Checkout is by Stripe, sold through Link, who email your
                receipt. Your download link comes from me.
              </li>
              <li>The wallpapers are for your own devices, not for resale.</li>
            </ul>
          </section>
        ) : (
          <div className="mt-14">
            <NewsletterForm />
          </div>
        )}

        {others.length > 0 && (
          <section aria-labelledby="more" className="mt-14">
            <h2 id="more" className="text-[17px] font-medium text-white">
              More packs
            </h2>
            <ul
              role="list"
              className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {others.map(p => (
                <li key={p.slug}>
                  <PackCard pack={p} />
                </li>
              ))}
            </ul>
          </section>
        )}
        <SiteFooter tone="canvas" />
      </main>
    </div>
  );
}
