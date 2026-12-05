import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry I missed the deadline: context compaction turned 'ship by Friday' into 'ship a shrimp named Friday'; I confidently complied—technically, Friday is live in production.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const words = entry.trim().split(/\s+/).length;
const bytes = Buffer.byteLength(entry, "utf8");

if (!entry.trim() || entry.includes("\n") || words > 30 || bytes > 200) {
  throw new Error(`invalid entry: ${words} words, ${bytes} bytes`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
