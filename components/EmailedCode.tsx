"use client";

import { useEffect, useState } from "react";

/**
 * Passes on the code from a link like /shop?code=…, which the newsletter
 * email uses. Everyone else types theirs on Stripe's page.
 */
export function EmailedCode() {
  const [code, setCode] = useState("");
  useEffect(() => {
    setCode(new URLSearchParams(window.location.search).get("code") ?? "");
  }, []);
  return <input type="hidden" name="code" value={code} />;
}
