// Last Slice, One Line — entry program.
// Writes one line, spoken by the last slice of pizza nobody took,
// to /output/entry.txt. Node 22 stdlib only: no deps, no network.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line. The bounty grades this exact text: one line,
// at most 140 characters, in the voice of the abandoned last slice.
const LINE =
  "You fought over the first slice like it was the last, and now I'm the last slice and nobody fights for me.";

const OUTPUT_FILE = "/output/entry.txt";
const MAX_LINE_LENGTH = 140;

// The sealed scorer accepts 1-140 UTF-8 characters. Each rule below
// is its own named helper so a bad line fails loudly with the exact
// reason instead of writing a bad entry.
function checkLength(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.length > MAX_LINE_LENGTH) {
    throw new Error(
      `entry line must be 1-${MAX_LINE_LENGTH} characters (got ${line.length})`,
    );
  }
}

function checkSingleLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function checkNoEdgeWhitespace(line: string): void {
  if (line.trim() !== line) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
}

function checkPrintable(line: string): void {
  // Reject control characters other than the line breaks already
  // refused above, so nothing invisible sneaks into the entry.
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20) {
      throw new Error(
        `entry line must not contain control character U+${ch
          .charCodeAt(0)
          .toString(16)
          .padStart(4, "0")
          .toUpperCase()}`,
      );
    }
  }
}

function validateLine(line: string): void {
  checkLength(line);
  checkSingleLine(line);
  checkNoEdgeWhitespace(line);
  checkPrintable(line);
}

function writeEntry(line: string, file: string): void {
  validateLine(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(file, line, "utf8");
}

writeEntry(LINE, OUTPUT_FILE);
