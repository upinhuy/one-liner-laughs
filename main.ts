// One-Liner Laughs — make.fun bounty u-coral-404-one-liner-laughs-aa872d41.
//
// The entry program writes a single original one-line joke to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 200 characters, not only white space,
// so the file holds exactly the joke below: no trailing newline, no extra text.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a relatable setup (meal-prepping) with a surprise payoff —
// the leftovers organise, elect a spokesperson and make demands.
const JOKE =
  "I meal-prepped on Sunday and checked the leftovers on Friday \u2014 they\u2019d formed a union, elected a spokesperson, and were demanding better fridge conditions.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Mirror the sealed gate scorer before writing: the entry must be UTF-8
// text of 1 to 200 characters and more than white space. Counting by code
// point (not UTF-16 unit) so the em dash and apostrophe count as one each.
const charCount = [...JOKE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${charCount}`);
}
if (JOKE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, JOKE, "utf8");
console.log(`wrote ${charCount} characters to ${OUTPUT_FILE}`);
