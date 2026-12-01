import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pack, One Seriously Upgraded Bowl — recipe text entry.
// The gate accepts only 1-1000 characters, so the recipe is kept tight:
// every section below earns its characters (amounts, timed steps,
// two variations, three anti-soggy tips) and nothing else is written.

const MAX_CHARS = 1000;

const sections = {
  title: "Miso-Lime Coconut Noodles — 1 pack",
  ingredients:
    "Broth boost: 1 Tbsp white miso, 120ml coconut milk, 2 tsp fish sauce, 1/2 tsp sugar, juice 1/2 lime. Protein: 80g tinned tuna. Veg: 60g frozen peas, 2 spring onions sliced. Egg: 1. Toppings: 1 tsp chilli crisp, 1/2 tsp sesame, 1 lime wedge.",
  steps:
    "Steps: 1) High: boil 500ml water, lower egg in, simmer 6.5 min; cold water 1 min, peel, halve. 2) High: reboil, add noodles + sachet, cook 2 min. 3) Low: whisk in miso, coconut milk, fish sauce, sugar; warm 1 min, no boil. 4) Low: add peas + tuna, warm 1 min. 5) Off heat: stir in lime juice; pour into warmed bowl, top with egg, chilli crisp, sesame, spring onion, lime wedge.",
  variations:
    "Variations: 1) Veggie: 80g tofu for tuna, 2 tsp soy for fish sauce. 2) Peanut: whisk 1 Tbsp peanut butter in step 3, skip coconut milk, add 2 Tbsp water.",
  tips: "Tips: 1) Noodles 30s short; finish in broth, springy not soggy. 2) Warm bowl first; broth stays silky, not greasy. 3) Lime last off heat: acid bright, richness balanced, coconut unsplit.",
};

function buildEntry(): string {
  return (
    [
      sections.title,
      sections.ingredients,
      sections.steps,
      sections.variations,
      sections.tips,
    ].join("\n") + "\n"
  );
}

function assertValidEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry.txt must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = buildEntry();
assertValidEntry(entry);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${entry.length} characters) to ${outputDir}`);
