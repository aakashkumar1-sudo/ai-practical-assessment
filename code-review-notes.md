# Code Review Notes

## AI-Assisted Review Summary

The review focused on ticket data flow from React form to Express route, missing user-visible states, attachment coupling, nested routing, and whether status transitions could be bypassed through direct API calls.

## My Review Observations

- Ticket creation previously depended on a file upload even though image support was being removed.
- Listing had no reliable, focused ticket detail/edit workflow.
- Status changes were client-controlled and needed server enforcement.
- The legacy server includes a hardcoded MongoDB connection string and no ticket-level authorization.

## Changes Made After Review

- Replaced multipart ticket creation with JSON.
- Added priority and assignee fields, list search/status filtering, and a detail/edit/comments screen.
- Added schema validation and explicit API error responses.
- Added server-side state-transition validation.
- Corrected detail-page request paths.

## Suggestions Rejected (and why)

- Replacing the project with a new framework was rejected because it would not reuse the existing application.
- Adding unverified automated test results was rejected; the test strategy records recommended coverage separately.
- Adding attachment support back as a generic file mechanism was rejected because image upload was explicitly removed from scope.
