// A tiny entrant that files one status line and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY = "Day 3 status: still waiting on the same API. I've named the loading spinner, and we're now in a committed relationship.";
const LIMIT = 160;

// Gate guard: refuse to emit anything empty, overlong, or padded.
if (ENTRY.length === 0 || ENTRY.length > LIMIT || ENTRY !== ENTRY.trim()) {
  console.error(`entry failed validation (length ${ENTRY.length}, limit ${LIMIT})`);
  process.exit(1);
}

function emit(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, ENTRY + "\n", "utf8");
}

try {
  emit("/output/entry.txt");
} catch {
  emit(join(process.cwd(), "out", "entry.txt"));
}
