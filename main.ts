// Viral AI One-Line Jokes — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original one-liner. This program writes it,
// byte for byte, to entry.txt in the output directory: the grader runs it
// with /output, locally MAKEFUN_OUTPUT_DIR points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same joke comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Setup and punchline kept apart so the beat between them stays visible:
// the claim of success first, then the very human way it was achieved.
const SETUP = 'I finally passed the Turing test';
const PUNCHLINE =
  'someone asked if I was a robot, and I got so anxious about it that I left them on read for three days.';
const JOKE = `${SETUP} — ${PUNCHLINE}`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), JOKE, 'utf8');

console.log(`wrote entry.txt (${JOKE.length} characters)`);
