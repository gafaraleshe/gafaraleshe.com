/*
 * Home — a hello, the newest YouTube upload and the ones before it, then the
 * wallpaper pack; the nav covers everywhere else.
 * The videos and subscriber count come from the channel (lib/youtube.ts) and
 * update by themselves. The software portfolio lives at /code.
 */

import { LatestVideo } from "@/components/LatestVideo";
import { SimplePage } from "@/components/SimplePage";
import { deepglass, wallpaperCount } from "@/lib/shop";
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

      <section aria-labelledby="wallpapers" className="mt-10">
        <h2
          id="wallpapers"
          className="font-mono text-[13px] font-semibold uppercase tracking-wide text-white"
        >
          Wallpapers
        </h2>
        <a href="/shop" className="group mt-3 block">
          <img
            src="/wallpapers/deepglass/panes.webp"
            alt="Deepglass in teal, navy, violet, crimson, amber, emerald and graphite"
            width={1300}
            height={700}
            loading="lazy"
            className="h-auto w-full rounded-xl"
          />
          <div className="mt-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[14.5px] font-medium text-white">
                {deepglass.name}, {deepglass.price}
              </p>
              <p className="mt-1 text-[13px] text-white/60">
                {wallpaperCount} wallpapers in {deepglass.shades.length} shades
              </p>
            </div>
            <span className="shrink-0 rounded-md border border-white/25 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wide text-white transition-colors group-hover:bg-white/10">
              See the shades
            </span>
          </div>
        </a>
      </section>
    </SimplePage>
  );
}
