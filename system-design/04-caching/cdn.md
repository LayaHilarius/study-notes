# CDN (Content Delivery Network)

> A CDN keeps copies of your files on servers all over the world, so each user downloads from one nearby.

## In plain words

If your server is in Mumbai, a user in London waits for data to cross the world. A CDN (Cloudflare, CloudFront, Akamai) caches your images, JS, CSS and videos in **edge servers** in many cities. The user gets them from the closest one.

## Picture

```mermaid
flowchart LR
  U1[User in London] --> E1[Edge: London]
  U2[User in Chennai] --> E2[Edge: Chennai]
  E1 -. miss .-> O[Origin server Mumbai]
  E2 -. miss .-> O
```

## Key points

- Best for **static files**: images, JS bundles, CSS, fonts, videos.
- On the first request the edge fetches from the **origin**, then serves its cached copy.
- Control it with `Cache-Control` headers and TTLs.
- **Cache busting:** put a hash in file names (`app.3f9a.js`) so a new deploy gets new URLs.
- Also absorbs traffic spikes and some attacks (DDoS).
- **Push CDN:** you upload files to it. **Pull CDN:** it fetches from the origin on the first request (more common).

## Flashcards

Q: What does a CDN do?
A: Serves static files from a server close to the user, so pages load faster.

Q: What is the "origin" in a CDN?
A: Your real server, which the CDN fetches from when it doesn't have a file yet.

Q: How do you make sure users get a new JS file after a deploy?
A: Put a content hash in the file name, so the URL changes.
