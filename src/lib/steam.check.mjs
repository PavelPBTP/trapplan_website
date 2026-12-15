// Run: node src/lib/steam.check.mjs
import assert from "node:assert/strict";
import { assessGame, parseAppId, parseWishlists, toSteamGame } from "./steam.ts";

assert.equal(parseAppId("https://store.steampowered.com/app/570/Dota_2/"), "570");
assert.equal(parseAppId("https://store.steampowered.com/app/570?l=de"), "570");
assert.equal(parseAppId("https://evil.test/?x=https://store.steampowered.com/app/570"), null);
assert.equal(parseAppId("https://store.steampowered.com/app/570x"), null);

assert.equal(parseWishlists("8,500"), 8500);
assert.equal(parseWishlists("8.5k"), 8500);
assert.equal(parseWishlists("8.500"), 8500);
assert.equal(parseWishlists("3000-5000"), null);
assert.equal(parseWishlists(""), null);

const now = new Date("2026-01-01T00:00:00Z");
const game = (release_date, publishers = ["Tiny Studio"]) =>
  toSteamGame({ name: "X", developers: ["Tiny Studio"], publishers, release_date });

const fits = assessGame(game({ coming_soon: true, date: "Apr 15, 2026" }), "8000", now);
assert.ok(fits.every((l) => l.startsWith("✅")), fits.join("\n"));
assert.match(assessGame(game({ coming_soon: true, date: "Q3 2026" }), "", now)[0], /^❔/);
assert.match(assessGame(game({ coming_soon: true, date: "2027" }), "", now)[0], /^❔/);
assert.match(assessGame(game({ coming_soon: false, date: "Jan 1, 2020" }), "", now)[0], /^⚠️ Already/);
assert.match(assessGame(game({}, ["Big Corp"]), "900", now)[2], /^⚠️ Publisher: Big Corp/);
assert.equal(toSteamGame(null).name, "Unknown");
console.log("steam ok");
