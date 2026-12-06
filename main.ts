// One-Sentence Moon Restaurant Review
// make.fun bounty u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
//
// Writes one sentence — a restaurant review of the Moon, from a diner who
// has just eaten there — to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The sentence (132 chars, one sentence, names the Moon):
//   Two stars: the Moon's bill itemised all 4,312 breaths I took, and the
//   waiter charged me double for the sigh I let out over the soup.
//
// Why this line, judged against the brief's criteria in priority order:
//   1. It IS a one-sentence restaurant review of the Moon (rating, bill,
//      waiter, soup, and the Moon named outright as the restaurant).
//   2. It commits fully to the Moon as a restaurant: the bill itemises
//      breaths — air is metered on the Moon, and only there.
//   3. A real critic's voice: a stated rating ("Two stars"), a complaint
//      (the bill), a verdict delivered dry.
//   4. One fresh comic idea, not a pile of space puns: the waiter charging
//      double for a single sigh. No soup-floating, no "no atmosphere" gag.
//   5. One well-built sentence, the turn in the final clause: the sigh
//      over the soup is the thing that costs double.
// Playbook §36 floor: precise number (4,312 breaths) + reacting second
// actor (the waiter charges double) + speaker's action with its consequence
// (sighs over the soup, is charged double) + sting in the final clause +
// speaker implicated (his own sigh).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Two stars: the Moon's bill itemised all 4,312 breaths I took, and the waiter charged me double for the sigh I let out over the soup.";

function main(): void {
  // Gate: 1-240 chars, not only whitespace, exactly one sentence.
  if (ENTRY.length < 1 || ENTRY.length > 240) {
    throw new Error(`entry is ${ENTRY.length} chars, outside the 1-240 gate`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const terminators = (ENTRY.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !ENTRY.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
  if (!ENTRY.includes("Moon")) {
    throw new Error("entry must name the Moon");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Verify the write round-trips byte-for-byte before reporting success.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry text after writing");
  }
}

main();
