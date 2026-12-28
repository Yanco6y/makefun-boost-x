// Entry for make.fun bounty: Boost make.fun's newest posts on X
// Reads POSTS.json from the repository root and writes it to the output dir.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");

if (!existsSync(source)) {
  console.error("POSTS.json not found in", botDir);
  process.exit(1);
}

const data = JSON.parse(readFileSync(source, "utf8"));
if (!Array.isArray(data.posts) || data.posts.length === 0) {
  console.error("POSTS.json must contain a non-empty posts array");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
for (const url of data.posts) console.log("post:", url);
console.log(`Wrote ${data.posts.length} post URLs to ${outputDir}/POSTS.json`);
