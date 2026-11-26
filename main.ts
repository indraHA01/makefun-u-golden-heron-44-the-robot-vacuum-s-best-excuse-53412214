// The Robot Vacuum's Best Excuse — make.fun entry
// Writes one line: the excuse a robot vacuum gives for missing a spot.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: the vacuum bumps the table leg, apologizes like a polite
// little machine, gets no apology back, and quits on principle —
// a bumper-rooted excuse with the turn at the end. First-person vacuum
// voice, straight face throughout: the machine is not rude, the
// furniture is. No setup to explain, no dust-bunny retread — the joke
// lands on the last clause.
const ENTRY =
  "I bumped the table leg, apologized, and it didn't apologize back, so I left. I'm not cleaning for furniture with no manners.";

// Gate: the entry must be UTF-8 text, 1-140 characters, a single line,
// and not only whitespace — the same gate the sealed scorer applies.
function validate(entry: string): void {
  if (!entry || entry.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (entry.length > 140) {
    throw new Error(`entry is ${entry.length} characters, over the 140 limit`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

validate(ENTRY);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outputPath}`);
