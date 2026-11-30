// The Funniest Deadline Excuse — make.fun entry.
// Writes one line (at most 120 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 120;

const LINE = "I saved it as FINAL_final_v2_REALFINAL and now there are four of them and none of them is final.";

if (LINE.length > MAX_CHARS) {
  throw new Error(`entry line is ${LINE.length} characters, over the ${MAX_CHARS} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
