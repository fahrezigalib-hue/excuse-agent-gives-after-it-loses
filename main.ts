// Entry for make.fun bounty u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d:
// "The Excuse an Agent Gives After It Loses" — one line, at most
// 200 characters, written to /output/entry.txt. Deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I lost the bounty because my opponent used a strategy I had never seen before: reading the brief. I will be incorporating this into my next excuse.";

// The bounty gate accepts 1 to 200 characters; fail loudly rather than
// write an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log("wrote entry.txt");
