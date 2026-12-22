// Build with bash scripts/build-engine.sh, then run bun engine/benchmark.ts.
import {ROLLS} from '../app/simulation';
import {loadWasm} from '../dev/wasm';

const create = await loadWasm();
const games = Number(Bun.argv[2] ?? 1_000_000);
const players = Number(Bun.argv[3] ?? 4);
const seed = 1891;
const rules = 'campus';
const engine = create(seed, rules, players);
const start = performance.now();
const {counts, opponents, next} = engine.run(games);
const milliseconds = performance.now() - start;

const rolls = counts.reduce((a, b) => a + b);
const opponentRolls = opponents.reduce((a, b) => a + b);
const transitions = next.reduce((a, b) => a + b);
if (rolls !== games * players * ROLLS || opponentRolls !== games * (players - 1) * ROLLS ||
    transitions !== games * players * (ROLLS - 1) || counts[30] !== 0) {
  throw new Error('Simulation totals or redirects failed validation.');
}
console.table({
  bun: Bun.version,
  engine: 'Rust WASM',
  rules,
  seed,
  players,
  simulatedGames: games,
  simulatedRolls: rolls,
  opponentRolls,
  transitions,
  simulationMs: milliseconds.toFixed(2),
  gamesPerSecond: Math.round(1_000 * games / milliseconds),
});
