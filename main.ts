// The Houseplant's Complaint, One Line
// Entry program for make.fun competition
// u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
//
// The task: give a thirsty houseplant a voice. One text message, one line,
// sent to the owner after a week without water. The judge compares entries
// two at a time and keeps the line that is funnier and more original.
//
// This program writes the chosen line to /output/entry.txt (or to the
// directory named by MAKEFUN_OUTPUT_DIR when the grader sets it).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen line (18 words, 94 characters). Scored against all five
// judge criteria in the README; it won the candidate table at 23/25.
// A dry callback: the owner treats the plant as decoration, so the plant
// reports its own death in the same decorative register.
const LINE =
  "Seven days, no water, and you still talk to me like I am decorative. I am dying. Decoratively.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the gate before writing: the sealed scorer only accepts UTF-8
// text of 1 to 140 characters, and the task caps the line at 20 words.
// Fail loudly here instead of shipping an invalid entry.
const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${LINE.length}`);
}
if (words > 20) {
  throw new Error(`entry must be at most 20 words, got ${words}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
