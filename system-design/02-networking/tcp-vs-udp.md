# TCP vs UDP

> TCP is a careful courier that guarantees delivery in order. UDP throws packets fast and doesn't check.

```mermaid
sequenceDiagram
  participant C as Client
  participant S as Server
  Note over C,S: TCP: 3-way handshake first
  C->>S: SYN
  S->>C: SYN-ACK
  C->>S: ACK
  C->>S: data (numbered, resent if lost)
  Note over C,S: UDP: no handshake
  C-->>S: data, data, data (no guarantees)
```

| | TCP | UDP |
|---|---|---|
| Delivery | Guaranteed, in order | Not guaranteed |
| Speed | Slower (handshake, resends) | Faster |
| Used for | Web pages, APIs, payments, email | Video calls, live games, DNS lookups |

- HTTP/1.1 and HTTP/2 run on TCP. **HTTP/3** runs on **QUIC**, which is built on UDP but adds its own reliability.
- Rule of thumb: if losing a piece of data is a disaster (a payment), use TCP. If late data is useless anyway (a video frame), UDP.

## Flashcards

Q: Name the three steps of the TCP handshake.
A: SYN, SYN-ACK, ACK.

Q: Why do video calls often use UDP?
A: A late video frame is useless, so speed matters more than resending lost packets.

Q: Should a payment API use TCP or UDP?
A: TCP, because every byte must arrive, in order.
