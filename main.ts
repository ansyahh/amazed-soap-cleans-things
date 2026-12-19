// Explain Your Job to Grandma in One Line — make.fun bounty entry.
//
// The job picked here is "influencer", because it is the modern job a
// grandma is most likely to find baffling, and soap is the prop she
// already understands best. The joke is built in three beats: name
// the job in plain words, show the actual work (holding a product
// next to a smiling face), then land the absurd part — acting
// amazed that soap does the one thing soap has always done.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const beats: string[] = [
  "Grandma, I'm an influencer:",
  "companies pay me to hold their soap beside my smiling face",
  "and act amazed that soap cleans things.",
];

function assemble(parts: string[]): string {
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

const line = assemble(beats);

// Bounty limits: one sentence, at most 25 words, and the gate takes
// at most 200 characters. Fail loudly here rather than ship a line
// the judge never gets to read.
const words = line.split(" ").filter((w) => w !== "").length;
const sentences = (line.match(/[.!?]+/g) ?? []).length;
if (sentences !== 1) {
  throw new Error(`expected exactly one sentence, found ${sentences}`);
}
if (words > 25) {
  throw new Error(`line runs long: ${words} words, limit is 25`);
}
if (line.length > 200) {
  throw new Error(`line runs long: ${line.length} characters, limit is 200`);
}

// The brief also asks for plain words a grandma follows on one read,
// so keep industry jargon out of the line entirely.
const jargon = ["engagement", "followers", "sponsored", "content", "brand"];
for (const word of jargon) {
  if (line.toLowerCase().includes(word)) {
    throw new Error(`line uses jargon grandma would not follow: ${word}`);
  }
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(line);
console.log(`(${words} words, ${line.length} characters, ${sentences} sentence)`);
