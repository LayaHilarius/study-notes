# Forward and reverse proxies

> A proxy is a middleman. A forward proxy acts for the client; a reverse proxy acts for the server.

## In plain words

A **forward proxy** sits in front of users: the office network sends your traffic through it, and websites see the proxy, not you. A **reverse proxy** sits in front of servers: users talk to it, and it passes requests to the right server behind it. Nginx is the classic reverse proxy.

## Picture

```mermaid
flowchart LR
  subgraph Forward proxy
    U1[Employee laptops] --> FP[Office proxy] --> I1[Internet]
  end
  subgraph Reverse proxy
    I2[Internet users] --> RP[Nginx] --> A1[Server A]
    RP --> A2[Server B]
  end
```

## Key points

- **Forward proxy:** hides clients, filters sites, caches for a company network. VPNs are similar.
- **Reverse proxy:** hides servers, and adds:
  - SSL/TLS termination (handles HTTPS so servers don't have to)
  - load balancing
  - caching and compression
  - rate limiting and a security filter (WAF)
- An **API gateway** is a reverse proxy with extra API features: auth, rate limits, routing to microservices.

## Flashcards

Q: Forward vs reverse proxy in one line?
A: A forward proxy acts for clients; a reverse proxy acts for servers.

Q: Name three jobs a reverse proxy can do.
A: TLS termination, load balancing, caching (also rate limiting and compression).

Q: What is an API gateway?
A: A reverse proxy for APIs that also handles auth, rate limiting and routing to services.
