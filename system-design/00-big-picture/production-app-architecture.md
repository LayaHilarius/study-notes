# Production app architecture

> A real app is more than code on a server: it needs a safe way to ship changes, and a way to see when things break.

## In plain words

Developers push code. A **CI/CD pipeline** tests it and ships it to servers automatically. Users reach those servers through a **load balancer**. **Logging and monitoring** watch everything and **alert** the on-call engineer when something goes wrong.

## Picture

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

## Key points

- **CI (continuous integration):** every push is built and tested automatically (GitHub Actions, Jenkins), so bugs are caught early.
- **CD (continuous delivery / deployment):** tested code is shipped to servers automatically, often to a few servers first (**canary**) before everyone.
- **Load balancer:** spreads users across servers (see [load balancers](../05-proxies-and-load-balancers/load-balancers.md)).
- **Logging:** each server writes what happened ("payment 123 failed: timeout"). Logs are collected in one place so you can search them.
- **Monitoring:** numbers over time, like error rate, latency and CPU, shown on dashboards (Grafana, Datadog).
- **Alerting:** when a number crosses a line (error rate above 2%), someone gets paged.
- **Debugging flow:** an alert fires → check the dashboards → search the logs → fix → ship through CI/CD again.

## Example

At Juspay, a release goes through tests, then to a few merchants, then to all. If the payment success rate drops on a dashboard, an alert fires and the team rolls back.

## Flashcards

Q: What is CI?
A: Automatically building and testing every code change as soon as it's pushed.

Q: What is CD?
A: Automatically deploying tested code to servers.

Q: Logging vs monitoring?
A: Logs are detailed records of events; monitoring tracks numbers over time (error rate, latency) on dashboards.

Q: What is a canary release?
A: Shipping a change to a small set of servers or users first, then to everyone if it's healthy.
