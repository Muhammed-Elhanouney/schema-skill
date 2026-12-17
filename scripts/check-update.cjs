#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const os = require("os");
const https = require("https");

const DEFAULT_REMOTE_VERSION_URL =
  process.env.GOSHARRY_SKILL_VERSION_URL ||
  "https://raw.githubusercontent.com/Muhammed-Elhanouney/skill-shary/main/VERSION";

const UPDATE_CMD = "npx -y github:Muhammed-Elhanouney/skill-shary";

const C = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  yellow: "\x1b[33m",
  brightYellow: "\x1b[93m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  gray: "\x1b[90m",
};

/**
 * Compare two semver strings (e.g., "1.5.0" vs "1.6.0").
 * Returns 1 if a > b, -1 if a < b, 0 if equal.
 */
function compareSemver(a, b) {
  const pa = String(a || "").trim().replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
  const pb = String(b || "").trim().replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length, 3);
  for (let i = 0; i < len; i++) {
    const va = pa[i] || 0;
    const vb = pb[i] || 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

/**
 * Locate the installed skill VERSION file (project-local first, then global).
 */
function findInstalledVersionFile(cwd = process.cwd()) {
  const candidates = [
    path.join(cwd, ".agent", "skills", "gosharry-section-builder", "VERSION"),
    path.join(os.homedir(), ".agents", "skills", "gosharry-section-builder", "VERSION"),
    path.resolve(__dirname, "..", "VERSION"),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

/**
 * Fetch remote VERSION text with a short timeout.
 */
function fetchRemoteVersion(url = DEFAULT_REMOTE_VERSION_URL, timeoutMs = 2500) {
  return new Promise((resolve) => {
    const req = https.get(url, { timeout: timeoutMs }, (res) => {
      if (res.statusCode !== 200) {
        res.resume();
        return resolve(null);
      }
      let data = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => {
        data += chunk;
      });
      res.on("end", () => {
        const trimmed = data.trim();
        resolve(trimmed || null);
      });
    });
    req.on("timeout", () => {
      req.destroy();
      resolve(null);
    });
    req.on("error", () => resolve(null));
  });
}

/**
 * Print a prominent terminal warning when a newer version is available.
 */
function printUpdateWarning(localVersion, remoteVersion) {
  const line = "─".repeat(62);
  console.warn("");
  console.warn(`  ${C.brightYellow}${C.bold}╭${line}╮${C.reset}`);
  console.warn(`  ${C.brightYellow}${C.bold}│ ⚠  [gosharry-section-builder] Update Available!${" ".repeat(14)}│${C.reset}`);
  console.warn(`  ${C.brightYellow}${C.bold}├${line}┤${C.reset}`);
  console.warn(
    `  ${C.yellow}│${C.reset}  Installed: ${C.gray}v${localVersion}${C.reset}   →   Latest: ${C.green}${C.bold}v${remoteVersion}${C.reset}`
  );
  console.warn(`  ${C.yellow}│${C.reset}  Run this command to update now:`);
  console.warn(`  ${C.yellow}│${C.reset}    ${C.cyan}${C.bold}${UPDATE_CMD}${C.reset}`);
  console.warn(`  ${C.brightYellow}${C.bold}╰${line}╯${C.reset}`);
  console.warn("");
}

/**
 * Check for updates and optionally print terminal output.
 */
async function checkForUpdate({ cwd = process.cwd(), quiet = false } = {}) {
  const versionFile = findInstalledVersionFile(cwd);
  if (!versionFile) {
    if (!quiet) {
      console.log(`  ${C.gray}[gosharry-section-builder] Skill is not installed in this project yet.${C.reset}`);
    }
    return { installed: false, updateAvailable: false };
  }

  const localVersion = fs.readFileSync(versionFile, "utf8").trim();
  const remoteVersion = await fetchRemoteVersion();

  if (!remoteVersion) {
    if (!quiet) {
      console.log(`  ${C.gray}[gosharry-section-builder] v${localVersion} (offline / skipped remote check)${C.reset}`);
    }
    return { installed: true, localVersion, remoteVersion: null, updateAvailable: false };
  }

  const updateAvailable = compareSemver(remoteVersion, localVersion) > 0;
  if (updateAvailable) {
    printUpdateWarning(localVersion, remoteVersion);
  } else if (!quiet) {
    console.log(`  ${C.green}[gosharry-section-builder] Up to date (v${localVersion})${C.reset}`);
  }

  return { installed: true, localVersion, remoteVersion, updateAvailable };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const quiet = args.includes("--quiet") || args.includes("-q");
  checkForUpdate({ quiet }).catch(() => process.exit(0));
}

module.exports = {
  checkForUpdate,
  compareSemver,
  fetchRemoteVersion,
  printUpdateWarning,
};
