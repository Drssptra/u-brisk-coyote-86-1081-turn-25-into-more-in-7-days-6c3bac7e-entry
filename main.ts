import { mkdirSync, writeFileSync } from "node:fs";

// One-line plan: flip five cheap thrift-store board games on Facebook
// Marketplace (local cash, no fees) inside 7 days.
// Math: $25 = 5 x $5. Sell at $12 each -> up to $60; four sales still
// bank about $50. Fallback: drop unsold games to $8 on day 4, and even
// at $8 each the week still clears $40.
const LINE =
  "Today spend $25 on five $5 thrift-store board games, list each at $12 on Facebook Marketplace, drop unsold ones to $8 on day 4, and bank about $50 by day 7 — even at $8 each you still clear $40.";

// The gate allows 1–240 characters; refuse to write an invalid line
// rather than ship one that can never be judged.
if ([...LINE].length < 1 || [...LINE].length > 240) {
  throw new Error(`entry line is ${[...LINE].length} chars, must be 1–240`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
