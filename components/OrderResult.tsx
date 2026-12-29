"use client";

import { useEffect, useState } from "react";
import { SimplePage } from "@/components/SimplePage";
import { EMAIL } from "@/lib/cv";

/** The thank-you page: looks the order up, then offers the download. */
export function OrderResult() {
  const [id, setId] = useState("");
  const [status, setStatus] = useState("loading");
  const [pack, setPack] = useState("Your pack");

  useEffect(() => {
    const sessionId =
      new URLSearchParams(window.location.search).get("session_id") ?? "";
    setId(sessionId);
    if (!sessionId) return setStatus("invalid");
    fetch(`/api/order?session_id=${encodeURIComponent(sessionId)}`)
      .then(res => res.json())
      .then(data => {
        if (data.pack) setPack(String(data.pack));
        setStatus(String(data.status));
      })
      .catch(() => setStatus("error"));
  }, []);

  if (status === "loading") {
    return <SimplePage title="Thank you" intro="Finding your order…" />;
  }

  if (status === "paid") {
    return (
      <SimplePage
        title="Thank you"
        intro={`${pack} is ready. I've also emailed you the link from ${EMAIL}, so you can download it again later.`}
      >
        <a
          href={`/api/download?session_id=${encodeURIComponent(id)}`}
          className="mt-8 inline-block rounded-md bg-white px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-wide text-black transition-opacity hover:opacity-85"
        >
          Download the pack
        </a>
      </SimplePage>
    );
  }

  return (
    <SimplePage
      title={status === "pending" ? "Almost there" : "No order here"}
      intro={
        status === "pending"
          ? "Your payment is still going through. Your download link will be emailed as soon as it clears."
          : status === "refunded"
            ? "This order was refunded, so its download has closed."
            : `I couldn't find a paid order for this page. If you've just bought the pack, check your inbox or email ${EMAIL}.`
      }
    />
  );
}
