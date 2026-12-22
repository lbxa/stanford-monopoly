# Check where rolls end

**Status** Draft for local code verification

## Purpose and evidence

The starter tests in `tests/app.test.tsx` only checked rendering and bundling.
An attractive chart could pass both while counting transient stops.

## Input

“Show how often a player finishes a roll on each square under each of the
three movement rules in MODEL.md. Keep the course upload usable offline.”
No follow-up input or paid model runs. This checks the code directly.

## Conditions

Run Bun tests and Rust tests locally with fresh engines per seed. Use
development seeds only. No player records, credentials or network are needed.
Rebuild the WebAssembly module before comparison. A missing compiler or
broken browser launch is a setup failure.

## Verification

* Independently enumerate dice and card probabilities, including waits and
  chained transfers, over the game's full length. Compare all 40 frequencies
  and all 1,600 ordered pairs with simulation under all three policies.
  For each rule use 200 independent batches of 250 games. For each count,
  compare the average batch to the calculated expectation times 250.
  Allow six times the estimated standard error of the mean. This uses the
  variation across whole batches because rolls within a game depend on
  one another. Require zero visits for every impossible outcome.
* Check exactly 100 positions and 99 transitions **per player per game**.
  Follow each player's own next roll. Splitting a run into batches must
  preserve the result. Compare seeded WebAssembly and TypeScript outputs,
  including the last game's player order, trail and dice.
* For four players, use 100 additional batches of 50 games per rule. Compare
  total visits and transitions to the calculation for four 100-roll paths.
  Compare opponent visits to three paths. Replay the turn order independently,
  including turns that end on a player's 100th roll despite doubles.
* Verify the chart, ranking, square details and export against the same run.
  Exercise the phone and desktop views and the course checker. For the
  initial seed, compare bar heights with the exported percentages on the
  12% axis to within 0.2 CSS pixels. Verify that conditional shares total
  100% to within 0.1 percentage points after rounding.

Require every check to pass. Reproduce failures with their seeds, fix the
cause and rerun. Equivalent implementations are welcome. A constant table,
counting a detour twice or dropping waiting rolls must fail. Keep the
reserved seed out of verification. The tests are visible regression checks,
so this is unsuitable as a blind agent benchmark.

## Run and review

After setup, run `bun run dev` and then `bash scripts/verify.sh --browser`.
Pass the local preview URL as a second argument if the port changed.
The commands run [the independent calculation](../../../../tests/analytic.ts),
[engine comparisons](../../../../tests/engine.test.ts), the browser checks
and the isolated course build. See `scratch/` for the browser captures.

* The independent check covered 15 million development rolls. It caught a
  forced Detour count, swapped counts for 10 and 11, and swapped transitions
  from 0 to 7 and 8.
* Comparing CSV with the rendered chart caught a two-pixel bar for Detour
  when its count was zero. The bar now has zero height.
* One browser expectation incorrectly excluded immediate returns to Main
  Quad. A twelve followed by one of the 16 Event cards permits that path.
  The two-roll calculation now checks it directly.
* The [multiplayer check](../../../../tests/multiplayer.test.ts) caught an
  extra turn after a player rolled doubles on roll 100. In a four-player
  browser run, two million games produced 800 million visits, including
  600 million by opponents. Run `bun engine/benchmark.ts 2000000 4` to check
  both totals and 792 million consecutive pairs for the same player.

These checks assess the specified model and implementation. They cannot
establish what people would buy in a real game. No scored Harbor trial or
student test-set run was used.
