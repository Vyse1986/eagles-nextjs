import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Philadelphia Eagles Fan Site`,
    template: `%s | ${site.name}`,
  },
  description: "Philadelphia Eagles roster, schedule, news and media. An unofficial fan project.",
  keywords: ["Philadelphia Eagles", "NFL", "roster", "schedule", "news"],
  authors: [{ name: site.author }],
};

export const viewport: Viewport = {
  themeColor: "#004c54",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-50 bg-kelly px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
