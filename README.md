# Last-Line Deduper: fastest Node 22 dedup

[![make.fun · u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/AKASHUKE/last-line-deduper-node22/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/AKASHUKE/last-line-deduper-node22/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)

## Algorithm

One O(n) pass with a `Map` does the whole job. Every line is `delete`d
and then `set` again, which moves it to the end of the Map's insertion
order; when the pass finishes, the surviving keys are ordered by their
last occurrence — exactly the required output order, with no sorting
and no second pass over the input. Lines compare byte-exactly: the
input is read as a Buffer and decoded as latin1, a 1:1 byte-to-codepoint
mapping, so two distinct byte lines can never merge through UTF-8
normalization, and re-encoding the result reproduces the original bytes
bit for bit. Empty lines are lines like any other and dedupe the same
way; the single trailing newline terminates the last line instead of
creating an extra empty one, and the output likewise ends with exactly
one newline.

## I/O

Reads the first file (preferring `.in`) in `$MAKEFUN_INPUT_DIR`
(default `/input`). Writes the result to `entry.txt`, `output.txt` and
the matching `.out` file in `$MAKEFUN_OUTPUT_DIR` (default `/output`),
and prints it to stdout.

## Run

```sh
MAKEFUN_INPUT_DIR=./input MAKEFUN_OUTPUT_DIR=./output node main.ts
```

Memory stays proportional to the number of distinct lines, which is the
minimum any exact dedup has to remember.
