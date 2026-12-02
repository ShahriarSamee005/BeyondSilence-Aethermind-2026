#!/usr/bin/env node
// Fails (exit 1) if messages/en.json and messages/bn.json don't have exactly the same keys.
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LOCALES = ['en', 'bn'];

/** Flatten nested keys: { a: { b: 'x' } } -> ['a.b'] */
function flatKeys(obj, prefix = '') {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return value !== null && typeof value === 'object' && !Array.isArray(value)
      ? flatKeys(value, path)
      : [path];
  });
}

const keys = Object.fromEntries(
  LOCALES.map((locale) => {
    const file = resolve(root, 'messages', `${locale}.json`);
    return [locale, new Set(flatKeys(JSON.parse(readFileSync(file, 'utf8'))))];
  }),
);

let failed = false;
for (const locale of LOCALES) {
  for (const other of LOCALES) {
    if (other === locale) continue;
    const missing = [...keys[other]].filter((key) => !keys[locale].has(key));
    if (missing.length > 0) {
      failed = true;
      console.error(
        `\n✗ messages/${locale}.json is missing ${missing.length} key(s) found in ${other}.json:`,
      );
      for (const key of missing) console.error(`  - ${key}`);
    }
  }
}

if (failed) {
  process.exit(1);
}
console.log(`✓ i18n keys match (${keys.en.size} keys in ${LOCALES.join(' + ')}).`);
