# Availability, SLOs and SLAs

> Availability is the share of time your system works. SLOs are your targets for it; SLAs are the promises you pay for if you miss.

## In plain words

"Three nines" (99.9%) sounds great, but it still allows almost 9 hours down a year. Teams set targets for things like uptime and speed, and measure them.

## Picture

```mermaid
flowchart LR
  SLI["SLI: what you measure<br/>e.g. % requests < 300 ms"] --> SLO["SLO: your target<br/>99.9% of requests < 300 ms"]
  SLO --> SLA["SLA: contract with customers<br/>miss it → refund / credits"]
```

## Key points

| Availability | Downtime per year |
|---|---|
| 99% | ~3.65 days |
| 99.9% | ~8.8 hours |
| 99.99% | ~53 minutes |
| 99.999% | ~5 minutes |

- **Latency:** how long one request takes. Track **p50** (typical) and **p99** (slowest 1%), not the average.
- **Throughput:** how many requests per second the system handles.
- Availability goes up with **redundancy** (no single point of failure) and goes down with every component in a chain.

## Flashcards

Q: SLI vs SLO vs SLA?
A: SLI is the measurement, SLO is the internal target, SLA is the customer contract with penalties.

Q: How much downtime does 99.9% allow per year?
A: About 8.8 hours.

Q: Why look at p99 latency instead of the average?
A: The average hides the slow requests that real users feel.

Q: Latency vs throughput?
A: Latency is how long one request takes; throughput is how many requests per second the system handles.
