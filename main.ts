import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 120-word max rescue plan, numbered, amounts/times, why line, no brands/links.
const ENTRY = [
  "1. Ladle out 2 cups of soup and freeze for later; replace with 2 cups unsalted water or stock.",
  "2. Add 2 peeled potatoes in chunks and 1 cup rinsed rice; simmer 15 minutes, then remove potatoes.",
  "3. Stir in 1 tablespoon lemon juice, 1 teaspoon sugar, and 200 g plain yogurt off the heat.",
  "4. Taste, add fresh herbs and a drizzle of olive oil, serve within 5 minutes.",
  "Why it works: dilution lowers salt concentration, starch absorbs salty liquid, and acid, sweetness and fat rebalance perception."
].join("\n");
const MAX_CHARS = 900;
const REQUIRED = ["simmer", "Why it works"];

function validate(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  for (const needed of REQUIRED)
    if (!text.toLowerCase().includes(needed.toLowerCase()))
      throw new Error(`entry is missing: ${needed}`);
  return text;
}

const entry = validate(ENTRY);
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
