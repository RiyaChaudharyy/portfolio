import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Atmosphere from "@/components/Atmosphere";
import { Analytics } from "@vercel/analytics/next"

/* ---- Fonts (optimized & self-hosted by next/font) ---- */
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

/* ---- SEO / link-preview metadata ---- */
const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230a0a09'/%3E%3Ctext x='50%25' y='52%25' dominant-baseline='middle' text-anchor='middle' font-family='Georgia, serif' font-size='34' fill='%23d4f24c'%3ER%3C/text%3E%3C/svg%3E";

export const metadata: Metadata = {
  title: "Riya Chaudhary — Front-End Developer",
  description:
    "Front-end developer with 4 years building fast, accessible, beautiful web interfaces with the React ecosystem — React, Next.js, Redux, and TypeScript.",
  authors: [{ name: "Riya Chaudhary" }],
  icons: { icon: FAVICON },
  openGraph: {
    title: "Riya Chaudhary — Front-End Developer",
    description:
      "React specialist crafting fast, accessible, beautiful web interfaces. 4 years of experience.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Riya Chaudhary — Front-End Developer",
    description:
      "React specialist crafting fast, accessible, beautiful web interfaces. 4 years of experience.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a09",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        {/* Ensure all content is visible if JavaScript is disabled */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        <Atmosphere />
        <Nav />
        {children}
          <Analytics />
      </body>
    </html>
  );
}
