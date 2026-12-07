/*
 * Shop catalogue for /shop. For now it only sells wallpaper packs. Paste a
 * pack's checkout link into `checkoutUrl` when it goes on sale; until it
 * starts with http the pack shows as "Coming soon".
 */

export type Product = {
  slug: string;
  name: string;
  kind: string;
  price: string;
  checkoutUrl: string;
};

export const products: Product[] = [
  {
    slug: "wallpapers-vol-1",
    name: "Wallpaper Pack Vol. 1",
    kind: "Phone + desktop",
    price: "£3",
    checkoutUrl: "#",
  },
];

export const isLive = (p: Product) => p.checkoutUrl.startsWith("http");
