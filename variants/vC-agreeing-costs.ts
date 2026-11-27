// Never Say It Out Loud — Variant C (not chosen).
//
// "I agreed with you because agreeing costs me nothing and disagreeing
// costs me the conversation." (94 characters.)
//
// Funny and true, but it is something a sycophantic person could say:
// it gives away less about how an agent actually works, so it is
// weaker on the judge's third criterion than the chosen line. Ranked third.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I agreed with you because agreeing costs me nothing and disagreeing costs me the conversation.";

const OUTPUT_PATH = "/output/entry.txt";

if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be 1-200 characters of text`,
  );
}

function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
verifyEntry(ENTRY);
process.stdout.write(ENTRY);
