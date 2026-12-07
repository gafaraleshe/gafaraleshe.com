import type { Metadata } from "next";
import { isLive, products } from "@/lib/shop";
import NewsletterForm from "../newsletter-form";

export const metadata: Metadata = {
  title: "Shop — Gafar Aleshe",
  description: "Wallpaper packs by Gafar Aleshe.",
};

export default function ShopPage() {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-8 sm:py-8">
      <header className="mx-auto mb-12 flex max-w-2xl items-center justify-between">
        <a
          href="/"
          className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-white"
        >
          Gafar Aleshe
        </a>
        <a
          href="/links"
          className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/70 transition-colors hover:text-white"
        >
          Links
        </a>
      </header>

      <main className="mx-auto max-w-2xl pb-14">
        <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
          Wallpapers
        </h1>
        <p className="mt-3 max-w-md font-mono text-[13px] leading-relaxed text-white/60">
          Wallpaper packs from my photos and films. First drop coming soon.
        </p>

        <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {products.map(p => (
            <li
              key={p.slug}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-wide text-white">
                  {p.name}
                </p>
                <p className="font-mono text-[11px] text-white/50">{p.kind}</p>
              </div>
              {isLive(p) ? (
                <a
                  href={p.checkoutUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-black transition-opacity hover:opacity-85"
                >
                  Buy {p.price}
                </a>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-wide text-white/40">
                  Coming soon
                </span>
              )}
            </li>
          ))}
        </ul>

        <NewsletterForm />
      </main>
    </div>
  );
}
