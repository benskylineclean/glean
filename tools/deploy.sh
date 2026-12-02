#!/usr/bin/env bash
# Ship Glean in one go: build -> code check -> phone tests -> GitHub Pages -> Catalyst.
# Stops at the first failure, so nothing broken goes live.
# Usage: npm run deploy -- "what changed"
set -euo pipefail
cd "$(dirname "$0")/.."
MSG="${1:-Update Glean}"

echo "▶ Build";                       npm run -s build
echo "▶ Code check";                  npx eslint build/app.js
echo "▶ Phone tests (Safari + Chrome)"; npx playwright test --reporter=line

echo "▶ GitHub Pages"
git add -A
if git diff --cached --quiet; then echo "  nothing new to commit"; else git commit -q -m "$MSG"; fi
git push -q

echo "▶ Catalyst"
( cd build/catalyst && catalyst deploy --only client,functions )

echo
echo "✔ Live on https://benskylineclean.github.io/glean/ and Catalyst."
echo "  The artifact copy is build/manna.html (published from Claude)."
