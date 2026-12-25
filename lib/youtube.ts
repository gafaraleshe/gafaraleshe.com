/*
 * Live data from youtube.com/@gafaraleshe: the newest uploads, the subscriber
 * count and the video descriptions (lib/gear.ts reads products out of them).
 * No API key needed; two public sources, fetched together:
 *   1. The channel's RSS feed. Clean XML with publish dates and descriptions,
 *      but it lists Shorts too (skipped: a vertical clip doesn't suit the 16:9
 *      card) and YouTube serves it intermittently.
 *   2. The channel's Videos tab, parsed from the ytInitialData JSON the page
 *      embeds. Long-form uploads only, newest first, plus the subscriber count.
 *
 * Cached for ten minutes, so a new upload shows up without a redeploy. Any
 * failure resolves to empty data and the card falls back to a subscribe
 * prompt, so the page never breaks.
 */

export const YOUTUBE_HANDLE = "gafaraleshe";
export const YOUTUBE_CHANNEL_ID = "UC2z14OE8ntlAUlawOwABMtQ";
export const YOUTUBE_URL = `https://www.youtube.com/@${YOUTUBE_HANDLE}`;
export const YOUTUBE_SUBSCRIBE_URL = `${YOUTUBE_URL}?sub_confirmation=1`;

export type LatestVideo = {
  id: string;
  title: string;
  // ISO date from the feed, or YouTube's own "3 days ago" from the page.
  published?: string;
  publishedText?: string;
};

export type Channel = {
  // Long-form uploads, newest first.
  videos: LatestVideo[];
  // As YouTube words it: "102", "1.2K".
  subscribers?: string;
};

const REVALIDATE = 600; // ten minutes, matching the pages that use this
const TIMEOUT_MS = 8000;
const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36",
  "Accept-Language": "en-GB,en;q=0.9",
  // Skips the EU cookie-consent interstitial.
  Cookie: "SOCS=CAI",
};
const VIDEO_ID = /^[\w-]{11}$/;

// Keeps ancient one-offs (a 2020 test stream) out of "More videos".
const MAX_AGE_MS = 2 * 365 * 24 * 60 * 60 * 1000;

export async function fetchChannel(): Promise<Channel> {
  const [feed, page] = await Promise.all([
    fetchFeed(),
    fromChannelPage().catch((): Channel => ({ videos: [] })),
  ]);
  const uploads = feed
    .filter(entry => !entry.isShort)
    .filter(
      ({ published }, i) =>
        i === 0 ||
        !published ||
        Date.now() - new Date(published).getTime() < MAX_AGE_MS
    )
    .map(({ id, title, published }) => ({ id, title, published }));
  return {
    videos: uploads.length ? uploads : page.videos,
    subscribers: page.subscribers,
  };
}

// ── 1. RSS feed ──

export type FeedEntry = LatestVideo & { isShort: boolean; description: string };

/** The channel's last 15 uploads, Shorts included; empty on any failure. */
export async function fetchFeed(): Promise<FeedEntry[]> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`,
      {
        headers: HEADERS,
        next: { revalidate: REVALIDATE },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      }
    );
    return res.ok ? parseFeed(await res.text()) : [];
  } catch {
    return [];
  }
}

function parseFeed(xml: string): FeedEntry[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(
    ([, entry]) => {
      const id = /<yt:videoId>([^<]+)<\/yt:videoId>/.exec(entry)?.[1];
      if (!id || !VIDEO_ID.test(id)) return [];
      const link =
        /<link rel="alternate" href="([^"]+)"/.exec(entry)?.[1] ?? "";
      return {
        id,
        title: decodeXml(/<title>([^<]*)<\/title>/.exec(entry)?.[1] ?? ""),
        published: /<published>([^<]+)<\/published>/.exec(entry)?.[1],
        isShort: link.includes("/shorts/"),
        description: decodeXml(
          /<media:description>([^<]*)<\/media:description>/.exec(entry)?.[1] ??
            ""
        ),
      };
    }
  );
}

function decodeXml(text: string) {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

// ── 2. Channel page ──

async function fromChannelPage(): Promise<Channel> {
  const res = await fetch(`${YOUTUBE_URL}/videos`, {
    headers: HEADERS,
    next: { revalidate: REVALIDATE },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) return { videos: [] };
  const html = await res.text();
  const json = /var ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/.exec(
    html
  )?.[1];
  return {
    videos: json ? collectVideos(JSON.parse(json)) : [],
    // The channel header's label: "102 subscribers, 9 videos".
    subscribers: /"([\d.,]+[KM]?) subscribers?\b/.exec(html)?.[1],
  };
}

type Node = Record<string, unknown>;
const isNode = (v: unknown): v is Node =>
  typeof v === "object" && v !== null && !Array.isArray(v);

// Depth-first, so hits come in grid order, newest first. YouTube has shipped
// two shapes for a tile: the current lockupViewModel and the older
// videoRenderer.
function collectVideos(value: unknown): LatestVideo[] {
  if (Array.isArray(value)) return value.flatMap(collectVideos);
  if (!isNode(value)) return [];

  const lockup = value.lockupViewModel;
  if (isNode(lockup) && lockup.contentType === "LOCKUP_CONTENT_TYPE_VIDEO") {
    const video = fromLockup(lockup);
    if (video) return [video];
  }
  const renderer = value.videoRenderer;
  if (isNode(renderer)) {
    const video = fromRenderer(renderer);
    if (video) return [video];
  }
  return Object.values(value).flatMap(collectVideos);
}

function fromLockup(lockup: Node): LatestVideo | null {
  const id = lockup.contentId;
  if (typeof id !== "string" || !VIDEO_ID.test(id)) return null;
  const meta = path(lockup, "metadata", "lockupMetadataViewModel");
  const title = path(meta, "title", "content");
  // Metadata parts are ["138 views", "1 month ago"]; take the "ago" one.
  const rows = path(
    meta,
    "metadata",
    "contentMetadataViewModel",
    "metadataRows"
  );
  const parts = Array.isArray(rows)
    ? rows.flatMap(row => {
        const p = path(row, "metadataParts");
        return Array.isArray(p) ? p : [];
      })
    : [];
  const ago = parts
    .map(
      part => path(part, "accessibilityLabel") ?? path(part, "text", "content")
    )
    .find((t): t is string => typeof t === "string" && /\bago$/.test(t));
  return {
    id,
    title: typeof title === "string" ? title : "",
    publishedText: ago,
  };
}

function fromRenderer(renderer: Node): LatestVideo | null {
  const id = renderer.videoId;
  if (typeof id !== "string" || !VIDEO_ID.test(id)) return null;
  const title =
    path(renderer, "title", "runs", 0, "text") ??
    path(renderer, "title", "simpleText");
  const ago = path(renderer, "publishedTimeText", "simpleText");
  return {
    id,
    title: typeof title === "string" ? title : "",
    publishedText: typeof ago === "string" ? ago : undefined,
  };
}

function path(value: unknown, ...keys: (string | number)[]): unknown {
  let current = value;
  for (const key of keys) {
    if (typeof key === "number") {
      if (!Array.isArray(current)) return undefined;
      current = current[key];
    } else {
      if (!isNode(current)) return undefined;
      current = current[key];
    }
  }
  return current;
}
