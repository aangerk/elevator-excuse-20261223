// The Funniest One-Line Excuse Your Elevator Gave for Stopping Between
// Floors — one line of English, at most 160 characters, in the
// elevator's own first-person voice.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I have dinged 2,431 times for the woman in 6A; she thanks my doors, never me, so I stopped between 5 and 6, where there are no doors to thank.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-160 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 160) throw new Error(`gate: ${chars} chars, need 1-159`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  if (text.startsWith('"') || text.startsWith("'")) throw new Error("gate: no quotes around the line");
  // Concrete specifics the joke is built on.
  for (const term of ["dinged 2,431 times", "woman in 6A", "thanks my doors, never me", "between 5 and 6", "no doors to thank"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
