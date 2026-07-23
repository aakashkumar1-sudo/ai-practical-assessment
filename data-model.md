# Data model

## Ticket

- `name` (string, required, max 160): ticket title
- `content` (string, required, max 10,000): ticket description
- `priority` (`low | medium | high | urgent`): defaults to `medium`
- `assignee` (string, optional, max 160)
- `status` (`0 | 1 | 2`): Open, Waiting, Closed
- `messages` (array): comment text and timestamp
- `createdAt`, `updatedAt`: Mongoose timestamps

Status machine: `Open → Waiting`, `Waiting → Open | Closed`, `Closed → Open`.
