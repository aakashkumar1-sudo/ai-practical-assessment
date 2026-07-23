# Test results

| Check | Result |
| --- | --- |
| `node --check backend/routes/Tickets.js` | Passed |
| `node --check backend/models/Ticket.js` | Passed |
| `npm --prefix frontend run build` | Passed |
| `GET /tickets/:id` against a running local server | 200 for an existing ticket; 400 for invalid ID |

The build emits an informational outdated Browserslist database notice; it does not affect compilation.
