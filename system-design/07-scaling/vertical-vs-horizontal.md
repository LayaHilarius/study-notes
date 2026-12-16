# Vertical vs horizontal scaling

> Vertical means a bigger machine. Horizontal means more machines.

## In plain words

When your app gets slow under load, you can **scale up** (more CPU and RAM on the same server) or **scale out** (add more servers behind a load balancer).

## Picture

```mermaid
flowchart LR
  subgraph Vertical
    S[Small server] --> BIG[Huge server]
  end
  subgraph Horizontal
    LB{LB} --> A[Server]
    LB --> B[Server]
    LB --> C[Server]
  end
```

## Key points

| | Vertical | Horizontal |
|---|---|---|
| How | Bigger machine | More machines |
| Limit | Hardware maximum | Almost none |
| Failure | One machine = single point of failure | One dies, others carry on |
| Effort | Easy, no code change | Needs stateless servers and a load balancer |

- Start vertical (simple), go horizontal when you need scale or high availability.
- App servers scale out easily. **Databases** are harder: see replication and sharding.
- **Auto-scaling** adds and removes servers based on load (e.g. CPU above 70%).

## Flashcards

Q: Vertical vs horizontal scaling?
A: Vertical is a bigger machine; horizontal is more machines.

Q: What's the main risk of only scaling vertically?
A: A hardware ceiling, and one machine is a single point of failure.

Q: What do servers need before you can scale them horizontally?
A: To be stateless, so any server can handle any request.
