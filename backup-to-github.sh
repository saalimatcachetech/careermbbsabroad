#!/usr/bin/env bash
# Push Career MBBS Abroad website to GitHub (backup)
set -euo pipefail

SITE_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SITE_DIR"
REPO="saalimatcachetech/careermbbsabroad"
GH="${GH_BIN:-gh}"

if ! command -v "$GH" >/dev/null 2>&1; then
  GH="/tmp/gh_2.69.0_linux_amd64/bin/gh"
fi

echo "=== GitHub Backup: Career MBBS Abroad ==="

if ! "$GH" auth status >/dev/null 2>&1; then
  echo "GitHub CLI not logged in. Run:"
  echo "  gh auth login --git-protocol ssh --web"
  exit 1
fi

if ! git ls-remote "git@github.com:${REPO}.git" HEAD >/dev/null 2>&1; then
  echo "Creating public repo: $REPO"
  "$GH" repo create careermbbsabroad --public --source=. --remote=origin --description "Career MBBS Abroad website backup (live: careermbbsabroad.netlify.app)" --push
else
  git push -u origin main
fi

echo ""
echo "Backup complete: https://github.com/${REPO}"
