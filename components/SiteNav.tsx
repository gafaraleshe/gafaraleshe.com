"use client";

/*
 * The nav that sits on the grid above every page: the GA monogram, the
 * sections, and one outlined pill pointing at the links page (or back to the
 * portfolio from links). On phones the sections drop to their own row.
 */

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { fadeIn } from "@/components/motion";

const ITEMS = [
  { href: "/about", label: "About" },
  { href: "/code", label: "Code" },
  { href: "/cinema", label: "Cinema" },
  { href: "/shop", label: "Shop" },
  { href: "/gear", label: "Gear" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav({
  cta,
  className = "",
}: {
  cta: { href: string; label: string };
  className?: string;
}) {
  const pathname = usePathname();

  return (
    <motion.nav
      {...fadeIn(0.15)}
      aria-label="Site"
      className={`mx-auto mb-5 flex flex-wrap items-center justify-between gap-y-3 px-1 sm:mb-8 ${className}`}
    >
      <a
        href="/"
        className="font-mono text-[12px] font-semibold uppercase tracking-[0.2em] text-white"
      >
        GA
      </a>
      <div className="order-last -mx-2 flex w-full items-center justify-between overflow-x-auto sm:order-none sm:mx-0 sm:ml-auto sm:mr-1 sm:w-auto">
        {ITEMS.map(({ href, label }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <a
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-2 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors hover:text-white sm:px-2.5 sm:tracking-[0.12em] ${active ? "bg-white/10 text-white" : "text-white/70"}`}
            >
              {label}
            </a>
          );
        })}
      </div>
      <a
        href={cta.href}
        className="rounded-full border border-white/25 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-white transition-colors hover:bg-white/10"
      >
        {cta.label} ↗
      </a>
    </motion.nav>
  );
}
