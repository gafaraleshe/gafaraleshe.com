import { PromoCode } from "@/components/PromoCode";
import { deepglass } from "@/lib/shop";

export function BuyDeepglass({
  className = "",
  compact = false,
}: {
  className?: string;
  /** The small button in the bar that follows the page. */
  compact?: boolean;
}) {
  return (
    <form action="/api/checkout" method="post" className={className}>
      <input type="hidden" name="pack" value={deepglass.slug} />
      <button
        type="submit"
        className={`w-full rounded-full bg-[#fff] font-medium text-black transition-opacity hover:opacity-85 ${
          compact ? "px-5 py-2 text-[14px]" : "px-7 py-3.5 text-[16px]"
        }`}
      >
        {compact
          ? `Buy for ${deepglass.price}`
          : `Buy all ${deepglass.shades.length} shades for ${deepglass.price}`}
      </button>
      <PromoCode hidden={compact} />
    </form>
  );
}
