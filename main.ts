import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My smart bulb needs a firmware update before it'll turn on, so I'm sitting in the dark accepting cookies.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const characters = [...ENTRY];

if (
  characters.length < 1 ||
  characters.length > 200 ||
  /[\r\n]/.test(ENTRY) ||
  ENTRY.trim().length === 0
) {
  throw new Error("entry failed validation");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
