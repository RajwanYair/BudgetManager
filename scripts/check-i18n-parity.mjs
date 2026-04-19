#!/usr/bin/env node
/**
 * Check i18n key parity between Hebrew and English locale files.
 * Usage: node scripts/check-i18n-parity.mjs
 */
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const he = JSON.parse(readFileSync(resolve(root, 'src/i18n/he.json'), 'utf8'));
const en = JSON.parse(readFileSync(resolve(root, 'src/i18n/en.json'), 'utf8'));

const heKeys = new Set(Object.keys(he));
const enKeys = new Set(Object.keys(en));

const missingInEn = [...heKeys].filter(k => !enKeys.has(k));
const missingInHe = [...enKeys].filter(k => !heKeys.has(k));

let hasErrors = false;

if (missingInEn.length > 0) {
    console.error('❌ Keys in he.json missing from en.json:');
    for (const key of missingInEn) console.error(`   - ${key}`);
    hasErrors = true;
}

if (missingInHe.length > 0) {
    console.error('❌ Keys in en.json missing from he.json:');
    for (const key of missingInHe) console.error(`   - ${key}`);
    hasErrors = true;
}

if (!hasErrors) {
    console.log(`✅ i18n parity OK — ${heKeys.size} keys in both locales`);
}

process.exit(hasErrors ? 1 : 0);
