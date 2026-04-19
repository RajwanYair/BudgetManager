#!/usr/bin/env node
// skills/bundle-size.mjs — Build and report gzip size of the main JS chunk
// Usage: node .github/skills/bundle-size.mjs

import { execSync } from 'node:child_process';
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const dist = resolve(root, 'dist', 'assets');

console.log('Building production bundle...');
execSync('npx vite build', { cwd: root, stdio: 'inherit' });

const files = readdirSync(dist).filter((f) => f.endsWith('.js'));
if (files.length === 0) {
  console.error('No JS files found in dist/assets.');
  process.exit(1);
}

let totalRaw = 0;
let totalGzip = 0;

console.log('\nBundle sizes:');
for (const file of files.sort()) {
  const filePath = resolve(dist, file);
  const raw = statSync(filePath).size;
  const gz = gzipSync(readFileSync(filePath)).length;
  totalRaw += raw;
  totalGzip += gz;
  console.log(`  ${file}: ${(raw / 1024).toFixed(1)} KB raw, ${(gz / 1024).toFixed(1)} KB gzip`);
}

console.log(`\nTotal: ${(totalRaw / 1024).toFixed(1)} KB raw, ${(totalGzip / 1024).toFixed(1)} KB gzip`);

const WARN_THRESHOLD_KB = 50;
if (totalGzip / 1024 > WARN_THRESHOLD_KB) {
  console.warn(`\nWARNING: total gzip size exceeds ${WARN_THRESHOLD_KB} KB`);
}
