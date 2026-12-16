# Load balancers

> A load balancer spreads incoming requests across many servers, so no single server is overloaded and one can fail safely.

## In plain words

One server can't handle everyone. You run several identical servers and put a load balancer in front. It picks a server for each request and stops sending traffic to any server that fails a **health check**.

## Picture

```mermaid
flowchart LR
  U[Users] --> LB{Load balancer}
  LB --> S1[Server 1 ✓]
  LB --> S2[Server 2 ✓]
  LB -. health check failed .-x S3[Server 3 ✗]
```

## Key points

- **Algorithms:**
  - Round robin: take turns.
  - Least connections: pick the least busy server.
  - Weighted: bigger servers get more.
  - IP hash: the same user always goes to the same server.
- **Layer 4** LB looks only at IP and port (fast). **Layer 7** LB reads the HTTP request (it can route `/api` and `/images` to different servers).
- **Health checks** remove dead servers automatically.
- **Sticky sessions** keep a user on one server. Avoid them if you can: store sessions in Redis instead.
- The load balancer itself must not be a single point of failure, so run two (active and standby).

## Flashcards

Q: Why use a load balancer?
A: To spread traffic over many servers and keep working when one fails.

Q: Round robin vs least connections?
A: Round robin takes turns; least connections picks the least busy server.

Q: Layer 4 vs Layer 7 load balancing?
A: L4 routes by IP and port only; L7 reads the HTTP request and can route by path or header.

Q: How does a load balancer know a server is dead?
A: Health checks: it pings an endpoint regularly and stops sending traffic if it fails.
