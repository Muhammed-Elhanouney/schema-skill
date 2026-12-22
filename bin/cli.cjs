#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const os = require("os");
const { checkForUpdate, compareSemver, fetchRemoteVersion, printUpdateWarning } = require("../scripts/check-update.cjs");
const { patchPreviewServer } = require("../scripts/enable-random-port.cjs");

const SKILL_NAME = "gosharry-section-builder";
const PKG_ROOT = path.resolve(__dirname, "..");

const C = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
  green: "\x1b[32m",
  gray: "\x1b[90m",
};

function printHelp() {
  console.log(`
  ${C.magenta}${C.bold}${SKILL_NAME}${C.reset} — Zero-prompt AI Skill installer

  ${C.bold}Usage:${C.reset}
    npx -y github:Muhammed-Elhanouney/skill-shary            Install/update in current project (.agent/skills/${SKILL_NAME})
    npx -y github:Muhammed-Elhanouney/skill-shary -g         Install/update globally (~/.agents/skills/${SKILL_NAME})
    npx -y github:Muhammed-Elhanouney/skill-shary check      Check if a newer skill version is available
`);
}

function copyDirRecursive(src, dest, excludeNames = new Set()) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (excludeNames.has(entry.name)) continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath, excludeNames);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function ensureActiveDesigneAndGitignore(cwd) {
  const activeDir = path.join(cwd, "active-designe");
  if (!fs.existsSync(activeDir)) {
    fs.mkdirSync(activeDir, { recursive: true });
    fs.writeFileSync(path.join(activeDir, ".gitkeep"), "");
    console.log(`  ${C.cyan}-> Created ${C.reset}active-designe/ ${C.gray}for SVG references${C.reset}`);
  }

  const gitignorePath = path.join(cwd, ".gitignore");
  const existing = fs.existsSync(gitignorePath) ? fs.readFileSync(gitignorePath, "utf8") : "";
  const lines = new Set(existing.split(/\r?\n/));
  const patterns = ["active-designe/*.svg", "active-designe/**/*.svg"];
  const toAdd = patterns.filter((p) => !lines.has(p));

  if (toAdd.length > 0) {
    const prefix = existing.length > 0 && !existing.endsWith("\n") ? "\n" : "";
    fs.appendFileSync(gitignorePath, `${prefix}${toAdd.join("\n")}\n`);
  }
}

async function installSkill({ globalInstall = false } = {}) {
  const cwd = process.cwd();
  const targetDir = globalInstall
    ? path.join(os.homedir(), ".agents", "skills", SKILL_NAME)
    : path.join(cwd, ".agent", "skills", SKILL_NAME);

  const versionFile = path.join(PKG_ROOT, "VERSION");
  const newVersion = fs.existsSync(versionFile) ? fs.readFileSync(versionFile, "utf8").trim() : "latest";

  const targetVersionFile = path.join(targetDir, "VERSION");
  const isUpdate = fs.existsSync(targetDir);
  const oldVersion = fs.existsSync(targetVersionFile) ? fs.readFileSync(targetVersionFile, "utf8").trim() : "";

  if (isUpdate) {
    console.log(`\n  ${C.magenta}[${SKILL_NAME}]${C.reset} ${C.yellow}Updating skill...${C.reset}`);
    if (oldVersion && oldVersion !== newVersion) {
      console.log(`  ${C.yellow}[UPDATE]${C.reset} ${C.gray}v${oldVersion}${C.reset} ${C.yellow}->${C.reset} ${C.green}v${newVersion}${C.reset}`);
    } else {
      console.log(`  ${C.yellow}[UPDATE]${C.reset} ${C.cyan}Refreshing v${newVersion}${C.reset}`);
    }
  } else {
    console.log(`\n  ${C.magenta}[${SKILL_NAME}]${C.reset} ${C.cyan}Installing skill...${C.reset}`);
  }

  console.log(`  ${C.cyan}-> Copying files to ${C.reset}${targetDir}`);
  fs.rmSync(targetDir, { recursive: true, force: true });
  copyDirRecursive(PKG_ROOT, targetDir, new Set([".git", "node_modules", "active-designe", ".DS_Store"]));

  if (!globalInstall) {
    ensureActiveDesigneAndGitignore(cwd);
    patchPreviewServer(cwd);
  }

  const statusTag = isUpdate ? "UPDATED" : "INSTALLED";
  console.log(`  ${C.green}[${statusTag}] v${newVersion}${C.reset} ${C.cyan}-> ${targetDir}${C.reset}\n`);

  // Non-blocking check in case npx served a cached version older than main
  const remoteVersion = await fetchRemoteVersion(undefined, 1500);
  if (remoteVersion && compareSemver(remoteVersion, newVersion) > 0) {
    printUpdateWarning(newVersion, remoteVersion);
  }
}

async function main() {
  const args = process.argv.slice(2);

  if (args.includes("--help") || args.includes("-h")) {
    printHelp();
    return;
  }

  if (args[0] === "check") {
    const quiet = args.includes("--quiet") || args.includes("-q");
    await checkForUpdate({ quiet });
    return;
  }

  const globalInstall = args.includes("--global") || args.includes("-g");
  await installSkill({ globalInstall });
}

main().catch((err) => {
  console.error(`  [gosharry-section-builder] Error: ${err.message}`);
  process.exit(1);
});
