"use client";

/*
 * The seven panes of glass at the top of the shop. Every design is the same
 * picture in every shade, so the panes line up into one sheet; choosing a
 * shade slides its pane open. The pictures come first, then live glass fades
 * in over them: light drifts behind the ribs and gathers under the pointer.
 * People who ask for reduced motion keep the pictures.
 */

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { BuyDeepglass } from "@/components/BuyDeepglass";
import { CheckoutFailed } from "@/components/CheckoutFailed";
import { createGlass, type GlassState } from "@/components/live-glass";
import { deepglass, pane, wallpaperCount } from "@/lib/shop";

const { shades } = deepglass;
/** How much of the glass an open pane takes. */
const OPEN = 0.58;

/** Where the panes meet, from 0 to 1, both outer edges included. */
function seams(open: number | null) {
  const shut = (1 - OPEN) / (shades.length - 1);
  const edges = [0];
  shades.forEach((_, i) => {
    const width = open === null ? 1 / shades.length : i === open ? OPEN : shut;
    edges.push(edges[i] + width);
  });
  return edges;
}

const START = seams(null);
const percent = (share: number) => `${share * 100}%`;
const clip = (left: number, right: number) =>
  `inset(0 ${percent(1 - right)} 0 ${percent(left)})`;
/** An array as GSAP wants it when tweening another array. */
const byIndex = (values: number[]) => Object.fromEntries(values.entries());
const calm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function GlassHero({
  open,
  onChoose,
}: {
  open: number | null;
  onChoose: (shade: number) => void;
}) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pictures = useRef<(HTMLImageElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const state = useRef<GlassState>({
    edges: START.slice(1),
    lit: shades.map(() => 0),
    x: 0.15,
    y: 0.25,
    glow: 0,
    scroll: 0,
  });

  // Slide the panes. The pictures, buttons and live glass share the edges.
  useEffect(() => {
    const { edges, lit } = state.current;
    const place = () =>
      shades.forEach((_, i) => {
        const left = i ? edges[i - 1] : 0;
        const picture = pictures.current[i];
        const button = buttons.current[i];
        if (picture) picture.style.clipPath = clip(left, edges[i]);
        if (button) {
          button.style.left = percent(left);
          button.style.width = percent(edges[i] - left);
        }
      });
    const slide = gsap.to(edges, {
      ...byIndex(seams(open).slice(1)),
      duration: calm() ? 0 : 1.1,
      ease: "expo.out",
      onUpdate: place,
    });
    const light = gsap.to(lit, {
      ...byIndex(shades.map((_, i) => (i === open ? 0.2 : 0))),
      duration: 1.1,
    });
    return () => {
      slide.kill();
      light.kill();
    };
  }, [open]);

  // The live glass.
  useEffect(() => {
    const hero = section.current;
    const view = canvas.current;
    if (!hero || !view || calm()) return;
    const glass = createGlass(view, shades);
    if (!glass) return;
    const now = state.current;

    // A light wanders by itself, and hands over to the pointer while there
    // is one.
    const roam = { x: 0.15, y: 0.25 };
    const finger = { x: 0.5, y: 0.3, held: 0 };
    const wander = gsap
      .timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut" } })
      .to(roam, { x: 0.85, duration: 9 }, 0)
      .to(roam, { y: 0.5, duration: 4.5, repeat: 1, yoyo: true }, 0);
    const moveX = gsap.quickTo(finger, "x", { duration: 0.6, ease: "power3" });
    const moveY = gsap.quickTo(finger, "y", { duration: 0.6, ease: "power3" });
    const hold = gsap.quickTo(finger, "held", { duration: 0.9 });
    const point = (e: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      moveX((e.clientX - box.left) / box.width);
      moveY((e.clientY - box.top) / box.height);
      hold(1);
    };
    const letGo = () => hold(0);

    const draw = (time: number) => {
      const { x, y, held } = finger;
      now.x = gsap.utils.interpolate(roam.x, x, held);
      now.y = gsap.utils.interpolate(roam.y, y, held);
      now.glow = 0.6 + 0.4 * held;
      now.scroll = Math.max(
        0,
        -hero.getBoundingClientRect().top / hero.clientHeight
      );
      glass.draw(time, now);
    };

    // Draw only while the glass is on screen.
    const watch = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(draw);
      if (entry.isIntersecting) gsap.ticker.add(draw);
      wander.paused(!entry.isIntersecting);
    });
    const size = new ResizeObserver(glass.resize);
    watch.observe(hero);
    size.observe(view);
    hero.addEventListener("pointermove", point);
    hero.addEventListener("pointerdown", point);
    hero.addEventListener("pointerleave", letGo);
    hero.addEventListener("pointercancel", letGo);

    // Come alive: the glass fades in as a light runs across the shades.
    const entrance = gsap.timeline().to(view, { opacity: 1, duration: 1.2 });
    now.lit.forEach((_, i) =>
      entrance.to(
        now.lit,
        {
          [i]: 0.35,
          duration: 0.45,
          repeat: 1,
          yoyo: true,
          ease: "sine.inOut",
        },
        0.4 + i * 0.12
      )
    );
    // If the browser takes the graphics away, the pictures are underneath.
    const lost = () => {
      gsap.ticker.remove(draw);
      watch.disconnect();
      entrance.kill();
      view.style.opacity = "0";
    };
    view.addEventListener("webglcontextlost", lost);

    return () => {
      lost();
      wander.kill();
      size.disconnect();
      hero.removeEventListener("pointermove", point);
      hero.removeEventListener("pointerdown", point);
      hero.removeEventListener("pointerleave", letGo);
      hero.removeEventListener("pointercancel", letGo);
      view.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return (
    <section
      ref={section}
      aria-labelledby="deepglass"
      className="relative h-[calc(100svh-120px)] max-h-[820px] min-h-[560px] overflow-hidden bg-black"
    >
      {shades.map((shade, i) => (
        <img
          key={shade}
          ref={el => {
            pictures.current[i] = el;
          }}
          src={pane(shade)}
          alt=""
          style={{ clipPath: clip(START[i], START[i + 1]) }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ))}
      <canvas
        ref={canvas}
        aria-hidden
        className="absolute inset-0 h-full w-full opacity-0"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-black via-black/60 to-transparent"
      />
      <div role="group" aria-label="Shades">
        {shades.map((shade, i) => (
          <button
            key={shade}
            ref={el => {
              buttons.current[i] = el;
            }}
            type="button"
            aria-pressed={open === i}
            aria-label={shade}
            onClick={() => onChoose(i)}
            style={{
              left: percent(START[i]),
              width: percent(START[i + 1] - START[i]),
            }}
            className="group absolute inset-y-0 flex items-end justify-center pb-4 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#fff]"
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
              {shade}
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
