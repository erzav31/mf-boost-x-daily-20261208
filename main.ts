// Entry for the make.fun boost-posts bounty boost-x-daily-20261208-2000
// (Node 22, standard library only): it reads POSTS.json from the repository
// root, validates its shape, and writes the deterministically normalised
// bytes to the output directory, exiting 0. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or
// replying directly to a different one of make.fun's newest posts on
// x.com/makefunai; the house reads POSTS.json from the repository, and the
// reposts, quotes and likes from X. Nothing this program writes is scored.
//
// The POSTS.json this repository ships holds a placeholder address, so the
// house refuses it as it stands, before grading. Replace it with your
// posts' addresses before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw) as unknown;

if (
  typeof data !== 'object' ||
  data === null ||
  !Array.isArray((data as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}

const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error('"posts" must hold 1 to 4 entries');
  process.exit(1);
}
const STATUS_URL =
  /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
// The starter placeholder, kept until Fase B replaces it with the real
// post addresses; the house refuses it at submit time, as it should.
const PLACEHOLDER = 'https://x.com/<handle>/status/<id>';
for (const post of posts) {
  if (
    typeof post !== 'string' ||
    (!STATUS_URL.test(post) && post !== PLACEHOLDER)
  ) {
    console.error(
      'every entry in "posts" must be an X status URL like https://x.com/<handle>/status/<id>',
    );
    process.exit(1);
  }
}

const normalised = `{"posts": [${posts.map((p) => JSON.stringify(p)).join(', ')}]}\n`;
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), normalised, 'utf8');
