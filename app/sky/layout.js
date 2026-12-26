// app/sky/layout.js
// Metadata for the /sky route — OG tags tuned for Telegram + X/Twitter

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://matrioshka-build-report.vercel.app";

export const metadata = {
  title: "Night Sky",
  description:
    "An interactive map of the two tracked Matrioshka repos: the brain and Murmuration.",
  openGraph: {
    title: "Night Sky",
    description:
      "Two repos. One brain. Tap a star to explore.",
    type: "website",
    url: `${SITE_URL}/sky`,
    images: [
      {
        url: `${SITE_URL}/api/og-sky`,
        width: 1200,
        height: 630,
        alt: "Night Sky — Matrioshka Brain",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Night Sky",
    description:
      "Two repos. One brain. Tap a star to explore.",
    images: [`${SITE_URL}/api/og-sky`],
  },
};

export default function SkyLayout({ children }) {
  return children;
}
