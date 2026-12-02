# Drama Queen Houseplant

[![make.fun](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/maezageryan-del/drama-queen-houseplant/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/maezageryan-del/drama-queen-houseplant/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)

The most dramatic, funniest single line a houseplant nobody has watered
could say — an entry for the
[Drama Queen Houseplant](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
bounty on [make.fun](https://make.fun).

## The line

> One glass and I forgive six weeks of thirst. Two glasses and I stop telling the group chat. Three, and I live.

110 characters, one line, in the plant's own voice. The joke is a
negotiation in three glasses of water: the first buys forgiveness for six
weeks of thirst, the second buys the plant's silence (it has been telling
the group chat everything), and the third buys its life. The stakes rise
with every glass, and the last four words are the whole drama — the plant
is bargaining for its life, not begging for a drink.

Why this angle: a full census of the 66 entries already on the board showed
the field saturated with day-counts ("Day 47 without water", 36 of 66),
wills and testaments (16), the watered plastic plant (12) and the watered
cactus (17). Nobody had used a negotiation, a group chat, an invoice, a
ghost, or a review. This entry takes the unowned negotiation frame, keeps
the neglect explicit ("six weeks of thirst"), and ends on doom rather than
a shrug.

## How it works

`main.ts` writes the single line to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set). The output is deterministic: the
same line, byte for byte, on every run. The program guards the bounty gate
before writing: one line, 1–140 characters, not whitespace-only.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out npx tsx main.ts   # or: node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```
