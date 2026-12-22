#!/usr/bin/env bash
set -euo pipefail

# Install or update gosharry-section-builder into any project or global skills directory
# Usage:
#   ./install.sh                                          # installs to .agent/skills/gosharry-section-builder
#   ./install.sh ~/.agents/skills/gosharry-section-builder  # installs globally

REPO_URL="${GOSHARRY_SKILL_REPO:-https://github.com/Muhammed-Elhanouney/skill-shary.git}"
TARGET_DIR="${1:-.agent/skills/gosharry-section-builder}"
TMP_DIR="$(mktemp -d)"

if [ -t 1 ]; then
  MAGENTA='\033[1;35m'
  CYAN='\033[0;36m'
  YELLOW='\033[1;33m'
  GREEN='\033[1;32m'
  GRAY='\033[0;90m'
  RESET='\033[0m'
else
  MAGENTA='' CYAN='' YELLOW='' GREEN='' GRAY='' RESET=''
fi

cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

IS_UPDATE=0
OLD_VERSION=""
if [ -d "$TARGET_DIR" ]; then
  IS_UPDATE=1
  if [ -f "$TARGET_DIR/VERSION" ]; then
    OLD_VERSION="$(cat "$TARGET_DIR/VERSION" 2>/dev/null | tr -d '[:space:]' || echo "")"
  fi
fi

if [ "$IS_UPDATE" -eq 1 ]; then
  printf "\n  ${MAGENTA}[gosharry-section-builder]${RESET} ${YELLOW}Checking for updates...${RESET}\n"
else
  printf "\n  ${MAGENTA}[gosharry-section-builder]${RESET} ${CYAN}Installing skill...${RESET}\n"
fi
printf "  ${YELLOW}-> Fetching latest version from GitHub...${RESET}\n"
git clone --depth 1 --quiet "$REPO_URL" "$TMP_DIR"
INSTALLED_COMMIT="$(git -C "$TMP_DIR" rev-parse --short HEAD 2>/dev/null || echo "")"
SKILL_VERSION="$(cat "$TMP_DIR/VERSION" 2>/dev/null | tr -d '[:space:]' || echo "latest")"

if [ "$IS_UPDATE" -eq 1 ]; then
  if [ -n "$OLD_VERSION" ] && [ "$OLD_VERSION" != "$SKILL_VERSION" ]; then
    printf "  ${YELLOW}[UPDATE]${RESET} ${GRAY}v%s${RESET} ${YELLOW}->${RESET} ${GREEN}v%s${RESET}\n" "$OLD_VERSION" "$SKILL_VERSION"
  else
    printf "  ${YELLOW}[UPDATE]${RESET} ${CYAN}Refreshing v%s${RESET}\n" "$SKILL_VERSION"
  fi
fi

printf "  ${CYAN}-> Copying files to ${RESET}%s\n" "$TARGET_DIR"
rm -rf "$TARGET_DIR"
mkdir -p "$(dirname "$TARGET_DIR")"
cp -R "$TMP_DIR" "$TARGET_DIR"
rm -rf "$TARGET_DIR/.git"
if [ -n "$INSTALLED_COMMIT" ]; then
  printf "%s\n" "$INSTALLED_COMMIT" > "$TARGET_DIR/.installed-commit"
fi

# Ensure active-designe folder exists for local SVG references while ignoring SVG files in Git
if [[ "$TARGET_DIR" != /* && "$TARGET_DIR" != ~* ]]; then
  if [ ! -d "active-designe" ]; then
    mkdir -p "active-designe"
    touch "active-designe/.gitkeep"
    printf "  ${CYAN}-> Created ${RESET}active-designe/ ${GRAY}for SVG references${RESET}\n"
  fi

  touch ".gitignore"
  for pattern in "active-designe/*.svg" "active-designe/**/*.svg"; do
    if ! grep -qxF "$pattern" ".gitignore"; then
      printf "%s\n" "$pattern" >> ".gitignore"
    fi
  done

  if command -v node >/dev/null 2>&1 && [ -f "$TARGET_DIR/scripts/enable-random-port.cjs" ]; then
    node "$TARGET_DIR/scripts/enable-random-port.cjs"
  fi
fi

STATUS_TAG="INSTALLED"
if [ "$IS_UPDATE" -eq 1 ]; then
  STATUS_TAG="UPDATED"
fi

if [ -n "$INSTALLED_COMMIT" ]; then
  printf "  ${GREEN}[%s] v%s${RESET} ${GRAY}(%s)${RESET} ${CYAN}-> %s${RESET}\n\n" "$STATUS_TAG" "$SKILL_VERSION" "$INSTALLED_COMMIT" "$TARGET_DIR"
else
  printf "  ${GREEN}[%s] v%s${RESET} ${CYAN}-> %s${RESET}\n\n" "$STATUS_TAG" "$SKILL_VERSION" "$TARGET_DIR"
fi
