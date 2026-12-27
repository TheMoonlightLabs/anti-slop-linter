#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { lintText } from "./worker.js";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const json = args.includes("--json");
const fileArg = args.find((a) => !a.startsWith("-"));

let input = "";
if (fileArg) {
  input = readFileSync(fileArg, "utf8");
} else if (!process.stdin.isTTY) {
  input = readFileSync(0, "utf8");
} else {
  console.error("Usage: node cli.mjs <file> [--strict] [--json]");
  process.exit(2);
}

const result = lintText(input);
if (json) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Anti-Slop Score: ${result.slop_score}/100 (${result.findings.length} findings)`);
  for (const f of result.findings) {
    console.log(`  [${f.category}] "${f.match}" @ ${f.start}-${f.end} -> ${f.suggestion}`);
  }
}

if (strict && result.findings.length > 0) {
  process.exit(1);
}
