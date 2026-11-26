// Rename the Planet — entry program for make.fun.
// Writes a single line to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader's /output).
// The line: a funny new name for Venus, plus the why, in one breath.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "Venus is now 'Jetlag' — its day lasts longer than its year, so it's permanently confused about what time it is.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
