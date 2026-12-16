# Replication

> Replication keeps copies of the same database on several machines, for safety and for more reads.

## In plain words

The **primary** (leader) takes all the writes. It copies each change to **replicas** (followers). Reads can go to the replicas, which spreads the load. If the primary dies, a replica is promoted.

## Picture

```mermaid
flowchart LR
  App -->|writes| P[(Primary)]
  P -->|copy changes| R1[(Replica 1)]
  P -->|copy changes| R2[(Replica 2)]
  App -->|reads| R1
  App -->|reads| R2
```

## Key points

- **Read scaling:** add replicas when reads are much more than writes (most apps).
- **High availability:** if the primary fails, promote a replica (**failover**).
- **Replication lag:** replicas can be a little behind, so a user may not see their own write straight away. Fix it by reading your own recent writes from the primary.
- **Sync replication:** the write waits for replicas (safe, slower). **Async:** it doesn't wait (fast, can lose the latest writes on a crash).
- Replication copies **all** the data on every machine. To split data across machines, see [sharding](sharding.md).

## Flashcards

Q: What does replication give you?
A: More read capacity and a backup that can take over if the primary fails.

Q: What is replication lag?
A: Replicas being slightly behind the primary, so recent writes may not show yet.

Q: Sync vs async replication?
A: Sync waits for replicas before confirming (safer, slower); async doesn't wait (faster, can lose recent writes).
