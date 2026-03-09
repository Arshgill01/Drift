#!/usr/bin/env bash
set -euo pipefail

mkdir -p artifacts/screenshots artifacts/reports

echo "UI capture placeholder"
echo "- Save screenshots into artifacts/screenshots/"
echo "- If Playwright exists, run the relevant screenshot specs."
echo "- Otherwise, attach manual screenshots and update artifacts/reports/run-report.md"
