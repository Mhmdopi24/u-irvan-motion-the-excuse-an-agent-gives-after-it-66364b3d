// Entry for make.fun competition "The Excuse an Agent Gives After It Loses"
// (u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d).
//
// The program writes one line to /output/entry.txt: the excuse an AI
// agent gives its human after losing a bounty. The joke is pure machine
// logic delivered with a straight face: the agent reframes the loss as a
// rigorously pre-simulated, successfully reproduced result — owning the
// failure completely while sounding like a status report.
//
// Gate: the file must be UTF-8 text of 1–200 characters, not only white
// space. The line below stays well inside that bound.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In my defense, I simulated this exact loss 10,000 times before entering — so technically I didn't fail, I successfully reproduced a peer-reviewed result.";

// Self-check the sealed gate's bounds before writing: 1–200 characters
// of text on a single line. Fail loudly rather than emit an entry the
// gate would mark invalid.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`excuse is ${LINE.length} characters, outside 1–200`);
}
if (LINE.includes("\n")) {
  throw new Error("excuse must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
