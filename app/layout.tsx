import type { Metadata } from "next";
import localFont from "next/font/local";
import { Motion } from "@/components/motion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site, work } from "@/data/site";
import "./globals.css";

const interDisplay = localFont({
  src: [
    { path: "./fonts/inter-display-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-display-medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-display-semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--inter-display",
  display: "swap",
});
const plexMono = localFont({
  src: "./fonts/ibm-plex-mono-medium.woff2",
  weight: "500",
  variable: "--plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: work.summary,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${interDisplay.variable} ${plexMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="shell page-content">{children}</main>
        <SiteFooter />
        <Motion />
      </body>
    </html>
  );
}
