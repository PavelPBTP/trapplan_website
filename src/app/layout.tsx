import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Hanken_Grotesk, JetBrains_Mono, Anton } from "next/font/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import HeaderView from "@/components/layout/HeaderView";
import type { NavItem } from "@/components/layout/headerTypes";
import Analytics from "@/components/Analytics";
import StructuredData from "@/components/StructuredData";
import { getRequestLocale } from "@/lib/i18n.server";
import { withLocale } from "@/lib/i18n.shared";
import { t } from "@/lib/copy";
import { PARTNER_COPY } from "@/lib/copy/partner";
import { pageMetadata, SITE_ORIGIN } from "@/lib/seo";
import "./globals.css";

// Display + UI typeface
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Body copy
const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Numbers, eyebrows, mono labels
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Oversized display statements (Publishing hero, big headlines)
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const fontVariables = [
  spaceGrotesk.variable,
  hankenGrotesk.variable,
  jetbrainsMono.variable,
  anton.variable,
].join(" ");

export const viewport: Viewport = {
  themeColor: "#0C0B0A",
  colorScheme: "dark",
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { title, description } = PARTNER_COPY[locale].meta;

  return {
    ...pageMetadata(locale, "/", title, description),
    metadataBase: new URL(SITE_ORIGIN),
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();

  const { nav } = PARTNER_COPY[locale];
  const navItems: NavItem[] = [
    { label: nav.deal, href: withLocale(locale, "/#deal") },
    { label: nav.fit, href: withLocale(locale, "/#fit") },
    { label: t(locale, "nav.our_cases"), href: withLocale(locale, "/our-cases") },
    { label: t(locale, "nav.blog"), href: withLocale(locale, "/blog") },
    { label: t(locale, "nav.about_us"), href: withLocale(locale, "/about-us") },
  ];

  // suppressHydrationWarning: browser extensions and GTM may inject attributes before React hydrates
  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <StructuredData locale={locale} />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M72W2WJX"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#F0224E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <HeaderView
          locale={locale}
          logoHref={withLocale(locale, "/")}
          navItems={navItems}
          ctaHref={withLocale(locale, "/#submit")}
          ctaLabel={t(locale, "cta.submit_game")}
        />
        <div id="main-content">{children}</div>
        <Analytics />
        <VercelAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
