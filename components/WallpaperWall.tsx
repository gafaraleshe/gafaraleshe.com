"use client";

/*
 * Every wallpaper at once. It starts inside one of them, filling the screen,
 * and scrolling pulls back until all of them are on the wall.
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { deepglass, preview, wallpaperCount } from "@/lib/shop";

gsap.registerPlugin(ScrollTrigger);

const { shades, designs } = deepglass;

export function WallpaperWall() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // With an even number of rows the middle of the wall is a join, so
      // start half a row up, inside the middle column's third wallpaper.
      const close = shades.length;
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        })
        .fromTo(
          ".wall",
          { scale: close, yPercent: (close * 50) / designs.length },
          { scale: 1, yPercent: 0, duration: 1.6, ease: "power3.inOut" }
        )
        .fromTo(
          ".wall-shade",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.5 },
          1.35
        )
        .fromTo(
          ".wall-count",
          { scale: 1.35, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.6, ease: "power2.out" },
          1.45
        )
        .to({}, { duration: 0.4 });
    });
    return () => media.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="wall"
      data-quiet
      className="relative h-[340svh] bg-black motion-reduce:h-screen"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="wall grid h-full w-full grid-cols-7 grid-rows-6">
          {designs.map(design =>
            shades.map(shade => (
              <picture key={`${shade}-${design}`} className="min-h-0">
                <source
                  media="(max-aspect-ratio: 1/1)"
                  srcSet={preview(shade, design, "iphone")}
                />
                <img
                  src={preview(shade, design, "macbook")}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </picture>
            ))
          )}
        </div>
        <div aria-hidden className="wall-shade absolute inset-0 bg-black/60" />
        <h2
          id="wall"
          className="wall-count absolute inset-0 flex flex-col items-center justify-center text-center font-medium text-[#fff]"
        >
          <span className="text-[min(38vw,34rem)] portrait:text-[62vw] leading-[0.8] tracking-[-0.08em]">
            {wallpaperCount}
          </span>
          <span className="mt-6 text-[clamp(1.5rem,4vw,3.5rem)] leading-none tracking-[-0.04em] sm:mt-10">
            wallpapers, all in one pack
          </span>
        </h2>
      </div>
    </section>
  );
}
