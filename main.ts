// The Microwave's Best Excuse — entry for make.fun bounty
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488.
//
// The program writes one line to /output/entry.txt: the excuse the
// microwave offers when the food comes out cold but the plate has been
// turning the whole time. Fully deterministic: no clock, no randomness,
// no network, no input — the same bytes every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One sentence, first person, the appliance's own voice. It did the
// spinning diligently for three minutes; warming the soup up was simply
// never mentioned to it. Deadpan, specific (soup, three minutes),
// kitchen-repeatable, and it names both halves of the premise at once:
// the plate kept turning, the heat never showed up.
const LINE =
  'I spun your soup for three minutes straight — nobody said anything about warming it up.';

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
}

main();
