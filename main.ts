import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Night security report: the vacuum moved on its own at 2:14, I barked it back to sleep, and my fee is one (1) sausage, payable at breakfast.";

const MAX_ENTRY_CHARS = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single trimmed line");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, ENTRY + "\n", "utf8");
} catch {
  writeFileSync("entry.txt", ENTRY + "\n", "utf8");
}

console.log(ENTRY);
