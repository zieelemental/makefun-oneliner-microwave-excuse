// The Microwave's Best Excuse — make.fun entry
// A microwave that stopped heating — but never stopped spinning —
// offers its excuse, deadpan, as if the turning was the whole job.
// Deterministic: no network, no randomness, no clock. Node 22, stdlib only.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I spun your soup for three minutes straight — nobody said anything about warming it up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
