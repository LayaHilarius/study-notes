# WebSockets and real-time

> Normal HTTP only lets the client ask. WebSockets keep a line open so the server can push updates any time.

## In plain words

For live things (chat, live prices, "payment succeeded" screens), the client needs updates without asking again and again. There are four common ways.

## Picture

```mermaid
flowchart TB
  A["Polling<br/>client asks every few seconds"] --> X[Simple, wasteful]
  B["Long polling<br/>server holds the request until there is news"] --> Y[Fewer empty replies]
  C["Server-Sent Events (SSE)<br/>one-way stream server → client"] --> Z[Great for feeds, notifications]
  D["WebSocket<br/>two-way open connection"] --> W[Chat, games, live trading]
```

## Key points

| Method | Direction | Good for |
|---|---|---|
| Polling | client asks | Rare updates, simplest to build |
| Long polling | client asks, server waits | Older chat apps |
| SSE | server → client | Notifications, live scores, AI text streaming |
| WebSocket | both ways | Chat, multiplayer, live dashboards |

- WebSockets start as an HTTP request and then **upgrade** to a permanent connection.
- Open connections use server memory, so many WebSockets need special scaling (sticky sessions or a pub/sub layer like Redis).
- **WebRTC:** peer-to-peer audio and video calls, straight between browsers.
- **MQTT:** a tiny publish/subscribe protocol for IoT devices on weak networks (sensors, smart meters).

## Example

A checkout page waiting for a UPI payment can poll `/status` every 2 seconds (simple) or listen over SSE/WebSocket for "paid" (instant, fewer requests).

## Flashcards

Q: What's the main difference between SSE and WebSockets?
A: SSE is one-way (server to client); WebSockets are two-way.

Q: What is polling and what is its downside?
A: The client asks for updates on a timer; most requests come back empty, which wastes resources.

Q: What are WebRTC and MQTT used for?
A: WebRTC for peer-to-peer audio/video calls; MQTT for lightweight messaging between IoT devices.

Q: How does a WebSocket connection start?
A: As a normal HTTP request that is upgraded to a persistent connection.
