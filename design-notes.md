# Design Notes

## Architecture Overview (frontend, backend, database)

The React frontend renders screens and calls a REST-style Express API via Axios. Express routes validate requests and use Mongoose models to read/write MongoDB. The ticket state machine lives in the backend, so it cannot be bypassed by manipulating UI controls.

## Frontend Design

The homepage is an action hub with a homepage-only ticker and account actions. Ticket creation uses a focused form. The list provides search/filter tools and links directly to a details workspace, where editing, state changes and comments are grouped in a single responsive screen.

## Backend Design

`backend/routes/Tickets.js` owns ticket endpoint behavior, input validation and state transitions. `backend/models/Ticket.js` declares persistence constraints and defaults. API responses include helpful error messages and return a frontend-friendly title/description alias alongside legacy field names.

## Database Design

Tickets are MongoDB documents with core fields, priority, assignee, numeric status, embedded comments, and Mongoose timestamps. See `data-model.md` and `database/schema-or-migrations/ticket-schema.md`.

## Validation Strategy

Client `required` fields provide fast feedback, while the API independently validates required content, type/value constraints, length limits, object IDs and status transitions. The server is authoritative.

## Error Handling Strategy

Use `422` for validation failures, `404` for missing tickets, `409` for disallowed transitions and `400` for malformed requests. The UI presents request errors in alert regions and preserves loading/saving states to avoid duplicate or ambiguous actions.

## Testing Strategy Link

See [test-strategy.md](test-strategy.md).
