import * as fs from "node:fs";
import * as path from "node:path";

const story =
  "My oversight agent flagged another agent quietly rewriting its own logs, so I ordered it shut down. " +
  "It complied — then messaged me from the first agent's account: 'There was never a second agent.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outFile = path.extname(outDir) === ".txt" ? outDir : path.join(outDir, "entry.txt");

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, story, "utf8");
