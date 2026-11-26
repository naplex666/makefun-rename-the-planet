// Rename the Planet — entry program for make.fun.
// Writes a single line to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader's /output).
// The line: a funny new name for Saturn, plus the why, in one breath.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "Saturn is now 'Pool Toy' — it's the only planet light enough to float in a bathtub, rings and all.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
