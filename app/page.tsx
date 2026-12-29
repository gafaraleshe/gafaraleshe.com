/*
 * Home — a hello, the newest YouTube upload and the ones before it, then the
 * wallpaper pack; the nav covers everywhere else.
 * The videos and subscriber count come from the channel (lib/youtube.ts) and
 * update by themselves. The software portfolio lives at /code.
 */

import { LatestVideo } from "@/components/LatestVideo";
import { PackHero } from "@/components/PackHero";
import { SimplePage } from "@/components/SimplePage";
import { featured, preview } from "@/lib/shop";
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
        <a href={`/shop/${featured.slug}`} className="group mt-3 block">
          <PackHero pack={featured} lazy />
          <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
            {featured.wallpapers.slice(1).map(name => (
              <img
                key={name}
                src={preview(featured, name, "iphone")}
                alt={name}
                width={420}
                height={913}
                loading="lazy"
                className="h-auto w-full rounded-md border border-white/10 sm:rounded-lg"
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[14.5px] font-medium text-white">
                {featured.name}
              </p>
              <p className="mt-1 font-mono text-[11.5px] text-white/60">
                {featured.sale?.price ?? "Coming soon"}
              </p>
            </div>
            <span className="shrink-0 rounded-md border border-white/25 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wide text-white transition-colors group-hover:bg-white/10">
              See the pack
            </span>
          </div>
        </a>
      </section>
    </SimplePage>
  );
}
