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
const LINE =
  "At 2 a.m. on Mount Ijen, blue flames lick a crater lake in Indonesia — book the flight and see it burn before the sun does.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
