# Drift ExecPlan format

Use this file as the template for long-running or multi-step Codex work.

An ExecPlan is required when:

- the task is expected to take more than 20 minutes
- more than one subsystem is involved
- the task includes migrations, UI redesign, or test harness setup
- the task may require multiple Codex sub-agents

## ExecPlan template

### Title

A short, specific title.

### Why

Explain the user-facing or system-facing reason this work matters.

### Goal

State the exact end state.

### Non-goals

List what this work will explicitly not do.

### Constraints

List product, architecture, time, and demo constraints.

### Relevant files

List the files or directories likely to change.

### Plan

Break the work into ordered stages.
Each stage should include:

- purpose
- exact files to touch
- commands to run
- expected artifacts

### Acceptance criteria

List the concrete conditions that must be true when done.

### Risks

List likely failure modes or edge cases.

### Rollback or fallback

Explain the safest fallback if the task stalls.

## Usage rules

- Keep the plan specific.
- Update the plan when the implementation reality changes.
- Do not start broad edits before the plan is written for large tasks.
- At the end of the run, summarize progress against the plan in artifacts/reports/run-report.md.
