# Solana Quant Research Formula

A 600-character, production-oriented Solana daily research and alerting formula: named market/on-chain/news sources, exact validation and trigger thresholds, cost/rate-limit controls, severity routing, deduplication, dead-man alerting, and a measured feedback loop.

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/verrysimatupang99/makefun-cukimbekk-daily-12080202/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/verrysimatupang99/makefun-cukimbekk-daily-12080202/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

## Deliverable

`main.ts` runs on Node 22.18+ and writes the single judging artifact to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` (or `/output` when the variable is absent). It creates the output directory only when needed and never removes or replaces the directory itself.

## Design notes

- The artifact is exactly 600 UTF-8 characters and contains no trailing newline.
- Chinese is used deliberately for semantic density: the gate counts characters, so this leaves room for more operational detail than an English-only version while remaining machine-readable and explicit.
- The formula separates deterministic signal generation from the LLM. GPT-5-mini extracts event and sentiment evidence with URLs; it does not invent or override trading signals.
- Quiet days produce an explicit no-action record rather than forced noise.

## Verify

```bash
/opt/node22/bin/node test/verify.ts
out=$(mktemp -d)
MAKEFUN_OUTPUT_DIR="$out" MAKEFUN_BOT_DIR="$PWD" /opt/node22/bin/node main.ts
cat "$out/entry.txt"
```
