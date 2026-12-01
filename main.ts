import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Miso-Butter Chicken Noodles (1 pack)
Broth boost: 1 tbsp white miso, 1 tbsp butter, 1 tsp sesame oil, 1 tsp soy sauce, 1 tsp rice vinegar, 1/2 tsp chilli flakes. Protein: 100g chicken thigh, sliced. Vegetables: 2 spring onions, sliced; 1 bok choy, halved. Egg: 1 egg, soft-boiled 6 min. Toppings: 1 tsp toasted sesame seeds, 1 tsp fried shallots.
1. Boil 500ml water; cook egg 6 min, cool, peel, halve.
2. Same pot, high heat: add noodles, cook 2 min.
3. Stir in flavour sachet, miso, butter, sesame oil, soy, vinegar, chilli; add chicken and bok choy, simmer 2 min on medium until chicken is opaque.
4. Off heat, rest 1 min. Bowl it, top with egg, spring onion, sesame, shallots.
Variations: swap chicken for 100g tofu, fried golden first; or add 1 tbsp peanut butter and lime for a satay turn.
Tips: dissolve miso in hot broth first so it never clumps; pull noodles at 2 min, they finish in the broth; keep toppings on top, not stirred in, so the bowl stays rich and noodles stay springy.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} chars to ${join(outDir, "entry.txt")}`);
