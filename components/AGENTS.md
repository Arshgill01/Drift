# components/ rules

## Scope

Reusable presentation and interaction components only.

## Rules

- Keep components stateless when possible.
- Business rules do not belong here.
- Prefer accessible HTML and visible focus states.
- Expose variants through props instead of duplicating components.
- Use consistent spacing, typography, and badge semantics.
- Avoid giant card blocks unless the information is truly primary.
- Add data-testid only where it improves Playwright stability.
