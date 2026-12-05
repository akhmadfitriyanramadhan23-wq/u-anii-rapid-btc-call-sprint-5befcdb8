// Rapid BTC Call Sprint — one-line Bitcoin call after the drop below $46,000.
// Writes a single committed call to /output/entry.txt: direction, level, timeframe, reason.
// Gate: entry.txt must be UTF-8, one line, 1–160 characters.
// The call below is checked against that gate before it is written, so a line
// that ever drifted out of the cap would fail loudly instead of submitting invalid.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence = "Bitcoin reclaims $48,000 by Monday's close: the $42,700 flush liquidated $1B in longs, ETF sellers are spent, and spot buyers lift every dip under $46,000.";

if (sentence.length < 1 || sentence.length > 160) {
  throw new Error(`call must be 1-160 characters, got ${sentence.length}`);
}
if (sentence.includes("\n")) {
  throw new Error("call must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), sentence + "\n", "utf8");
