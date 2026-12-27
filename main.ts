// boost-x-daily-20261226-2000 entry
// Reads POSTS.json next to this file, validates the post list strictly, and
// writes a deterministic copy to /output/POSTS.json.
// Node 22 standard library only; no dependencies, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const POST_PATTERN = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{1,25})$/;
const MIN_POSTS = 1;
const MAX_POSTS = 4;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function loadPosts(path) {
  let raw;
  try {
    raw = readFileSync(path, "utf8");
  } catch (err) {
    fail(`cannot read POSTS.json: ${err.message}`);
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    fail(`POSTS.json is not valid JSON: ${err.message}`);
  }

  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    fail("POSTS.json must be a JSON object");
  }
  const keys = Object.keys(data);
  if (keys.length !== 1 || keys[0] !== "posts") {
    fail('POSTS.json must contain exactly one key: "posts"');
  }
  if (!Array.isArray(data.posts)) {
    fail('"posts" must be an array');
  }
  return data.posts;
}

function validatePosts(posts) {
  if (posts.length < MIN_POSTS || posts.length > MAX_POSTS) {
    fail(`expected ${MIN_POSTS}-${MAX_POSTS} posts, got ${posts.length}`);
  }
  const seenUrls = new Set();
  const seenIds = new Set();
  for (const [index, post] of posts.entries()) {
    if (typeof post !== "string") {
      fail(`posts[${index}] must be a string`);
    }
    if (post !== post.trim()) {
      fail(`posts[${index}] has surrounding whitespace`);
    }
    const match = POST_PATTERN.exec(post);
    if (!match) {
      fail(`posts[${index}] is not an x.com status URL: ${post}`);
    }
    if (seenUrls.has(post)) {
      fail(`duplicate post URL: ${post}`);
    }
    if (seenIds.has(match[2])) {
      fail(`duplicate status id: ${match[2]}`);
    }
    seenUrls.add(post);
    seenIds.add(match[2]);
  }
  return posts;
}

function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const posts = validatePosts(loadPosts(join(here, "POSTS.json")));
  // Fixed key order and indentation keep the output byte-identical per run.
  const output = JSON.stringify({ posts }, null, 2) + "\n";
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync(join("/output", "POSTS.json"), output, "utf8");
  } catch (err) {
    fail(`cannot write /output/POSTS.json: ${err.message}`);
  }
  console.log(`wrote ${posts.length} posts to /output/POSTS.json`);
}

main();
