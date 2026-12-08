// One Sentence That Fixes Coding Agents — make.fun entry.
// Writes one system-prompt sentence to /output/entry.txt (1-200 UTF-8 chars).
// Node 22, no dependencies. Run: node main.ts
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const LINE =
  "Before you claim a task is done, run the project's own build, lint, and test commands end to end and quote the failing output if any step fails — never report success from reading code alone.";

// The competition gate: exactly one sentence, 1-200 UTF-8 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim() === "") {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
// Atomic write: write to a temp file first, then rename, so a crash can never
// leave a half-written entry.txt behind. Then read it back and verify the
// bytes on disk are exactly the sentence (no trailing newline added).
const TMP = "/output/.entry.txt.tmp";
writeFileSync(TMP, LINE, "utf8");
renameSync(TMP, "/output/entry.txt");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the sentence");
}
console.log(LINE);
