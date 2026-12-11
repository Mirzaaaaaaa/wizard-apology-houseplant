import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APOLOGY_NOTE = [
  "Dear Barnaby,",
  "",
  "I am deeply sorry I watered you with leftover bravery potion instead of rain. You should not have had to fight my teacup, and the scorch mark on my robe was entirely fair. I moved your pot back to the sunny sill, swept up the shattered saucer, and labeled every flask on my desk in giant letters. Please stop glaring at my boots when I pass the shelf.",
  "",
  "With fresh compost and humility,",
  "Aldous",
].join("\n");

if (APOLOGY_NOTE.trim().length === 0 || APOLOGY_NOTE.length > 500) {
  throw new Error(`Apology note length out of range: ${APOLOGY_NOTE.length}`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, APOLOGY_NOTE, "utf8");
process.stdout.write(`${APOLOGY_NOTE}\n`);
