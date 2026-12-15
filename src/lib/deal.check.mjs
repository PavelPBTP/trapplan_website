// Run: node src/lib/deal.check.mjs
import assert from "node:assert/strict";
import { calculateDeal } from "./deal.ts";

const near = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `${a} != ${b}`);

// $15 x 10,000 copies: Steam pays out $84,000. 25% of the first $56,000, then 10%.
const past = calculateDeal({ price: 15, copies: 10000, spend: 7000, share: 25 });
near(past.partner, 16800);
near(past.studio, 67200);
assert.equal(past.switchCopies, 6667);

// Below the switch point the share stays flat.
const under = calculateDeal({ price: 15, copies: 1000, spend: 7000, share: 25 });
near(under.partner, 2100);

near(calculateDeal({ price: 15, copies: 0, spend: 7000, share: 25 }).partner, 0);
// The share stops at 5x spend: $35,000, reached at 266,000 / 8.40 copies.
const capped = calculateDeal({ price: 15, copies: 50000, spend: 7000, share: 25 });
near(capped.partner, 35000);
near(capped.studio, 385000);
assert.equal(capped.endCopies, 31667);

console.log("deal ok");
