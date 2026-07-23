# SupportTicketSystem

A full-stack support-ticket application built with React, Express and MongoDB.

## Repository map

- `frontend/` — React client
- `backend/` — Express API and Mongoose models
- `src/` — source-map entry point for this assessment
- `tests/` — test assets and manual test plan
- `database/` — schema, seed-data and local setup notes
- `ai-prompts/` and `tool-specific/` — documented AI-assisted workflow

## Run locally

1. Start MongoDB and configure the backend connection string (see `database/setup-notes.md`).
2. In `backend/`, run `npm install && npm start`.
3. In `frontend/`, run `npm install && npm start`.

The frontend runs at `http://localhost:3000` and proxies API requests to port 5000.

## Verification

`npm --prefix frontend run build` completes successfully. See `test-results.md` for the recorded checks.
# ai-practical-assessment
