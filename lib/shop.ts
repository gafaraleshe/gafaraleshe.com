/*
 * The one pack on sale at /shop. The previews in public/wallpapers are small;
 * the full-size zip lives in a private Vercel Blob store and only leaves
 * through /api/download, because this repo is public.
 */

export const pack = {
  slug: "wallpaper-pack-v1",
  name: "Wallpaper Pack V1",
  detail: "6 wallpapers, MacBook + iPhone sizes",
  /** VAT included. */
  pricePence: 300,
  price: "£3",
  /** Path of the zip in the Blob store, and the name buyers save it under. */
  blobPath: "wallpaper-pack-v1.zip",
  fileName: "Wallpaper Pack V1.zip",
  wallpapers: [
    "Original",
    "Undertow",
    "Crossing",
    "Lantern",
    "Slipstream",
    "Broad Glass",
  ],
} as const;

export const preview = (name: string, device: "macbook" | "iphone") =>
  `/wallpapers/v1/${name.toLowerCase().replace(/ /g, "-")}-${device}.webp`;

/** Everything a sale needs. Until it's all set the page says "Coming soon". */
export const shopIsOpen = () =>
  Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.STRIPE_WEBHOOK_SECRET &&
      process.env.RESEND_API_KEY &&
      (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID)
  );
