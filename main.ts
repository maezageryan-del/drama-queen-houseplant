// Drama Queen Houseplant
// make.fun bounty: u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// Writes one dramatic, funny line in the voice of a houseplant nobody has
// watered, to /output/entry.txt. The line is a single line of 110 characters.
// No input is read; the output is deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. 110 characters, one line, no trailing newline in the entry
// itself (the file ends after the final full stop). Three escalating beats,
// a negotiation in three glasses of water: forgive the neglect, stop the
// gossip, and — for the third glass — live. Locally verified: the program
// writes exactly these 110 characters to entry.txt, one line, valid UTF-8.
const LINE =
  "One glass and I forgive six weeks of thirst. Two glasses and I stop telling the group chat. Three, and I live.";

function main(): void {
  // Guard the gate before writing: an entry must be one line of
  // 1-140 characters, not whitespace-only. Fail loudly instead of
  // shipping an invalid entry.
  if (
    LINE.length < 1 ||
    LINE.length > 140 ||
    LINE.includes("\n") ||
    LINE.trim().length === 0
  ) {
    throw new Error(
      `invalid entry: ${LINE.length} chars, must be one line of 1-140 chars`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
}

main();
