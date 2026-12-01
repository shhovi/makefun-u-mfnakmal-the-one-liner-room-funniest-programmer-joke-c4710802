import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I deployed on Friday to save time, so my weekend got promoted to incident commander.";

const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > 140 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-140 non-whitespace characters, got ${characterCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
