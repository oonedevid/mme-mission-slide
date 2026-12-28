#!/usr/bin/env node
/**
 * Builds locales/bundle.js from locales/*.json.
 *
 * Why: index.html must work when opened directly from disk (file://), where
 * browsers block fetch() of local JSON files. The bundle exposes the same
 * dictionaries as window.MME_LOCALES; when the deck is served over http(s)
 * the runtime fetches the JSON files directly instead.
 *
 * Usage: node tools/build-locales.mjs
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const localeDir = join(root, 'locales');

const bundle = {};
for (const file of readdirSync(localeDir).filter(f => f.endsWith('.json')).sort()) {
  const code = file.replace(/\.json$/, '');
  bundle[code] = JSON.parse(readFileSync(join(localeDir, file), 'utf8'));
}

const banner = `/* AUTO-GENERATED from locales/*.json by tools/build-locales.mjs — do not edit by hand.\n   Edit the JSON files, then run: node tools/build-locales.mjs */\n`;
const out = banner + 'window.MME_LOCALES = ' + JSON.stringify(bundle, null, 2) + ';\n';
writeFileSync(join(localeDir, 'bundle.js'), out, 'utf8');

const summary = Object.keys(bundle).map(k => `${k}: ${bundle[k].slides ? Object.keys(bundle[k].slides).length : 0} slides`).join(', ');
console.log(`locales/bundle.js written (${(out.length / 1024).toFixed(1)} KB) — ${summary}`);
