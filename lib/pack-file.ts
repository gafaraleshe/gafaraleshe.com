import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { Pack } from "@/lib/shop";

/**
 * A pack's zip, streamed from the private PACKS store on Cloudflare, or
 * null if it hasn't been uploaded. This repo is public, so it can't live here.
 */
export async function openPack(pack: Pack): Promise<ReadableStream | null> {
  if (!pack.sale) return null;
  const { env } = getCloudflareContext();
  const store = (env as unknown as { PACKS: PackStore }).PACKS;
  return store.get(pack.sale.file, "stream");
}

type PackStore = {
  get(key: string, type: "stream"): Promise<ReadableStream | null>;
};
