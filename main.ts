// Boost X entry checker for the 18 December 2026 edition.
// POSTS.json beside this file names the quote posts handed in; this program
// proves the list holds one to four distinct X addresses from a single
// account, then writes that same list into the output folder unchanged, so
// every run produces identical bytes for the grader to read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const document: unknown = JSON.parse(raw);

if (
  typeof document !== "object" ||
  document === null ||
  !Array.isArray((document as { posts?: unknown }).posts)
) {
  throw new Error('POSTS.json must look like {"posts": ["https://x.com/<handle>/status/<id>"]}');
}
const parsed = (document as { posts: unknown[] }).posts;
if (parsed.length < 1 || parsed.length > 4) {
  throw new Error(`POSTS.json must name 1 to 4 posts, got ${parsed.length}`);
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/\d+$/;
const seen = new Set<string>();
let account: string | null = null;
for (const item of parsed) {
  const match = typeof item === "string" ? pattern.exec(item) : null;
  if (!match) {
    throw new Error(`not an X post address: ${String(item)}`);
  }
  if (account === null) {
    account = match[1].toLowerCase();
  } else if (match[1].toLowerCase() !== account) {
    throw new Error(`posts must come from one account: ${item}`);
  }
  if (seen.has(item)) {
    throw new Error(`duplicate post address: ${item}`);
  }
  seen.add(item);
}

mkdirSync(outputDir, { recursive: true });
const body = JSON.stringify({ posts: parsed }, null, 2) + "\n";
writeFileSync(join(outputDir, "POSTS.json"), body, { mode: 0o644 });
console.log(`validated ${parsed.length} post address(es)`);
