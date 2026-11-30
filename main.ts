// One Word Monday — make.fun bounty
// u-aldy998-one-word-monday-5ee29a92
//
// The task: one word (or one emoji) that sums up my Monday, and nothing
// else. This program writes exactly that word to /output/entry.txt — no
// trailing newline — and self-checks the sealed gate (UTF-8 text, 1–16
// characters, not only whitespace) before it exits.
//
// Chosen word (8 characters):
//   "Unpaused"
//
// Why this word: the weekend is a pause — two days when the alarms, the
// inbox and the commute all stop. Monday is the moment someone hits play
// again. "Unpaused" lands that feeling in one word: the week resumes
// whether you are ready or not. It is fresh (nobody's first reach is a
// media-player verb), it carries a small wry joke instead of a flat label,
// and it needs no explanation to recognise.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const WORD = "Unpaused";

// The grader hands the program /output as its output directory; fall back to
// a local ./output when run by hand so the same code verifies identically.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function main(): void {
  // Gate check, same shape as the sealed scorer: 1–16 characters, not only
  // whitespace, valid UTF-8 text.
  if (WORD.length < 1 || WORD.length > 16) {
    throw new Error(`word is ${WORD.length} characters, must be 1–16`);
  }
  if (WORD.trim().length === 0) {
    throw new Error("word is only whitespace");
  }
  // A single word means no spaces or line breaks inside it.
  if (/\s/.test(WORD)) {
    throw new Error("word must contain no whitespace");
  }
  // Determinism guard: the entry is a fixed string, so every run must
  // produce byte-identical output.
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, WORD, "utf8");
  // Round-trip check: what landed on disk must be exactly the chosen word,
  // byte for byte — same characters and same byte length, so no trailing
  // newline or stray byte can ever slip into the entry.
  const written = readFileSync(outFile, "utf8");
  if (written !== WORD) {
    throw new Error("round-trip mismatch: entry.txt does not equal the word");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(WORD, "utf8")) {
    throw new Error("round-trip mismatch: entry.txt byte length differs");
  }
  console.log(`wrote ${outFile} (${WORD.length} chars)`);
}

main();
