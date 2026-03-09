### Title
QA Harness + Home Redesign Technical Follow-ups (Targeted)

### Why
Recent QA harness findings and home page redesign changes can undermine demo reliability if feed data, profile normalization, or render behavior are inconsistent.

### Goal
Deliver a prioritized list of highest-value technical fixes for acceptance, and implement 1-2 small high-confidence fixes that reduce immediate QA/demo risk.

### Non-goals
- Broad architecture rewrites
- Persistence migration beyond current acceptance needs
- Feature expansion outside QA/home feed/profile reliability

### Constraints
- Keep feed-first experience and San Francisco pilot framing
- Avoid write side effects during page render
- Preserve deterministic drift-core behavior
- Focus only on highest-value next fixes

### Relevant files
- app/page.tsx
- app/profile/*
- lib/drift-core/*
- lib/* store/seed/feed helpers
- tests/e2e/*
- artifacts/reports/run-report.md

### Plan
#### Stage 1: Baseline and risk mapping
- Purpose: locate concrete code hotspots tied to QA and home redesign issues
- Files to touch: none (read-only)
- Commands: repo search (`rg`), targeted file reads
- Expected artifacts: shortlist of likely defects with file references

#### Stage 2: Prioritized fix definition
- Purpose: rank fixes by acceptance impact and implementation confidence
- Files to touch: none (or plan/report docs only)
- Commands: compare hotspots with QA tests/runtime behaviors
- Expected artifacts: prioritized technical follow-up list

#### Stage 3: Small high-confidence fixes
- Purpose: land 1-2 scoped fixes with immediate reliability gain
- Files to touch: minimal set in app/lib/tests as needed
- Commands: targeted edits + focused verification
- Expected artifacts: committed local code changes and rationale

#### Stage 4: Release gate + reporting
- Purpose: ensure claims are backed by command evidence and risks are explicit
- Files to touch: artifacts/reports/run-report.md
- Commands: `npm run typecheck`, `npm run build`, and additional required checks by scope
- Expected artifacts: updated run-report with objective, files, commands, results, risks, next step

### Acceptance criteria
- Prioritized follow-up list is concrete and scoped to requested areas
- At least one and at most two small high-confidence fixes implemented when feasible
- Required checks executed and results recorded
- Open risks documented without hiding blockers

### Risks
- QA/browser failures may depend on environment-specific Playwright setup
- Existing design refactors may include unrelated in-flight changes
- Some issues may require deeper persistence changes not in current scope

### Rollback or fallback
If fixes exceed safe scope, keep code unchanged and provide a high-confidence prioritized list with exact file-level remediation steps and validation commands.
