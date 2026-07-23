# Requirement Analysis

## Selected Project Option

SupportTicketSystem — a ticket-management application with React, Express and MongoDB.

## My Understanding (in your own words)

Users need one dependable place to submit support requests, find existing work, understand a ticket's state, update its core information and continue the conversation. The API must remain the source of truth: it validates data, persists it, and rejects lifecycle changes that do not follow the approved ticket workflow.

## Functional Requirements

- Create tickets with title, description, priority, assignee and optional first comment.
- List tickets, search by keyword, and filter by status.
- View a ticket in a dedicated detail screen.
- Update title, description, priority and assignee.
- Add comments to a ticket.
- Change status only through the state machine: Open → Waiting; Waiting → Open or Closed; Closed → Open.
- Persist ticket data in MongoDB across application restarts.

## Non-Functional Requirements

- Responsive, accessible UI with visible loading, empty, success and error states.
- Clear API error messages and appropriate HTTP response status codes.
- Text-only creation workflow; no image-upload dependency.
- Maintainable separation between React UI, Express routes and Mongoose schema.

## Assumptions

- MongoDB is available and configured by the deployer.
- All authenticated users currently use the shared ticket workspace; ownership/role authorization was outside the supplied scope.
- An assignee can be free-form text (person or team) rather than a user relation.

## Clarifications (questions for a product owner)

- Should requesters view/edit only their own tickets?
- Should only staff be allowed to assign tickets or change particular statuses?
- Does Closed require a resolution comment, and should it be terminal rather than reopenable?
- Should assignees be selected from registered users rather than entered as text?

## Edge Cases

- Empty or overlong titles, descriptions and comments.
- Unknown ticket identifiers and deleted tickets.
- Invalid priority values or status values.
- A direct API call attempting to skip from Open to Closed.
- A ticket with no assignee, no comments, or legacy records missing newly introduced fields.
