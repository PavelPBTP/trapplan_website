type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

const sent = new Set<string>();

/** Sends a GA4 event. Does nothing when analytics is blocked or not loaded yet. */
export function track(name: string, params?: Record<string, string>) {
  (window as Window & { gtag?: Gtag }).gtag?.("event", name, params);
}

/** Same as track, but at most once per page load. */
export function trackOnce(name: string) {
  if (sent.has(name)) return;
  sent.add(name);
  track(name);
}
