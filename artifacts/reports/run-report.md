## 1. Objective
Review the current Drift codebase for the highest-value technical follow-ups needed for the new QA harness and home page redesign, then implement up to two small high-confidence fixes.

## 2. Files changed
- artifacts/reports/execplan-2026-03-09-qa-homepage-followups.md
- lib/profile-normalization.ts
- lib/store/index.ts
- lib/drift-core/impact.ts
- lib/drift-core/workflow.ts
- lib/seed.ts
- app/page.tsx
- app/profile/page.tsx
- app/chat/page.tsx
- app/system/page.tsx
- app/briefings/[id]/page.tsx
- app/api/profile/route.ts
- artifacts/reports/run-report.md

## 3. Commands executed
- `ls -la && rg --files | rg 'PLANS.md|AGENTS.md|run-report.md|SKILL.md$'`
- `cat PLANS.md`
- `cat .agents/skills/release-gate/SKILL.md`
- `cat app/AGENTS.md`
- `cat lib/drift-core/AGENTS.md`
- `cat tests/e2e/AGENTS.md`
- `cat components/AGENTS.md`
- `rg -n "seed|seeding|initialize|init|render|profile|normalize|brief|duplicate|feed|impact|store" app lib tests -S`
- `cat package.json`
- `find app lib tests -maxdepth 3 -type f | sort`
- targeted file inspections with `nl -ba` across app/lib/components
- `npm run typecheck` (initial fail before dependency install)
- `npm install` (sandbox fail), then `npm install` with escalated permissions (pass)
- `npm run typecheck` (pass after fixes)
- `npm run build` (pass after fixes)
- `npm run evals` (pass)

## 4. Test/build results
- `npm run typecheck`: PASS
- `npm run build`: PASS
  - Warning: Next.js ESLint plugin not detected in ESLint config
- `npm run evals`: PASS
  - policy-understanding: 25/25 (100%)
  - impact-assessment: 25/25 (100%)
  - change-classification: 25/25 (100%)

## 5. Screenshots or artifacts generated
- ExecPlan: `artifacts/reports/execplan-2026-03-09-qa-homepage-followups.md`
- Run report: `artifacts/reports/run-report.md`
- No browser screenshots generated in this run.

## 6. Unresolved risks
- Read APIs still auto-seed via `ensureSeedData` (`/api/feed`, `/api/profile`, `/api/chat`, `/api/system`, `/api/briefings/[id]`), so hidden seed writes still exist outside page render paths.
- Existing historical duplicate briefings (if already present in persisted data) are not auto-cleaned by this change; fix only prevents new no-delta briefing inserts.
- Home page still includes `Demo Ingest`, which conflicts with repo guidance to keep demo/operator controls off the public landing route.
- No Playwright test suite is currently wired in this repo state, so QA browser harness coverage remains external/manual.

## 7. Recommended next step
1. Move all implicit seeding out of standard read APIs and gate seeding behind explicit demo/system actions only.
2. Move `Demo Ingest` from `/` to `/system` (or dedicated demo route) to align with product and QA expectations.
3. Add a focused Playwright smoke suite for home/feed/profile/chat/system with console-error assertions.
4. Add a one-time briefing dedupe utility for existing persisted datasets.

## Prioritized technical follow-ups (highest-value)
1. Eliminate hidden seed side effects from normal API requests (data consistency + QA determinism).
2. Relocate `Demo Ingest` off home route to reduce homepage QA regressions and match feed-first story.
3. Add browser smoke harness (home, briefing detail, profile, chat, system) with console/runtime failure checks.
4. Add historical briefing dedupe/backfill script for existing stored data.
5. Tighten profile input constraints in UI (city selector or constrained options) to reduce normalization drift.

## Small high-confidence fixes implemented in this run
1. Duplicate briefing prevention for unchanged ingests:
   - `lib/drift-core/workflow.ts` now returns `briefing: null` when diff has no added/removed lines.
2. Seed race mitigation + render-side write reduction:
   - `lib/seed.ts` now serializes concurrent seed runs via `activeSeedRun` lock.
   - Removed `ensureSeedData()` calls from page render paths (`/`, `/profile`, `/chat`, `/system`, `/briefings/[id]`).
3. Profile normalization hardening:
   - Added `lib/profile-normalization.ts` and wired it into `lib/store/index.ts`.
   - SF city detection now accepts normalized forms (`SF`, `san francisco`, etc.) in `lib/drift-core/impact.ts`.
   - `app/api/profile/route.ts` now safely handles partial payloads by merging defaults/current values before upsert.
