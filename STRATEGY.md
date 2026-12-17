# Strategy notes — Pump.fun 6H Paper Trading, e7

Bounty `u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5`,
paid 10, deadline 2026-12-17T20:55Z, fee $0.

## The board this entry has to beat

Server board, 2026-12-17: rank-10 paid cutoff +108.675 SOL on
1,384 fills over 58 mints, authored coverage 0.886. Our e4:
rank 15, +84.119 SOL, 2,469 fills over 105 mints, coverage
0.325. Gap to paid: -24.557 SOL, about 29% more PnL than e4
produced, before the cutoff moves again. e5 and e6 are
accepted and not yet on the board, so neither proves anything.
Rank 15 pays nothing; e7 does not protect a median outcome.

Read the structure, not just the number. The cutoff earned
0.079 SOL per fill; e4 earned 0.034. The cutoff traded 58
coins where e4 traded 105, and the leanest entries above the
cutoff traded 31 and 36 coins. Dilution was the leak, and e6
only thinned it. e7 caps it.

## What e7 changes from e6

- Hard mint budget: at most 52 distinct coins entered per
  run, breadth lane included. After that, only a proven
  runner can reenter. On the server window that produced
  e4's 105 mints, this is the binding constraint; the dev
  window never reaches it.
- Banks 25% down to 20% at the 2/3/5/8x mark rungs; skim 20%
  every 25 slots down to 15% every 40. A runner keeps more of
  itself compounding between rungs, and sell fills drop.
- Pyramid adds stop at 1.9x average cost instead of 2.2x.
  Tier size belongs on the early proof, not the late print.
- Entry ranking weights reserve linearly with decayed flow
  instead of flow times sqrt(reserve): deeper curves let the
  1%-of-reserve buy cap pass size in fewer tranches.
- Reentry: cooldown 900 to 1,200 slots, proof mark 1.8x to
  2.0x. A coin that never doubled does not get a second seed.

Unchanged: the entry filter (violent momentum, 8-15% pullback,
reserve 4-60 SOL), seed 30% of marked equity with 1 SOL floor,
winner tiers at 1.25/1.6/2.5/4.0x peak mark reaching
35/90/180/300% of equity in cost, one new entry per batch,
breadth lane 21 coins at 1%, hard stop 0.68x, 25% trail armed
at 1.8x peak mark, 350-slot time stop, reserve and flow exits,
drawdown brake 0.4x/0.2x past 20%/32%.

Variants that graded worse locally and were rejected: a 35%
seed with earlier, bigger tiers; a 32% seed alone (drawdown
guardrail broke); a tightened entry filter; a 0.90 dip ceiling;
a 0.72 hard stop; a 450-slot time stop; a thinner breadth
lane. Full table in TEST_RESULTS.md. The local surface is
jagged — add cap 1.7x collapsed while 1.8x and 1.9x graded
well — so e7 ships the structural changes the board points
at, at parameter values that also graded at the top locally,
and claims nothing from the local numbers themselves.

## Local iteration, stated as local

Variants were graded on the kit dev window only to choose
between them. No local number is a gap, a rank prediction, or
a claim on the cutoff; the board numbers above are the audit.
The mint budget and stricter reentry do not bind on the dev
window at all; they exist for the server window's sprawl.

## Risk, stated plainly

A 52-coin budget can spend itself on early mediocrity and
lock out a late runner; proven-only reentry is the only door
back. Slower banks and skim leave more size exposed to a
dump between rungs. A 1.9x add cap can under-size a runner
that gaps through it. Those trades are the point: e4's
diluted shape already proved it lands at rank 15, outside
the money.
