// Last Words at One Percent — make.fun entry #393
//
// The entrypoint writes the battery's final line, exactly as-is, to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Pure Node 22 TypeScript: no network,
// no reads outside this repository, no randomness, no clock — the same
// bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The battery's last words at 1%: its owner swiped every warning away
// like terms and conditions, so the morning alarm dies along with it.
const LAST_WORDS =
  "You swiped away my 20%, 10% and 5% warnings like terms and conditions. Enjoy waking up late.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LAST_WORDS, "utf8");
