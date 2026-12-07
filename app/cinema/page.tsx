/*
 * Cinema — the film side, kept simple: a title, the showreel, the films.
 * Projects live in lib/cinema.ts. Stills and full film work live on
 * gaffystudios.com.
 */

import { cinemaProjects } from "@/lib/cinema";
import { Cover, FilmCard } from "@/components/cinema/Film";

const STUDIO_URL = "https://gaffystudios.com";

export default function CinemaWork() {
  const [reel, ...films] = cinemaProjects;

  return (
    <main className="px-[5%] md:px-[4%]">
      <section className="pb-12 pt-4 md:pb-16">
        <h1 className="font-cine text-[clamp(56px,10vw,150px)] uppercase leading-[0.85] tracking-wide text-white">
          Cinema
        </h1>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/65">
          Cinematography, edit and colour by Gafar Aleshe. The full body of
          work and stills live at{" "}
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noreferrer"
            className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          >
            Gaffy Studios
          </a>
          .
        </p>
      </section>

      {reel && (
        <a
          href={`/cinema/${reel.slug}`}
          className="group relative block outline-none"
          aria-label={`Play ${reel.title}`}
        >
          <div className="relative aspect-video overflow-hidden bg-neutral-950 md:aspect-[2.39/1]">
            <Cover project={reel} index={0} plain />
            <div className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-cine text-[22px] uppercase tracking-[0.15em] text-white md:text-[26px]">
                ▶ {reel.title}
              </span>
            </div>
          </div>
        </a>
      )}

      {films.length > 0 && (
        <section className="mt-20" aria-label="Films">
          <div className="grid grid-cols-1 gap-x-5 gap-y-12 md:grid-cols-2">
            {films.map((project, i) => (
              <FilmCard key={project.slug} project={project} index={i + 1} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
