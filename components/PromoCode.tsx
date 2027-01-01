"use client";

import { useEffect, useId, useState } from "react";

/**
 * The promo code box under a Buy button, posted with its form. The newsletter
 * email links here with ?code=, which opens it already filled in.
 */
export function PromoCode({ hidden = false }: { hidden?: boolean }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [refused, setRefused] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const given = params.get("code");
    if (given) {
      setCode(given);
      setOpen(true);
    }
    setRefused(params.get("checkout") === "code");
  }, []);

  // The small Buy button has no room for the box, but still passes a code on.
  if (hidden) return <input type="hidden" name="code" value={code} />;

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-1 w-full py-2 text-[14px] text-[#fff]/85 underline underline-offset-2 hover:text-[#fff]"
      >
        Have a promo code?
      </button>
    );
  }

  return (
    <div className="mt-3">
      <label htmlFor={id} className="sr-only">
        Promo code
      </label>
      <input
        id={id}
        name="code"
        value={code}
        onChange={e => setCode(e.target.value)}
        placeholder="Promo code"
        autoFocus={!code}
        autoCapitalize="characters"
        autoComplete="off"
        spellCheck={false}
        aria-describedby={refused ? `${id}-refused` : undefined}
        className="w-full rounded-full border border-[#fff]/40 bg-black/50 px-6 py-3 text-center text-[16px] uppercase text-[#fff] outline-none placeholder:normal-case placeholder:text-[#fff]/60 focus:border-[#fff]"
      />
      {refused && (
        <p
          id={`${id}-refused`}
          role="alert"
          className="mt-2 text-center text-[14px] text-red-300"
        >
          That code isn&apos;t valid, or it&apos;s been used.
        </p>
      )}
    </div>
  );
}
