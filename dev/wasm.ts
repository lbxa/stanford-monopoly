import {checkedTotal, checkPlayers, MAX_PLAYERS, ROLLS, STOPS, type createEngine} from '../app/simulation';

type CampusExports = {
  memory: WebAssembly.Memory;
  campus_start: (seed: number, mode: number, players: number) => void;
  campus_run: (games: number) => number;
};

/** Compile the local asset once. Give each simulation its own state and counters. */
export async function loadWasm(): Promise<typeof createEngine> {
  const url = new URL('../engine/target/wasm32-unknown-unknown/release/campus.wasm', import.meta.url);
  const response = await fetch(url);
  if (!response.ok) throw new Error('Build the local engine with bash scripts/build-engine.sh');
  const module = await WebAssembly.compile(await response.arrayBuffer());
  const create: typeof createEngine = (seed, rules, players = 1) => {
    checkPlayers(players);
    const length = players * ROLLS;
    const capacity = MAX_PLAYERS * ROLLS;
    const wasm = new WebAssembly.Instance(module).exports as CampusExports;
    wasm.campus_start(seed, {campus: 0, quick: 1, dice: 2}[rules], players);
    let games = 0;
    return {
      run(batch) {
        games = checkedTotal(games, batch, players);
        const pointer = wasm.campus_run(batch);
        // Read the repr(C) prefix of Simulation in engine/src/lib.rs.
        const buffer = wasm.memory.buffer;
        const totals = new Uint32Array(buffer, pointer, STOPS + STOPS * STOPS + STOPS);
        // The three fixed arrays each hold up to six players' worth of rolls.
        const trail = new Uint8Array(buffer, pointer + totals.byteLength, length);
        const faces = new Uint8Array(buffer, trail.byteOffset + capacity, length * 2);
        const turns = new Uint8Array(buffer, faces.byteOffset + capacity * 2, length);
        const utilityDice = new Float64Array(buffer, turns.byteOffset + capacity, STOPS);
        return {
          games, players,
          counts: totals.slice(0, STOPS),
          next: totals.slice(STOPS, -STOPS),
          opponents: totals.slice(-STOPS),
          utilityDice: utilityDice.slice(),
          turns: Array.from(turns),
          trail: Array.from(trail),
          dice: Array.from({length}, (_, i) => [faces[i * 2], faces[i * 2 + 1]]),
        };
      },
    };
  };
  // Older builds may lack multiplayer counts or the utility dice buffer.
  // Test a fresh instance so the preview can fall back before displaying odds.
  const probe = create(0, 'dice', 2).run(1);
  if (probe.counts.reduce((a,b) => a+b) !== 2 * ROLLS ||
      probe.opponents.reduce((a,b) => a+b) !== ROLLS ||
      !probe.utilityDice.some(total => total >= 2) ||
      !probe.turns.every((player,i) => player === i % 2)) {
    throw new Error('Rebuild the multiplayer engine with bash scripts/build-engine.sh and reload.');
  }
  return create;
}
