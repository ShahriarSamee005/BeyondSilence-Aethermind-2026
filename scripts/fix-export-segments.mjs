#!/usr/bin/env node
/**
 * Workaround for a Next.js 16.5 static-export bug on Windows.
 *
 * `next build` (output: 'export') copies segment-prefetch files to
 * `out/<route>/__next.<segment.path>.txt`. It builds that name by replacing "/"
 * with "." in a path from `path.relative()`, which on Windows uses "\" — so the
 * files land in nested folders (`__next.$d$locale/!KG…/__PAGE__.txt`) instead of
 * the flat names the client router fetches (`__next.$d$locale.!KG….__PAGE__.txt`),
 * and every prefetch 404s.
 *
 * This script flattens those folders. On Linux/macOS (e.g. Vercel) there is
 * nothing to flatten and it is a no-op. Remove it once Next.js fixes the bug.
 */
import { promises as fs } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'out');
const PREFIX = '__next.';

async function listFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const full = join(dir, entry.name);
      return entry.isDirectory() ? listFiles(full) : [full];
    }),
  );
  return nested.flat();
}

async function flatten(dir) {
  let moved = 0;
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const full = join(dir, entry.name);
    if (entry.name.startsWith(PREFIX)) {
      // e.g. out/en/__next.$d$locale/!KG…/__PAGE__.txt -> out/en/__next.$d$locale.!KG….__PAGE__.txt
      for (const file of await listFiles(full)) {
        const flatName = `${entry.name}.${relative(full, file).split(sep).join('.')}`;
        await fs.rename(file, join(dir, flatName));
        moved += 1;
      }
      await fs.rm(full, { recursive: true, force: true });
    } else {
      moved += await flatten(full);
    }
  }
  return moved;
}

try {
  await fs.access(outDir);
} catch {
  console.error('fix-export-segments: no out/ folder — run `next build` first.');
  process.exit(1);
}

const moved = await flatten(outDir);
console.log(
  moved > 0
    ? `✓ fix-export-segments: flattened ${moved} segment prefetch file(s) in out/.`
    : '✓ fix-export-segments: nothing to flatten.',
);
