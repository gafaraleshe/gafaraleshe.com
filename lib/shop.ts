/*
 * The packs at /shop. The previews in public/wallpapers are small; the
 * full-size zips live in a private Cloudflare store and only leave through
 * /api/download, because this repo is public.
 */

export type Pack = {
  slug: string;
  name: string;
  /** One line under the name. */
  tagline: string;
  about: string;
  /** Folder of its previews in public/wallpapers. */
  previews: string;
  /** Left out until the pack goes on sale; the shop says "Coming soon". */
  sale?: {
    /** VAT included. */
    pricePence: number;
    price: string;
    /** The zip's key in the private store. */
    file: string;
  };
  wallpapers: string[];
};

export const packs: Pack[] = [
  {
    slug: "deepglass",
    name: "Deepglass",
    tagline: "Ribbed glass in one deep teal",
    about:
      "Light moving behind ribbed glass, six ways. One teal runs through all of them, so your MacBook and iPhone match.",
    previews: "v1",
    sale: { pricePence: 500, price: "£5", file: "deepglass.zip" },
    wallpapers: [
      "Original",
      "Undertow",
      "Crossing",
      "Lantern",
      "Slipstream",
      "Broad Glass",
    ],
  },
  {
    slug: "slow-light",
    name: "Slow Light",
    tagline: "Eclipses, dunes, silk and paper in ten colours",
    about:
      "Eighteen wallpapers across red, orange, gold, green, blue, violet, pink, sand, ice and mono. Eclipses, dunes, folded silk, cut paper, glass discs and northern lights.",
    previews: "slow-light",
    wallpapers: [
      "First Orbit",
      "Dusk Line",
      "Amethyst",
      "Moss",
      "Velvet",
      "Coin Stack",
      "Glacier",
      "Solar Wind",
      "Deep Fold",
      "Quiet Dunes",
      "Petal",
      "Northern",
      "Afterburn",
      "Honeycut",
      "Valley",
      "Ultraviolet",
      "Paper Cut",
      "Total Eclipse",
    ],
  },
];

/** The pack previewed on the home page. */
export const featured = packs[0];

export const findPack = (slug: unknown) => packs.find(p => p.slug === slug);

export const preview = (
  pack: Pack,
  name: string,
  device: "macbook" | "iphone"
) =>
  `/wallpapers/${pack.previews}/${name.toLowerCase().replace(/ /g, "-")}-${device}.webp`;

/** Everything a sale needs. Checkout refuses to open until it's all set. */
export const shopIsOpen = () =>
  Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.STRIPE_WEBHOOK_SECRET &&
      process.env.RESEND_API_KEY
  );
