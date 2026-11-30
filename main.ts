// Defend Your Weirdest Food Combo in One Line
// Entry program for make.fun competition
// u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// Writes one fixed, deterministic line of text to <output-dir>/entry.txt.
// The output directory defaults to /output (the sandbox path the grader
// uses); pass a different directory as the first argument for local runs.
//
// The line is a literal constant: no randomness, no network, no clock, so
// every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Peanut butter on a hot dog sounds like a dare until the warm sausage melts it into a creamy, nutty sauce that leaves mustard in the dust.";

// Gate check: the sealed scorer requires /output/entry.txt to be UTF-8
// text of 1 to 199 characters, not only white space, on a single line.
// Fail loudly (non-zero exit) so a future bad edit can never silently
// produce an invalid entry.
if (LINE.length < 1 || LINE.length > 199) {
  console.error(`Gate check failed: line is ${LINE.length} characters (must be 1-199).`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("Gate check failed: line is only white space.");
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("Gate check failed: line must be a single line.");
  process.exit(1);
}

const outDir = process.argv[2] ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
