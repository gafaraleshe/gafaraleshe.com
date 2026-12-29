import type { Metadata } from "next";
import { PackCard } from "@/components/PackCard";
import { SimplePage } from "@/components/SimplePage";
import { packs } from "@/lib/shop";
import NewsletterForm from "../newsletter-form";

export const metadata: Metadata = {
  title: "Shop — Gafar Aleshe",
  description: "Wallpaper packs for MacBook and iPhone by Gafar Aleshe.",
};

export default function ShopPage() {
  return (
    <SimplePage
      wide
      title="Shop"
      intro="Wallpaper packs for your MacBook and iPhone. Pay once, download straight away, keep them."
    >
      <ul
        role="list"
        className="mt-9 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2"
      >
        {packs.map(pack => (
          <li key={pack.slug}>
            <PackCard pack={pack} />
          </li>
        ))}
      </ul>
      <div className="mt-14">
        <NewsletterForm />
      </div>
    </SimplePage>
  );
}
