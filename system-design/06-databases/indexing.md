# Indexing

> An index is like the index at the back of a book: it lets the database jump straight to the rows instead of reading every page.

## In plain words

Without an index, `WHERE email = 'x'` reads every row (a **full table scan**). With an index on `email`, the database keeps a sorted structure (usually a **B-tree**) and finds the row in a few steps.

## Picture

```mermaid
flowchart TB
  R[Root: A-M / N-Z] --> L1[A-F / G-M]
  R --> L2[N-S / T-Z]
  L1 --> P1["...laya@x.com → row 4821"]
```

## Key points

- Speeds up **reads** (WHERE, ORDER BY, JOIN) a lot: from O(n) to about O(log n).
- Slows down **writes** a little, because every insert also updates the index, and it uses extra storage.
- Index the columns you **search or filter by** often.
- **Composite index** `(merchant_id, created_at)` helps queries that filter on merchant_id and then sort by date. Column order matters.
- **Unique index** also stops duplicates (e.g. a unique short code in Bitly).
- **Hash index:** exact matches only, no ranges.

## Flashcards

Q: What does an index do?
A: Lets the database find rows quickly without scanning the whole table.

Q: What's the cost of adding an index?
A: Slower writes and extra storage.

Q: Which data structure do most database indexes use?
A: A B-tree.

Q: Why does column order matter in a composite index?
A: The index is sorted by the first column first, so it only helps queries that filter on the leading column(s).
