# CPU, RAM, disk and cache

> Data that is closer to the CPU is faster to read, but there is less room for it.

```mermaid
flowchart LR
  CPU[CPU] <--> L[CPU cache<br/>KB-MB, ~1 ns]
  L <--> RAM[RAM<br/>GBs, ~100 ns]
  RAM <--> SSD[SSD / disk<br/>TBs, ~100 µs]
  SSD <--> NET[Another server over the network<br/>~1 ms in the same region]
```

- **CPU:** runs instructions. More cores means more work in parallel.
- **Cache (L1/L2/L3):** tiny and very fast. Holds what the CPU used most recently.
- **RAM:** working memory. Fast, but it is **lost on restart** (volatile).
- **Disk:** keeps data after a restart (persistent). Databases live here.

## Flashcards

Q: Order these from fastest to slowest: disk, CPU cache, RAM.
A: CPU cache, then RAM, then disk.

Q: What happens to data in RAM when a server restarts?
A: It is lost. RAM is volatile; disk is persistent.

Q: Why does Redis make apps faster?
A: It keeps data in RAM, which is much faster to read than a database on disk.
