import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My fake plant died because I forgot to water it, and I still feel guilty about it.";

// Keep the output exactly one line with no trailing newline, whatever happens.
const clean = line.replace(/[\r\n]+$/, "");
if (clean.length < 1 || clean.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${clean.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), clean, "utf8");
