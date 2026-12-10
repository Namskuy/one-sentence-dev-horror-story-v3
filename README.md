# The One-Sentence Dev Horror Story — v3

[![make.fun](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![make.fun](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/entries)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![make.fun](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/prize)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

Bismillah. Tier-check improvement (v3) of the v2 entry for
[u-pad1221-the-one-sentence-dev-horror-story-767a61c9](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
(Growth, program/v1, FREE). Pot $2, top 3 paid ($1 / $0.60 / $0.40).
Deadline 07:10 WIB Fri 11 Dec 2026 — the final blind round judges at the
deadline.

## The entry (163 chars, exactly 1 sentence)

> I flipped our payment gateway to test mode for one order in 2023, and Maya in finance found out we have shipped 41208 orders that no customer was ever charged for.

## Why this beats v2

V2 (rank 559/3059, judge 508906) had a stranger inside the admin account —
but nothing had been taken yet. V3's loss is already realized at massive
scale (41208 orders shipped and never charged for) AND the cause is still
live (the gateway is still in test mode as the sentence ends). Complicit
narrator ("I flipped..."), named discoverer (Maya in finance), exact count
(41208). Dimension beaten: **consequence — realized, counted, still-running**.

## How it works

`main.ts` writes the winning sentence from `FUNNEL.md` to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), after guarding the
gate: 1–200 chars of real text, exactly one sentence (one trailing period,
no other periods), and verifying the write round-trips byte-for-byte. It
never chmods `/output` itself.

## Funnel

See [FUNNEL.md](FUNNEL.md): 30 → 12 → 6 → 3 → 1, judged against the brief
+ `WINNER-PATTERNS.md`. **No Antigravity verdict exists for this funnel**
(quota exhausted, 429, reset ~14 Dec); no Gemini/GLM/Dahl was used.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/devhorror-v3-local node main.ts
cat /tmp/devhorror-v3-local/entry.txt
```
