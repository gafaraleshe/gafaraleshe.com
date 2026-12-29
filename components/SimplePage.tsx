/*
 * The plain page used by the home page, /about, /cinema, /gear, /shop and
 * /contact: the GA nav, a big display title, one line under it, whatever the
 * page lists, then the footer.
 */

import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export function SimplePage({
  title,
  intro,
  greeting = false,
  wide = false,
  children,
}: {
  title: string;
  /** Sets the title in sentence case, as the home page's hello. */
  greeting?: boolean;
  /** Room for the shop's grids and product pages. */
  wide?: boolean;
  intro: React.ReactNode;
  children?: React.ReactNode;
}) {
  const width = wide ? "max-w-5xl" : "max-w-2xl";
  return (
    <div className="min-h-screen px-4 py-5 sm:px-8 sm:py-8">
      <SiteNav cta={{ href: "/links", label: "Links" }} className={width} />
      <main className={`mx-auto ${width} px-1 pb-14 pt-6`}>
        <h1
          className={
            greeting
              ? "text-[32px] font-medium tracking-[-0.03em] text-white sm:text-[40px]"
              : "font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl"
          }
        >
          {title}
        </h1>
        <p className="mt-3 max-w-md pr-5 font-mono text-[13px] leading-relaxed text-white/60 sm:pr-0">
          {intro}
        </p>
        {children}
        <SiteFooter tone="canvas" />
      </main>
    </div>
  );
}

/** One row of a SimplePage list: a label and its detail, optionally linked. */
export function Row({
  label,
  detail,
  href,
  aside,
}: {
  label: string;
  detail?: string;
  href?: string;
  aside?: React.ReactNode;
}) {
  const external = href?.startsWith("http");
  const body = (
    <>
      <div className="min-w-0">
        <p className="font-mono text-[13px] font-semibold uppercase tracking-wide text-white">
          {label}
        </p>
        {detail && (
          <p className="truncate font-mono text-[11px] text-white/50">
            {detail}
          </p>
        )}
      </div>
      {aside ??
        (href && (
          <span className="font-mono text-[11px] uppercase tracking-wide text-white/40 transition-colors group-hover:text-white">
            ↗
          </span>
        ))}
    </>
  );
  return (
    <li>
      {href ? (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className="group flex items-center justify-between gap-4 py-4"
        >
          {body}
        </a>
      ) : (
        <div className="flex items-center justify-between gap-4 py-4">
          {body}
        </div>
      )}
    </li>
  );
}

export function Rows({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
      {children}
    </ul>
  );
}
