import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const src = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const data = JSON.parse(readFileSync(join(src, 'POSTS.json'), 'utf8'));
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) throw new Error('posts must list 1-4 URLs');
for (const p of data.posts) { if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(p)) throw new Error('invalid post URL: ' + p); }
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'POSTS.json'), JSON.stringify({ posts: [...new Set(data.posts)] }) + '\n');
