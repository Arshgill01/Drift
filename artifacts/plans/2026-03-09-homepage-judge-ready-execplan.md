### Title
Judge-Ready Home Page Information Hierarchy Redesign

### Why
The current `/` route reads like an internal dashboard and surfaces operator tooling, which weakens Drift's core story in judge demos. The home page must communicate Drift's value in under 10 seconds with a clear, feed-first narrative.

### Goal
Redesign the home page so users immediately see: (1) what Drift does, (2) the most important meaningful policy change, (3) why it affects their profile, and (4) a compact recent changes feed.

### Non-goals
- Redesigning `/chat`, `/profile`, or `/system`
- Altering drift-core logic or data model semantics
- Expanding product scope beyond California + San Francisco
- Moving Demo Ingest into public-facing home content

### Constraints
- Preserve feed-first product behavior and judge-demo clarity
- Keep SF pilot framing and CA + SF policy scope explicit
- Remove operator/demo controls from `/` surface
- Touch only home-route UI and narrowly related reusable components/styles
- Add `data-testid` only where it improves browser-check stability

### Relevant files
- `app/page.tsx`
- `components/feed-card.tsx`
- `app/globals.css` (only if needed for direct home-page styling support)
- `artifacts/screenshots/*`
- `artifacts/reports/run-report.md`

### Plan
#### Stage 1: Structural first-pass redesign
- Purpose: Establish strong hierarchy and judge-ready landing flow before visual polish.
- Files to touch: `app/page.tsx`, optionally `components/feed-card.tsx`, optionally `app/globals.css`.
- Commands:
  - `npm run typecheck`
  - `npm run build`
- Expected artifacts:
  - Home page with hero, featured meaningful alert, personalized impact block, compact feed
  - Demo/operator tooling removed from home page

#### Stage 2: Browser QA and screenshot capture
- Purpose: Validate 10-second story clarity and generate UI audit artifacts.
- Files to touch: none unless selector hardening needed.
- Commands (if browser tooling available):
  - local browser automation command(s) to capture full-page + section screenshots
- Expected artifacts:
  - `artifacts/screenshots/home-*.png`
  - screenshots for hero, featured alert, personalized block, feed, and chat guardrail state

#### Stage 3: Single refinement pass (only if clearly needed)
- Purpose: Apply one targeted iteration based on QA findings.
- Files to touch: `app/page.tsx` and minimal related component/style files only.
- Commands:
  - `npm run typecheck`
  - `npm run build`
- Expected artifacts:
  - Refined hierarchy/spacing/contrast improvements without broad redesign

#### Stage 4: Finalize report
- Purpose: Record objective, diffs, checks, artifacts, and residual risks.
- Files to touch: `artifacts/reports/run-report.md`
- Commands: none required beyond validation commands already listed.
- Expected artifacts:
  - Updated run report aligned to required output contract

### Acceptance criteria
- Home page includes a clear hero with strong value proposition and compact stats
- A visually dominant featured meaningful change appears near the top
- A visible personalized "why this affects you" block appears near the top
- Recent changes feed is compact and scannable below top sections
- Demo/operator tooling is removed from `/`
- Scope remains CA + SF and feed-first (not chat-first)
- `npm run typecheck` passes
- `npm run build` passes
- Screenshots saved under `artifacts/screenshots/` when tooling is available
- `artifacts/reports/run-report.md` updated with required sections

### Risks
- Existing seed behavior may still imply system-side setup concerns not addressed in this task
- No dedicated e2e harness may limit automated visual validation depth
- Real data variability could affect ordering if meaningful-change selection is naive

### Rollback or fallback
If browser tooling is unavailable or unstable, complete a code-structure UI QA pass, document missing automation coverage explicitly, and provide exact next Playwright checks to add.
