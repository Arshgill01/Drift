#!/usr/bin/env bash
set -euo pipefail

mkdir -p artifacts/reports artifacts/screenshots

echo "== Drift release gate =="

if grep -q '"typecheck"' package.json; then
  npm run typecheck
fi

if grep -q '"build"' package.json; then
  npm run build
fi

if grep -q '"evals"' package.json; then
  npm run evals
fi

if grep -q '@playwright/test' package.json; then
  npx playwright test
else
  echo "Playwright not installed; skipping browser gate"
fi

echo "Release gate finished. Update artifacts/reports/run-report.md."
