---
name: playwright-review
description: Use when validating Drift through browser automation, interaction testing, visual checks, console-error checks, or trace/report generation. Do not use for non-browser backend work.
---

Run a browser-level review of Drift.

## Review path

Focus on the judge-facing flow:

1. home page
2. briefing detail
3. profile page
4. chat guardrail flow
5. system view

## Expectations

- note console errors
- note broken layout states
- note hidden or misleading debug controls
- capture screenshots
- preserve traces on failure when available

## Reporting

Update artifacts/reports/run-report.md with:

- pages covered
- commands run
- screenshots saved
- failures
- likely root causes

## Constraints

- Do not silently ignore browser failures.
- Do not claim visual quality is good without screenshot evidence.
