// Boost X Dec 22 entry validator.
// Reads POSTS.json from the bot directory, checks that it names one to
// four quote posts from a single X account, and copies the file into
// the output directory unchanged when every check passes.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(botDir, "POSTS.json");
const statusPattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/;

function fail(message: string): never {
  console.error(`POSTS.json rejected: ${message}`);
  process.exit(1);
}

if (!existsSync(postsPath)) {
  fail(`no POSTS.json found at ${postsPath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(postsPath, "utf8"));
} catch (error) {
  fail(`POSTS.json is not valid JSON (${(error as Error).message})`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("POSTS.json must be a JSON object");
}

const posts = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must carry a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected 1 to 4 posts, found ${posts.length}`);
}

const handles = new Set<string>();
const seenLinks = new Set<string>();
const seenIds = new Set<string>();
const links: string[] = [];

for (const [index, entry] of posts.entries()) {
  if (typeof entry !== "string") {
    fail(`posts[${index}] is not a string`);
  }
  const match = statusPattern.exec(entry);
  if (!match) {
    fail(`posts[${index}] is not an X status link: ${entry}`);
  }
  const [, handle, id] = match;
  handles.add(handle.toLowerCase());
  const normalized = entry.replace(/\/$/, "");
  if (seenLinks.has(normalized)) {
    fail(`duplicate post link: ${entry}`);
  }
  if (seenIds.has(id)) {
    fail(`duplicate post id: ${id}`);
  }
  seenLinks.add(normalized);
  seenIds.add(id);
  links.push(entry);
}

if (handles.size !== 1) {
  fail(`all posts must come from one X account, found ${[...handles].join(", ")}`);
}

mkdirSync(outputDir, { recursive: true });
const destination = join(outputDir, "POSTS.json");
copyFileSync(postsPath, destination);

const [handle] = handles;
console.log(`Distinct post ids verified: ${seenIds.size} of ${links.length}`);
console.log(`POSTS.json accepted: ${links.length} quote(s) by @${handle}`);
for (const [index, link] of links.entries()) {
  console.log(`  ${index + 1}) ${link}`);
}
console.log(`Verified copy written to ${destination}`);
