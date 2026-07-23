# Test Strategy

## Test Scope

Test the React production build, API/model syntax, live API detail route, ticket create/list/detail/edit/comment flows, searches/filters, validation, and legal/illegal status changes.

## Unit Tests

Recommended next tests isolate `validateTicket` and the status-transition map in `backend/routes/Tickets.js`. The current legacy project does not have a backend unit-test runner configured, so these are documented rather than invented as passing automated tests.

## Component Tests

Recommended component coverage: ticket form required fields and submit state; tickets list search/filter behavior; detail screen loading/error rendering; and enabled workflow actions for each status. Existing frontend tooling is available through Create React App but no new component-test suite was added in this iteration.

## API / Integration Tests

Manual smoke coverage was run against the local API:

- `GET /tickets/:id` returns 200 for a real MongoDB ticket.
- `GET /tickets/invalid-id` returns 400.
- Production client build compiles successfully.

Future integration tests should run against a test MongoDB database and assert create/update/comment/state transition payloads and response codes.

## Edge Case Tests

- Missing/blank title and description.
- Unsupported priority.
- Empty/oversized comment.
- Unknown/invalid ticket ID.
- Open → Closed direct transition (must return 409).
- Tickets with no assignee/comment or legacy documents without newer fields.

## Tests Not Covered (and why)

Automated API/component tests and end-to-end browser tests are not currently covered because the supplied legacy repository has no backend test harness or browser-test framework. Test scaffolding is intentionally documented rather than representing unrun tests as complete.
