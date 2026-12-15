"use client";

import { useEffect } from "react";
import { allowedTracking, type ConsentPreference } from "@/lib/consent";
import { applyConsent } from "@/lib/trackers";

const IUBENDA_SRC = "https://cdn.iubenda.com/cs/iubenda_cs.js";

type IubendaWindow = Window & { _iub?: unknown[] & { csConfiguration?: unknown } };

/**
 * Shows the iubenda cookie banner and starts trackers only after the visitor agrees.
 * Google Tag Manager is left out on purpose: its container loads a second banner
 * and fires the Reddit pixel without asking.
 */
export default function Analytics() {
  useEffect(() => {
    if (document.querySelector(`script[src="${IUBENDA_SRC}"]`)) return;

    const w = window as IubendaWindow;
    w._iub = w._iub ?? [];
    // Banner texts, purposes and US rules come from the iubenda dashboard.
    w._iub.csConfiguration = {
      siteId: 3887270,
      cookiePolicyId: 24291473,
      lang: "en",
      storage: { useSiteId: true },
      googleConsentMode: false,
      callback: {
        onPreferenceExpressedOrNotNeeded: (preference: ConsentPreference | null) =>
          applyConsent(allowedTracking(preference)),
      },
    };

    const script = document.createElement("script");
    script.src = IUBENDA_SRC;
    script.async = true;
    script.charset = "UTF-8";
    document.head.appendChild(script);
  }, []);

  return null;
}
