"use client";

/*
 * The newsletter offer. It opens once per visitor, after a few seconds and
 * at a pause, so it never cuts in on someone browsing. Closing it keeps it
 * away for a month; signing up retires it for good (lib/newsletter.ts). The
 * code goes by email, so the address has to be real.
 */

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { shouldPrompt, snooze, subscribe } from "@/lib/newsletter";

const DELAY_MS = 8000;
/** How long someone must have stopped scrolling, tapping or typing. */
const PAUSE_MS = 5000;

/** Never interrupt someone collecting an order or signing in. */
const QUIET = ["/shop/thanks", "/account", "/sign-in", "/sign-up"];

/** Whether someone is partway through a section that scrolling plays. */
const midStory = () =>
  window.scrollY > 0 &&
  [...document.querySelectorAll("[data-quiet]")].some(section => {
    const { top, bottom } = section.getBoundingClientRect();
    const middle = window.innerHeight / 2;
    return top < middle && bottom > middle;
  });

export function NewsletterPopup() {
  const pathname = usePathname();
  const quiet = QUIET.some(path => pathname.startsWith(path));
  const dialog = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "sent" | "joined" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const done = status === "sent" || status === "joined";

  useEffect(() => {
    if (quiet || !shouldPrompt()) return;
    let lastInput = 0;
    const show = () => {
      const wait = midStory()
        ? PAUSE_MS
        : lastInput + PAUSE_MS - performance.now();
      if (wait > 0) {
        timer = window.setTimeout(show, wait);
        return;
      }
      stop();
      // Someone may have signed up in the page's own form meanwhile, or be
      // typing in it now.
      const typing = document.activeElement?.matches("input, textarea");
      if (shouldPrompt() && !typing) dialog.current?.showModal();
    };
    let timer = window.setTimeout(show, DELAY_MS);
    const onInput = () => {
      lastInput = performance.now();
    };
    const inputs = ["pointerdown", "keydown", "scroll"] as const;
    inputs.forEach(type =>
      window.addEventListener(type, onInput, { passive: true })
    );
    function stop() {
      window.clearTimeout(timer);
      inputs.forEach(type => window.removeEventListener(type, onInput));
    }
    return stop;
  }, [quiet]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const result = await subscribe(email);
    if (result.ok) {
      setStatus(result.discount ? "sent" : "joined");
    } else {
      setStatus("error");
      setMessage(result.error);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="offer-title"
      // Runs for Escape and the backdrop as well as the buttons.
      onClose={() => !done && snooze()}
      onClick={e => e.target === e.currentTarget && dialog.current?.close()}
      className="m-auto w-[calc(100%-2rem)] max-w-[400px] overflow-hidden rounded-xl border border-white/15 bg-[#0c0c0c] p-0 text-[#fff] backdrop:bg-black/70"
    >
      <div className="relative">
        <img
          src="/wallpapers/deepglass/panes.webp"
          alt=""
          className="h-32 w-full object-cover"
        />
        <button
          type="button"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
          className="absolute right-2.5 top-2.5 grid size-9 place-items-center rounded-full bg-black/60 transition-colors hover:bg-black"
        >
          <X aria-hidden className="size-4" />
        </button>
      </div>

      <div className="p-6">
        <h2
          id="offer-title"
          className="text-[24px] font-medium leading-tight tracking-[-0.02em]"
        >
          {status === "sent"
            ? "Check your inbox"
            : status === "joined"
              ? "You're on the list"
              : "20% off Deepglass"}
        </h2>
        <p
          aria-live="polite"
          className="mt-2 text-[15px] leading-relaxed text-[#fff]/70"
        >
          {status === "sent"
            ? "Your code is on its way. Enter it at checkout. If you can't see it, look in spam."
            : status === "joined"
              ? "I couldn't email your code just now. Write to contact@gafaraleshe.com and I'll send it over."
              : "Join the newsletter and I'll email you a code. You'll hear from me when new wallpapers drop."}
        </p>

        {done ? (
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="mt-5 w-full rounded-lg bg-[#fff] px-5 py-3 text-[15px] font-medium text-black transition-opacity hover:opacity-85"
          >
            Done
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-2.5">
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              aria-label="Email address"
              className="w-full rounded-lg border border-[#fff]/20 bg-[#fff]/5 px-4 py-3 text-[16px] outline-none placeholder:text-[#fff]/45 focus:border-[#fff]/60"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-lg bg-[#fff] px-5 py-3 text-[15px] font-medium text-black transition-opacity hover:opacity-85 disabled:opacity-60"
            >
              {status === "loading" ? "Sending…" : "Email me the code"}
            </button>
            {status === "error" && (
              <p role="alert" className="text-[14px] text-red-400">
                {message}
              </p>
            )}
            <p className="pt-1 text-[13px] text-[#fff]/60">
              Unsubscribe any time.
            </p>
          </form>
        )}
      </div>
    </dialog>
  );
}
