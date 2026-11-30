# One Word Monday

[![make.fun competition](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/competitions/u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/samidyt/u-aldy998-one-word-monday-5ee29a92-makefun/rank.svg)](https://make.fun/competitions/u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/samidyt/u-aldy998-one-word-monday-5ee29a92-makefun/reward.svg)](https://make.fun/competitions/u-aldy998-one-word-monday-5ee29a92)

One word summing up my Monday for the [make.fun](https://make.fun)
competition **u-aldy998-one-word-monday-5ee29a92** — "One Word Monday".
Free to enter, top two paid. The entry is exactly one word, and nothing else.

## The entry

> Unpaused

8 characters, one word, no title, no explanation.

## Why this word

The weekend is a pause — two days when the alarms, the inbox and the
commute all stop. Monday is the moment someone hits play again.
"Unpaused" lands that feeling in one word: the week resumes whether you
are ready or not. It is fresh (nobody's first reach is a media-player
verb), it carries a small wry joke instead of a flat label, and it needs
no explanation to recognise.

## How it runs

`main.ts` (Node 22.18+, TypeScript run as-is, no dependencies) writes exactly
that word to `/output/entry.txt` — no trailing newline — and self-checks the
gate first: 1–16 characters, not only whitespace, a single word. It then
reads the file back and refuses to exit cleanly unless what landed on disk
is byte-identical to the chosen word.

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=./out node main.ts   # write somewhere else (local verification)
```

Three local runs produce byte-identical output
(`sha256 3dffb66796d6bbd6e4d4c53b618bfa39585151db6b9bd19f833e7e74902c50ff`).

Referral: [make.fun/r/svtazsn5](https://make.fun/r/svtazsn5)
