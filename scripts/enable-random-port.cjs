#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const C = {
  reset: "\x1b[0m",
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
  gray: "\x1b[90m",
};

function patchPreviewServer(cwd = process.cwd(), { quiet = false } = {}) {
  const serverPath = path.join(cwd, "preview", "server.js");
  if (!fs.existsSync(serverPath)) {
    return { status: "missing" };
  }

  let content = fs.readFileSync(serverPath, "utf8");

  // Already patched (idempotent)
  if (content.includes("EADDRINUSE") && content.includes("server.address()")) {
    return { status: "already_patched" };
  }

  const eol = content.includes("\r\n") ? "\r\n" : "\n";
  let changed = false;

  // 1. Prevent WebSocketServer from crashing with an unhandled error on EADDRINUSE retry
  const wssRe = /^([ \t]*const\s+wss\s*=\s*new\s+WebSocketServer\(\{\s*server\s*\}\);)[ \t]*$/m;
  if (wssRe.test(content) && !content.includes("wss.on('error'") && !content.includes('wss.on("error"')) {
    content = content.replace(
      wssRe,
      `$1${eol}wss.on('error', (err) => {${eol}    if (err.code !== 'EADDRINUSE') {${eol}        console.error('[ws error]', err);${eol}    }${eol}});`
    );
    changed = true;
  }

  // 2. Patch `const PORT = ...; server.listen(PORT, () => { ... });` to fall back to port 0
  const listenRe =
    /const\s+PORT\s*=\s*([^\r\n;]+);\r?\nserver\.listen\(PORT,\s*\(\)\s*=>\s*\{([\s\S]*?)\r?\n\}\);/;
  const match = content.match(listenRe);

  if (match) {
    const portExpr = match[1].trim();
    const rawBody = match[2].replace(/\$\{PORT\}/g, "${activePort}");
    const replacement = [
      `const PORT = Number(${portExpr});`,
      ``,
      `server.once('listening', () => {`,
      `    const activePort = server.address().port;${rawBody}`,
      `});`,
      ``,
      `function startServer(port) {`,
      `    server.once('error', (err) => {`,
      `        if (err.code === 'EADDRINUSE' && port !== 0) {`,
      `            console.log(\`  [preview] Port \${port} is busy, picking a random free port...\`);`,
      `            startServer(0);`,
      `            return;`,
      `        }`,
      `        console.error('[preview error]', err);`,
      `        process.exit(1);`,
      `    });`,
      ``,
      `    server.listen(port);`,
      `}`,
      ``,
      `startServer(PORT);`,
    ].join(eol);

    content = content.replace(listenRe, replacement);
    changed = true;
  } else {
    if (!quiet) {
      console.log(
        `  ${C.yellow}-> Skipped ${C.reset}preview/server.js ${C.gray}(custom listen block not matched)${C.reset}`
      );
    }
    return { status: "unmatched" };
  }

  if (changed) {
    fs.writeFileSync(serverPath, content, "utf8");
    if (!quiet) {
      console.log(
        `  ${C.cyan}-> Enabled ${C.reset}auto random free port ${C.gray}in preview/server.js${C.reset}`
      );
    }
    return { status: "patched" };
  }

  return { status: "unchanged" };
}

if (require.main === module) {
  const quiet = process.argv.includes("--quiet") || process.argv.includes("-q");
  patchPreviewServer(process.cwd(), { quiet });
}

module.exports = { patchPreviewServer };
