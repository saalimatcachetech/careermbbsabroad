#!/usr/bin/env bash
# Deploy Career MBBS Abroad website to Netlify (recommended) or GitHub Pages
set -euo pipefail

SITE_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SITE_DIR"

echo "=== Career MBBS Abroad — Deploy Script ==="
echo ""

# Prefer Netlify (faster CDN, easier custom domain)
if command -v npx >/dev/null 2>&1; then
  echo "Deploying to Netlify..."
  echo "If not logged in, run: npx netlify-cli login"
  echo ""
  npx netlify-cli deploy --prod --dir . --site careermbbsabroad 2>/dev/null || \
  npx netlify-cli deploy --prod --dir .
  echo ""
  echo "Done! Your site URL will appear above."
  echo "To add careermbbsabroad.com: Netlify Dashboard → Domain Settings → Add custom domain"
  exit 0
fi

# Fallback: GitHub Pages
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  echo "Deploying to GitHub Pages..."
  git branch -M main 2>/dev/null || true
  gh repo create careermbbsabroad --public --source=. --remote=origin --push 2>/dev/null || \
    git push -u origin main
  gh api repos/{owner}/careermbbsabroad/pages -X POST -f build_type=legacy -f source[branch]=main -f source[path]=/
  echo "Live at: https://$(gh api user -q .login).github.io/careermbbsabroad/"
  exit 0
fi

echo "Install Node.js (for Netlify) or run: gh auth login (for GitHub Pages)"
echo "Then re-run: ./deploy.sh"
exit 1
