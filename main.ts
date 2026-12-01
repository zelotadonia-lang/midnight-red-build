import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I pushed the midnight build to 86,000 phones at 00:33 and the app now opens to a red screen that says 'hi'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
