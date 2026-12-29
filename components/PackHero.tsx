import { preview, type Pack } from "@/lib/shop";

/** A pack's lead wallpaper on a MacBook with an iPhone over the corner. */
export function PackHero({
  pack,
  className = "",
  lazy = false,
}: {
  pack: Pack;
  className?: string;
  lazy?: boolean;
}) {
  const hero = pack.wallpapers[0];
  const loading = lazy ? "lazy" : undefined;
  return (
    <div className={`relative pb-10 pr-6 sm:pb-12 sm:pr-10 ${className}`}>
      <img
        src={preview(pack, hero, "macbook")}
        alt={`${hero} on a MacBook`}
        width={1300}
        height={840}
        loading={loading}
        className="h-auto w-full rounded-xl border border-white/15"
      />
      <img
        src={preview(pack, hero, "iphone")}
        alt={`${hero} on an iPhone`}
        width={420}
        height={913}
        loading={loading}
        className="absolute bottom-0 right-0 h-auto w-[21%] rounded-[14px] border-[3px] border-black shadow-[0_20px_50px_rgba(0,0,0,.7)] ring-1 ring-white/25 sm:rounded-[20px]"
      />
    </div>
  );
}
