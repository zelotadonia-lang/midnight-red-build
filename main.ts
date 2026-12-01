// Writes the winning one-line excuse to /output/entry.txt.
// The entry is a single line of text plus a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, kept exactly as submitted.
const ENTRY =
  "I pushed the midnight build to 86,000 phones at 00:33 and the app now opens to a red screen that says 'hi'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
