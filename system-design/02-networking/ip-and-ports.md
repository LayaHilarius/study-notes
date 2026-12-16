# IP addresses and ports

> An IP address finds the computer; a port finds the program on that computer.

## In plain words

Every device on the internet has an **IP address**, like a house address. One computer runs many programs (a web server, a database), so each program listens on a **port**, like a flat number in that house.

## Picture

```mermaid
flowchart LR
  P[Your phone<br/>IP 49.37.10.5] -- "to 142.250.1.1 : 443" --> S
  subgraph S[Server 142.250.1.1]
    A[Port 443<br/>web server HTTPS]
    B[Port 5432<br/>Postgres]
    C[Port 6379<br/>Redis]
  end
```

## Key points

- **IPv4:** 4 numbers, e.g. `192.168.1.10`. The world ran out of them, so **IPv6** exists (`2001:db8::1`).
- **Public IP:** reachable from the internet. **Private IP** (`10.x`, `192.168.x`): only inside a network.
- Common ports: **80** HTTP, **443** HTTPS, **22** SSH, **5432** Postgres, **6379** Redis.
- Every data packet carries a header with the **source and destination IP**, so replies know where to go.
- In designs, only the load balancer usually has a public IP. App servers and databases stay private for safety.

## Example

When your checkout page calls `api.razorpay.com`, DNS turns the name into an IP, and the request goes to port 443 on that IP.

## Flashcards

Q: What is the difference between an IP address and a port?
A: The IP finds the machine; the port finds the program running on it.

Q: Which port does HTTPS use by default?
A: 443 (HTTP uses 80).

Q: Why keep databases on private IPs?
A: So nobody on the internet can reach them directly; only your servers can.
