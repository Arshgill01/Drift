# tests/e2e rules

## Scope

Browser-level acceptance, visual regression, and critical-path UX checks.

## Rules

- Prefer stable selectors.
- Test the judge-facing path first:
  - home
  - briefing detail
  - profile
  - chat guardrail
  - system view
- Fail on visible console errors when practical.
- Save screenshots for important states.
- Save traces on failure.
- Keep tests readable and task-oriented.

## Artifacts

Store generated screenshots and browser artifacts under artifacts/ when possible.
