/*
 * Home — a hello, the newest YouTube upload, then a list of everywhere to go.
 * The videos and subscriber count come from the channel (lib/youtube.ts) and
 * update by themselves. The software portfolio lives at /code.
 */

import { LatestVideo } from "@/components/LatestVideo";
import { Row, Rows, SimplePage } from "@/components/SimplePage";
import { CV_PDF, EMAIL } from "@/lib/cv";
import { fetchChannel } from "@/lib/youtube";

export const revalidate = 600; // ten minutes, matching lib/youtube.ts

export default async function Home() {
  const { videos, subscribers } = await fetchChannel();
  const [latest, ...older] = videos;

  return (
    <SimplePage
      greeting
      title="hello, Gafar here"
      intro="Software engineer and filmmaker in the UK. I build for the web, shoot photo and film, and put it on YouTube."
    >
      <section aria-label="Latest video" className="mt-7">
        <LatestVideo video={latest} subscribers={subscribers} />
      </section>

      {older.length > 0 && (
        <section className="mt-8">
          <h2 className="font-mono text-[13px] font-semibold uppercase tracking-wide text-white">
            More videos
          </h2>
          <ul role="list" className="mt-3 space-y-3">
            {older.slice(0, 4).map(video => (
              <li key={video.id}>
                <a
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`}
                    alt=""
                    width={320}
                    height={180}
                    loading="lazy"
                    className="aspect-video w-32 shrink-0 rounded-md border border-white/10 object-cover sm:w-40"
                  />
                  <span className="line-clamp-2 text-[14.5px] leading-snug text-white/70 transition-colors group-hover:text-white">
                    {video.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Rows>
        <Row
          label="About"
          detail="Who I am and what I'm working on"
          href="/about"
        />
        <Row
          label="Code"
          detail="Experience, projects and skills"
          href="/code"
        />
        <Row label="Cinema" detail="Film, photo and colour" href="/cinema" />
        <Row label="Shop" detail="Wallpaper packs" href="/shop" />
        <Row
          label="Gear"
          detail="Everything I film, edit and code with"
          href="/gear"
        />
        <Row label="CV" detail="Download the PDF" href={CV_PDF} />
        <Row label="Links" detail="Socials and everything else" href="/links" />
        <Row label="Contact" detail={EMAIL} href="/contact" />
      </Rows>
    </SimplePage>
  );
}
