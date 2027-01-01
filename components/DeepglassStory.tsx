"use client";

/*
 * The opening of the shop, told by scrolling. Seven panes of live glass fill
 * the screen; each shade then floods it in turn; the last one shrinks away to
 * become a MacBook's screen, and an iPhone joins it.
 *
 * The stage is sticky inside a tall section, and one GSAP timeline is tied to
 * the scroll through it. The glass starts as pictures, and live glass fades
 * in over them where the browser can draw it. People who ask for reduced
 * motion get the seven panes as a still and no long scroll.
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { BuyDeepglass } from "@/components/BuyDeepglass";
import { CheckoutFailed } from "@/components/CheckoutFailed";
import { createGlass, type GlassState } from "@/components/live-glass";
import { deepglass, pane, preview, wallpaperCount } from "@/lib/shop";

gsap.registerPlugin(ScrollTrigger);

const { shades } = deepglass;
/** How much of the glass an opened pane takes. */
const OPEN = 0.58;
/** A MacBook screen's width over its height. */
const SCREEN = 3456 / 2234;

/** The right edge of each pane, from 0 to 1. */
function edgesFor(open: number | null) {
  const shut = (1 - OPEN) / (shades.length - 1);
  let edge = 0;
  return shades.map((_, i) => {
    edge += open === null ? 1 / shades.length : i === open ? OPEN : shut;
    return edge;
  });
}

const START = edgesFor(null);
const percent = (share: number) => `${share * 100}%`;
const clip = (left: number, right: number) =>
  `inset(0 ${percent(1 - right)} 0 ${percent(left)})`;
/** An array as GSAP wants it when tweening another array. */
const byIndex = (values: number[]) => Object.fromEntries(values.entries());
const calm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function DeepglassStory({
  onShade,
}: {
  onShade: (shade: number) => void;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const glassBox = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const phoneCanvas = useRef<HTMLCanvasElement>(null);
  const laptop = useRef<HTMLDivElement>(null);
  const pictures = useRef<(HTMLImageElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  /** What the glass shows, and where its panes stand before the tour. */
  const light = useRef<GlassState>({
    edges: [...START],
    lit: shades.map(() => 0),
    x: 0.15,
    y: 0.25,
    glow: 0,
    spread: 0,
  });
  const resting = useRef([...START]);
  /** The scroll's own idea of the panes: `on` hands them over to it. */
  const tour = useRef({ on: 0, edges: shades.map(() => 0) });

  const place = useRef(() => {
    const { edges } = light.current;
    const { on, edges: touring } = tour.current;
    shades.forEach((_, i) => {
      const last = i === shades.length - 1;
      edges[i] = last
        ? 1
        : gsap.utils.interpolate(resting.current[i], touring[i], on);
      const left = i ? edges[i - 1] : 0;
      const picture = pictures.current[i];
      const button = buttons.current[i];
      if (picture) picture.style.clipPath = clip(left, edges[i]);
      if (button) {
        button.style.left = percent(left);
        button.style.width = percent(edges[i] - left);
      }
    });
  });

  // Tapping a shade slides its pane open.
  useEffect(() => {
    const slide = gsap.to(resting.current, {
      ...byIndex(edgesFor(open)),
      duration: calm() ? 0 : 1.1,
      ease: "expo.out",
      onUpdate: place.current,
    });
    const glow = gsap.to(light.current.lit, {
      ...byIndex(shades.map((_, i) => (i === open ? 0.2 : 0))),
      duration: 1.1,
    });
    return () => {
      slide.kill();
      glow.kill();
    };
  }, [open]);

  // The scroll.
  useEffect(() => {
    const box = glassBox.current;
    const mac = laptop.current;
    if (!root.current || !box || !mac || calm()) return;

    // Crops the glass to the MacBook's screen, and shrinks both together.
    const shrink = { by: 0 };
    const fit = () => {
      const { by } = shrink;
      const width = box.clientWidth;
      const height = box.clientHeight;
      const cropWidth = Math.min(width, height * SCREEN);
      const start = cropWidth / mac.offsetWidth;
      const scale = start ** (1 - by);
      const crop = Math.min(by * 2.2, 1);
      const shift = (mac.offsetTop + mac.offsetHeight / 2 - height / 2) * crop;
      const x = ((width - cropWidth) / 2) * crop;
      const y = ((height - cropWidth / SCREEN) / 2) * crop;
      const radius = (mac.offsetWidth * 0.011 * start * crop).toFixed(1);
      box.style.clipPath = by
        ? `inset(${y}px ${x}px round ${radius}px)`
        : "none";
      box.style.transform = by
        ? `translateY(${shift}px) scale(${scale / start})`
        : "none";
      mac.style.transform = `scale(${scale})`;
      mac.style.opacity = String(gsap.utils.clamp(0, 1, (by - 0.28) * 6));
    };

    const context = gsap.context(() => {
      const story = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onRefresh: fit,
        },
      });
      const { current: panes } = tour;

      // The title leaves as the last shade floods the screen.
      story
        .to(".story-title", { yPercent: -45, autoAlpha: 0, duration: 0.7 }, 0.1)
        .to(".story-shades", { autoAlpha: 0, duration: 0.25 }, 0.1)
        .to(
          panes,
          { on: 1, duration: 1, ease: "power2.inOut", onUpdate: place.current },
          0.2
        )
        .to(light.current, { spread: 1, duration: 1 }, 0.2)
        .to(".story-scrim", { opacity: 0.4, duration: 1 }, 0.2)
        .fromTo(
          ".story-name",
          { yPercent: 60, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.35,
            ease: "power2.out",
            stagger: 1,
          },
          0.85
        )
        .to(
          ".story-name",
          {
            yPercent: -60,
            autoAlpha: 0,
            duration: 0.3,
            ease: "power2.in",
            stagger: 1,
          },
          1.55
        );
      // Then each shade pushes the one before it off to the right.
      for (let i = shades.length - 2; i >= 0; i--) {
        story.to(
          panes.edges,
          {
            [i]: 1,
            duration: 0.65,
            ease: "power2.inOut",
            onUpdate: place.current,
          },
          1.5 + (shades.length - 2 - i)
        );
      }

      // It was a MacBook's screen all along.
      const reveal = shades.length + 0.85;
      story
        .to(".story-scrim", { autoAlpha: 0, duration: 0.5 }, reveal - 0.1)
        .to(
          shrink,
          { by: 1, duration: 1.7, ease: "power2.inOut", onUpdate: fit },
          reveal
        )
        .fromTo(
          ".story-phone",
          { yPercent: 90, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" },
          reveal + 1.2
        )
        .fromTo(
          ".story-line",
          { y: 40, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out" },
          reveal + 1.3
        )
        .to({}, { duration: 0.5 });
    }, root);

    return () => context.revert();
  }, []);

  // The live glass.
  useEffect(() => {
    const stage = glassBox.current;
    const view = canvas.current;
    const phone = phoneCanvas.current;
    if (!stage || !view || !phone || calm()) return;
    const glass = createGlass(view, shades);
    if (!glass) return;
    const now = light.current;
    const mirror = phone.getContext("2d");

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
    const area = stage.parentElement!;
    const point = (e: PointerEvent) => {
      const box = stage.getBoundingClientRect();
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
      glass.draw(time, now);
      // The iPhone shows the middle of the same glass.
      if (mirror && phone.checkVisibility?.({ visibilityProperty: true })) {
        const width = (view.height * phone.width) / phone.height;
        mirror.drawImage(
          view,
          (view.width - width) / 2,
          0,
          width,
          view.height,
          0,
          0,
          phone.width,
          phone.height
        );
      }
    };

    // Draw only while the glass is on screen.
    const watch = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(draw);
      if (entry.isIntersecting) gsap.ticker.add(draw);
      wander.paused(!entry.isIntersecting);
    });
    const size = new ResizeObserver(glass.resize);
    watch.observe(area);
    size.observe(view);
    area.addEventListener("pointermove", point);
    area.addEventListener("pointerdown", point);
    area.addEventListener("pointerleave", letGo);
    area.addEventListener("pointercancel", letGo);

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
      phone.style.opacity = "0";
    };
    view.addEventListener("webglcontextlost", lost);

    return () => {
      lost();
      phone.style.opacity = "";
      wander.kill();
      size.disconnect();
      area.removeEventListener("pointermove", point);
      area.removeEventListener("pointerdown", point);
      area.removeEventListener("pointerleave", letGo);
      area.removeEventListener("pointercancel", letGo);
      view.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="deepglass"
      data-quiet
      className="relative h-[780svh] bg-black motion-reduce:h-screen"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div ref={glassBox} className="absolute inset-0">
          {shades.map((shade, i) => (
            <img
              key={shade}
              ref={el => {
                pictures.current[i] = el;
              }}
              src={pane(shade)}
              alt=""
              style={{ clipPath: clip(i ? START[i - 1] : 0, START[i]) }}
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
            className="story-scrim absolute inset-0 bg-[linear-gradient(to_top,#000,rgb(0_0_0/.6)_32%,transparent_68%,transparent_82%,rgb(0_0_0/.5))]"
          />
        </div>

        {/* The names, in the order the shades arrive. */}
        <div aria-hidden className="motion-reduce:hidden">
          {[...shades].reverse().map(shade => (
            <p
              key={shade}
              style={{
                fontSize: `min(${Math.round(160 / shade.length)}vw, 62svh)`,
              }}
              className="story-name pointer-events-none invisible absolute inset-x-0 bottom-[calc(100vh-100svh+4svh)] px-4 font-medium leading-[0.95] tracking-[-0.07em] text-[#fff] sm:px-6"
            >
              {shade}
            </p>
          ))}
        </div>

        {/* The MacBook: a frame around the glass. */}
        <div
          ref={laptop}
          aria-hidden
          className="@container pointer-events-none absolute inset-0 m-auto aspect-[3456/2234] w-[min(84vw,52svh)] landscape:w-[min(84vw,80svh,60rem)] portrait:bottom-[6svh] landscape:top-[14svh] opacity-0 motion-reduce:hidden"
        >
          <div className="absolute -inset-[1.5cqw] rounded-[2.5cqw] border-[1.55cqw] border-[#050505] ring-1 ring-[#fff]/25" />
          <div className="absolute inset-x-0 top-0 flex h-[2.8cqw] items-center justify-between px-[1.6cqw] text-[1.3cqw] text-[#fff]">
            <span className="flex gap-[1.5cqw]">
              <b className="font-semibold">Finder</b>
              <span>File</span>
              <span>Edit</span>
              <span>View</span>
            </span>
            <span className="absolute left-1/2 top-0 -ml-[6cqw] h-[2.1cqw] w-[12cqw] rounded-b-[0.8cqw] bg-[#050505]" />
            <span>9:41</span>
          </div>
          <div className="absolute -inset-x-[5cqw] top-[calc(100%+1.5cqw)] h-[1.6cqw] rounded-b-[1.5cqw] bg-gradient-to-b from-[#a4a7ab] to-[#55585c]" />
        </div>

        {/* The iPhone, over the MacBook's corner. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 m-auto aspect-[3456/2234] w-[min(84vw,52svh)] landscape:w-[min(84vw,80svh,60rem)] portrait:bottom-[6svh] landscape:top-[14svh] motion-reduce:hidden"
        >
          <div className="story-phone @container invisible absolute -right-[2%] top-[34%] w-[50%] landscape:top-auto landscape:-bottom-[16%] rounded-[14%/6.6%] bg-[#050505] p-[1%] shadow-[0_20px_60px_rgba(0,0,0,.7)] ring-1 ring-[#fff]/40 landscape:-right-[7%] landscape:w-[22%]">
            <div className="relative aspect-[1320/2868] overflow-hidden rounded-[13%/6%]">
              <img
                src={preview(shades[0], "Broad Glass", "iphone")}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <canvas
                ref={phoneCanvas}
                width={360}
                height={782}
                className="absolute inset-0 h-full w-full"
              />
              <div className="absolute inset-x-0 top-[4cqw] text-center text-[#fff]">
                <span className="mx-auto block h-[7.5cqw] w-[27cqw] rounded-full bg-black" />
                <span className="mt-[10cqw] block text-[7cqw] font-medium">
                  Monday 9 June
                </span>
                <span className="block text-[29cqw] font-medium leading-none tracking-[-0.04em]">
                  9:41
                </span>
              </div>
            </div>
          </div>
        </div>
        <p className="story-line invisible absolute inset-x-0 top-[10svh] mx-auto max-w-[18ch] text-balance text-center text-[clamp(2.3rem,5.4vw,5rem)] portrait:px-12 landscape:text-[min(5.4vw,8.5svh,5rem)] font-medium leading-[1.02] tracking-[-0.045em] text-[#fff] motion-reduce:hidden">
          Your MacBook and iPhone, in the same light
        </p>

        <div
          role="group"
          aria-label="Shades"
          className="story-shades absolute inset-x-0 top-0 h-svh"
        >
          {shades.map((shade, i) => (
            <button
              key={shade}
              ref={el => {
                buttons.current[i] = el;
              }}
              type="button"
              aria-pressed={open === i}
              aria-label={shade}
              onClick={() => {
                setOpen(open === i ? null : i);
                onShade(i);
              }}
              style={{
                left: percent(i ? START[i - 1] : 0),
                width: percent(1 / shades.length),
              }}
              className="group absolute inset-y-0 flex items-end justify-center pb-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#fff]"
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

        <div className="story-title pointer-events-none absolute inset-x-0 top-0 flex h-svh flex-col justify-end px-5 pb-16 sm:px-8">
          <h1
            id="deepglass"
            className="-ml-[0.05em] text-[clamp(4.6rem,20.5vw,26rem)] font-medium leading-[0.9] tracking-[-0.07em] text-[#fff]"
          >
            {deepglass.name}
          </h1>
          <div className="mt-4 flex flex-col gap-5 sm:mt-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[25rem] text-[16px] leading-relaxed text-[#fff]/85 sm:text-[20px]">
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
      </div>
    </section>
  );
}
