"use client";

/*
 * The close of the shop: six seven, one sentence that lights up word by word, then seven
 * panes of glass rising behind the price.
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Fragment, useEffect, useRef } from "react";
import { BuyDeepglass } from "@/components/BuyDeepglass";
import { SixSeven } from "@/components/SixSeven";
import { deepglass, pane } from "@/lib/shop";

gsap.registerPlugin(ScrollTrigger);

const { shades, price } = deepglass;
const PROMISE =
  "Sized for your MacBook and your iPhone. Pay once, download straight away, keep them for good.";

export function Finale() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".word", {
        opacity: 0.14,
        stagger: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: ".promise",
          start: "top 75%",
          end: "bottom 45%",
          scrub: 0.4,
        },
      });
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: ".price-stage",
            start: "top 95%",
            end: "bottom bottom",
            scrub: 0.6,
          },
        })
        .from(".rising-pane", { yPercent: 101, duration: 1, stagger: 0.14 })
        .from(".price", { yPercent: 70, autoAlpha: 0, duration: 0.8 }, 1)
        .from(".price-buy", { y: 40, autoAlpha: 0, duration: 0.5 }, 1.4)
        .to({}, { duration: 0.3 });
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="mt-24 bg-black sm:mt-36">
      <SixSeven />
      <p className="promise mx-auto max-w-[76rem] px-5 pb-[12svh] pt-[10svh] text-[clamp(2.6rem,7.6vw,7rem)] font-medium leading-[1.02] tracking-[-0.05em] text-[#fff] sm:px-8">
        {PROMISE.split(" ").map((word, i) => (
          <Fragment key={i}>
            <span className="word">{word}</span>{" "}
          </Fragment>
        ))}
      </p>

      <section
        aria-labelledby="price"
        data-quiet
        className="price-stage relative h-[230svh] bg-black motion-reduce:h-screen"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          {shades.map((shade, i) => (
            <div
              key={shade}
              aria-hidden
              style={{
                left: `${(i * 100) / shades.length}%`,
                width: `${100 / shades.length}%`,
              }}
              className="absolute inset-y-0 overflow-hidden"
            >
              {/* Each pane shows its own slice of the one picture. */}
              <div className="rising-pane h-full w-full overflow-hidden">
                <img
                  src={pane(shade)}
                  alt=""
                  loading="lazy"
                  style={{ marginLeft: `${-i * 100}%` }}
                  className="h-full w-screen max-w-none object-cover"
                />
              </div>
            </div>
          ))}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10"
          />
          <div className="absolute inset-x-0 top-0 flex h-svh flex-col items-center justify-end pb-[7svh] text-center text-[#fff]">
            <h2
              id="price"
              className="price text-[min(62vw,68svh)] font-medium leading-[0.8] tracking-[-0.08em]"
            >
              {price}
            </h2>
            <div className="price-buy mt-[6svh] w-full px-5 sm:w-auto">
              <BuyDeepglass />
              <p className="mt-3 text-[14px] text-[#fff]/80">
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
    </div>
  );
}
