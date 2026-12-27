// The Diner Malt Trick — one-line recipe for perfect pancakes.
// Malted milk powder is the diner secret: it browns deeper and tastes
// like the griddle stack you remember, while buttermilk plus soda and
// baking powder do the lifting.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const recipe =
  "Whisk 250g flour, 2 tsp baking powder, 1/2 tsp soda, 3 tbsp malted milk powder; stir in 300ml buttermilk, 1 egg, 40g melted butter; rest 10 min; fry on medium heat 2 min till bubbles pop, flip 1 min.";

// Kit gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// one sentence on one line. Fail loudly here rather than ship invalid.
const length = [...recipe].length;
if (length < 1 || length > 200 || recipe.includes("\n")) {
  throw new Error(`recipe must be 1-200 characters on one line, got ${length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, recipe + "\n", "utf8");
