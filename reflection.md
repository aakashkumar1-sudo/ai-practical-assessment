# Reflection

## What I Built

I built a complete support-ticket workflow around the existing project: text-only creation, list/search/filtering, detail view, editable fields, comments, persistence, validation, UI states and a backend-enforced status lifecycle.

## How I Used AI (across the lifecycle)

AI assisted with codebase discovery, requirement gap analysis, scoped implementation drafts, CSS/UI improvements, documentation, static checks and HTTP smoke-check planning. Requirements and live verification determined the final changes.

## What AI Helped With Most

Rapidly locating legacy upload dependencies, mapping frontend actions to backend endpoints, and generating a consistent documentation baseline were the highest-value uses.

## What AI Got Wrong

The initial detail implementation used relative request paths, which are unsafe when called from a nested route. This reinforces that generated code needs browser-aware review and direct runtime validation.

## How I Validated AI Output

I inspected the generated diff, ran backend syntax checks, ran the React production build, queried the live local detail API for valid/invalid IDs, and corrected the discovered URL-resolution bug.

## What I Would Improve Next

Move credentials to environment variables, add authentication/authorization to ticket routes, model assignees as users, add automated integration and UI tests, and record ticket audit history including commenter identity.

## Reusable Workflow (prompts, rules, specs, templates)

Use a repeatable sequence: inspect first; write acceptance criteria; implement API validation before UI assumptions; use root-relative client API paths; test valid and invalid flows; record limitations honestly. Prompt records are in `ai-prompts/` and the Cursor process is in `tool-specific/cursor-workflow.md`.
