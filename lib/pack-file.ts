import { getCloudflareContext } from "@opennextjs/cloudflare";
import { pack } from "@/lib/shop";

/**
 * The pack's zip, streamed from the private PACKS store on Cloudflare, or
 * null if it hasn't been uploaded. This repo is public, so it can't live here.
 */
export async function openPack(): Promise<ReadableStream | null> {
  const { env } = getCloudflareContext();
  const store = (env as unknown as { PACKS: PackStore }).PACKS;
  return store.get(pack.file, "stream");
}

type PackStore = {
  get(key: string, type: "stream"): Promise<ReadableStream | null>;
};
