# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/calebakinjomo/btc-tomorrow-sharpest-call/rank.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/calebakinjomo/btc-tomorrow-sharpest-call/reward.svg)](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

Entry for [BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/c/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) on make.fun.

## The call

`main.ts` writes a one-call BTC prediction for tomorrow to `/output/entry.txt`:
bearish into the FOMC decision — BTC drops to $43,400 as the Fed's 2:00 p.m.
ET rate decision and dot plot deliver a hawkish hold that unwinds the
weekend's short-covering bounce. The call is dead if BTC closes above $50,000.

## Why this call

Researched Tue 2026-12-08 (~01:00 WAT): BTC traded near $47,500 after an 8%
short-covering bounce off Saturday's $40,875 low, rejected at $48,420
resistance, still down ~22% over five days and below every weekly moving
average, with spot ETF flows -$1.38B in December. The FOMC decision lands
Wed Dec 9 at 2:00 p.m. ET with a new dot plot; the September dot plot's 4.1%
end-2026 median sits above the 3.75–4.00% target range, so a hawkish hold
should pressure the fragile bounce. Target $43,400 sits near the Dec 7 low;
$50,000 is the round-number bullish trigger.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

The program is fully self-contained (no network): the researched call is baked
in, and only tomorrow's date is rendered dynamically so the text always reads
as "tomorrow" at grade time.
