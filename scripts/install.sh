#!/usr/bin/env bash
set -euo pipefail

# Install or update gosharry-section-builder into any project or global skills directory
# Usage:
#   ./install.sh                                          # installs to .agent/skills/gosharry-section-builder
#   ./install.sh ~/.gemini/antigravity/skills/gosharry-section-builder  # installs globally

REPO_URL="${GOSHARRY_SKILL_REPO:-https://github.com/Muhammed-Elhanouney/skill-shary.git}"
TARGET_DIR="${1:-.agent/skills/gosharry-section-builder}"
TMP_DIR="$(mktemp -d)"

cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

echo "Fetching latest gosharry-section-builder..."
git clone --depth 1 --quiet "$REPO_URL" "$TMP_DIR"

rm -rf "$TARGET_DIR"
mkdir -p "$(dirname "$TARGET_DIR")"
cp -R "$TMP_DIR" "$TARGET_DIR"
rm -rf "$TARGET_DIR/.git"

# Ensure active-designe folder exists for local SVG references while ignoring SVG files in Git
if [[ "$TARGET_DIR" == .agent/* ]]; then
  mkdir -p "active-designe"
  touch "active-designe/.gitkeep"

  touch ".gitignore"
  for pattern in "active-designe/*.svg" "active-designe/**/*.svg"; do
    if ! grep -qxF "$pattern" ".gitignore"; then
      printf "%s\n" "$pattern" >> ".gitignore"
    fi
  done
fi

echo "Done! Skill installed/updated at: $TARGET_DIR"
