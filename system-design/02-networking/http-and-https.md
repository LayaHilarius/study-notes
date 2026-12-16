# HTTP and HTTPS

> HTTP is the language browsers and servers use to ask for and send things. HTTPS is the same language, encrypted.

```mermaid
sequenceDiagram
  participant C as Browser
  participant S as Server
  C->>S: POST /payments<br/>Authorization: Bearer abc<br/>{"amount": 500}
  S->>C: 201 Created<br/>{"id": "pay_123", "status": "pending"}
```

- **Methods:** GET (read), POST (create), PUT (replace), PATCH (partly update), DELETE.
- **Status codes:** 2xx success (200 OK, 201 Created), 3xx redirect, 4xx your mistake (400 bad request, 401 not logged in, 403 not allowed, 404 not found, 429 too many requests), 5xx server's mistake (500, 503).
- **Headers** carry extra info: `Content-Type`, `Authorization`, `Cache-Control`.
- **HTTPS** = HTTP + TLS. TLS uses certificates to prove the server is real, then encrypts everything.

## Flashcards

Q: What is the difference between 401 and 403?
A: 401 means you aren't logged in; 403 means you're logged in but not allowed.

Q: What does "HTTP is stateless" mean?
A: Each request is independent; the server doesn't remember previous ones unless you send a cookie or token.

Q: What does HTTPS add to HTTP?
A: TLS encryption plus a certificate that proves the server is who it says it is.

Q: Which status code means "slow down, too many requests"?
A: 429.
