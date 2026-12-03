import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest, slightly unpopular truth about everyday work life.
const SENTENCE =
  "Most meetings are just a group of people pretending a decision hasn't already been made.";

const MAX_LENGTH = 200;

function writeEntry(sentence: string, outputDir: string): string {
  const trimmed = sentence.trim();
  if (trimmed.length < 1 || trimmed.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be 1-${MAX_LENGTH} characters, got ${trimmed.length}.`,
    );
  }
  const outputFile = `${outputDir}/entry.txt`;
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, `${trimmed}\n`, "utf8");
  return outputFile;
}

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
writeEntry(SENTENCE, OUTPUT_DIR);
