"use client";

/*
 * The top of the shop. Every design is the same picture in every shade, so
 * the seven panes line up into one sheet of glass; choosing a shade slides
 * its pane open. Below, a MacBook and an iPhone wear whichever wallpaper is
 * picked from the sheet of all of them.
 */

import { useRef, useState } from "react";
import { BuyDeepglass } from "@/components/BuyDeepglass";
import { CheckoutFailed } from "@/components/CheckoutFailed";
import { deepglass, pane, preview, wallpaperCount } from "@/lib/shop";

const { shades, designs } = deepglass;
/** How much of the glass an open pane takes, in percent. */
const OPEN = 58;

/** Each pane's left edge and width, in percent. */
function layout(open: number | null) {
  let left = 0;
  return shades.map((_, i) => {
    const width =
      open === null
        ? 100 / shades.length
        : i === open
          ? OPEN
          : (100 - OPEN) / (shades.length - 1);
    const edges = { left, width };
    left += width;
    return edges;
  });
}

export function DeepglassShowcase() {
  const [open, setOpen] = useState<number | null>(null);
  const [shade, setShade] = useState(0);
  const [design, setDesign] = useState(1);

  function choosePane(i: number) {
    setOpen(open === i ? null : i);
    setShade(i);
  }

  function chooseTile(s: number, d: number) {
    setShade(s);
    setDesign(d);
    // Keep an opened pane in step with the devices.
    if (open !== null) setOpen(s);
  }

  return (
    <>
      <Glass open={open} onChoose={choosePane} />
      <section
        aria-labelledby="try"
        className="mx-auto mt-16 grid max-w-[76rem] items-center gap-x-14 gap-y-10 px-5 sm:mt-24 sm:px-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
      >
        <Devices shade={shades[shade]} design={designs[design]} />
        <div>
          <h2
            id="try"
            className="text-[28px] font-medium leading-tight tracking-[-0.03em] text-white sm:text-[34px]"
          >
            Try them on
          </h2>
          <p className="mt-2 text-[16px] leading-relaxed text-white/70">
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

function Glass({
  open,
  onChoose,
}: {
  open: number | null;
  onChoose: (shade: number) => void;
}) {
  const panes = layout(open);
  const slide =
    "duration-700 ease-[cubic-bezier(.22,.8,.2,1)] motion-reduce:transition-none";
  return (
    <section
      aria-labelledby="deepglass"
      className="relative h-[calc(100svh-120px)] max-h-[820px] min-h-[560px] overflow-hidden bg-black"
    >
      {panes.map(({ left, width }, i) => (
        <img
          key={shades[i]}
          src={pane(shades[i])}
          alt=""
          style={{ clipPath: `inset(0 ${100 - left - width}% 0 ${left}%)` }}
          className={`absolute inset-0 h-full w-full object-cover transition-[clip-path] ${slide}`}
        />
      ))}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-black via-black/60 to-transparent"
      />
      <div role="group" aria-label="Shades">
        {panes.map(({ left, width }, i) => (
          <button
            key={shades[i]}
            type="button"
            aria-pressed={open === i}
            aria-label={shades[i]}
            onClick={() => onChoose(i)}
            style={{ left: `${left}%`, width: `${width}%` }}
            className={`group absolute inset-y-0 flex items-end justify-center pb-4 outline-none transition-[left,width] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#fff] ${slide}`}
          >
            <span
              className={`text-[11.5px] transition-opacity sm:text-[15px] ${
                open === i
                  ? "text-[#fff]"
                  : open === null
                    ? "text-[#fff]/80 group-hover:text-[#fff]"
                    : "text-[#fff]/70 opacity-0 group-hover:text-[#fff] sm:opacity-100"
              }`}
            >
              {shades[i]}
            </span>
          </button>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-14 mx-auto max-w-[76rem] px-5 sm:bottom-16 sm:px-8">
        <h1
          id="deepglass"
          className="-ml-[0.05em] text-[clamp(4rem,14.5vw,11.5rem)] font-medium leading-[0.95] tracking-[-0.065em] text-[#fff]"
        >
          {deepglass.name}
        </h1>
        <div className="mt-4 flex flex-col gap-5 sm:mt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-[25rem] text-[16px] leading-relaxed text-[#fff]/85 sm:text-[18px]">
            Light moving behind ribbed glass. {wallpaperCount} wallpapers for
            your MacBook and iPhone.
          </p>
          <div className="pointer-events-auto shrink-0 sm:text-center">
            <BuyDeepglass />
            <CheckoutFailed />
            <p className="mt-2.5 text-center text-[13px] text-[#fff]/75">
              All sales are final.{" "}
              <a
                href="#terms"
                className="underline underline-offset-2 hover:text-[#fff]"
              >
                Read the terms
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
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
