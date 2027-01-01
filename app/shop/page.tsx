import type { Metadata } from "next";
import { DeepglassShowcase } from "@/components/DeepglassShowcase";
import { Finale } from "@/components/Finale";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { EMAIL } from "@/lib/cv";
import { deepglass, wallpaperCount } from "@/lib/shop";
import NewsletterForm from "../newsletter-form";

const { name, designs, shades, zip } = deepglass;

export const metadata: Metadata = {
  title: `${name} wallpapers — Gafar Aleshe`,
  description: `Light moving behind ribbed glass. ${wallpaperCount} wallpapers in ${shades.length} shades for MacBook and iPhone, ${deepglass.price}.`,
  openGraph: {
    images: [
      { url: "/wallpapers/deepglass/share.jpg", width: 1200, height: 630 },
    ],
  },
};

const DETAILS = [
  ["Wallpapers", `${designs.length} designs in ${shades.length} shades`],
  ["MacBook size", "3456 × 2234"],
  ["iPhone size", "1320 × 2868"],
  ["File", `One zip of JPGs, ${Math.round(zip.bytes / 1e6)} MB`],
  ["Delivery", "Download as soon as you pay, and by email"],
  ["Price", `${deepglass.price}, VAT included`],
];

export default function ShopPage() {
  return (
    <div className="relative min-h-screen pb-14">
      {/* The nav lies on the glass. */}
      <div className="absolute inset-x-0 top-0 z-10 px-4 pt-5 sm:px-7 sm:pt-8">
        <SiteNav
          cta={{ href: "/links", label: "Links" }}
          className="max-w-none"
        />
      </div>
      <main>
        <DeepglassShowcase />
        <Finale />

        <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
          <div className="mt-20 grid gap-x-14 gap-y-14 sm:mt-28 lg:grid-cols-2">
            <section aria-labelledby="details">
              <h2
                id="details"
                className="text-[22px] font-medium tracking-[-0.02em] text-white"
              >
                What you get
              </h2>
              <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 text-[16px]">
                {DETAILS.map(([label, value]) => (
                  <div key={label} className="contents">
                    <dt className="text-white/65">{label}</dt>
                    <dd className="text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section
              id="terms"
              aria-labelledby="terms-title"
              className="scroll-mt-8"
            >
              <h2
                id="terms-title"
                className="text-[22px] font-medium tracking-[-0.02em] text-white"
              >
                Terms
              </h2>
              <div className="mt-5 max-w-[34rem] space-y-3 text-[16px] leading-relaxed text-white/75">
                <p>
                  All sales are final. This is a digital product, so I
                  don&apos;t offer refunds if you change your mind.
                </p>
                <p>
                  If a file is faulty, a link is broken or you were charged
                  twice, email{" "}
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-white underline underline-offset-2"
                  >
                    {EMAIL}
                  </a>{" "}
                  and I&apos;ll sort it. This doesn&apos;t affect your legal
                  rights.
                </p>
                <p>
                  Checkout is by Stripe, sold through Link, who email your
                  receipt. Your download link comes from me.
                </p>
                <p>The wallpapers are for your own devices, not for resale.</p>
              </div>
            </section>
          </div>

          <div className="mt-20">
            <NewsletterForm />
          </div>
          <SiteFooter tone="canvas" />
        </div>
      </main>
    </div>
  );
}
