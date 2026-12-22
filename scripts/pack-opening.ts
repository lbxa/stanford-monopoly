import {createEngine} from '../app/simulation';

// The public development run. Save the same four million simulated rolls
// once so opening the page doesn't block the main thread on every visit.
const seed = 1891;
const rules = 'campus';
const result = createEngine(seed, rules, 4).run(10_000);
const data = JSON.stringify({seed, rules, result}, (_, value) =>
  value instanceof Uint32Array || value instanceof Float64Array ? Array.from(value) : value);
await Bun.write('app/simulated-opening.json', data + '\n');
