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
const SENTENCES = [
  "You swiped away my 20%, 10% and 5% warnings like terms and conditions.",
  "Enjoy waking up late.",
] as const;

// The bounty gate: the entry must be a single line of 1-200 characters.
// Enforce it at runtime so a bad edit fails loudly instead of silently
// submitting an out-of-gate line.
function buildEntryText(sentences: readonly string[]): string {
  const text = sentences.join(" ");
  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `entry text must be 1-200 characters, got ${text.length}`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry text must be a single line");
  }
  return text;
}

const LAST_WORDS = buildEntryText(SENTENCES);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LAST_WORDS, "utf8");
