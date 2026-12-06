import { mkdirSync, writeFileSync } from "node:fs";

// One funny sentence: a studio's excuse for delaying its biggest game again.
// Revision: name the intern (a named person who ACTS — she holds the
// release date hostage) and keep the exact number (47 loading screens).
// One sentence, 137 chars, ends on her refusal: an action, not a static image.
const line =
  "Our CEO bet the release date on a coin flip, lost to Maya the intern, and now she won't give it back until we fix all 47 loading screens.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
