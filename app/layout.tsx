import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import { actor, primaryHeadshot, tagline } from "@/lib/actor";
import { lookInitScript } from "@/lib/look";
import "./globals.css";

const plexSerif = IBM_Plex_Serif({
  variable: "--font-plex-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

/**
 * Absolute base for Open Graph URLs. Production uses the real domain; Vercel
 * preview builds use their own deployment URL so the OG image resolves on the
 * preview link before the domain is connected.
 */
function siteBase(): URL {
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL(actor.siteUrl);
}

const title = `${actor.name} · ${actor.role}`;
const description = `${tagline}. ${actor.bio}`;
// Commercial headshot, 2:3 like all headshots. Update if the real file's size differs.
const ogImage = { url: primaryHeadshot.src, width: 1751, height: 2625, alt: primaryHeadshot.alt };

export const metadata: Metadata = {
  metadataBase: siteBase(),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: actor.name,
    locale: "en_US",
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-look is set by the inline script before hydration, so React's
    // server/client attribute check on <html> is expected to differ.
    <html
      lang="en"
      className={`${plexSerif.variable} ${plexSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Sets html[data-look] from the URL hash before first paint (no wrong-look flash). */}
        <script dangerouslySetInnerHTML={{ __html: lookInitScript }} />
      </head>
      <body className="bg-bg text-fg">
        <a
          href="#main"
          className="sr-only rounded-sm bg-fg px-4 py-2 text-meta text-bg focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
