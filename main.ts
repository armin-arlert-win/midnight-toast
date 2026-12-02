// Salted Honey Brown-Butter Toast — Midnight Toast Recipe Contest entry.
// Writes one short toast recipe (1 slice + 4 pantry ingredients) to /output/entry.txt.
// Deterministic: a single string literal, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Salted Honey Brown-Butter Toast. Melt 1 tbsp butter in a pan until it foams golden and smells like toasted hazelnuts. Lay in 1 thick slice of white bread and fry until the edges crackle crisp and amber. Drizzle 1 tsp warm honey so it pools into the warm crumb, dust with a pinch of cinnamon, and finish with a few flakes of sea salt that crackle on your tongue. Sweet, nutty, salty — one pan, five minutes, gone in four bites.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
