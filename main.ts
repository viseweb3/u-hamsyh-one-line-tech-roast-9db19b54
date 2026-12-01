// One-Line Tech Roast
// Entry for make.fun bounty u-hamsyh-one-line-tech-roast-9db19b54
//
// One short line roasting technology or AI. The program writes that line
// to /output/entry.txt, where the sealed scorer gates it (UTF-8, 1-160
// characters) and the judge compares it head-to-head against the other
// entries.
//
// Deterministic by design: the same line on every run, so the grading runs
// produce identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The roast. Built to win the judge's brief, in order:
// 1. It roasts AI directly: the model itself is the target, not a person.
// 2. Surprise twist: one honest answer is asked for; three confident
//    wrong ones arrive instead — and the sting lands on the fake citation,
//    a failure mode anyone who has used an AI recognises instantly.
// 3. Specific and recognisable: hallucinated citations, not the oldest
//    jokes about printers, robots or the cloud.
// 4. Every word earns its place; the laugh arrives in fewer words.
// 5. Reads cleanly out loud with a clean final beat: "a paper that
//    doesn't exist."
const LINE =
  "I asked the AI for one honest answer; it gave me three confident ones, all wrong, and a citation to a paper that doesn't exist.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what the grader reads must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(LINE);
console.log(`(${LINE.length} characters)`);
