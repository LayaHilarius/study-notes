# CDN (Content Delivery Network)

> A CDN keeps copies of your files on servers all over the world, so each user downloads from one nearby.

```mermaid
flowchart LR
  U1[User in London] --> E1[Edge: London]
  U2[User in Chennai] --> E2[Edge: Chennai]
  E1 -. miss .-> O[Origin server Mumbai]
  E2 -. miss .-> O
```

- Best for **static files**: images, JS bundles, CSS, fonts, videos.
- On the first request the edge fetches from the **origin**, then serves its cached copy.
- Control it with `Cache-Control` headers and TTLs.
- **Cache busting:** put a hash in file names (`app.3f9a.js`) so a new deploy gets new URLs.

## Flashcards

Q: What does a CDN do?
A: Serves static files from a server close to the user, so pages load faster.

Q: What is the "origin" in a CDN?
A: Your real server, which the CDN fetches from when it doesn't have a file yet.

Q: How do you make sure users get a new JS file after a deploy?
A: Put a content hash in the file name, so the URL changes.
