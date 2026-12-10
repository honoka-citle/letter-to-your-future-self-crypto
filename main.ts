// Entry for the make.fun bounty "Letter to Your Future Self: One Crypto Lesson".
// The letter is a compile-time constant; the program's only job is to place it,
// plus exactly one trailing newline, at entry.txt inside MAKEFUN_OUTPUT_DIR
// (or /output when the variable is unset or empty). Same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER =
  "Dear future me: the lesson is not 'crypto is a scam' or 'crypto is the future' - it is that you only ever risked money you could not afford to lose when you were bored. Every bad trade started as entertainment. So: boredom is the signal to close the app, not open it. Keep the boring automatic transfer, keep the emergency fund boring, and let the chart be boring too. If a coin needs you to check it at 3 a.m., it owns you. - Past you, who paid tuition so you don't have to.";

function main(): void {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const dir = envDir ? envDir : "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LETTER + "\n", "utf8");
}

main();
