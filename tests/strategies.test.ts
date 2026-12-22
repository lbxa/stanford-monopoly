import {expect, test} from 'bun:test';
import {rank, stops, summarize} from '../app/analysis';
import {createEngine} from '../app/simulation';
import {releaseOdds} from './analytic';

test('single-property rents use the U.S. board order and actual utility dice', () => {
  expect(stops.filter(s => s.group).map(s => s.rent)).toEqual([
    2,4, 6,6,8, 10,10,12, 14,14,16, 18,18,20, 22,22,24, 26,26,28, 35,50,
  ]);
  for (const stop of stops.filter(s => s.kind === 'shuttle')) {
    expect(stop).toMatchObject({price:200, rent:25});
  }
  for (const players of [1, 4]) {
    const engine = createEngine(1891, 'campus', players);
    const dice = [0, 0];
    for (let game = 1; game <= 10; game++) {
      const result = engine.run(1);
      const rows = summarize(result);
      for (const [index, id] of [12, 28].entries()) {
        result.trail.forEach((to, i) => {
          if (to === id && (players === 1 || result.turns[i] !== 0)) {
            dice[index] += result.dice[i][0] + result.dice[i][1];
          }
        });
        expect(rows[id].price).toBe(150);
        expect(rows[id].income).toBeCloseTo(4 * dice[index] / (game * 100 * Math.max(1, players-1)), 12);
      }
    }
    expect(Math.min(...dice)).toBeGreaterThan(0);
  }
});

test('the most likely release destinations are the two orange stops six and eight spaces away', () => {
  const odds = releaseOdds();
  expect(odds.reduce((a,b) => a+b)).toBeCloseTo(1, 12);
  const peak = Math.max(...odds);
  expect(peak).toBeCloseTo(191/1296, 12);
  expect(stops.filter(s => odds[s.id] === peak).map(s => s.name))
    .toEqual(['Memorial Church', 'Hoover Tower']);
  expect(stops.filter(s => s.group === 'orange').map(s => s.name))
    .toEqual(['Memorial Church', 'Hoover Tower', 'Green Library']);
});

test('film figures match simulated opponent visits and expected base rent', () => {
  for (const seed of [1891, 1892, 1893]) {
    const rows = summarize(createEngine(seed, 'campus', 4).run(10000));
    const properties = rank(rows, 'property');
    const quad = properties[0];
    expect(quad.name).toBe('Main Quad');
    if (seed !== 1891) continue;
    expect(rows.reduce((n,s) => n+s.opponentVisits, 0)).toBe(3000000);
    const mall = properties.reduce((a,b) => a.income > b.income ? a : b);
    expect(mall.name).toBe('Stanford Mall');
    expect([mall.opponentVisits, mall.rent, mall.income.toFixed(2)]).toEqual([73594, 50, '1.23']);
    expect([quad.opponentVisits, quad.rent, quad.income.toFixed(2)]).toEqual([89288, 20, '0.60']);
  }
});
