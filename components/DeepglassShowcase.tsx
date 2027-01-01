"use client";

/*
 * The shop's show: the story of the seven shades, the wall of every
 * wallpaper, then a MacBook and an iPhone that wear whichever one is picked.
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { BuyBar } from "@/components/BuyBar";
import { DeepglassStory } from "@/components/DeepglassStory";
import { WallpaperWall } from "@/components/WallpaperWall";
import { deepglass, preview, wallpaperCount } from "@/lib/shop";

gsap.registerPlugin(ScrollTrigger);

const { shades, designs } = deepglass;

export function DeepglassShowcase() {
  const [shade, setShade] = useState(0);
  const [design, setDesign] = useState(1);

  const tryOn = useRef<HTMLElement>(null);

  // The devices grow into place as they scroll in.
  useEffect(() => {
    const media = gsap.matchMedia(tryOn);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".try-devices", {
        scale: 0.6,
        yPercent: 30,
        ease: "power2.out",
        scrollTrigger: {
          trigger: tryOn.current,
          start: "top bottom",
          end: "top 15%",
          scrub: 0.6,
        },
      });
    });
    return () => media.revert();
  }, []);

  function chooseTile(s: number, d: number) {
    setShade(s);
    setDesign(d);
  }

  return (
    <>
      <BuyBar />
      <DeepglassStory onShade={setShade} />
      <WallpaperWall />
      <section
        ref={tryOn}
        aria-labelledby="try"
        className="mx-auto mt-24 grid max-w-[76rem] items-center gap-x-14 gap-y-10 px-5 sm:mt-40 sm:px-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
      >
        <div className="try-devices">
          <Devices shade={shades[shade]} design={designs[design]} />
        </div>
        <div>
          <h2
            id="try"
            className="text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-none tracking-[-0.045em] text-white"
          >
            Try them on
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-white/70">
            Pick any of the {wallpaperCount}. Each one comes in both sizes, so
            your MacBook and iPhone match.
          </p>
          <Sheet shade={shade} design={design} onChoose={chooseTile} />
          <p aria-live="polite" className="mt-3 text-[16px] text-white">
            {designs[design]} in {shades[shade].toLowerCase()}
          </p>
        </div>
      </section>
    </>
  );
}

function Devices({ shade, design }: { shade: string; design: string }) {
  return (
    <div className="@container relative pb-[7%] pr-[7%]">
      <div className="rounded-t-[2.4cqw] bg-[#050505] p-[1.3cqw] pb-[1.6cqw] ring-1 ring-[#fff]/20">
        <div className="relative overflow-hidden rounded-[1.1cqw]">
          <img
            src={preview(shade, design, "macbook")}
            alt={`${design} in ${shade.toLowerCase()} on a MacBook`}
            width={1300}
            height={840}
            className="block h-auto w-full"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 flex h-[3cqw] items-center justify-between px-[1.6cqw] text-[1.45cqw] text-[#fff]"
          >
            <span className="flex gap-[1.5cqw]">
              <b className="font-semibold">Finder</b>
              <span>File</span>
              <span>Edit</span>
              <span>View</span>
            </span>
            <span className="absolute left-1/2 top-0 h-[2.3cqw] w-[13cqw] -translate-x-1/2 rounded-b-[0.9cqw] bg-[#050505]" />
            <span>9:41</span>
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className="-mx-[2.5%] h-[1.7cqw] rounded-b-[1.6cqw] bg-gradient-to-b from-[#a4a7ab] to-[#55585c]"
      />

      <div className="absolute bottom-0 right-0 w-[20%] rounded-[3.6cqw] bg-[#050505] p-[0.75cqw] shadow-[0_2cqw_5cqw_rgba(0,0,0,.65)] ring-1 ring-[#fff]/35">
        <div className="relative overflow-hidden rounded-[2.9cqw]">
          <img
            src={preview(shade, design, "iphone")}
            alt={`${design} in ${shade.toLowerCase()} on an iPhone`}
            width={420}
            height={913}
            className="block h-auto w-full"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 pt-[1cqw] text-center text-[#fff]"
          >
            <span className="mx-auto block h-[1.5cqw] w-[5cqw] rounded-full bg-black" />
            <span className="mt-[2cqw] block text-[1.35cqw] font-medium">
              Monday 9 June
            </span>
            <span className="block text-[5.6cqw] font-medium leading-none tracking-[-0.04em]">
              9:41
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** All the wallpapers: a column for each shade, a row for each design. */
function Sheet({
  shade,
  design,
  onChoose,
}: {
  shade: number;
  design: number;
  onChoose: (shade: number, design: number) => void;
}) {
  const grid = useRef<HTMLDivElement>(null);

  // One tab stop; the arrow keys move around the sheet.
  function onKeyDown(e: React.KeyboardEvent) {
    const move = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    }[e.key];
    if (!move) return;
    e.preventDefault();
    const s = (shade + move[0] + shades.length) % shades.length;
    const d = (design + move[1] + designs.length) % designs.length;
    onChoose(s, d);
    const tile = grid.current?.children[d * shades.length + s];
    (tile as HTMLElement | undefined)?.focus();
  }

  return (
    <div
      ref={grid}
      role="radiogroup"
      aria-label="Wallpaper"
      onKeyDown={onKeyDown}
      className="mt-6 grid aspect-[1120/900] grid-cols-7 grid-rows-6 bg-[url(/wallpapers/deepglass/sheet.webp)] bg-[length:100%_100%]"
    >
      {designs.map((d, di) =>
        shades.map((s, si) => {
          const chosen = si === shade && di === design;
          return (
            <button
              key={`${s}-${d}`}
              type="button"
              role="radio"
              aria-checked={chosen}
              aria-label={`${d} in ${s.toLowerCase()}`}
              tabIndex={chosen ? 0 : -1}
              onClick={() => onChoose(si, di)}
              className={`outline-none ${
                chosen
                  ? "relative z-10 ring-[3px] ring-[#fff]"
                  : "hover:ring-2 hover:ring-inset hover:ring-[#fff]/70"
              } focus-visible:ring-[5px]`}
            />
          );
        })
      )}
    </div>
  );
}
