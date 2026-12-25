/*
 * Home — a hello, the newest YouTube upload and the ones before it; the nav
 * covers everywhere else.
 * The videos and subscriber count come from the channel (lib/youtube.ts) and
 * update by themselves. The software portfolio lives at /code.
 */

import { LatestVideo } from "@/components/LatestVideo";
import { SimplePage } from "@/components/SimplePage";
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
    </SimplePage>
  );
}
