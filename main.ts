import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Whisk the egg with a spoonful of cottage cheese and chives; it fries up fluffy, creamy, and protein-packed in two minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
