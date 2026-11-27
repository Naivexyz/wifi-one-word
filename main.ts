// One Word for Your Wi-Fi.
// One word describing my Wi-Fi. The program writes it to
// <output>/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output for local
// checks) and prints exactly that word to stdout. Deterministic:
// no input, no network, no randomness, no clock.
//
// First draft: the most common complaint about home Wi-Fi, the
// endless wait for the signal to catch up.
// Revised: "Buffering" is the word everyone reaches for first, so
// it loses on freshness. "Ghosting" turns the router into a bad
// date who vanishes mid-conversation — same truth, surprising angle.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// There one second, gone the next, no explanation, mid-sentence.
const WORD = "Ghosting";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), WORD, "utf8");
console.log(WORD);
