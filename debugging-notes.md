# Debugging Notes

## Issue 1: Ticket details page did not load

### Problem

Selecting **View details** navigated to a ticket URL, but its API request failed from the nested route.

### How I Investigated

I traced the list link, React route, running backend process, and `GET /tickets/:id` endpoint. The endpoint returned 200 for an existing ticket and the client route also returned 200. Inspecting the request construction showed the detail component used a relative Axios URL such as `tickets/:id`.

### How AI Helped

AI-assisted search located all detail-page Axios calls and highlighted the route-relative URL behavior. The live curl check was used to confirm the API itself was not the failing layer.

### What I Validated

`GET /tickets/:id` returned 200 for a valid identifier, 400 for an invalid identifier, and the production React build compiled after the correction.

### Final Fix

Changed detail loading, updates, comments and status calls to root-relative paths such as `/tickets/:id`, preventing browser URL resolution from producing nested `/tickets/tickets/:id` requests.
