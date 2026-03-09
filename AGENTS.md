# Drift repository operating rules

## Mission

Build Drift as a hackathon-finalist product:
a feed-first policy-change detection and impact-briefing system for California renters,
with San Francisco as the pilot jurisdiction.

Core promise:
"When renter rules change, Drift tells users what changed, whether it affects them, and what to do next."

## Product boundaries

In scope:

- California baseline renter protections
- San Francisco local protections
- controlled before/after policy snapshots
- meaningful-vs-cosmetic change detection
- plain-language briefings
- renter-profile-based impact assessment
- grounded follow-up chat
- strong demo path for judges

Out of scope:

- all California cities
- generic legal chatbot behavior
- real-time internet-scale crawling
- auth
- multilingual support
- lease upload analysis
- decorative platform usage

## Non-negotiables

- Keep the experience feed-first, not chat-first.
- Keep San Francisco as the pilot.
- Keep one canonical KB for current law/policy understanding.
- Keep version history outside the KB.
- Do not present mock/fallback behavior as real Gradient behavior.
- Prefer finishable, demoable solutions over broad or clever ones.
- Do not move Demo Ingest onto the public-facing home page.

## Engineering rules

- Preserve a clear separation between:
  - UI
  - app orchestration
  - drift-core workflow
  - data/storage
  - test harness
- Avoid side effects during page render.
- Avoid hidden seed logic inside normal page requests.
- Prefer deterministic helpers for core policy diffing and impact scoring.
- Any new persistence change must consider deployment constraints.

## UI rules

- Home page must communicate value within 10 seconds.
- The highest-impact change should be visually dominant.
- Personalized impact should be visible near the top of the page.
- Avoid oversized cards, flat whitespace, and weak hierarchy.
- Use compact, readable layouts over decorative blocks.
- Demo/debug controls belong in System View or a dedicated demo route, not on the main landing page.

## ExecPlans

When work is expected to last more than 20 minutes, touch more than one subsystem, or require nontrivial sequencing, create or update an ExecPlan using PLANS.md before editing code.

## Required checks before done

For UI or app changes:

- npm run typecheck
- npm run build

For workflow/data changes:

- npm run typecheck
- npm run build
- npm run evals

For UI review work:

- run the relevant browser checks if available
- save screenshots under artifacts/screenshots/

## Output contract

Every substantial run must end by writing or updating:

- artifacts/reports/run-report.md

That report must include:

1. objective
2. files changed
3. commands executed
4. test/build results
5. screenshots or artifacts generated
6. unresolved risks
7. recommended next step

## File ownership hints

- app/: routing, page composition, API routes, view-level data loading
- components/: reusable UI only
- lib/drift-core/: ingest, diff, classify, summarize, assess impact
- tests/e2e/: browser acceptance and regression checks
- .agents/skills/: reusable Codex workflows
