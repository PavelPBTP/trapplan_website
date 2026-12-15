import type { CopyKey } from "@/lib/copy";
import { SHOW_CASES } from "@/lib/flags";

export type FooterLink = { labelKey: CopyKey; href: string };

export const FOOTER_LINKS: {
  titleKey: CopyKey;
  links: FooterLink[];
}[] = [
  {
    titleKey: "footer.group.free_tools",
    links: [
      { labelKey: "tools.steam_wishlist_calculator.name", href: "/steam-wishlist-calculator" },
      { labelKey: "tools.steam_pricing_planner.name", href: "/steam-pricing-planner" },
      { labelKey: "tools.steam_influencers_planner.ui.title", href: "/steam-influencers-planner" },
      { labelKey: "tools.steam_festival_planner.name", href: "/steam-festival-planner" },
    ],
  },
  {
    titleKey: "footer.group.resources",
    links: [
      { labelKey: "nav.about_us", href: "/about-us" },
      ...(SHOW_CASES ? [{ labelKey: "nav.our_cases" as const, href: "/our-cases" }] : []),
      { labelKey: "nav.blog", href: "/blog" },
    ],
  },
  {
    titleKey: "footer.group.support",
    links: [
      { labelKey: "legal.content_rules.title", href: "/content-rules" },
      {
        labelKey: "footer.link.cookies_policy",
        href: "https://www.iubenda.com/privacy-policy/24291473/cookie-policy",
      },
      { labelKey: "legal.copyright.title", href: "/copyright-policy" },
      { labelKey: "footer.link.privacy_policy", href: "https://www.iubenda.com/privacy-policy/24291473" },
    ],
  },
];
