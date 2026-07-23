# Acceptance Criteria

## Core

- [x] A user can create a ticket with title and description.
- [x] A user can list tickets and open ticket details.
- [x] A user can edit title, description, priority and assignee.
- [x] A user can add comments.
- [x] A user can search ticket title, description and assignee, and filter by status.
- [x] Ticket data is persisted by MongoDB.

## Validation

- [x] Backend requires non-empty title and description.
- [x] Backend validates title, description, comment and assignee length limits.
- [x] Backend accepts only supported priority values.
- [x] Backend validates ticket identifiers.
- [x] Backend prevents invalid state transitions.

## Error Handling

- [x] API returns 400, 404, 409 or 422 with a meaningful message as appropriate.
- [x] Create, list and detail views expose useful loading, empty, error and retry/success states.

## Testing

- [x] Backend route/model syntax checks pass.
- [x] Production React build passes.
- [x] A running-server smoke check confirms valid and invalid detail responses.

## Documentation

- [x] Repository, API, data model, setup, test, review and AI-workflow artifacts are documented.
