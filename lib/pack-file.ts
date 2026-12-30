import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { Pack } from "@/lib/shop";

type PackStore = {
  get(key: string, type: "stream"): Promise<ReadableStream | null>;
};

/** Cloudflare's stream that knows its length, so browsers show progress. */
declare const FixedLengthStream: new (bytes: number) => TransformStream;

// This repo is public, so the zip can't live in it.
const packStore = () =>
  (getCloudflareContext().env as unknown as { PACKS: PackStore }).PACKS;

/** Whether the zip is uploaded. Its last part goes up last. */
export async function packIsUploaded({ zip }: Pack): Promise<boolean> {
  const last = await packStore().get(zip.parts[zip.parts.length - 1], "stream");
  await last?.cancel();
  return last !== null;
}

/** The whole zip as one stream, or null if it hasn't been uploaded. */
export async function openPack({ zip }: Pack): Promise<ReadableStream | null> {
  const store = packStore();
  const first = await store.get(zip.parts[0], "stream");
  if (!first) return null;

  const { readable, writable } = new FixedLengthStream(zip.bytes);
  const send = async () => {
    await first.pipeTo(writable, { preventClose: true });
    for (const key of zip.parts.slice(1)) {
      const part = await store.get(key, "stream");
      if (!part) throw new Error(`Missing ${key}`);
      await part.pipeTo(writable, { preventClose: true });
    }
    await writable.close();
  };
  // Cutting the stream short makes the browser report a failed download.
  send().catch(error => {
    console.error("Download stopped early:", error);
    return writable.abort(error).catch(() => {});
  });
  return readable;
}
