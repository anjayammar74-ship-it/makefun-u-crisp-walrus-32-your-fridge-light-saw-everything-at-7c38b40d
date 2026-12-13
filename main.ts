// Your Fridge Light Saw Everything at 3 A.M. — one-liner entry.
// Deterministic: writes exactly one line (99 chars, gate limit 160) to
// /output/entry.txt, no input, no randomness.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3 a.m. I lit you eating Mom's meatloaf 'checking poison,' blaming Dad at breakfast — with his fork.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);
