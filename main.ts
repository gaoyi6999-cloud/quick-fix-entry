import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "Day 3 update: the five-minute fix is done,",
  "the rewrite is beautiful,",
];
const setup = parts.join(" ");
const payoff = "and nobody ask what the button does now.";
const line = [setup, payoff].join(" ");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);
