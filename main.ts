// Invent a Word We Need — entry program.
// Coins one new English word and writes it with its one-line definition
// to /output/entry.txt (at most 140 characters in total).
import { mkdirSync, writeFileSync } from "node:fs";

const coined = "waveret";
const definition = [
  "(n.) — the hot-cheeked shame of waving back at someone",
  "who was waving at the person behind you.",
].join(" ");
const entry = `${coined} ${definition}`;

if ([...entry].length > 140) throw new Error("entry over 140 characters");
if (entry.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log("chars:", [...entry].length);
