"use client";

import { useState } from "react";
import { preview, type Pack } from "@/lib/shop";

const DEVICES = [
  { id: "macbook", label: "MacBook" },
  { id: "iphone", label: "iPhone" },
] as const;

/** The images on a pack's page: one large, with every wallpaper to pick from. */
export function PackGallery({ pack }: { pack: Pack }) {
  const [name, setName] = useState(pack.wallpapers[0]);
  const [device, setDevice] = useState<"macbook" | "iphone">("macbook");

  return (
    <div>
      <div className="relative aspect-[3456/2234] overflow-hidden rounded-xl border border-white/15 bg-white/[0.03]">
        <img
          src={preview(pack, name, device)}
          alt={`${name}, ${device === "macbook" ? "MacBook" : "iPhone"} version`}
          className={
            device === "macbook"
              ? "absolute inset-0 h-full w-full object-cover"
              : "absolute left-1/2 top-[4%] h-[92%] w-auto max-w-none -translate-x-1/2 rounded-[14%/6.5%] border-[3px] border-black ring-1 ring-white/25"
          }
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-[14.5px] text-white">
          {name}
        </p>
        <div
          role="group"
          aria-label="Preview size"
          className="flex rounded-full border border-white/20 p-0.5"
        >
          {DEVICES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={device === id}
              onClick={() => setDevice(id)}
              className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                device === id
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <ul role="list" className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
        {pack.wallpapers.map(w => (
          <li key={w}>
            <button
              type="button"
              aria-pressed={w === name}
              aria-label={`Show ${w}`}
              onClick={() => setName(w)}
              className={`block w-full overflow-hidden rounded-md border transition ${
                w === name
                  ? "border-white ring-1 ring-white"
                  : "border-white/10 opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={preview(pack, w, "macbook")}
                alt=""
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
