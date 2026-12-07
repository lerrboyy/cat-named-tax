// cat-named-tax — make.fun entry for
// "Your Cat's Name and Why It's Called That: One Line"
// (u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)
//
// The entry is one line of plain text: the cat's name, and the real reason
// behind it. This program assembles that line from its grounded facts —
// the name, how the cat arrived, the share of the bed it claimed, and the
// punchline — validates it against the bounty gate (1-280 UTF-8
// characters, not only whitespace), and writes it byte-exact to
// /output/entry.txt with no trailing newline. The run is deterministic:
// run it twice, same bytes.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- Grounded facts behind the name ---------------------------------------

const CAT_NAME = "Tax";

// He was never invited in: he simply appeared one day and stayed.
const ARRIVAL = "he showed up unannounced";

// The share of the bed he now owns outright — measured, not "half".
const BED_SHARE_PERCENT = 30;

// The kicker: like a real tax, he cannot be opted out of.
const KICKER = "there's no legal way to get rid of him";

// --- Assemble the line -----------------------------------------------------

const LINE = `${CAT_NAME} — ${ARRIVAL}, took ${BED_SHARE_PERCENT}% of the bed, and ${KICKER}.`;

// --- Validate against the gate before writing anything ---------------------

const GATE_MIN = 1;
const GATE_MAX = 280;

const charCount = [...LINE].length;
if (charCount < GATE_MIN || charCount > GATE_MAX) {
  throw new Error(
    `entry is ${charCount} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (!LINE.startsWith(CAT_NAME)) {
  throw new Error("entry must start with the cat's name");
}

// --- Write it out -----------------------------------------------------------

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
// Clear only the CONTENTS of the output dir, never the dir itself —
// /output is a mount point for the grader.
for (const entry of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, entry), { recursive: true, force: true });
}

writeFileSync(OUT_FILE, LINE, "utf8");

// Read the file back and verify it round-trips byte-exact: the grader
// reads these exact bytes, so a silent encoding or truncation slip here
// would sink the entry. Fail loudly instead of shipping a wrong file.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("round-trip check failed: entry.txt does not match the line");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("round-trip check failed: byte length mismatch");
}
console.log(`wrote ${charCount} characters to ${OUT_FILE}`);
