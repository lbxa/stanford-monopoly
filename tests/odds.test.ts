import {expect, test} from 'bun:test';
import {createEngine} from '../app/simulation';
import {expectedGame} from './analytic';

test('the first roll only counts the destination after a card draw', () => {
  expect(expectedGame('dice', 1).counts[7]).toBeCloseTo(6 / 36, 12);
  const first = expectedGame('campus', 1);
  expect(first.counts[7]).toBeCloseTo((6 / 36) * (6 / 16), 12);
  expect(first.counts[10]).toBeCloseTo(3 / 36 + (7 / 36) / 16, 12);
  expect(first.next.some(Boolean)).toBe(false);
});

test('only players sent to Study Hall can lose their second roll waiting', () => {
  const held = expectedGame('campus', 2).next[10 * 40 + 10];
  const free = expectedGame('quick', 2).next[10 * 40 + 10];
  // After a Study Hall card at 2 or 7, non-doubles normally distinguish
  // these rules. With quick release a seven can send us right back via Mail 17.
  const waitOnly = (30 / 36) - (6 / 36) / 16;
  expect(held - free).toBeCloseTo((7 / 36) / 16 * waitOnly, 12);
});

test('moving back from Event 36 to Mail 33 triggers a second card draw', () => {
  // Only Event 7 can reach 24 on roll one. From there a nine hits Mail
  // directly and a twelve followed by the back-three card also hits Mail.
  const reach24 = (6 / 36) / 16;
  const stayAt33 = ((4 + 1 / 16) / 36) * (14 / 16);
  expect(expectedGame('campus', 2).next[24 * 40 + 33]).toBeCloseTo(reach24 * stayAt33, 12);
});

test('a twelve followed by the Main Quad card can return a token to Main Quad', () => {
  // On roll one the only way to reach 24 is through Event 7. A twelve on
  // roll two then lands on Event 36, which has one card back to 24.
  const reach24 = (6 / 36) / 16;
  const return24 = (1 / 36) / 16;
  expect(expectedGame('campus', 2).next[24 * 40 + 24]).toBeCloseTo(reach24 * return24, 12);
});

const gamesPerBatch = 250;

function mismatches(perGame: Float64Array, batches: Uint32Array[]) {
  // A waiting roll affects the next roll. Measure variation across batches
  // of complete games so the uncertainty includes these dependencies.
  const n = batches.length;
  const failures = [];
  for (let i = 0; i < perGame.length; i++) {
    const mean = batches.reduce((sum, batch) => sum + batch[i], 0) / n;
    const variance = batches.reduce((sum, batch) => sum + (batch[i] - mean) ** 2, 0) / (n - 1);
    // Six standard errors is conservative across thousands of comparisons.
    // If the rules make a destination impossible, even one hit fails.
    const tolerance = perGame[i] === 0 ? 0 : 6 * Math.sqrt(variance / n);
    const target = gamesPerBatch * perGame[i];
    if (Math.abs(mean - target) > tolerance) {
      const stop = perGame.length === 40 ? i : `${Math.floor(i / 40)} → ${i % 40}`;
      failures.push({stop, mean, target, tolerance});
    }
  }
  return failures;
}

for (const rules of ['campus', 'quick', 'dice'] as const) {
  test(`${rules} simulated visits and next stops match the 100-roll calculation`, () => {
    const expected = expectedGame(rules);
    expect(expected.counts.reduce((a, b) => a + b)).toBeCloseTo(100, 10);
    expect(expected.next.reduce((a, b) => a + b)).toBeCloseTo(99, 10);
    const batches = Array.from({length: 200}, (_, index) =>
      createEngine(70_000 + index * 3571, rules).run(gamesPerBatch),
    );
    for (const field of ['counts', 'next'] as const) {
      const samples = batches.map(batch => batch[field]);
      const total = field === 'counts' ? 100 : 99;
      for (const sample of samples) {
        expect(sample).toHaveLength(expected[field].length);
        expect(sample.reduce((a, b) => a + b)).toBe(total * gamesPerBatch);
      }
      expect(mismatches(expected[field], samples)).toEqual([]);
    }
  });
}
