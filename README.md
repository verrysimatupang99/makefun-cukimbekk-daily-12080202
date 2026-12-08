# Solana Quant Research Formula

A 600-character production formula for daily Solana research and alerting: liquid-universe selection, source-specific freshness validation, cross-family z-score gates, severity routing, deduplication, cost controls, dead-man alerting, and explicit quiet/violent market behavior.

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/verrysimatupang99/makefun-cukimbekk-daily-12080202/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/verrysimatupang99/makefun-cukimbekk-daily-12080202/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

## Deliverable

`main.ts` runs on Node 22.18+ and writes the single judging artifact to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` (or `/output` when the variable is absent). It creates the output directory only when needed and never removes or replaces the directory itself.

## Design notes

- The artifact is exactly 600 UTF-8 characters, one line, and no trailing newline.
- Chinese is used deliberately for semantic density; product, protocol, model, and operational names remain exact.
- The loop is explicitly ordered from ingestion through validation, feature construction, decision rules, alert routing, and next-day review.
- GPT-5-mini is constrained to event/sentiment extraction with transaction or URL evidence; deterministic rules own the action decision.
- Validation distinguishes price, chain, and news freshness instead of applying one unrealistic staleness cutoff to every source.
- Quiet Sundays produce a one-line no-trigger record; a ±5% one-hour SOL move tightens the scan cadence to five minutes.

## Source layout

- `src/schedule.ts` — cadence, universe, and storage target
- `src/ingest.ts` — named data sources and what each contributes
- `src/resilience.ts` — validation, rate-limit, retry, fallback, cost, and fail-safe behavior
- `src/features.ts` — feature normalization and constrained model use
- `src/decision.ts` — trigger thresholds, confirmation rules, and noise suppression
- `src/alerting.ts` — alert payload, severity routing, deduplication, escalation, and cap
- `src/review.ts` — daily outcome review, rule retirement, dead-man alert, and regime-adaptive cadence
- `src/output.ts` — output-path resolution and artifact writing

## Verify

```bash
/opt/node22/bin/node test/verify.ts
out=$(mktemp -d)
MAKEFUN_OUTPUT_DIR="$out" MAKEFUN_BOT_DIR="$PWD" /opt/node22/bin/node main.ts
cat "$out/entry.txt"
```
