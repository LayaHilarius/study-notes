# CPU, RAM, disk and cache

> Data that is closer to the CPU is faster to read, but there is less room for it.

## In plain words

A computer keeps data in layers. The CPU does the work. Right next to it is a tiny, very fast **cache**. Then **RAM**, which is bigger but slower. Then the **disk** (SSD or hard drive), which is huge but much slower still. When RAM is full or the machine restarts, only what is on disk survives.

## Picture

```mermaid
flowchart LR
  CPU[CPU] <--> L[CPU cache<br/>KB-MB, ~1 ns]
  L <--> RAM[RAM<br/>GBs, ~100 ns]
  RAM <--> SSD[SSD / disk<br/>TBs, ~100 µs]
  SSD <--> NET[Another server over the network<br/>~1 ms in the same region]
```

## Key points

- **CPU:** runs instructions. More cores means more work in parallel.
- **Cache (L1/L2/L3):** tiny and very fast. Holds what the CPU used most recently.
- **RAM:** working memory. Fast, but it is **lost on restart** (volatile).
- **Disk:** keeps data after a restart (persistent). Databases live here.
- Reading from RAM is roughly **1,000 times faster** than from an SSD.
- This is why system designs add a cache like Redis: it keeps hot data **in RAM**.

## Example

A payment page loads a merchant's settings. Reading them from Redis (RAM) takes under 1 ms. Reading them from the database (disk + network) might take 5-20 ms. At 10,000 requests a second, that difference adds up.

## Flashcards

Q: Order these from fastest to slowest: disk, CPU cache, RAM.
A: CPU cache, then RAM, then disk.

Q: What happens to data in RAM when a server restarts?
A: It is lost. RAM is volatile; disk is persistent.

Q: Why does Redis make apps faster?
A: It keeps data in RAM, which is much faster to read than a database on disk.
