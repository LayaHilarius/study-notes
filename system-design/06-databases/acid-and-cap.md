# ACID and CAP

> ACID is a promise about each transaction. CAP is the choice a distributed system makes when the network breaks.

## ACID in plain words

A transaction is a group of steps that must act as one, like "take ₹500 from A and give it to B".

- **Atomic:** all steps happen, or none do.
- **Consistent:** rules are never broken (balance never below 0).
- **Isolated:** two transactions running at once don't mess each other up.
- **Durable:** once it says "done", the data survives a crash.

## CAP in plain words

When the network between servers breaks (a **P**artition), a distributed system must choose:

- **Consistency:** refuse to answer rather than give old data, or
- **Availability:** always answer, even if the data might be old.

## Picture

```mermaid
flowchart LR
  P[Network partition happens] --> C[Choose C:<br/>block or error until in sync<br/>e.g. bank balance, ticket seat]
  P --> A[Choose A:<br/>answer with maybe-old data<br/>e.g. likes count, news feed]
```

## Key points

- Partitions *will* happen in real systems, so the real choice is **C or A during a partition**.
- Payments, bookings, inventory: choose **consistency**.
- Feeds, likes, view counts: choose **availability** (**eventual consistency** is fine).
- To stop double booking in SQL: a transaction with `SELECT ... FOR UPDATE` (a lock), or a short-lived reservation with a TTL (see Ticketmaster).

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
