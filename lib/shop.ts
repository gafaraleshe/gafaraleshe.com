/*
 * What's for sale at /shop. The previews in public/wallpapers are small; the
 * full-size zip lives in a private Cloudflare store and only leaves through
 * /api/download, because this repo is public.
 */

export const deepglass = {
  slug: "deepglass",
  name: "Deepglass",
  /** VAT included. */
  pricePence: 500,
  price: "£5",
  /**
   * The zip, cut into parts because the store holds 25 MiB per key. Upload
   * new parts under a new folder, last part last.
   */
  zip: {
    parts: Array.from({ length: 6 }, (_, i) => `deepglass-7-shades/${i}`),
    bytes: 144948232,
  },
  shades: ["Teal", "Navy", "Violet", "Crimson", "Amber", "Emerald", "Graphite"],
  designs: [
    "Original",
    "Undertow",
    "Crossing",
    "Lantern",
    "Slipstream",
    "Broad Glass",
  ],
};

export type Pack = typeof deepglass;

export const wallpaperCount =
  deepglass.shades.length * deepglass.designs.length;

export const findPack = (slug: unknown): Pack | undefined =>
  slug === deepglass.slug ? deepglass : undefined;

const file = (name: string) => name.toLowerCase().replace(/ /g, "-");

export const preview = (
  shade: string,
  design: string,
  device: "macbook" | "iphone"
) => `/wallpapers/deepglass/${file(shade)}/${file(design)}-${device}.webp`;

/** Broad Glass, large, for the panes at the top of the shop. */
export const pane = (shade: string) =>
  `/wallpapers/deepglass/${file(shade)}/pane.webp`;

/** Everything a sale needs. Checkout refuses to open until it's all set. */
export const shopIsOpen = () =>
  Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.STRIPE_WEBHOOK_SECRET &&
      process.env.RESEND_API_KEY
  );
