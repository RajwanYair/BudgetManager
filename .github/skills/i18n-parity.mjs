#!/usr/bin/env node
// skills/i18n-parity.mjs — i18n parity check with colored output
// Usage: node .github/skills/i18n-parity.mjs

import { execSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const script = resolve(root, 'scripts', 'check-i18n-parity.mjs');

console.log('Checking i18n key parity (en.json vs he.json)...\n');
try {
  execSync(`node "${script}"`, { cwd: root, stdio: 'inherit' });
  console.log('\n\x1b[32m✓ i18n parity check passed\x1b[0m');
} catch {
  console.error('\n\x1b[31m✗ i18n parity check failed\x1b[0m');
  process.exit(1);
}
