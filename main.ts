import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw);
if (!data || !Array.isArray(data.posts) || data.posts.length > 4) {
  throw new Error("POSTS.json must be {\"posts\":[...]} with at most 4 posts");
}
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
process.stdout.write(raw);
