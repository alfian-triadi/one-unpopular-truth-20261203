import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one unpopular truth.
const TRUTH =
  "People don\u2019t quit bad jobs \u2014 they quit being watched, measured, and thanked with a pizza party instead of a raise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TRUTH + "\n", "utf8");
