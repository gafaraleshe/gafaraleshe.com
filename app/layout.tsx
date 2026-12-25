import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Bebas_Neue,
  Caveat,
  DM_Serif_Display,
  Geist,
  Geist_Mono,
  Inter,
} from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Analytics } from "@vercel/analytics/react";
import { Providers } from "./providers";
import "./globals.css";

// Clerk activates only once its publishable key is set.
const clerkEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

// Condensed display face for the cinema portfolio (and its door in the chooser).
const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

// Body sans, after pysavant.cv (Geist + Geist Mono).
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Handwriting for the margin notes ("open to work").
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-caveat",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gafaraleshe.com"),
  title: "Gafar Aleshe — Software Engineer",
  description:
    "Gafar Aleshe — Software Engineer working across full-stack and frontend development. TypeScript, React, Next.js, Node.js and accessible interfaces. United Kingdom.",
  icons: { icon: "/favicon.svg" },
  // Titles and descriptions follow each page; the image is
  // app/opengraph-image.tsx.
  openGraph: { type: "website", siteName: "Gafar Aleshe" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tree = (
    <>
      <Providers>{children}</Providers>
      <Analytics />
    </>
  );

  return (
    // next-themes sets the theme class on <html> before hydration.
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${archivo.variable} ${dmSerif.variable} ${bebas.variable} ${geist.variable} ${caveat.variable} ${geistMono.variable}`}
      >
        {clerkEnabled ? <ClerkProvider>{tree}</ClerkProvider> : tree}
      </body>
    </html>
  );
}
