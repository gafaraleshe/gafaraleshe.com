"use client";

import { useEffect, useState } from "react";

/** Shown when /api/checkout sends someone back with ?checkout=failed. */
export function CheckoutFailed() {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setFailed(params.get("checkout") === "failed");
  }, []);
  if (!failed) return null;
  return (
    <p role="alert" className="mt-3 font-mono text-[12px] text-red-400">
      Checkout didn&apos;t open and you haven&apos;t been charged. Please try
      again.
    </p>
  );
}
