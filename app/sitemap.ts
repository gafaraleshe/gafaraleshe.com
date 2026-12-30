import type { MetadataRoute } from "next";

const PAGES = [
  "",
  "/about",
  "/code",
  "/cinema",
  "/shop",
  "/gear",
  "/contact",
  "/links",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(path => ({ url: `https://www.gafaraleshe.com${path}` }));
}
