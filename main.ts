// Rapid BTC Call Sprint — one-line Bitcoin call after the drop below $46,000.
// Writes a single committed call to /output/entry.txt: direction, level, timeframe, reason.
// Gate: entry.txt must be UTF-8, one line, 1–160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence = "Bitcoin reclaims $48,000 by Monday's close: the $42,700 flush liquidated $1B in longs, ETF sellers are spent, and spot buyers lift every dip under $46,000.";

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), sentence + "\n", "utf8");
