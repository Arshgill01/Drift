# Drift

Drift is a feed-first policy-change detection and impact-briefing app for California renters, with San Francisco as the pilot jurisdiction.

## What this implementation includes

- Next.js + Tailwind + shadcn-style UI primitives
- Core workflow (`Drift Core`) for:
  - ingest -> normalize -> diff -> classify -> summarize -> assess impact
- Managed-agent pattern:
  - `Drift Router` (entry point)
  - `Policy Coach` (renter-rights explainer)
- Canonical KB integration surface: `ca-renter-rights`
- Function routing:
  - `fetch-policy-source`
  - `get-user-profile`
  - `format-notification`
- Guardrails:
  - Sensitive data detection
  - Jailbreak prevention
  - Content moderation
- Tracing/events persisted in `data/traces.json`
- Evaluations:
  - Policy Understanding (25)
  - Impact Assessment (25)
  - Change Classification (25)

## Run locally

```bash
npm install
npm run dev
```

Open:

- `/` Change Feed
- `/briefings/[id]` Briefing Detail
- `/profile` Profile Setup
- `/chat` Chat with Drift
- `/system` System View (architecture, eval summaries, traces)

## Demo flow (3 minutes)

1. Open Change Feed and show seeded meaningful + cosmetic changes.
2. Open a briefing detail and show `what changed`, `who is affected`, and `next steps`.
3. Open Profile, tweak renter attributes, revisit impact.
4. Open Chat and ask a policy follow-up; show citations.
5. Trigger guardrail in Chat with a sensitive identifier (e.g., SSN pattern).
6. Open System View to show agents/workflow/functions/evals/traces.

## DigitalOcean Gradient wiring

Set `.env` using `.env.example` and provide real Gradient values to enable managed-agent + serverless inference calls.

The app safely falls back to deterministic local behavior when env values are missing.
