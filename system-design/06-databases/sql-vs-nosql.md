# SQL vs NoSQL

> SQL databases store tables with strict rules and joins. NoSQL databases trade some of those rules for flexibility and easy scaling.

## In plain words

**SQL** (Postgres, MySQL) keeps data in tables with a fixed schema, links tables with joins, and protects money-like data with transactions. **NoSQL** comes in several kinds (documents, key-value, wide-column, graph). It's flexible and spreads across many machines easily, but joins and strict transactions are weaker.

## Picture

```mermaid
flowchart TB
  DB[Which database?] --> Q1{Need joins, strict<br/>consistency, money?}
  Q1 -- yes --> SQL[SQL: Postgres / MySQL]
  Q1 -- no --> Q2{Data shape?}
  Q2 -- "simple key → value, super fast" --> KV[Key-value: Redis, DynamoDB]
  Q2 -- "flexible JSON documents" --> DOC[Document: MongoDB, Firestore]
  Q2 -- "huge write volume, time series" --> WC[Wide-column: Cassandra]
  Q2 -- "relationships are the point" --> G[Graph: Neo4j]
```

## Key points

| | SQL | NoSQL |
|---|---|---|
| Schema | Fixed | Flexible |
| Joins | Yes | Usually no |
| Transactions | Strong (ACID) | Often limited |
| Scaling | Mostly vertical, sharding is harder | Built to scale out |

- Payments, orders, ledgers: **SQL**.
- Sessions, caches, counters: **key-value**.
- In interviews, "Postgres unless there's a reason not to" is a safe default. Say the reason when you pick NoSQL.

## Flashcards

Q: When would you choose SQL over NoSQL?
A: When you need joins, strict consistency and transactions, like payments.

Q: Name the four main NoSQL types.
A: Key-value, document, wide-column, graph.

Q: Give an example of a key-value store.
A: Redis or DynamoDB.
