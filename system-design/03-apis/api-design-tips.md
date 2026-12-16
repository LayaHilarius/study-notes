# API design tips

> A good API is predictable: same naming, same errors, safe to retry.

```mermaid
flowchart TB
  A[Pick the resources<br/>users, links, tickets] --> B[Write endpoints<br/>POST /links, GET /links/:code]
  B --> C[Define request and response<br/>fields + status codes]
  C --> D[Add safety<br/>auth, rate limits, idempotency]
```

- Start from the **core user actions** in the requirements; one endpoint per action.
- Use **consistent errors**: `{ "error": { "code": "card_declined", "message": "..." } }`.
- Never trust the client with things like **user ID or price**; take the user from the auth token and the price from the server.
- **Authentication** (who are you: tokens, sessions) vs **authorization** (what you may do).

## Flashcards

Q: Why take the user ID from the auth token, not the request body?
A: So a user can't act as someone else by changing the body.

Q: What should an API return for a long-running job?
A: 202 Accepted with a job ID, then status by polling or a webhook.

Q: What is a webhook?
A: An HTTP call the provider makes to your server when an event happens, like a successful payment.
