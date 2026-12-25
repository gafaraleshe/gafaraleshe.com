/*
 * /links — fetches the latest YouTube upload on the server (re-checked every
 * ten minutes, so a new video appears without a redeploy) and hands it to the
 * client view.
 */

import type { Metadata } from "next";
import { fetchChannel } from "@/lib/youtube";
import LinksView from "./LinksView";

export const revalidate = 600; // ten minutes, matching lib/youtube.ts

export const metadata: Metadata = {
  title: "Links — Gafar Aleshe",
  description:
    "Gafar Aleshe's links: socials, the latest YouTube video, projects, résumé and deals.",
};

export default async function Links() {
  const { videos, subscribers } = await fetchChannel();
  return <LinksView video={videos[0]} subscribers={subscribers} />;
}
