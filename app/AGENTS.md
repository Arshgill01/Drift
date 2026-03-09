# app/ rules

## Scope

This directory owns page composition, route structure, and view-level data loading.

## Rules

- Keep the app feed-first.
- The home page must prioritize:
  1. featured meaningful change
  2. personalized impact block
  3. compact recent feed
- Do not place operator tooling on the main product page.
- Avoid data writes during page render.
- Prefer server components for read-heavy pages unless interactivity is required.
- Keep loading logic thin; push business logic into lib/.

## Route expectations

- / should feel like a product landing surface, not an internal dashboard
- /system may expose demo/operator information
- /chat supports follow-up explanation, not the primary product story
- /profile should use constrained inputs where policy logic depends on normalized values
