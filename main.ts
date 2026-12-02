// Entry program for the make.fun bounty
// "post-x-the-agent-builds-a-game-from-20261202-0800".
//
// The entry itself is the X post (a native video of the game below being
// built and played). This program's whole job is to hand the post's address
// to the grader: it copies POST.json from the repository root (the bot dir)
// into the output dir, byte for byte, and prints nothing on success.
//
// Outside the grader's container, run it with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The game itself is index.html in this repository — open it in any browser.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
