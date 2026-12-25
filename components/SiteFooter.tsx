/*
 * The footer on every page: profile icons over the copyright line. "paper"
 * sits inside the index-card pages (/code, /links), "canvas" straight on the
 * grid.
 */

import {
  DiscordGlyph,
  GitHubGlyph,
  InstagramGlyph,
  LinkedInGlyph,
  MailGlyph,
  TikTokGlyph,
  XGlyph,
  YouTubeGlyph,
} from "@/components/BrandIcons";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, NAME } from "@/lib/cv";
import { YOUTUBE_URL } from "@/lib/youtube";

const PROFILES = [
  { label: "YouTube", href: YOUTUBE_URL, Icon: YouTubeGlyph },
  {
    label: "Instagram",
    href: "https://www.instagram.com/gafaraleshe/",
    Icon: InstagramGlyph,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@gafaraleshe",
    Icon: TikTokGlyph,
  },
  { label: "X", href: "https://x.com/GafarAleshe", Icon: XGlyph },
  { label: "GitHub", href: GITHUB_URL, Icon: GitHubGlyph },
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: LinkedInGlyph },
  {
    label: "Discord",
    href: "https://discord.gg/UeuVcW6J5G",
    Icon: DiscordGlyph,
  },
  { label: "Email", href: `mailto:${EMAIL}`, Icon: MailGlyph },
];

const TONES = {
  paper: {
    icon: "text-ink-muted hover:text-ink",
    text: "text-ink-muted",
  },
  canvas: {
    icon: "text-white/60 hover:text-white",
    text: "text-white/60",
  },
} as const;

export function SiteFooter({ tone = "paper" }: { tone?: keyof typeof TONES }) {
  const t = TONES[tone];
  return (
    <footer className="mt-20 flex flex-col items-center gap-3">
      <ul role="list" className="flex flex-wrap justify-center gap-1">
        {PROFILES.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              aria-label={label}
              title={label}
              className={`grid size-9 place-items-center rounded-md transition-colors ${t.icon}`}
            >
              <Icon size={18} />
            </a>
          </li>
        ))}
      </ul>
      <p className={`text-center font-mono text-[11.5px] ${t.text}`}>
        © {new Date().getFullYear()} {NAME}. All rights reserved.
      </p>
    </footer>
  );
}
