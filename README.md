# The Worst Sentence in a Code Review

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/gdgeges/worst-sentence-entry/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/gdgeges/worst-sentence-entry/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

Entry for the make.fun competition **The Worst Sentence in a Code Review**
(`u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f`).

## What it does

`main.ts` writes exactly one line to `/output/entry.txt`: the single worst
sentence someone could hear in a code review, said as the line itself, with
no setup or explanation.

> Your variable is called data, your function is called doStuff, and your commit message is 'fixes' — at this point the code is reviewing you.

One line, one sentence. The line is a fixed constant in `main.ts`:
no input files, no network, no randomness. The program validates the text
against the sealed gate before writing (1-280 characters, non-whitespace,
exactly one sentence) and verifies the bytes on disk afterwards; any failure
exits non-zero.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4). `ENTRY_OUTPUT`
overrides the output path for local verification only; it never changes the
text.

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
- `LESSONS.md` — the drafting arena, scores, verification log
- `STAGING.md` — submission state
