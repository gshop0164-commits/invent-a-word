// Invent a Word We Need — entry program.
// Writes one coined word plus its one-line definition to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const word = "waveret";
const gloss = "(n.) — the hot-cheeked shame of waving back at someone who was waving at the person behind you.";
const entry = word + " " + gloss;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log("chars:", [...entry].length);
