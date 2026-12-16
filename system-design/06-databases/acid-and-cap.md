# ACID and CAP

> ACID is a promise about each transaction. CAP is the choice a distributed system makes when the network breaks.

```mermaid
flowchart LR
  P[Network partition happens] --> C[Choose C:<br/>block or error until in sync<br/>e.g. bank balance, ticket seat]
  P --> A[Choose A:<br/>answer with maybe-old data<br/>e.g. likes count, news feed]
```

- **ACID** = Atomic (all or nothing), Consistent (rules never broken), Isolated (no clashes), Durable (survives a crash).
- **CAP**: when the network breaks, pick **Consistency** (refuse or wait) or **Availability** (answer, maybe with old data).
- Money and seats pick C. Likes and feeds pick A.

## Flashcards

Q: What does ACID stand for?
A: Atomic, Consistent, Isolated, Durable.

Q: What does Atomic mean?
A: All steps of a transaction happen, or none do.

Q: What does CAP force you to choose during a network partition?
A: Consistency (refuse or wait) or availability (answer with possibly old data).

Q: Ticket booking: C or A?
A: Consistency, so two people never get the same seat.

Q: What is eventual consistency?
A: Copies may differ for a short time, but they all catch up to the same value.
