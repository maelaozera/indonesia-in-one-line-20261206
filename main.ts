// Indonesia in One Line — entry program (program/v1, Node 22, stdlib only).
//
// Writes a single original line promoting Indonesia to /output/entry.txt.
// The line is fixed and deterministic: every run writes exactly the same
// bytes, so the two grading runs are byte-identical. No network access,
// no randomness, no input files read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One concrete image: the blue fire of Mount Ijen at 2 a.m. — a sight
// found almost nowhere else on Earth — paired with a direct call to book.
const PROMO_LINE =
  "At 2 a.m. on Mount Ijen, blue flames lick a crater lake in Indonesia — book the flight and see it burn before the sun does.";

const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILE_NAME = "entry.txt";

// Resolve the output directory: an explicit OUTPUT_DIR env var wins,
// otherwise fall back to the grading default.
function resolveOutputDir(): string {
  return process.env.OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
}

// Ensure the destination directory exists before writing.
function prepareOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

// Write the promo line to entry.txt inside the given directory.
function writeEntry(dir: string, line: string): string {
  const target = join(dir, OUTPUT_FILE_NAME);
  writeFileSync(target, line, "utf8");
  return target;
}

// The entry must be exactly one non-empty line: no embedded newlines,
// no leading/trailing whitespace, so the grader sees a single line.
function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("promo line must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("promo line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("promo line must not have leading or trailing whitespace");
  }
}

function main(): void {
  validateLine(PROMO_LINE);
  const outDir = resolveOutputDir();
  prepareOutputDir(outDir);
  writeEntry(outDir, PROMO_LINE);
}

main();
