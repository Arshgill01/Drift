---
name: ui-qa
description: Use when reviewing Drift's visual hierarchy, layout clarity, judge-facing UX, screenshot capture, or home-page story. Do not use for backend-only tasks.
---

Perform a focused UI/UX audit for Drift.

## Audit priorities

1. Can the user understand the value proposition in under 10 seconds?
2. Is the highest-impact change visually dominant?
3. Is personalized impact easy to spot?
4. Does the page feel like a product, not an internal dashboard?
5. Are demo/debug controls hidden from the main product surface?
6. Is the typography hierarchy strong?
7. Are spacing and card sizes compact and intentional?
8. Are urgency levels visually distinguishable?

## Required output

- Save screenshots under artifacts/screenshots/
- Update artifacts/reports/run-report.md
- Be specific: identify the top 3 UI issues and the exact files likely responsible

## If browser tooling exists

- capture full-page screenshots
- capture element screenshots for the hero, featured alert, personalized block, feed section, and chat guardrail state

## If browser tooling does not exist

- still do a code-structure audit
- identify what Playwright checks should exist next
