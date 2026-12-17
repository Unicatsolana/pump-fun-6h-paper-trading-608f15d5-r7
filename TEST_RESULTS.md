# Test results — e7, Pump.fun 6H Paper Trading (608f15d5)

Bounty `u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5`,
paid 10, fee $0, deadline 2026-12-17T20:55Z. Caps: 10 SOL
capital, max 5 open positions, buy cap 1% of a coin's real
reserve per batch, 16 orders per batch, 2-slot fill latency.
Guardrails: a round trip of at least 0.01 SOL on at least 20
coins, max drawdown at most 50%, net PnL above zero for a prize.

## Audit against the server board

These are platform numbers from the board read on 2026-12-17.
They are the only gap and the only cutoff in this file. Nothing
local below predicts a server rank.

- Rank-10 paid cutoff: +108.675 SOL, 1,384 fills, 58 mints,
  authored coverage 0.886.
- Our e4: rank 15, +84.119 SOL, 2,469 fills, 105 mints,
  authored coverage 0.325.
- Gap e7 has to close: -24.557 SOL, roughly 29% more PnL than
  e4 produced, before the cutoff moves again.
- Yield per fill: cutoff 0.079 SOL, e4 0.034 SOL. The cutoff
  traded 45% fewer coins and 44% fewer fills for more money.
- e5 and e6 are accepted and not yet on the board. They are
  not evidence.

What e4 got wrong, read off that board: dilution across 105
coins. e5 answered with a bigger seed, e6 thinned the breadth
lane and slowed the skim. e7 caps the sprawl outright: at most
52 distinct coins entered per run, banks 20%, skim 15% every
40 slots, adds only within 1.9x average cost, reentry after
1,200 slots only into a coin that once marked 2.0x cost.

## Local variant table (iteration tool only)

Dev-window grades from `grade-local --driver process` on this
kit. They chose between variants. They are not a gap, not a
rank prediction, and not evidence about the server cutoff.

| Variant | Dev PnL SOL | DD% | fills/mints | ex-top3 | guardrails |
|---|---|---|---|---|---|
| e6 incumbent | +44.988 | 36.4 | 952/34 | +15.24 | met |
| seed 35%, earlier bigger tiers | +10.115 | 45.2 | 723/34 | -1.15 | met |
| tight filter (flow/buyers/ret/reserve) | +12.148 | 41.6 | 700/32 | -1.32 | met |
| seed 32% alone | +8.880 | 52.3 | 636/34 | -1.16 | NOT met |
| tier fracs up only | +42.571 | 39.3 | 958/34 | +15.06 | met |
| bank 20%, skim 15%/40 alone | +43.539 | 36.4 | 952/34 | +15.24 | met |
| add cap 1.6x / 1.7x | +45.553 / +9.560 | 36.3 / 52.3 | 942/34, 655/34 | +15.93 / -0.62 | met / NOT |
| add cap 1.8x / 1.9x | +49.206 / +49.227 | 36.6 | 1023/34, 1033/34 | +20.19 / +20.30 | met |
| **e7: add cap 1.9x, bank 20%, skim 15%/40, mint budget 52, reentry 1200/2.0x, no dust adds** | **+48.708** | **36.6** | **1014/34** | **+20.23** | **met** |
| e7 + stop 0.72 / time stop 450 / dip ceil 0.90 | +13.014 / +8.403 / +15.610 | 38.7 / 52.8 / 40.2 | — | negative-ish | mixed |
| e7 + thinner breadth 20/0.8% | +14.937 | 40.4 | 789/33 | -0.51 | met |

The mint budget and stricter reentry graded identical to the
add-cap/bank/skim row on the dev window: the dev window only
ever enters 34 coins and no reentry fired. They ship as
structure against the server window's 105-mint sprawl, not as
dev-proven gains, and this file does not claim otherwise.

Read the table honestly: the local surface is jagged and slot
ordering decides which runner gets sized before it moves. e7
ships the structural change the board points at — a hard cap
on coin count, slower harvest, no chasing adds — with a local
grade near the top of the variants tried and guardrails met.
It does not ship a claim that any local number crosses the
cutoff.

Final local grade of the shipped files: 1,014 fills over 34
coins, 35 round trips, win rate 0.514, max drawdown 36.6%,
guardrails met, L1 regrade reproduced byte for byte. The
verdict that counts is the next server board read.
