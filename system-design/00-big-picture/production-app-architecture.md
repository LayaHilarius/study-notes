# Production app architecture

> A real app is more than code on a server: it needs a safe way to ship changes, and a way to see when things break.

```mermaid
flowchart LR
  Dev[Developer pushes code] --> CI[CI: build + run tests]
  CI --> CD[CD: deploy]
  CD --> S1[Server 1]
  CD --> S2[Server 2]
  U[Users] --> LB{Load balancer} --> S1
  LB --> S2
  S1 --> DB[(Database)]
  S2 --> DB
  S1 -. logs + metrics .-> M[Logging and monitoring]
  S2 -. logs + metrics .-> M
  M --> A[Alerts → on-call engineer]
```

- **CI (continuous integration):** every push is built and tested automatically (GitHub Actions, Jenkins), so bugs are caught early.
- **CD (continuous delivery / deployment):** tested code is shipped to servers automatically, often to a few servers first (**canary**) before everyone.
- **Monitoring + alerting:** dashboards of error rate and latency; someone gets paged when a number crosses a line.
- **Logging:** each server writes what happened ("payment 123 failed: timeout"). Logs are collected in one place so you can search them.

## Flashcards

Q: What is CI?
A: Automatically building and testing every code change as soon as it's pushed.

Q: What is CD?
A: Automatically deploying tested code to servers.

Q: Logging vs monitoring?
A: Logs are detailed records of events; monitoring tracks numbers over time (error rate, latency) on dashboards.

Q: What is a canary release?
A: Shipping a change to a small set of servers or users first, then to everyone if it's healthy.
