# Load balancers

> A load balancer spreads incoming requests across many servers, so no single server is overloaded and one can fail safely.

```mermaid
flowchart LR
  U[Users] --> LB{Load balancer}
  LB --> S1[Server 1 ✓]
  LB --> S2[Server 2 ✓]
  LB -. health check failed .-x S3[Server 3 ✗]
```

- **Algorithms:**
- **Layer 4** LB looks only at IP and port (fast). **Layer 7** LB reads the HTTP request (it can route `/api` and `/images` to different servers).
- **Health checks** remove dead servers automatically.
- **Sticky sessions** keep a user on one server. Avoid them if you can: store sessions in Redis instead.

## Flashcards

Q: Why use a load balancer?
A: To spread traffic over many servers and keep working when one fails.

Q: Round robin vs least connections?
A: Round robin takes turns; least connections picks the least busy server.

Q: Layer 4 vs Layer 7 load balancing?
A: L4 routes by IP and port only; L7 reads the HTTP request and can route by path or header.

Q: How does a load balancer know a server is dead?
A: Health checks: it pings an endpoint regularly and stops sending traffic if it fails.
