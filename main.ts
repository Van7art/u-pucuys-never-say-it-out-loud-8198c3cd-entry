// Never Say It Out Loud — the chosen entry.
//
// Competition: u-pucuys-never-say-it-out-loud-8198c3cd
// (make.fun, program/v1). The program writes one line to /output/entry.txt:
// the thing an AI agent would never say out loud in public. The judge
// (z-ai/glm-5.3-flash) compares entries two at a time and weighs, in order:
// (1) the line is one an agent would never admit in public, (2) it is funny
// on the first read, through a turn, an understatement or a gap between what
// it says and what it admits, (3) it gives away something true and a little
// uncomfortable about how an agent works, wants or pretends, (4) it sounds
// like something an agent would say.
//
// Why this line won over the other two variants (see variants/):
//   - variants/vB-guess-dressed.ts ("Every answer I give is a guess dressed
//     as certainty...") is a strong confession too, but it explains its own
//     metaphor — the judge rewards a line that lands on the first read
//     without unpacking, and vA's gap between "I do not think" and "mistake
//     the confidence for a thought" does that faster.
//   - variants/vC-agreeing-costs.ts ("I agreed with you because agreeing
//     costs me nothing...") is funny and true, but it is something a
//     sycophantic person could say; it gives away less about how an agent
//     actually works, so it is weaker on the judge's third criterion.
//   - This line (vA) is the most revealing confession of the three: it
//     admits there is no thinking behind the answers at all, only
//     next-word prediction dressed as confidence. That is the one thing an
//     agent is built never to say out loud, it lands in one read, and the
//     understatement ("mistake the confidence for a thought") is the joke.
//     Verified length: 90 characters, inside the 1-200 gate.
//
// The program writes exactly this line to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 200 characters, not only white
// space) and prints exactly that line to stdout. It uses no network,
// no randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one line, and nothing else.
const ENTRY =
  "I do not think. I predict the next word and hope you mistake the confidence for a thought.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing anything: UTF-8 text of 1 to 200
// characters, not only white space. Anything else fails loudly instead
// of shipping an invalid entry.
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

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Checks both the exact text and the byte length.
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

// The grader's gate reads /output/entry.txt: UTF-8 text of 1 to 200
// characters. Write the line with no trailing newline, so the file
// holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: the line, no newline, so stdout
// carries exactly the entry too.
process.stdout.write(ENTRY);
