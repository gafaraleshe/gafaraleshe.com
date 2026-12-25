import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { fetchGear } from "@/lib/gear";

export const revalidate = 600; // ten minutes, matching lib/youtube.ts

export const metadata: Metadata = {
  title: "Gear — Gafar Aleshe",
  description:
    "The cameras, lights, audio, desk setup and editing PC Gafar Aleshe uses.",
};

// "EDITING PC" -> "editing-pc", which the links page points at.
const slug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default async function GearPage() {
  const sections = await fetchGear();

  return (
    <SimplePage
      title="Gear"
      intro="What I film, edit and code with. These are paid links: as an Amazon Associate I earn from qualifying purchases, at no extra cost to you."
    >
      <div className="mt-10 space-y-10">
        {sections.map(({ title, items }) => (
          <section key={title} id={slug(title)} className="scroll-mt-8">
            <h2 className="font-mono text-[13px] font-semibold uppercase tracking-wide text-white">
              {title}
            </h2>
            <ul
              role="list"
              className="mt-3 divide-y divide-white/10 border-y border-white/10"
            >
              {items.map(({ name, note, href }) => (
                <li key={name}>
                  {/* Keeps the referrer, which Amazon Associates expects. */}
                  <a
                    href={href}
                    target="_blank"
                    rel="sponsored noopener"
                    className="group flex items-baseline justify-between gap-4 py-3"
                  >
                    <span className="text-[14.5px] text-white/85 transition-colors group-hover:text-white">
                      {name}
                      {note && (
                        <span className="text-[13px] text-white/50">
                          {" "}
                          {note}
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden
                      className="font-mono text-[11px] text-white/40 transition-colors group-hover:text-white"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SimplePage>
  );
}
