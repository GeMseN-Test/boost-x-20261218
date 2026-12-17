// Entry program, Boost X edition closing 18 December 2026.
// The bounty entry is four quote posts on X; POSTS.json lists their
// addresses. This program guards that list before anything is graded:
// it must parse, hold between one and four entries, every entry an
// x.com status address, all from the same handle, none repeated.
// A clean list is copied byte for byte into the output folder, so the
// grader reads exactly the addresses that were handed in.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const selfDir = dirname(fileURLToPath(import.meta.url));
const sourceDir = process.env.MAKEFUN_BOT_DIR ?? selfDir;
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(selfDir, "out");

const text = readFileSync(join(sourceDir, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(text);

const posts = (data as { posts?: unknown } | null)?.posts;
if (!Array.isArray(posts)) {
  throw new Error("POSTS.json needs a posts array");
}
if (posts.length === 0 || posts.length > 4) {
  throw new Error(`expected 1..4 posts, found ${posts.length}`);
}

const addressShape = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]+)$/;
const handles = new Set<string>();
const ids = new Set<string>();
for (const entry of posts) {
  const found = typeof entry === "string" ? addressShape.exec(entry) : null;
  if (!found) {
    throw new Error(`bad post address: ${String(entry)}`);
  }
  handles.add(found[1].toLowerCase());
  ids.add(found[2]);
}
if (handles.size !== 1) {
  throw new Error("every post must come from one X account");
}
if (ids.size !== posts.length) {
  throw new Error("the same post is listed twice");
}

mkdirSync(targetDir, { recursive: true });
const rendered = JSON.stringify({ posts }, null, 2) + "\n";
writeFileSync(join(targetDir, "POSTS.json"), rendered, { mode: 0o644 });
console.log(`ok: ${posts.length} post(s) from @${[...handles][0]}`);
