import * as fs from "node:fs";
import * as path from "node:path";

// Finisher revision: rescue plan for oversalted soup, steps in order.
const steps: string[] = [
  "1. Ladle out 2 cups of soup and freeze for later; replace with 2 cups unsalted water or stock.",
  "2. Add 2 peeled potatoes in chunks and 1 cup rinsed rice; simmer 15 minutes, then remove potatoes.",
  "3. Stir in 1 tablespoon lemon juice, 1 teaspoon sugar, and 200 g plain yogurt off the heat.",
  "4. Taste, add fresh herbs and a drizzle of olive oil, serve within 5 minutes.",
  "Why it works: dilution lowers salt concentration, starch absorbs salty liquid, and acid, sweetness and fat rebalance perception.",
];
steps.forEach((line, i) => {
  if (i < 4 && !line.startsWith(String(i + 1) + ".")) {
    throw new Error("step numbering broke at " + (i + 1));
  }
});
if (!steps[4].startsWith("Why it works")) throw new Error("why-line missing");
const body = steps.join("\n");
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), body + "\n", "utf8");
console.log(body);
