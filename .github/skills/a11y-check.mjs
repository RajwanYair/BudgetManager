#!/usr/bin/env node
// skills/a11y-check.mjs — Accessibility scan using axe-core against the dev server
// Usage: node .github/skills/a11y-check.mjs
// Requires a running dev server (npm run dev) or starts one temporarily.

import { execSync, spawn } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const TARGET = process.env.A11Y_URL ?? 'http://localhost:5173';

console.log(`Running axe-core accessibility scan against ${TARGET}...`);
console.log('Ensure the dev server is running (npm run dev) before running this skill.\n');

try {
  execSync(
    `npx -y axe-cli@4 "${TARGET}" --exit`,
    { cwd: root, stdio: 'inherit' }
  );
  console.log('\n\x1b[32m✓ No critical accessibility violations\x1b[0m');
} catch {
  console.error('\n\x1b[31m✗ Accessibility violations found\x1b[0m');
  process.exit(1);
}
