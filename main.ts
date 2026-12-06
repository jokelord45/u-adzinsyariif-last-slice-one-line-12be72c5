// Last Slice, One Line — entry program.
// Writes one line, spoken by the last slice of pizza nobody took,
// to /output/entry.txt. Node 22 stdlib only: no deps, no network.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line. The bounty grades this exact text: one line,
// at most 140 characters, in the voice of the abandoned last slice.
const LINE =
  "You fought over the first slice like it was the last, and now I'm the last slice and nobody fights for me.";

const OUTPUT_FILE = "/output/entry.txt";

// The sealed scorer accepts 1-140 UTF-8 characters, not only
// whitespace. Fail loudly instead of writing a bad entry.
if (LINE.length === 0 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters (got ${LINE.length})`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry line must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
