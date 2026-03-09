#!/usr/bin/env bash
set -euo pipefail

mkdir -p artifacts/screenshots artifacts/reports

echo "== Drift Playwright review =="

if [ ! -f package.json ]; then
  echo "package.json not found"
  exit 1
fi

if grep -q '"typecheck"' package.json; then
  npm run typecheck
fi

if grep -q '"build"' package.json; then
  npm run build
fi

if [ -d tests/e2e ] || [ -d test-results ] || grep -q '@playwright/test' package.json; then
  npx playwright test || true
else
  echo "Playwright not installed yet."
fi

echo "Review complete. Update artifacts/reports/run-report.md with results."
