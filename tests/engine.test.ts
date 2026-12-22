import {expect, test} from 'bun:test';
import {createEngine} from '../app/simulation';
import {loadWasm} from '../dev/wasm';
import {openingRun} from '../app/opening';

// Never check parity against a stale compiler output.
const build = Bun.spawnSync(['bash', 'scripts/build-engine.sh']);
if (!build.success) throw new Error(build.stderr.toString());
const createWasm = await loadWasm();

test('the saved opening reproduces both engines, including every next stop and replay roll', () => {
  expect(openingRun.rules).toBe('campus');
  expect(openingRun.seed).toBe(1891);
  for (const engine of [createWasm,createEngine]) {
    expect(openingRun.result).toEqual(engine(1891,'campus',4).run(10_000));
  }
});

for (const rules of ['campus', 'quick', 'dice'] as const) {
  test(`multiplayer ${rules} preserves turn order, opponent totals and the same player's next roll across batches`, () => {
    for (const players of [2, 3, 4, 5, 6]) {
      const wasm = createWasm(1891, rules, players);
      const ts = createEngine(1891, rules, players);
      const game = ts.run(1);
      expect(game.players).toBe(players);
      expect(game.turns).toHaveLength(100 * players);
      expect(game.dice).toHaveLength(100 * players);
      expect(game.trail).toHaveLength(100 * players);
      expect(game.turns[0]).toBe(0);
      const opponents = new Uint32Array(40);
      const transitions = new Uint32Array(1600);
      const last = new Map<number, number>();
      game.turns.forEach((player, i) => {
        const from = last.get(player);
        const to = game.trail[i];
        if (from !== undefined) transitions[from * 40 + to]++;
        if (player !== 0) opponents[to]++;
        last.set(player, to);
      });
      expect(last.size).toBe(players);
      expect(game.opponents).toEqual(opponents);
      expect(game.next).toEqual(transitions);
      expect(wasm.run(1)).toEqual(game);
      const full = wasm.run(499);
      expect(full).toEqual(ts.run(499));
      expect(full).toEqual(createWasm(1891, rules, players).run(500));
      expect(full.next.reduce((a, b) => a + b)).toBe(500 * 99 * players);
      expect(full.opponents.reduce((a, b) => a + b)).toBe(500 * 100 * (players - 1));
    }
  });

  test(`WASM and TypeScript give identical ${rules} counts, transitions and replays`, () => {
    for (const seed of [0, 1891, 0xffff_ffff]) {
      const wasm = createWasm(seed, rules);
      const ts = createEngine(seed, rules);
      const first = wasm.run(1);
      const expected = ts.run(1);
      expect(first.trail).toHaveLength(100);
      expect(first.counts.reduce((a, b) => a + b)).toBe(100);
      expect(first.next.reduce((a, b) => a + b)).toBe(99);
      expect(expected.trail).toHaveLength(100);
      expect(first).toEqual(expected);
      const full = wasm.run(499);
      expect(full.dice).toHaveLength(100);
      expect(full.dice.every(pair => pair.length === 2 && pair.every(
        face => Number.isInteger(face) && face >= 1 && face <= 6,
      ))).toBe(true);
      expect(full).toEqual(ts.run(499));
      expect(full).toEqual(createWasm(seed, rules).run(500));
      expect(first).toEqual(createEngine(seed, rules).run(1));
    }
  });
}

test('reject invalid player counts and preserve one-player seeded results', () => {
  for (const create of [createEngine, createWasm]) {
    for (const players of [0, 7, 1.5, NaN, Infinity]) {
      expect(() => create(1891, 'campus', players)).toThrow(RangeError);
    }
    expect(() => create(1891, 'campus', 6).run(7_158_279)).toThrow(RangeError);
    const solo = create(1891, 'campus', 1).run(10_000);
    expect(solo.counts[24]).toBe(29_981);
    expect(solo.turns.every(player => player === 0)).toBe(true);
    expect(solo.opponents.some(Boolean)).toBe(false);
  }
});

test('the dice-only replay follows its rolls from the start and snapshots stay independent', () => {
  for (const create of [createWasm, createEngine]) {
    const engine = create(42, 'dice');
    const first = engine.run(1);
    const last = engine.run(300);
    expect(first).toEqual(create(42, 'dice').run(1));
    expect(last.dice).not.toEqual(first.dice);
    let position = 0;
    const reconstructed = last.dice.map(([a, b]) => {
      position = (position + a + b) % 40;
      return position;
    });
    expect(reconstructed).toEqual(last.trail);
  }
});

test('invalid batches cannot overflow the counters or advance the random stream', () => {
  for (const create of [createEngine, createWasm]) {
    const engine = create(42, 'campus');
    engine.run(1);
    for (const games of [0, -1, 1.2, Infinity, NaN, 42_949_672]) {
      expect(() => engine.run(games)).toThrow(RangeError);
    }
    expect(engine.run(1)).toEqual(create(42, 'campus').run(2));
  }
});
