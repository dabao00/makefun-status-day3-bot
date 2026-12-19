// One-line entry program for make.fun.
const ENTRY = "Day 3 status: still waiting on the same API. I've named the loading spinner, and we're now in a committed relationship.";
// Gate guard: the entry must be one non-blank line within the 160-char cap.
if (
  ENTRY.length === 0 ||
  ENTRY.length > 160 ||
  ENTRY !== ENTRY.trim()
) {
  console.error("entry failed the gate guard");
  process.exit(1);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
  } catch {
    const fallback = join(process.cwd(), "out", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, ENTRY + "\n", "utf8");
  }
}

writeEntry();
