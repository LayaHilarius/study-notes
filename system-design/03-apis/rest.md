# REST

> REST means treating everything as a resource with a URL, and using HTTP methods to act on it.

## In plain words

An API is how one program talks to another. In a **REST** API, each thing (a payment, a user) has a URL, and the HTTP method says what to do with it. Responses are usually JSON.

## Picture

```mermaid
flowchart LR
  A["GET /payments"] --> L[list payments]
  B["GET /payments/pay_123"] --> O[get one]
  C["POST /payments"] --> N[create]
  D["PATCH /payments/pay_123"] --> U[update part]
  E["DELETE /payments/pay_123"] --> R[delete]
```

## Key points

- URLs are **nouns** (`/payments`), not verbs (`/createPayment`).
- **Stateless:** every request carries what the server needs (like an auth token).
- **Idempotent** means doing it twice has the same effect as doing it once. GET, PUT and DELETE are idempotent; POST is not.
- For payments, make POST safe to retry with an **idempotency key** header, so a retry never charges twice.
- **Pagination** for big lists: `?limit=20&cursor=abc` (cursor) or `?page=3` (offset).
- **Versioning:** `/v1/payments` so old clients keep working.

## Flashcards

Q: Why should REST URLs be nouns?
A: The URL names the resource; the HTTP method already says the action.

Q: What does idempotent mean?
A: Doing the request twice has the same effect as doing it once.

Q: How do payment APIs stop a retry from charging twice?
A: The client sends an idempotency key; the server returns the first result for a repeated key.

Q: Cursor vs offset pagination: which is better for big, changing lists?
A: Cursor, because new rows don't shift the pages and it stays fast on large tables.
