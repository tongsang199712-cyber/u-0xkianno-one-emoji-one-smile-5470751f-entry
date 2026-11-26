// One Emoji, One Smile — entry for make.fun bounty
// u-0xkianno-one-emoji-one-smile-5470751f
//
// Writes exactly one emoji to /output/entry.txt (no trailing newline).
// Node 22, no dependencies.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The single emoji most likely to make a stranger smile:
// open arms offering a hug — unambiguously warm at first glance,
// universally read as a friendly welcome, a deliberate choice rather
// than the first default smiley, and perfectly fine from a stranger.
const EMOJI = "🤗";

const OUTPUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(message);
}

// Gate: the entry must be exactly ONE emoji grapheme.
const graphemes = [...EMOJI];
if (graphemes.length !== 1) {
  fail(`entry must be exactly one emoji grapheme, got ${graphemes.length}`);
}

const line = EMOJI;

// Gate: 1 to 8 characters (JS string length / code points as the scorer counts).
const lineChars = [...line].length;
if (lineChars < 1 || lineChars > 8) {
  fail(`entry must be 1 to 8 characters, got ${lineChars}`);
}

// Gate: not only white space.
if (line.trim().length === 0) {
  fail("entry must not be only white space");
}

// Gate: a single emoji, not letters, digits or punctuation.
if (/[A-Za-z0-9]/.test(line)) {
  fail("entry must be a single emoji, not letters or digits");
}
if (/^[\p{Letter}\p{Number}\p{Punctuation}]$/u.test(line)) {
  fail("entry must be a single emoji, not a letter, digit or punctuation mark");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");
chmodSync(OUTPUT_PATH, 0o644);

console.log(
  `wrote ${OUTPUT_PATH}: ${line} (graphemes=${graphemes.length}, chars=${lineChars}, bytes=${Buffer.byteLength(line, "utf8")})`,
);
