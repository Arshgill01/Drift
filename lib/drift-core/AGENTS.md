# drift-core rules

## Scope

Own the policy-change engine:

- ingest
- normalize
- diff
- classify
- summarize
- assess impact

## Rules

- Keep the pipeline deterministic where possible.
- Separate pure computation from storage writes.
- Prefer explicit typed inputs and outputs.
- Do not conflate canonical knowledge retrieval with version history.
- Avoid duplicate briefings for unchanged content.
- Preserve traceability of why a change was marked cosmetic vs meaningful.
- Impact logic must match the visible product story.

## Required quality bar

Any change here should preserve or improve:

- determinism
- explainability
- testability
- demo reliability
