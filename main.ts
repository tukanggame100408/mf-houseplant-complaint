// Houseplant's One-Line Complaint Comedy — entry writer
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Seven days without water, so I am sending you this dry text: I dropped three leaves on your keyboard to spell HELP, and you typed LOL.";

if (ENTRY.trim().length === 0) {
  throw new Error("entry text is empty");
}
if (ENTRY.length > 160) {
  throw new Error(`entry text is ${ENTRY.length} chars, max is 160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
