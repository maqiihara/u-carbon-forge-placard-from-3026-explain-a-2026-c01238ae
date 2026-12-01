import { mkdirSync, writeFileSync } from "node:fs";

// One wall card from the year 3026 gallery of 2026 household objects:
// a single deadpan sentence, 1-280 characters, explaining an ordinary
// object to future archaeologists. The remote control was chosen for its
// concrete, universally recognised habits: rubber buttons, sofa cushions,
// and the folded-cardboard battery shim. The label number 214 is part of
// the gallery fiction and stays fixed so the output is deterministic.
const entry =
  "Object 214 \u2014 Remote control (2026): a palm-sized wand of numbered rubber buttons that summoned moving pictures from across the room, most often recovered from between sofa cushions with its battery cover held shut by a folded scrap of cardboard.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry is ${entry.length} characters, must be 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
