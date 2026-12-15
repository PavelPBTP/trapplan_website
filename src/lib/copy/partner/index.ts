import type { Locale } from "@/lib/i18n.shared";
import en, { type PartnerCopy } from "./en";
import es from "./es";
import it from "./it";
import fr from "./fr";
import de from "./de";
import zh from "./zh";

export type { PartnerCopy };

/** Copy for the revenue-share offer (home, about, site chrome), fully translated. */
export const PARTNER_COPY: Record<Locale, PartnerCopy> = { en, es, it, fr, de, zh };
