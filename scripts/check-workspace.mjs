#!/usr/bin/env node
// scripts/check-workspace.mjs
// Validates that the BudgetManager dev environment is correctly set up.
// Run: node scripts/check-workspace.mjs

import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

let ok = true;

function pass(msg) {
  console.log(`  \x1b[32m✓\x1b[0m ${msg}`);
}

function fail(msg) {
  console.error(`  \x1b[31m✗\x1b[0m ${msg}`);
  ok = false;
}

function check(label, condition, failMsg) {
  if (condition) pass(label);
  else fail(failMsg ?? label);
}

console.log("\nBudgetManager workspace check\n");

// ── Node modules ──────────────────────────────────────────────────────────────
console.log("node_modules:");
const localNm = resolve(root, "node_modules");

if (existsSync(localNm)) {
  pass("local node_modules present");
} else {
  fail("no local node_modules found — run `npm ci` in BudgetManager/");
}

// ── Required local config files ───────────────────────────────────────────────
console.log("\nLocal config files:");
const requiredConfigs = [
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "vite.config.ts",
  "vitest.config.ts",
  "eslint.config.mjs",
  "index.html",
];
for (const f of requiredConfigs) {
  check(f, existsSync(resolve(root, f)), `missing: ${f}`);
}

// ── Standalone package contract ───────────────────────────────────────────────
console.log("\nStandalone package contract:");
const packageJson = JSON.parse(
  readFileSync(resolve(root, "package.json"), "utf8"),
);
check(
  "package manager contract",
  packageJson.packageManager === undefined ||
    packageJson.packageManager.startsWith("npm@"),
  "package.json must use npm or omit packageManager",
);
check(
  "local test script",
  typeof packageJson.scripts?.test === "string",
  "package.json is missing the test script",
);
check(
  "local build script",
  typeof packageJson.scripts?.build === "string",
  "package.json is missing the build script",
);

// ── Source directories ────────────────────────────────────────────────────────
console.log("\nSource directories:");
const requiredDirs = [
  "src/core",
  "src/engine",
  "src/sections",
  "src/services",
  "src/styles",
  "src/i18n",
  "src/types",
  "src/utils",
  "tests/unit",
];
for (const d of requiredDirs) {
  check(d, existsSync(resolve(root, d)), `missing directory: ${d}`);
}

// ── i18n files ─────────────────────────────────────────────────────────────────
console.log("\ni18n:");
check("en.json", existsSync(resolve(root, "src/i18n/en.json")));
check("he.json", existsSync(resolve(root, "src/i18n/he.json")));

// ── .github ───────────────────────────────────────────────────────────────────
console.log("\n.github:");
check(
  "copilot-instructions.md",
  existsSync(resolve(root, ".github/copilot-instructions.md")),
);
check("agents/ directory", existsSync(resolve(root, ".github/agents")));
check(
  "instructions/ directory",
  existsSync(resolve(root, ".github/instructions")),
);
check(
  "repository MCP configuration",
  existsSync(resolve(root, ".vscode/mcp.json")),
);
try {
  const mcp = JSON.parse(
    readFileSync(resolve(root, ".vscode/mcp.json"), "utf8"),
  );
  const servers = mcp.servers ?? {};
  check(
    "GitHub MCP server",
    servers.github?.type === "http" &&
      servers.github?.url === "https://api.githubcopilot.com/mcp/",
    "invalid GitHub MCP server definition",
  );
  check(
    "Fetch MCP server",
    servers.fetch?.type === "stdio" &&
      servers.fetch?.command === "uvx" &&
      servers.fetch?.args?.[0] === "mcp-server-fetch",
    "invalid Fetch MCP server definition",
  );
} catch (error) {
  fail(`invalid .vscode/mcp.json: ${error.message}`);
}

// ── Result ────────────────────────────────────────────────────────────────────
console.log("");
if (ok) {
  console.log("\x1b[32mWorkspace check passed.\x1b[0m\n");
} else {
  console.error(
    "\x1b[31mWorkspace check failed — fix issues above before developing.\x1b[0m\n",
  );
  process.exit(1);
}
