import type { Metadata } from "next";
import { Row, Rows, SimplePage } from "@/components/SimplePage";
import { isLive, products } from "@/lib/shop";
import NewsletterForm from "../newsletter-form";

export const metadata: Metadata = {
  title: "Shop — Gafar Aleshe",
  description: "Wallpaper packs by Gafar Aleshe.",
};

export default function ShopPage() {
  return (
    <SimplePage
      title="Wallpapers"
      intro="Wallpaper packs from my photos and films. First drop coming soon."
    >
      <Rows>
        {products.map(p => (
          <Row
            key={p.slug}
            label={p.name}
            detail={p.kind}
            href={isLive(p) ? p.checkoutUrl : undefined}
            aside={
              isLive(p) ? (
                <span className="rounded-md bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-black">
                  Buy {p.price}
                </span>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-wide text-white/40">
                  Coming soon
                </span>
              )
            }
          />
        ))}
      </Rows>
      <NewsletterForm />
    </SimplePage>
  );
}
