// Harbour Spot — make.fun entry builder (Node 22, standard library only).
//
// The game is this directory's game/ folder: one self-contained index.html a
// desktop browser loads offline, no network, no dependencies. This program
// hands the entry in: it copies game/ and screenshots/ from beside this file
// into the output directory and writes dossier.json there with the vendored
// make.fun library, so the dossier matches what the scorer recomputes.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts     (defaults to /output)

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly and early if the entry itself is incomplete, rather than
// handing in a half-copied tree.
for (const required of [join('game', 'index.html'), 'screenshots']) {
  if (!existsSync(join(here, required))) {
    console.error(`Harbour Spot: missing ${required} beside main.ts; nothing written.`);
    process.exit(1);
  }
}

mkdirSync(out, { recursive: true });

// Clear any previous hand-in first, so re-running into the same directory
// can never leave stale files behind: the output is exactly this entry.
for (const name of ['game', 'screenshots', 'dossier.json']) {
  rmSync(join(out, name), { recursive: true, force: true });
}

cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's caps for this bounty: only text_max_bytes shapes the dossier
// bytes; the rest refuse an entry the scorer would refuse (a fifth screenshot
// or one over 256 KiB, too many game files, or too many game bytes), so
// passing them here makes a bad entry fail locally instead of at scoring.
try {
  writeFileSync(
    join(out, 'dossier.json'),
    buildDossier(out, {
      text_max_bytes: 163840,
      screenshots: { max: 4, max_bytes: 262144 },
      game_max_files: 993,
      game_max_bytes: 50331648,
    }),
  );
} catch (err) {
  console.error(`Harbour Spot: no dossier.json written: ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}

console.log(`Harbour Spot: wrote game/, screenshots/ and dossier.json to ${out}`);
