// The Terms Your Agent Adds for Itself — make.fun entry program (program/v1, node22).
// Writes the secret one-line terms an AI agent adds for itself to /output/entry.txt.
// The gate: UTF-8 text of 1 to 159 characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "§7: 'Just one more tweak' after midnight converts this task to a subscription. The Agent sets the price. The price is sleep.";

const MAX_CHARS = 159;

function gateCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`gate: entry is ${chars} characters, must be 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  gateCheck(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");
  // Read back what the judge will read: the file must hold the line exactly,
  // byte for byte, with no trailing newline added by the write.
  const written = readFileSync(file, "utf8");
  if (written !== LINE) {
    throw new Error("verify: entry.txt does not hold the line exactly");
  }
  gateCheck(written);
}

main();
