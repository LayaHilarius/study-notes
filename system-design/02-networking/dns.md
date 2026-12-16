# DNS

> DNS is the internet's phone book: it turns names like google.com into IP addresses.

## In plain words

People remember names; computers need IP addresses. When you type a website name, your device asks DNS servers for its IP. The answer is cached for a while (the **TTL**), so the next lookup is instant.

## Picture

```mermaid
sequenceDiagram
  participant B as Browser
  participant R as Resolver (your ISP / 8.8.8.8)
  participant Root as Root server
  participant TLD as .com server
  participant A as razorpay.com's DNS
  B->>R: IP of api.razorpay.com?
  R->>Root: who handles .com?
  Root->>R: ask the .com server
  R->>TLD: who handles razorpay.com?
  TLD->>R: ask razorpay's DNS
  R->>A: IP of api.razorpay.com?
  A->>R: 13.235.x.x (TTL 300s)
  R->>B: 13.235.x.x
```

## Key points

- Answers are cached at many levels: browser, operating system, resolver.
- **TTL** (time to live) decides how long the cache keeps an answer.
- Record types: **A** (name to IPv4), **AAAA** (IPv6), **CNAME** (name to another name), **MX** (mail).
- DNS can do simple load balancing by returning different IPs to different users.
- **GeoDNS** returns the server closest to the user.

## Flashcards

Q: What does DNS do?
A: Turns a domain name into an IP address.

Q: What is a TTL in DNS?
A: How long an answer can be cached before asking again.

Q: What is a CNAME record?
A: A record that points one name to another name (for example www to the main domain).
