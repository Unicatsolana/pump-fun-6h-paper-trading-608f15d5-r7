// Pump.fun 6H Paper Trading, entry e7: mint-budget concentration.
//
// The audit is the server board. On 2026-12-17 the rank-10 paid
// cutoff held +108.675 SOL on 1,384 fills over 58 mints with
// authored coverage 0.886, while our e4 sat at rank 15 with
// +84.119 SOL on 2,469 fills over 105 mints and coverage 0.325:
// a gap of -24.557 SOL earned by spreading size over nearly
// twice as many coins. e5 and e6 are accepted and not yet on
// the board, so they prove nothing. e7 answers the board's
// structure directly: at most 52 distinct coins entered per
// run, winners banked and skimmed more slowly so more of each
// runner stays compounding, pyramid adds that stop chasing
// past 1.9x average cost, and reentry only into proven runners
// after a 1,200-slot cooldown.
//
// Harness terms: 10 SOL paper capital, at most 5 open
// positions, each buy capped at 1% of a coin's real SOL
// reserve per batch, 16 orders per batch, 2-slot fill latency,
// guardrails of a round trip of at least 0.01 SOL on at least
// 20 coins, max drawdown at most 50%, net PnL above zero for
// a prize.
//
// Every decision in strategy.ts is causal: trades already
// seen, reserves as they stand, marks on positions already
// held. Nothing reads a clock, the environment, a random
// source, or the network, so the same batch sequence always
// produces the same orders, which the replay grader requires.
//
// Local dev grades only chose between variants. They are not a
// gap, not a rank prediction, and not evidence about the
// server cutoff; whether e7 crosses +108.675 SOL is a server
// number. The rejected variants and their local grades are
// recorded in TEST_RESULTS.md.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

// Wiring only: every trading decision lives in strategy.ts.
await runBot({ onBatch: createStrategy(DEFAULT_PARAMS) });
