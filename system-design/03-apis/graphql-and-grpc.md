# GraphQL and gRPC

> GraphQL lets the client ask for exactly the fields it wants. gRPC is a very fast way for servers to call each other.

## In plain words

**GraphQL** has one endpoint. The client sends a query describing the shape of the data it wants and gets exactly that back: no extra fields, no second request. **gRPC** sends small binary messages (Protocol Buffers) over HTTP/2, so it is fast and strictly typed. It is mostly used between backend services.

## Picture

```mermaid
flowchart LR
  subgraph REST
    R1[GET /user/1] --> R2[GET /user/1/orders]
  end
  subgraph GraphQL
    G["POST /graphql<br/>{ user(id:1) { name orders { total } } }"] --> G2[one response, exact fields]
  end
  subgraph gRPC
    S1[Payment service] -- "binary, HTTP/2" --> S2[Fraud service]
  end
```

## Key points

| | REST | GraphQL | gRPC |
|---|---|---|---|
| Endpoints | Many | One | Methods on a service |
| Format | JSON | JSON | Binary (protobuf) |
| Best for | Public APIs | Frontends with complex screens | Service-to-service |
| Caching | Easy (HTTP cache) | Harder | N/A |

- GraphQL fixes **over-fetching** (getting fields you don't need) and **under-fetching** (needing many calls).
- GraphQL risk: a client can write a very expensive query, so servers limit query depth and cost.
- PayPal's frontend roles mention GraphQL.

## Flashcards

Q: What problem does GraphQL solve?
A: Over-fetching and under-fetching: the client gets exactly the fields it asks for in one request.

Q: Where is gRPC usually used?
A: Between backend services, because it's fast and strictly typed.

Q: Why is caching harder with GraphQL than REST?
A: Everything goes through one POST endpoint, so normal HTTP URL caching doesn't work.
