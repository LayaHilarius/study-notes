# Sharding

> Sharding splits one big database into smaller pieces on different machines, each holding part of the data.

## In plain words

When one machine can't hold all the data or handle all the writes, split the rows. For example, users A-M go to shard 1 and N-Z to shard 2. A **shard key** decides where each row lives.

## Picture

```mermaid
flowchart LR
  App --> R{"Router:<br/>hash(user_id) % 3"}
  R --> S1[(Shard 1)]
  R --> S2[(Shard 2)]
  R --> S3[(Shard 3)]
```

## Key points

- **Shard key choice is everything.** It should spread data evenly and keep related data together (e.g. `merchant_id` for payments).
- **Range sharding:** by value ranges (dates, A-M). Easy, but can create **hot spots**.
- **Hash sharding:** hash the key. Spreads evenly, but range queries are hard.
- **Consistent hashing** lets you add shards while moving only a little data.
- Downsides: **joins across shards** are hard, transactions across shards are hard, and re-sharding is painful.
- Do it last: first try indexes, caching, replicas and a bigger machine.

## Flashcards

Q: What is sharding?
A: Splitting rows of one database across several machines using a shard key.

Q: What makes a good shard key?
A: It spreads data evenly and keeps data that's queried together on the same shard.

Q: Replication vs sharding?
A: Replication copies all data to more machines; sharding splits the data so each machine holds a part.

Q: Why does consistent hashing help?
A: Adding or removing a shard moves only a small part of the data.
