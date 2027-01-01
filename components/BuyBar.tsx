"use client";

import { useEffect, useState } from "react";
import { BuyDeepglass } from "@/components/BuyDeepglass";
import { deepglass } from "@/lib/shop";

/** Keeps Buy in reach once the opening screen has scrolled away. */
export function BuyBar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight * 0.7);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-4 bg-black/70 px-5 py-2.5 backdrop-blur-xl transition-transform duration-500 ease-out motion-reduce:transition-none sm:px-8 ${
        shown ? "" : "-translate-y-full"
      }`}
    >
      <p className="text-[17px] font-medium tracking-[-0.02em] text-[#fff]">
        {deepglass.name}
      </p>
      <BuyDeepglass compact />
    </div>
  );
}
