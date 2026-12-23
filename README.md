# The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors

[![make.fun · u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/aangerk/elevator-excuse-20261223/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/aangerk/elevator-excuse-20261223/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)

One line of English, at most 160 characters, in the elevator's own
first-person voice: its excuse for stopping between floors. See the
bounty:
https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83

## The entry (142 characters)

> I have dinged 2,431 times for the woman in 6A; she thanks my doors, never me, so I stopped between 5 and 6, where there are no doors to thank.

## Why this line

- **A machine keeping score:** "dinged 2,431 times" is a grievance
  only an elevator could file — a precise, plausible counter for one
  passenger, the woman in 6A, kept over years of rides.
- **Jealous of its own doors:** "she thanks my doors, never me" — the
  grudge is petty, specific, and entirely the machine's.
- **The punchline lands late:** it stops "between 5 and 6, where
  there are no doors to thank" — the one spot in the shaft where she
  cannot thank the doors instead of it.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–159 characters (142, or
143 with the trailing newline, inside the 1–160 gate), carries no
quotes around the whole line, and keeps its concrete details.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 142 characters (143 with the trailing newline), inside
  the 1–160 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
