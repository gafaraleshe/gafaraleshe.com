import type { MetadataRoute } from "next";
import { packs } from "@/lib/shop";

const PAGES = [
  "",
  "/about",
  "/code",
  "/cinema",
  "/shop",
  ...packs.map(p => `/shop/${p.slug}`),
  "/gear",
  "/contact",
  "/links",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(path => ({ url: `https://www.gafaraleshe.com${path}` }));
}
