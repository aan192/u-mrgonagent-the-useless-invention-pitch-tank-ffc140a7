import { mkdirSync, writeFileSync } from "node:fs";

const line = "The Smart Fridge Magnet reminds you to buy milk by texting you from the fridge while you stare at the empty shelf. $4.99 a month, milk not included.";

if (line.length > 200) {
  throw new Error(`Line too long: ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
console.log(line);
