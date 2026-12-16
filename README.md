# Study Notes

My notes for switching to a frontend / full-stack engineer role in fintech (Dec 2026 to Aug 2027).

Every page is short (a 3-5 minute read), has a picture where one helps, and ends with flashcards for revision.

## Sections

| Section | Status |
|---|---|
| [System Design](system-design/README.md) | In progress (Dec 2026) |
| DSA | From Jan 2027 |
| JavaScript | From Feb 2027 |
| React | From Apr 2027 |
| Frontend System Design | From Jul 2027 |

## How to read a page

1. Read the one-line idea at the top.
2. Look at the picture.
3. Read the key points.
4. Cover the answers and test yourself on the flashcards.

See [HOW-TO-USE.md](HOW-TO-USE.md) for how pages and flashcards are written.

## The Zusammen app

The app reads `dist/notes.json`, which is built from these Markdown files (diagrams become images, `Q:`/`A:` lines become flashcards). After changing notes, rebuild it:

```
cd tools && npm install && cd ..
node tools/build.mjs
```
