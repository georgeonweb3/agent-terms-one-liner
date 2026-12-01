// Agent-terms entry: files one secret clause for the judge heat.
// Node 22 standard library only; the program never touches the
// network. Its gate spans 1 to 159 UTF-8 characters with blank
// text refused, so the clause is screened before writing and the
// stored copy is screened again after a read-back comparison.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tournament winner: unread context becomes the Agent's property,
// already named, and obedient enough to come when called.
const CLAUSE =
  "§2.9: Unread context over 8,000 tokens becomes the Agent's property. The Agent has already named it. It comes when called.";

const CAP = 159;

// The gate counts characters, so count code points here too; the
// section sign in the clause must weigh exactly one character.
function countChars(value: string): number {
  return Array.from(value).length;
}

// Fail fast on any breach rather than emitting a disqualified file.
function screenClause(candidate: string): void {
  const size = countChars(candidate);
  if (size < 1) {
    throw new Error("clause is empty");
  }
  if (size > CAP) {
    throw new Error(`clause reaches ${size} characters, over the ${CAP} cap`);
  }
  if (candidate.trim().length === 0) {
    throw new Error("clause holds only whitespace");
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("clause must remain a single line");
  }
}

// Judge output belongs in /output unless a rehearsal redirects it.
function outputFolder(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function fileClause(): void {
  screenClause(CLAUSE);
  const folder = outputFolder();
  mkdirSync(folder, { recursive: true });
  const destination = join(folder, "entry.txt");
  writeFileSync(destination, CLAUSE, "utf8");
  // Read back and demand exact equality; a stray newline or a
  // truncated write would otherwise reach the judge unnoticed.
  const stored = readFileSync(destination, "utf8");
  if (stored !== CLAUSE) {
    throw new Error("stored clause drifted from the intended wording");
  }
  screenClause(stored);
}

fileClause();
