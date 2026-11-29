import type { Metadata, Viewport } from "next";
import { PT_Serif, Geist, Archivo } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import Nav from "@/components/Nav";

// Free stand-ins for the licensed faces, chosen by measured cap height + width (scripts/font-fit.mjs, font-caps.mjs)
// and scaled to the live cap heights with font-size-adjust (see tokens.css).
const body = PT_Serif({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--ff-body", display: "swap" });
const serif = localFont({
  src: [
    { path: "../node_modules/@fontsource/libre-caslon-condensed/files/libre-caslon-condensed-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/libre-caslon-condensed/files/libre-caslon-condensed-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--ff-serif", display: "swap",
});
// self-hosted: Google now answers next/font with a link Turbopack can't read for this family
const display = localFont({
  src: [
    { path: "../node_modules/@fontsource/sofia-sans-condensed/files/sofia-sans-condensed-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/sofia-sans-condensed/files/sofia-sans-condensed-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--ff-display", display: "swap",
});
const sans = Geist({ subsets: ["latin"], variable: "--ff-sans", display: "swap", preload: false });
const logo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--ff-logo", display: "swap", preload: false });

// Draw edge to edge so the dark pages run up behind the iPhone status bar (no cream strip).
export const viewport: Viewport = { viewportFit: "cover", themeColor: "#131517" };

export const metadata: Metadata = {
  title: "Scrollbook | One story at a time",
  description: "Short, true stories about the companies and people that shape the world. Swipe, save, read.",
  robots: { index: false, follow: false },
  // Added to the iPhone Home Screen, it opens full screen like an app.
  appleWebApp: { capable: true, title: "Scrollbook", statusBarStyle: "black-translucent" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${serif.variable} ${display.variable} ${sans.variable} ${logo.variable}`}>
      <body>
        <a href="#main" className="sr-only">Skip to content</a>
        <Nav />
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
