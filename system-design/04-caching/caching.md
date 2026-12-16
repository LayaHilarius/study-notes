# Caching

> A cache keeps a copy of data that's slow to get, somewhere fast, so the next read is quick.

## In plain words

If many people ask for the same thing, don't fetch it from the database every time. Keep a copy in memory (like **Redis**). Check the cache first; only on a miss go to the database and save the result in the cache.

## Picture

```mermaid
flowchart LR
  A[App server] -->|1. get key| C[(Redis cache)]
  C -->|hit: return fast| A
  A -->|2. miss: read| D[(Database)]
  D --> A
  A -->|3. save in cache with TTL| C
```

This is called **cache-aside**, the most common pattern.

## Key points

- **Where caches live:** browser, CDN, app memory, Redis, database.
- **TTL:** how long an entry lives before it expires.
- **Eviction** when full: **LRU** (throw out the least recently used) is the usual choice.
- **Write patterns:**
  - Cache-aside: app reads the DB on a miss (most common).
  - Write-through: write to the cache and the DB together. Always fresh, but slower writes.
  - Write-back: write to the cache, save to the DB later. Fast, but you can lose data.
- **Invalidation** (removing stale data) is the hard part: delete the cache key when the data changes.
- Cache what is **read a lot and changes rarely**.

## Example

In Bitly, `short code → long URL` is read millions of times and almost never changes. That's perfect for a cache.

## Trade-offs

Faster reads and less database load, but data can be **stale**, and it's more moving parts.

## Flashcards

Q: Explain cache-aside in one line.
A: Check the cache; on a miss read the DB, then store the result in the cache.

Q: What does LRU eviction mean?
A: When the cache is full, remove the item that was used least recently.

Q: What's the biggest risk of caching?
A: Serving stale data after the source has changed.

Q: Write-through vs write-back?
A: Write-through writes the cache and DB together (safe, slower). Write-back writes the cache first and the DB later (fast, can lose data).
