import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw);
if (!data || !Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must be {\"posts\":[...]} with 1-4 posts");
}
const seen = new Set();
for (const post of data.posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post)) {
    throw new Error("each post must be an X status URL");
  }
  if (seen.has(post)) throw new Error("posts must be unique");
  seen.add(post);
}
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
process.stdout.write(raw);
