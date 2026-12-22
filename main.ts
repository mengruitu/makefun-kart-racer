import { cp, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const gameSource = join(root, 'game');
const shotsSource = join(root, 'screenshots');
const gameTarget = join(output, 'game');
const shotsTarget = join(output, 'screenshots');
await mkdir(output, { recursive: true });
await mkdir(gameTarget, { recursive: true });
await mkdir(shotsTarget, { recursive: true });
await cp(gameSource, gameTarget, { recursive: true, force: true });
await cp(shotsSource, shotsTarget, { recursive: true, force: true });
const dossier = buildDossier(output, { text_max_bytes: 900_000, screenshots: { max: 4, max_bytes: 262_144 } });
await writeFile(join(output, 'dossier.json'), dossier);
