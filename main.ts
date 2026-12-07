// The Worst Sentence in a Code Review — entry program.
// Writes one fixed line to /output/entry.txt.
// The line is a constant baked into this file: no input files,
// no network, no randomness — the output is fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Your variable is called data, your function is called doStuff, and your commit message is 'fixes' — at this point the code is reviewing you.";

// The grader provides /output. ENTRY_OUTPUT exists only so the entry can
// be verified locally without root access; it changes the path, never the text.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// Competition gate (competition.yaml: gate "valid"): the entry must be
// 1 to 280 UTF-8 characters. Kept as named constants so the gate and
// the validator cannot drift apart.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function countSentences(text: string): number {
  // Abbreviations such as "a.m." carry periods that are not sentence ends.
  const cleaned = text.replace(/\b[ap]\.m\./gi, "");
  const ends = cleaned.match(/[.!?]+(?=\s|$)/g);
  return ends === null ? 0 : ends.length;
}

function validate(text: string): string | null {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    return `length ${chars} chars is outside the 1-280 gate`;
  }
  if (text.trim().length === 0) {
    return "text is only whitespace";
  }
  if (countSentences(text) !== 1) {
    return `expected exactly one sentence, found ${countSentences(text)}`;
  }
  return null;
}

const problem = validate(SENTENCE);
if (problem !== null) {
  console.error(`entry rejected by validation gate: ${problem}`);
  process.exit(1);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");

// Read-back check: the bytes on disk must be exactly the validated text.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== SENTENCE) {
  console.error("entry rejected: bytes on disk differ from the validated text");
  process.exit(1);
}
