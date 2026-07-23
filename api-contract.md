# API Contract

## Endpoint: Ticket list

**Method:** `GET`  
**Path:** `/tickets/getTicketAll`  
**Purpose:** Return all tickets ordered newest first.

### Response

```json
[{ "_id": "...", "title": "Login issue", "description": "...", "priority": "high", "assignee": "Support", "status": 0, "messages": [] }]
```

### Error Responses

`500 { "error": "Unable to load tickets." }`

## Endpoint: Create ticket

**Method:** `POST`  
**Path:** `/tickets/addTickets`  
**Purpose:** Create a new Open ticket.

### Request

```json
{ "title": "Login issue", "description": "Password reset does not work.", "priority": "high", "assignee": "Support", "messages": "Initial context" }
```

### Response

`201` with the created ticket.

### Validation Rules

Title and description are required; title max 160 chars; description max 10,000 chars; priority is `low`, `medium`, `high` or `urgent`; assignee max 160 chars.

### Error Responses

`422 { "error": "Please correct the highlighted fields.", "fields": { "title": "Title is required." } }`

## Endpoint: Ticket detail/update

**Method:** `GET` / `PUT`  
**Path:** `/tickets/:id`  
**Purpose:** Read or update ticket title, description, priority and assignee.

### Request

```json
{ "title": "Updated title", "description": "Updated details", "priority": "medium", "assignee": "Billing team" }
```

### Response

`200` with the ticket; `400` for an invalid identifier; `404` when the ticket does not exist; `422` for invalid fields.

## Endpoint: Change status

**Method:** `PUT`  
**Path:** `/tickets/:id/status`  
**Purpose:** Apply one legal state-machine transition.

### Request

```json
{ "status": 1 }
```

### Validation Rules

Open → Waiting; Waiting → Open or Closed; Closed → Open.

### Error Responses

`409 { "error": "That status transition is not allowed for this ticket." }`

## Endpoint: Add comment

**Method:** `POST`  
**Path:** `/tickets/:id/comments`  
**Purpose:** Append a comment.

### Request

```json
{ "text": "I can reproduce this issue." }
```

### Response

`201` with the updated ticket. Empty comments and comments above 5,000 chars return `422`.
