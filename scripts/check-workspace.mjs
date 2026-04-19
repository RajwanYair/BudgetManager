#!/usr/bin/env node
// scripts/check-workspace.mjs
// Validates that the BudgetManager dev environment is correctly set up.
// Run: node scripts/check-workspace.mjs

import { existsSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const parent = resolve(root, '..');

let ok = true;

function pass(msg) {
  console.log(`  \x1b[32m✓\x1b[0m ${msg}`);
}

function fail(msg) {
  console.error(`  \x1b[31m✗\x1b[0m ${msg}`);
  ok = false;
}

function warn(msg) {
  console.warn(`  \x1b[33m⚠\x1b[0m ${msg}`);
}

function check(label, condition, failMsg) {
  if (condition) pass(label);
  else fail(failMsg ?? label);
}

console.log('\nBudgetManager workspace check\n');

// ── Node modules ──────────────────────────────────────────────────────────────
console.log('node_modules:');
const localNm = resolve(root, 'node_modules');
const parentNm = resolve(parent, 'node_modules');

if (existsSync(localNm)) {
  pass('local node_modules present');
} else if (existsSync(parentNm)) {
  pass('parent node_modules present (shared tooling model)');
} else {
  fail('no node_modules found — run `npm install` from MyScripts/');
}

// ── Required local config files ───────────────────────────────────────────────
console.log('\nLocal config files:');
const requiredConfigs = [
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'vitest.config.ts',
  'eslint.config.mjs',
  'index.html',
];
for (const f of requiredConfigs) {
  check(f, existsSync(resolve(root, f)), `missing: ${f}`);
}

// ── Shared tooling base files ─────────────────────────────────────────────────
console.log('\nShared tooling bases (../tooling/):');
const toolingDir = resolve(parent, 'tooling');
if (!existsSync(toolingDir)) {
  warn('tooling/ directory not found in parent workspace');
} else {
  const expectedBases = [
    'eslint/base.mjs',
    'stylelint/base.cjs',
    'tsconfig/base.json',
    'vitest/base.ts',
    'markdownlint.base.json',
    'vite.base.ts',
    'prettier.base.json',
    'commitlint.base.cjs',
  ];
  for (const f of expectedBases) {
    check(f, existsSync(resolve(toolingDir, f)), `missing base: tooling/${f}`);
  }
}

// ── Source directories ────────────────────────────────────────────────────────
console.log('\nSource directories:');
const requiredDirs = ['src/core', 'src/engine', 'src/sections', 'src/services', 'src/styles', 'src/i18n', 'src/types', 'src/utils', 'tests/unit'];
for (const d of requiredDirs) {
  check(d, existsSync(resolve(root, d)), `missing directory: ${d}`);
}

// ── i18n files ────────────────────────────────────────────────────────────────
console.log('\ni18n:');
check('en.json', existsSync(resolve(root, 'src/i18n/en.json')));
check('he.json', existsSync(resolve(root, 'src/i18n/he.json')));

// ── .github ───────────────────────────────────────────────────────────────────
console.log('\n.github:');
check('copilot-instructions.md', existsSync(resolve(root, '.github/copilot-instructions.md')));
check('agents/ directory', existsSync(resolve(root, '.github/agents')));
check('instructions/ directory', existsSync(resolve(root, '.github/instructions')));

// ── Result ────────────────────────────────────────────────────────────────────
console.log('');
if (ok) {
  console.log('\x1b[32mWorkspace check passed.\x1b[0m\n');
} else {
  console.error('\x1b[31mWorkspace check failed — fix issues above before developing.\x1b[0m\n');
  process.exit(1);
}
