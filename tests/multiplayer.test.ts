import {expect, test} from 'bun:test';
import {createEngine} from '../app/simulation';
import {expectedGame} from './analytic';

test('six players alternate for 100 simulated rolls each when using dice only', () => {
  const result = createEngine(17, 'dice', 6).run(1);
  expect(result.next.reduce((sum, n) => sum + n)).toBe(6 * 99);
  expect(result.players).toBe(6);
  expect(result.turns).toEqual(Array.from({length: 600}, (_, i) => i % 6));
  expect(result.opponents.reduce((sum, n) => sum + n)).toBe(5 * 100);
  const positions = [0, 0, 0, 0, 0, 0];
  const path = result.dice.map(([a, b], i) => {
    const player = i % 6;
    positions[player] = (positions[player] + a + b) % 40;
    return positions[player];
  });
  expect(result.trail).toEqual(path);
});

for (const rules of ['campus', 'quick', 'dice'] as const) {
  test(`${rules} odds match four separate 100-roll paths and three opponent paths`, () => {
    const path = expectedGame(rules);
    const games = 50;
    const batches = Array.from({length: 100}, (_, i) => createEngine(3100 + i, rules, 4).run(games));
    for (const field of ['counts', 'opponents', 'next'] as const) {
      const pathsPerGame = field === 'opponents' ? 3 : 4;
      const expected = field === 'next' ? path.next : path.counts;
      for (let i = 0; i < expected.length; i++) {
        // As in odds.test.ts, allow six standard errors across complete batches.
        // Impossible moves must have zero observations.
        const sample = batches.map(batch => batch[field][i]);
        const n = sample.length;
        const mean = sample.reduce((a, b) => a + b) / n;
        const variance = sample.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (n - 1);
        const target = expected[i] * pathsPerGame * games;
        const tolerance = target === 0 ? 0 : 6 * Math.sqrt(variance / n);
        expect(Math.abs(mean - target), `${field}[${i}]`).toBeLessThanOrEqual(tolerance);
      }
    }
  });
}

for (const rules of ['campus', 'quick'] as const) {
  test(`${rules} replays give bonus rolls to the right player and keep waits separate`, () => {
    const seen = new Set<string>();
    for (let seed = 1; seed <= 16; seed++) {
      const game = createEngine(seed, rules, 4).run(1);
      expect(game.turns).toHaveLength(400);
      const order = [0, 1, 2, 3];
      const positions = [0, 0, 0, 0];
      const attempts = [0, 0, 0, 0];
      const used = [0, 0, 0, 0];
      let bonuses = 0;
      for (let i = 0; i < 400; i++) {
        const player = order[0];
        expect(game.turns[i], `seed ${seed}, roll ${i + 1}`).toBe(player);
        const [a, b] = game.dice[i];
        const landed = (positions[player] + a + b) % 40;
        const final = game.trail[i];
        const attempt = attempts[player];
        const stays = attempt > 0 && attempt < 3 && a !== b;
        const thirdDouble = bonuses === 2 && a === b;

        if (stays || thirdDouble || landed === 30) expect(final).toBe(10);
        else if (![2, 7, 17, 22, 33, 36].includes(landed)) expect(final).toBe(landed);

        // A card can send the player to Study Hall. Landing on 10 directly
        // is an ordinary visit unless this was the third double.
        const sent = !stays && final === 10 && (landed !== 10 || thirdDouble);
        positions[player] = final;
        attempts[player] = stays ? attempt + 1 : rules === 'campus' && sent ? 1 : 0;

        if (thirdDouble) seen.add('third double');
        if (attempt && a === b) seen.add('release double');
        if (attempt === 3) seen.add('third attempt');
        if (attempts.filter(Boolean).length > 1) seen.add('overlapping waits');
        // Retire the player at 100. Otherwise they either stay at the front
        // of the queue for a bonus roll or go to the back for the next round.
        used[player]++;
        const bonus = a === b && !attempt && !sent;
        if (used[player] === 100) {
          if (bonus && order.length > 1) seen.add('last roll double');
          order.shift();
          bonuses = 0;
        } else if (bonus) {
          bonuses++;
        } else {
          order.push(order.shift()!);
          bonuses = 0;
        }
      }
      expect(used).toEqual([100, 100, 100, 100]);
    }
    expect(seen.has('last roll double')).toBe(true);
    expect(seen.has('third double')).toBe(true);
    if (rules === 'campus') {
      expect(seen.has('release double')).toBe(true);
      expect(seen.has('third attempt')).toBe(true);
      expect(seen.has('overlapping waits')).toBe(true);
    }
  });
}
