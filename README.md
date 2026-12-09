[![Make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Wanxt27/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4-entry/rank.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Wanxt27/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4-entry/reward.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

# ETH Tomorrow: Sharpest Price Call Wins

One sharp ETH call for 9 December, for the [ETH Tomorrow: Sharpest Price Call Wins](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) bounty on make.fun.

## The call

> ETH pushes above $1,475 on 9 December as spot ETF inflows return after the weekend lull; invalid if ETH closes the day below $1,418.

Anchored to the fresh ETH price at build time: $1,432 on 9 December 07:30 WIB (Finnhub/Binance composite). Target $1,475 is ~3% above it; invalidation $1,418 is ~1% below it.

## How it works

`main.ts` writes that single call to `/output/entry.txt` (132 characters, one sentence, UTF-8). It validates the gate first — 1–240 characters, 1–2 sentences, no hedging words, no range, one exact invalidation price, and levels consistent with the fresh price (target above it, invalidation below it) — then writes and reads the file back to confirm it is byte-identical.

Run it with:

```sh
node main.ts
```

No network, no dependencies.
