# Candidate Information

| Field | Value |
| --- | --- |
| **Name** | Aakash Kumar |
| **Role** | _(e.g. Full-Stack Developer / Software Engineer candidate)_ |
| **Primary technology stack** | React, Node.js, Express, MongoDB (Mongoose), JavaScript |
| **Primary AI tool used** | Cursor |
| **Project option selected** | Support Ticket Management System (`ai-practical-assessment` repository) |
| **Assessment start date** | 2026-07-17 |
| **Submission date** | 2026-07-23 |

---

## Project summary

Full-stack **Support Ticket Management System** for internal users: create and edit tickets, assign agents, search and filter by status, add comments, and change ticket status through a **backend-enforced workflow** (valid transitions only). The React client talks to an Express REST API; MongoDB stores users, tickets, and comments. Documentation, AI prompt history, and setup notes live alongside `frontend/` and `backend/`.

**Main capabilities delivered:** ticket CRUD (except status via general update), dedicated status transitions, comments, keyword search and status filters on the API, validation and error responses, seed/setup guidance, and documented AI-assisted development workflow.

---

## Tools used

| Category | Tools |
| --- | --- |
| **IDE / AI** | Cursor (planning, implementation, docs, debugging support) |
| **Frontend** | React 16, React Router, Axios, Bootstrap / Material UI (legacy stack) |
| **Backend** | Node.js, Express, Mongoose |
| **Database** | MongoDB |
| **Version control** | Git, GitHub |
| **Verification** | `npm run build` (frontend), syntax checks, manual API smoke tests (see `test-results.md`) |

---

## Setup summary

1. **Prerequisites:** Node.js (LTS), npm, local or hosted MongoDB.
2. **Database:** Set `MONGO_URI` for the backend (see `database/setup-notes.md`). Do not commit secrets; use `.env` (ignored by `.gitignore`).
3. **Backend:** `cd backend` → `npm install` → `npm start` (default port **5000**).
4. **Frontend:** `cd frontend` → `npm install` → `npm start` (default port **3000**; proxies API to backend).
5. **Docs:** Full map in root `README.md`; acceptance criteria, API contract, and test strategy in repo root markdown files.

For reviewers: clone the repo, configure MongoDB, install both packages, start backend then frontend, and open `http://localhost:3000`.
