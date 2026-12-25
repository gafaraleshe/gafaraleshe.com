import type { Metadata } from "next";
import { Row, Rows, SimplePage } from "@/components/SimplePage";
import { YOUTUBE_URL, fetchChannel } from "@/lib/youtube";

export const revalidate = 600; // ten minutes, matching lib/youtube.ts

export const metadata: Metadata = {
  title: "About — Gafar Aleshe",
  description:
    "Gafar Aleshe is a software engineer, Computer Science student and filmmaker in the UK.",
};

const LINK =
  "text-white underline decoration-white/40 underline-offset-[3px] transition-colors hover:decoration-white";

export default async function AboutPage() {
  const { subscribers } = await fetchChannel();

  return (
    <SimplePage
      title="About"
      intro="Software engineer, Computer Science student and filmmaker in the UK."
    >
      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:gap-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/gafar-profile.jpg"
          alt="Gafar Aleshe"
          width={160}
          height={160}
          className="size-32 shrink-0 rounded-xl border border-white/10 object-cover sm:size-40"
        />
        <div className="space-y-4 text-[15px] leading-[1.75] text-white/75">
          <p>
            I&apos;m Gafar. I build accessible, type-safe web apps with
            TypeScript, React, Next.js and Node.js, and I&apos;ve shipped 25+
            sites and apps at{" "}
            <a
              className={LINK}
              href="https://fronttobackdev.com/"
              target="_blank"
              rel="noreferrer"
            >
              FrontToBack
            </a>
            . I&apos;m also studying for a BSc in Computer Science at the
            University of Essex Online, graduating in 2028.
          </p>
          <p>
            On the side I&apos;m building{" "}
            <a
              className={LINK}
              href="https://hermitelabs.com"
              target="_blank"
              rel="noreferrer"
            >
              Hermite Labs
            </a>
            , software for creative businesses, and shooting photo and film as{" "}
            <a
              className={LINK}
              href="https://shotbygafar.com"
              target="_blank"
              rel="noreferrer"
            >
              SHOTBYGAFAR
            </a>
            .
          </p>
          <p>
            I share the uni, coding and camera side of it on YouTube, and
            everything I use is on the{" "}
            <a className={LINK} href="/gear">
              gear page
            </a>
            .
          </p>
        </div>
      </div>

      <Rows>
        <Row
          label="YouTube"
          detail={
            subscribers
              ? `@gafaraleshe · ${subscribers} subscribers`
              : "@gafaraleshe"
          }
          href={YOUTUBE_URL}
        />
        <Row
          label="Code"
          detail="Experience, projects and skills"
          href="/code"
        />
        <Row
          label="Contact"
          detail="Work, shoots or just hello"
          href="/contact"
        />
      </Rows>
    </SimplePage>
  );
}
