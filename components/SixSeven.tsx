"use client";

/*
 * Six designs, seven shades: so, six seven. The numbers go up and down in
 * turn, like the hands in the meme, and a tap sends them wild.
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { deepglass } from "@/lib/shop";

gsap.registerPlugin(ScrollTrigger);

const SIDES = [
  { number: deepglass.designs.length, label: "designs", glass: "0% 0%" },
  { number: deepglass.shades.length, label: "shades", glass: "92% 0%" },
];

export function SixSeven() {
  const root = useRef<HTMLButtonElement>(null);
  const weigh = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const swing = { duration: 0.42, ease: "sine.inOut" };
      const bob = gsap
        .timeline({ repeat: -1, yoyo: true, paused: true })
        .fromTo(
          ".side-0 .hand",
          { yPercent: 13, rotation: 3 },
          { yPercent: -13, rotation: -5, ...swing },
          0
        )
        .fromTo(
          ".side-1 .hand",
          { yPercent: -13, rotation: 5 },
          { yPercent: 13, rotation: -3, ...swing },
          0
        );
      weigh.current = bob;
      ScrollTrigger.create({
        trigger: root.current,
        onToggle: ({ isActive }) => void bob.paused(!isActive),
      });

      // They swing in from either side of the screen.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top 85%",
            end: "top 10%",
            scrub: 0.5,
          },
          defaults: { ease: "power3.out" },
        })
        .from(".side-0", { xPercent: -130, rotation: -30 }, 0)
        .from(".side-1", { xPercent: 130, rotation: 30 }, 0);
    });
    return () => {
      weigh.current = null;
      media.revert();
    };
  }, []);

  function goWild() {
    const bob = weigh.current;
    if (!bob) return;
    gsap
      .timeline({ overwrite: true })
      .to(bob, { timeScale: 3, duration: 0.2, overwrite: true })
      .to(bob, { timeScale: 1, duration: 1.2 }, 1.4);
  }

  return (
    <button
      ref={root}
      type="button"
      onClick={goWild}
      data-quiet
      aria-label="Six designs, seven shades"
      className="flex h-[92svh] w-full items-center justify-center gap-[3vw] overflow-hidden bg-black pt-14 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#fff]"
    >
      {SIDES.map(({ number, label, glass }, i) => (
        <span key={label} aria-hidden className={`side-${i} block`}>
          <span className="hand flex flex-col items-center">
            <span
              style={{ backgroundPosition: glass }}
              className="bg-[url(/wallpapers/deepglass/panes.webp)] bg-[length:auto_125%] bg-clip-text bg-no-repeat px-[0.05em] text-[min(62vw,60svh)] font-bold leading-[0.86] tracking-[-0.06em] text-transparent landscape:text-[min(40vw,46svh)]"
            >
              {number}
            </span>
            <span
              className={`-mt-[0.1em] text-[min(25vw,15svh)] leading-none ${i ? "" : "-scale-x-100"}`}
            >
              🫴
            </span>
            <span className="mt-[2svh] text-[clamp(1.5rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.04em] text-[#fff]">
              {label}
            </span>
          </span>
        </span>
      ))}
    </button>
  );
}
