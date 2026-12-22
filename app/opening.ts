import type {Result, Rules} from './simulation';
import simulated from './simulated-opening.json';

// JSON stores the engine's typed counters as arrays. Restore the same
// representation used by live runs, including the replay and transitions.
const {result} = simulated;
export const openingRun: {seed:number; rules:Rules; result:Result} = {
  seed: simulated.seed,
  rules: simulated.rules as Rules,
  result: {
    ...result,
    counts: new Uint32Array(result.counts),
    opponents: new Uint32Array(result.opponents),
    next: new Uint32Array(result.next),
    utilityDice: new Float64Array(result.utilityDice),
    dice: result.dice.map(([a,b]) => [a,b]),
  },
};
