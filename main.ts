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
  "Peanut butter on a hot dog sounds like a dare until the warm sausage melts it into a smoky, nutty sauce that makes mustard taste boring.";

const outDir = process.argv[2] ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
