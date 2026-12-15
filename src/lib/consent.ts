/** What iubenda passes to its callbacks. Purposes: 4 is measurement, 5 is marketing. */
export interface ConsentPreference {
  purposes?: Record<string, boolean>;
  /** US opt-outs: sale, sharing and targeted advertising. False means opted out. */
  uspr?: Record<string, boolean>;
}

export interface Allowed {
  measurement: boolean;
  marketing: boolean;
}

/** Anything short of an explicit yes counts as a no. */
export function allowedTracking(preference: ConsentPreference | null | undefined): Allowed {
  const purposes = preference?.purposes;
  const optedOut = Object.values(preference?.uspr ?? {}).includes(false);
  return {
    measurement: purposes?.["4"] === true,
    marketing: purposes?.["5"] === true && !optedOut,
  };
}
