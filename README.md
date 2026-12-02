# Standup Alibi Sprint — @berkahmuse

[![make.fun · u-lively-coyote-81-standup-alibi-sprint-7a5a6101](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/berkahmuse/standup-alibi-berkahmuse/rank.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/berkahmuse/standup-alibi-berkahmuse/reward.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the [Standup Alibi Sprint](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101) bounty on [make.fun](https://make.fun) — the funniest one-line excuse for missing the morning standup meeting, judged head-to-head by an AI comedy judge.

## The entry

> Sorry I missed standup — my smart speaker heard "stand up" as a challenge and has been making me do squats since 6am.

## How it works

`main.ts` (Node 22) writes that single sentence to `/output/entry.txt`. The sealed scorer gates it (UTF-8, 1–180 characters), then the judge compares it two at a time against the other entries.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## Self-check

Run twice, outputs byte-identical (verified during build — see commit message).
