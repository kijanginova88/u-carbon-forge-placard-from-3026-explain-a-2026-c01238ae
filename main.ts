// Placard from 3026 — a museum wall card from the year 3026 explaining an
// ordinary 2026 household object to future archaeologists.
//
// The grader runs `node main.ts`; the program writes one sentence of
// museum copy (1-280 characters, a single sentence) to /output/entry.txt.
//
// Node standard library only, no dependencies. Written as plain JavaScript
// inside a .ts file so it runs under any Node version with or without
// type-stripping support.

import { mkdirSync, writeFileSync } from "node:fs";

// Rice cooker, 2026: a lidded electric pot that steamed rice, clicked
// itself to warm, and glowed on the counter for hours while its owners
// trusted a single small plastic cup to feed a family of four.
const SENTENCE =
  "Rice cooker, 2026: a lidded electric pot that steamed rice, clicked itself to warm, and glowed on the counter for hours while its owners trusted a single small plastic cup to feed a family of four.";

// The gate allows 1-280 characters and a single sentence; fail loudly
// instead of writing an entry the scorer would refuse.
if (SENTENCE.length < 1 || SENTENCE.length > 280) {
  throw new Error(`placard is ${SENTENCE.length} characters, must be 1-280`);
}
const periods = [...SENTENCE].filter((ch) => ch === ".").length;
if (periods !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("placard must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(SENTENCE);
