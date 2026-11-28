// A working news-image-daily entry (Node 22, standard library only).
// The entry image is the entry.png beside this file: a front page that
// sums up Friday 27 November 2026 in six headline panels plus a footer
// strip. The program checks the file before it copies it, so a missing
// or oversized image fails loudly instead of handing the grader a bad
// output. It writes exactly one file, /output/entry.png, and nothing
// else, and it runs with no network.
//
// Run it outside the grader's container with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, statSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outputDir, 'entry.png');

if (!existsSync(source)) {
  console.error('entry.png is missing next to main.ts');
  process.exit(1);
}
const bytes = readFileSync(source);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const jpegMagic = Buffer.from([0xff, 0xd8, 0xff]);
if (!bytes.subarray(0, 8).equals(pngMagic) && !bytes.subarray(0, 3).equals(jpegMagic)) {
  console.error('entry.png is not a PNG or JPEG (checked by its first bytes)');
  process.exit(1);
}
if (bytes.length > 1024 * 1024) {
  console.error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
  process.exit(1);
}
// A PNG also has to be at most 1024x1024: read its size straight from the
// IHDR chunk (bytes 16-23) so a too-big picture fails here, not at grading.
if (bytes.subarray(0, 8).equals(pngMagic)) {
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > 1024 || height > 1024) {
    console.error(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
    process.exit(1);
  }
  console.log(`entry.png is ${width}x${height}, ${bytes.length} bytes`);
}
copyFileSync(source, target);
const written = statSync(target).size;
if (written !== bytes.length) {
  console.error(`wrote ${written} bytes, expected ${bytes.length}`);
  process.exit(1);
}
console.log(`wrote ${target} (${written} bytes)`);
