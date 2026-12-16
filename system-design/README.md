# System Design

System design is planning how the parts of an app (servers, databases, caches, queues) fit together so it stays fast and reliable as more people use it.

Read the topics in order. Each page is a 3-5 minute read and ends with flashcards.

## Big picture

```mermaid
flowchart LR
  U[User's phone / browser] --> DNS[DNS]
  U --> CDN[CDN: images, JS, CSS]
  U --> LB[Load balancer]
  LB --> S1[App server 1]
  LB --> S2[App server 2]
  S1 --> C[(Cache)]
  S2 --> C
  S1 --> DB[(Database)]
  S2 --> DB
```

Almost every design question is some version of this picture. The topics below explain each box.

## Video 1: System Design Concepts Course (freeCodeCamp)

[Watch](https://www.youtube.com/watch?v=F2FmTdLtb_4)

| Video chapter | Pages |
|---|---|
| Computer architecture | [CPU, RAM, disk and cache](01-computer-basics/cpu-ram-disk-cache.md) |
| Production app architecture | [CI/CD, load balancers, logging and monitoring](00-big-picture/production-app-architecture.md) |
| Design requirements | [Availability, SLOs and SLAs](09-reliability/availability-and-slos.md), [ACID and CAP](06-databases/acid-and-cap.md) |
| Networking | [IP addresses and ports](02-networking/ip-and-ports.md), [TCP vs UDP](02-networking/tcp-vs-udp.md), [DNS](02-networking/dns.md) |
| Application layer protocols | [HTTP and HTTPS](02-networking/http-and-https.md), [WebSockets and real-time](02-networking/websockets-and-realtime.md) |
| API design | [REST](03-apis/rest.md), [GraphQL and gRPC](03-apis/graphql-and-grpc.md), [API design tips](03-apis/api-design-tips.md) |
| Caching and CDNs | [Caching](04-caching/caching.md), [CDN](04-caching/cdn.md) |
| Proxy servers | [Forward and reverse proxies](05-proxies-and-load-balancers/proxies.md) |
| Load balancers | [Load balancers](05-proxies-and-load-balancers/load-balancers.md) |
| Databases | [SQL vs NoSQL](06-databases/sql-vs-nosql.md), [Indexing](06-databases/indexing.md), [Replication](06-databases/replication.md), [Sharding](06-databases/sharding.md), [Vertical vs horizontal scaling](07-scaling/vertical-vs-horizontal.md) |

## Coming next

Telusko one shot, Bitly, Kafka, Design like a Senior Engineer, System Design for Beginners, Ticketmaster.
