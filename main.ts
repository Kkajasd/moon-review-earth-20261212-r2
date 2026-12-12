// One Line: The Moon's Review of Earth
// Final: trimmed under the 140-char gate ("lovely/rude/only") while
// keeping rating -> compliment -> grievance -> porch punchline last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Three stars: lovely oceans, rude neighbours — visited once, left footprints and a flag on my lawn, now only photograph me from their porch.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
