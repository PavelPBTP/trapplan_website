// Run: node src/lib/consent.check.mjs
import assert from "node:assert/strict";
import { allowedTracking } from "./consent.ts";

const none = { measurement: false, marketing: false };
assert.deepEqual(allowedTracking(null), none);
assert.deepEqual(allowedTracking({}), none);
assert.deepEqual(allowedTracking({ purposes: { 1: true, 4: false, 5: false } }), none);
assert.deepEqual(allowedTracking({ purposes: { 4: true, 5: false } }), { measurement: true, marketing: false });
assert.deepEqual(allowedTracking({ purposes: { 4: true, 5: true } }), { measurement: true, marketing: true });
assert.deepEqual(allowedTracking({ purposes: { 4: true, 5: true }, uspr: { s: false, sh: true, adv: true } }), {
  measurement: true,
  marketing: false,
});
console.log("consent ok");
