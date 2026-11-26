// One Star, Written in Sap
//
// A houseplant leaves a one-star review of its human owner.
// This program writes that single review line to entry.txt so the
// make.fun judge can read it. Node 22, stdlib only: no network,
// no randomness, no secrets, no model calls, nothing to install.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, exactly as the plant wrote it. One line, 140 chars.
const REVIEW =
  "One star: he waters me like he's apologising, moves me like furniture, and still expects a jungle — I am a plant, not a miracle with leaves.";

// The competition's gate: 1 to 279 characters, one line, not blank.
const MAX_CHARS = 279;

function checkReview(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("review must not be empty or only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("review must not start or end with whitespace");
  }
  if (/\r|\n/.test(text)) {
    throw new Error("review must be a single line");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `review is ${text.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  checkReview(REVIEW);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), REVIEW, "utf8");
}

main();
