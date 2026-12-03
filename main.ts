// One Emoji for Your Wallet Today — make.fun bounty
// Writes exactly one emoji to /output/entry.txt: the hole.
// My wallet today: money goes in and straight out the bottom.
// Deterministic: no network, no clock, no randomness — byte-identical
// output on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// U+1F573 HOLE + U+FE0F variation selector: a single emoji, 🕳️.
const EMOJI = "\u{1F573}\u{FE0F}";

mkdirSync(OUT_DIR, { recursive: true });
// No trailing newline: exactly one emoji and nothing else.
writeFileSync(OUT_FILE, EMOJI, "utf8");
