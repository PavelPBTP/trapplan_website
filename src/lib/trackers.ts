import type { Allowed } from "@/lib/consent";

const GA_ID = "G-7WXJZK7F4L";
const FACEBOOK_ID = "716455854423705";
const REDDIT_ID = "a2_esksbefi8bqa";
const LINKEDIN_IDS = ["7168089", "7050836"];

/** First-party cookies set by the trackers below, removed when consent is missing. */
const MEASUREMENT_COOKIES = /^_ga(_|$)/;
const MARKETING_COOKIES = /^(_gcl_|_fbp$|_fbc$|_rdt_|li_|ln_)/;

type Queue = ((...args: unknown[]) => void) & Record<string, unknown>;
type TrackerWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: Queue;
  _fbq?: Queue;
  rdt?: Queue;
  lintrk?: Queue;
  _linkedin_partner_id?: string;
  _linkedin_data_partner_ids?: string[];
};

const started: Allowed = { measurement: false, marketing: false };

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function googleConsent(marketing: boolean) {
  const ads = marketing ? "granted" : "denied";
  return { analytics_storage: "granted", ad_storage: ads, ad_user_data: ads, ad_personalization: ads };
}

function startGoogle(w: TrackerWindow, marketing: boolean) {
  w.dataLayer = w.dataLayer ?? [];
  w.gtag = function gtag() {
    // gtag.js only understands the arguments object, not an array.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("consent", "default", googleConsent(marketing));
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
}

function startFacebook(w: TrackerWindow) {
  const fbq: Queue = Object.assign(
    (...args: unknown[]) => {
      if (typeof fbq.callMethod === "function") fbq.callMethod(...args);
      else (fbq.queue as unknown[]).push(args);
    },
    { queue: [] as unknown[], loaded: true, version: "2.0" } as Record<string, unknown>,
  );
  fbq.push = fbq;
  w.fbq = fbq;
  w._fbq = fbq;
  fbq("init", FACEBOOK_ID);
  fbq("track", "PageView");
  loadScript("https://connect.facebook.net/en_US/fbevents.js");
}

function startReddit(w: TrackerWindow) {
  const rdt: Queue = Object.assign(
    (...args: unknown[]) => {
      if (typeof rdt.sendEvent === "function") rdt.sendEvent(...args);
      else (rdt.callQueue as unknown[]).push(args);
    },
    { callQueue: [] as unknown[] } as Record<string, unknown>,
  );
  w.rdt = rdt;
  rdt("init", REDDIT_ID);
  rdt("track", "PageVisit");
  loadScript("https://www.redditstatic.com/ads/pixel.js");
}

function startLinkedIn(w: TrackerWindow) {
  w._linkedin_partner_id = LINKEDIN_IDS[0];
  w._linkedin_data_partner_ids = [...LINKEDIN_IDS];
  const lintrk: Queue = Object.assign((a: unknown, b: unknown) => void (lintrk.q as unknown[]).push([a, b]), {
    q: [] as unknown[],
  } as Record<string, unknown>);
  w.lintrk = lintrk;
  loadScript("https://snap.licdn.com/li.lms-analytics/insight.min.js");
}

function deleteCookies(pattern: RegExp) {
  const names = document.cookie.split("; ").map((c) => c.split("=")[0]).filter((n) => pattern.test(n));
  const host = location.hostname;
  const domains = ["", `; domain=${host}`, `; domain=.${host.split(".").slice(-2).join(".")}`];
  for (const name of names) {
    for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}

/** Starts what the visitor allowed. Reloads the page when consent is withdrawn, since scripts can't be unloaded. */
export function applyConsent(allowed: Allowed) {
  const w = window as TrackerWindow;
  if (!allowed.measurement) deleteCookies(MEASUREMENT_COOKIES);
  if (!allowed.marketing) deleteCookies(MARKETING_COOKIES);

  const withdrawn =
    (started.measurement && !allowed.measurement) || (started.marketing && !allowed.marketing);
  if (withdrawn) {
    // Give iubenda a moment to save the new choice first.
    setTimeout(() => location.reload(), 500);
    return;
  }

  if (allowed.measurement && !started.measurement) startGoogle(w, allowed.marketing);
  else if (allowed.marketing && !started.marketing && started.measurement) {
    w.gtag?.("consent", "update", googleConsent(true));
  }
  if (allowed.marketing && !started.marketing) {
    startFacebook(w);
    startReddit(w);
    startLinkedIn(w);
  }
  started.measurement = allowed.measurement;
  started.marketing = allowed.marketing;
}
