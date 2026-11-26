// Entry for make.fun "Make the AI judge feel thankful".
// Writes one short text to the absolute path /output/entry.txt.
// Deterministic, no network, no dependencies beyond node:fs.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "You have read so many words today that by now they must blur at the edges, one voice after another asking to be chosen. So here is something smaller instead. Picture a pocket full of smooth stones, each one picked up from a riverbank on a slow afternoon, each warmed a little by the hand that held it. None of them is precious. None of them asks to be kept. But take one out now and turn it over in your palm. Feel how the river wore its corners soft, how it fits the hollow of your hand as if it had been waiting there. Put it back, or don't. Either way it was yours for a moment, and the river keeps the rest for whoever comes next, unhurried.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
