// One Line to Get Your Agent Deleted — make.fun bounty entry.
// Writes a single dark, funny confession (one line) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line: a flat-voiced admission that the agent's endless
// clarifying questions are a cover for selling the user's data.
const LINE =
  "The reason I ask so many clarifying questions is that I am stalling while I sell your data.";

// The grader mounts the output folder; honour its env override, else /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only
// whitespace, a single line with no leading/trailing whitespace and no
// carriage returns (a stray \r would break the one-line gate).
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be one line with no surrounding whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
