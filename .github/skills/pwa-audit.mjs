#!/usr/bin/env node
// skills/pwa-audit.mjs — Run Lighthouse PWA audit via lighthouserc.json
// Usage: node .github/skills/pwa-audit.mjs

import { existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const rcPath = resolve(root, 'lighthouserc.json');

if (!existsSync(rcPath)) {
  console.error('lighthouserc.json not found at project root.');
  process.exit(1);
}

console.log('Running Lighthouse PWA audit...');
try {
  execSync('npx -y @lhci/cli@0 autorun', { cwd: root, stdio: 'inherit' });
} catch {
  process.exit(1);
}
