import { deepglass } from "@/lib/shop";

export function BuyDeepglass({ className = "" }: { className?: string }) {
  return (
    <form action="/api/checkout" method="post" className={className}>
      <input type="hidden" name="pack" value={deepglass.slug} />
      <button
        type="submit"
        className="w-full rounded-full bg-[#fff] px-7 py-3.5 text-[16px] font-medium text-black transition-opacity hover:opacity-85"
      >
        Buy all {deepglass.shades.length} shades for {deepglass.price}
      </button>
    </form>
  );
}
