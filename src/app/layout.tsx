import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import "./globals.css";

const schibsted = localFont({
  src: "../fonts/schibsted-grotesk.woff2",
  weight: "400 900",
  variable: "--font-schibsted",
});

const literata = localFont({
  src: "../fonts/literata.woff2",
  weight: "200 900",
  variable: "--font-literata",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, full-stack and AI developer`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en" },
  twitter: { card: "summary_large_image" },
};

/** Every page is built ahead of time. The build fails if one starts to need a server. */
export const dynamic = "error";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibsted.variable} ${literata.variable}`}>
      <body>
        <a
          href="#content"
          className="sr-only bg-ink font-sans font-semibold text-paper focus:not-sr-only focus:px-4 focus:py-3 focus:absolute focus:top-3 focus:left-3 focus:z-10"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
