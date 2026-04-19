#!/usr/bin/env node
// skills/security-scan.mjs — Run npm audit and report high/critical vulnerabilities
// Usage: node .github/skills/security-scan.mjs

import { execSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

console.log('Running npm audit (high + critical)...\n');

try {
  execSync('npm audit --audit-level=high', { cwd: root, stdio: 'inherit' });
  console.log('\n\x1b[32m✓ No high or critical vulnerabilities found\x1b[0m');
} catch {
  console.error('\n\x1b[31m✗ High or critical vulnerabilities detected — review npm audit output above\x1b[0m');
  process.exit(1);
}
