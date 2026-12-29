import { preview, type Pack } from "@/lib/shop";

/** A pack in the shop grid. The whole card opens its page. */
export function PackCard({ pack }: { pack: Pack }) {
  const [lead, ...rest] = pack.wallpapers;
  return (
    <a href={`/shop/${pack.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15">
        <img
          src={preview(pack, lead, "macbook")}
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        {!pack.sale && (
          <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] text-[#fff]">
            Coming soon
          </span>
        )}
      </div>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {rest.slice(0, 4).map(name => (
          <img
            key={name}
            src={preview(pack, name, "macbook")}
            alt=""
            loading="lazy"
            className="aspect-[3/2] w-full rounded-md border border-white/10 object-cover"
          />
        ))}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[17px] font-medium text-white">{pack.name}</h2>
          <p className="mt-0.5 text-[14px] leading-snug text-white/60">
            {pack.tagline}
          </p>
          <p className="mt-1.5 font-mono text-[11.5px] text-white/60">
            {pack.wallpapers.length} wallpapers, MacBook + iPhone
          </p>
        </div>
        {pack.sale && (
          <p className="text-[17px] font-medium text-white">
            {pack.sale.price}
          </p>
        )}
      </div>
    </a>
  );
}
