// Hands in the list of X posts for the make.fun reposts bounty.
// Node 22, standard library only, no network.
//
// It reads POSTS.json sitting next to this file and writes a copy of it
// into the output directory. Try it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceDir = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Stops the run with a readable reason and a non-zero exit code.
function refuse(reason: string): never {
  console.error('POSTS.json is not valid: ' + reason);
  process.exit(2);
}

// A post address is a status link on x.com or twitter.com (www. or mobile.
// allowed in front), ending in an id made of digits only.
const statusAddress = /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/status\/([0-9]+)$/;

let listBytes: Buffer;
try {
  listBytes = readFileSync(join(sourceDir, 'POSTS.json'));
} catch {
  refuse('the file could not be read beside main.ts.');
}

let list: unknown;
try {
  list = JSON.parse(listBytes.toString('utf8'));
} catch {
  refuse('it does not parse as JSON.');
}

if (list === null || typeof list !== 'object' || Array.isArray(list)) {
  refuse('the top level must be an object with a "posts" list.');
}
const posts = (list as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 15) {
  refuse('"posts" must be a list of 1 to 15 addresses.');
}

const seenIds = new Set<string>();
for (const [index, entry] of posts.entries()) {
  const where = 'post ' + (index + 1);
  if (typeof entry !== 'string') refuse(where + ' is not a text address.');
  // Name the common slips one by one, so the fix is obvious from the message.
  if (entry.length === 0) refuse(where + ' is an empty string.');
  if (/\s/.test(entry)) refuse(where + ' has a space or line break in it: ' + JSON.stringify(entry));
  const tailAt = entry.search(/[?#]/);
  if (tailAt !== -1) {
    refuse(where + ' still carries a share suffix; keep only ' + JSON.stringify(entry.slice(0, tailAt)));
  }
  const found = statusAddress.exec(entry);
  if (!found) {
    refuse(where + ' is not an x.com or twitter.com status address with a digit-only id: ' + JSON.stringify(entry));
  }
  if (seenIds.has(found[1])) refuse(where + ' repeats status id ' + found[1] + '.');
  seenIds.add(found[1]);
}

// The output directory is provided for us and may be a mount we cannot
// remove, so it is only ensured here, never cleared or replaced.
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'POSTS.json'), listBytes);
console.log('Handed in ' + posts.length + ' post(s) to ' + targetDir);
