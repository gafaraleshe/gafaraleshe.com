/*
 * The plain page used by /cinema, /shop and /contact: the GA nav, a big
 * display title, one line under it, then whatever the page lists.
 */

import { SiteNav } from "@/components/SiteNav";

export function SimplePage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen px-4 py-5 sm:px-8 sm:py-8">
      <SiteNav cta={{ href: "/links", label: "Links" }} className="max-w-2xl" />
      <main className="mx-auto max-w-2xl px-1 pb-14 pt-6">
        <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-md font-mono text-[13px] leading-relaxed text-white/60">
          {intro}
        </p>
        {children}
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
