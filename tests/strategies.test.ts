import {expect, test} from 'bun:test';
import {developmentScenarios, opponentRollsPerGame, ownershipScenarios, paybackRolls, rank, rankedDevelopment, rankedOwnership, relativeRank, rentPerVisit, stops, summarize} from '../app/analysis';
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

test('rent EV is the average rent collected over the selected game horizon', () => {
  const result = createEngine(1891, 'campus', 4).run(10000);
  const rows = summarize(result);
  expect(rows[24].rentEV).toBeCloseTo(178.576, 12);
  expect(rows[39].rentEV).toBeCloseTo(367.97, 12);
  expect(rank(rows,'rent')[0].name).toBe('Stanford Mall');
  expect(rank(rows,'net')[0].name).toBe('Lake Lagunita');
  expect(rank(rows,'property')[0].name).toBe('Main Quad');
  for (const square of rows) {
    expect(square.rentEV).toBeCloseTo(square.income*opponentRollsPerGame(result.players),10);
  }
  const solo = createEngine(1891,'campus',1).run(100);
  expect(summarize(solo)[24].rentEV).toBeCloseTo(solo.counts[24]*20/solo.games,12);
  expect(summarize(solo)[12].rentEV).toBeCloseTo(4*solo.utilityDice[12]/solo.games,12);
  expect(rows[10].rentEV).toBe(0);
});

test('complete set development includes the other deeds and buildings', () => {
  const rows = summarize(createEngine(1891,'campus',4).run(10000));
  const plan = developmentScenarios(rows[24],rows)!;
  expect(plan.members.map(s => s.id)).toEqual([21,23,24]);
  expect(plan.purchaseCost).toBe(680);
  expect(plan.upgradeCost).toBe(450);
  expect(plan.levels.map(s => s.cost)).toEqual([680,1130,1580,2030,2480,2930]);
  expect(plan.levels.map(s => s.rent)).toEqual([40,100,300,750,925,1100]);
  expect(plan.levels[0].squareEV).toBeCloseTo(2*rows[24].rentEV,12);
  const first = plan.levels[1];
  expect(first.groupEV).toBeCloseTo(rows[21].expectedVisits*90+rows[23].expectedVisits*90+rows[24].expectedVisits*100,10);
  expect(first.net).toBeCloseTo(first.groupEV-first.cost,12);
  expect(developmentScenarios(rows[5],rows)).toBeNull();
  for (const square of rows.filter(s => s.group)) {
    expect(square.houseRents).toHaveLength(5);
    expect(developmentScenarios(square,rows)!.levels).toHaveLength(6);
  }
});

test('special-property ownership changes rent using the same movement data', () => {
  const rows = summarize(createEngine(1891,'campus',4).run(1000));
  const shuttle = ownershipScenarios(rows[5]);
  expect(shuttle.map(s => s.rent)).toEqual([25,50,100,200]);
  expect(shuttle.map(s => s.cost)).toEqual([200,400,600,800]);
  expect(shuttle[3].rentEV).toBeCloseTo(8*rows[5].rentEV,12);
  const utility = ownershipScenarios(rows[12]);
  expect(utility.map(s => s.rent)).toEqual([4,10]);
  expect(utility[1].rentEV).toBeCloseTo(2.5*rows[12].rentEV,12);
  expect(ownershipScenarios(rows[10])).toEqual([]);
});

test('property ranks agree with the lists and compare costs high to low', () => {
  const rows = summarize(createEngine(1891,'campus',4).run(10000));
  const properties = rows.filter(s => s.price > 0);
  const square = rows[24];
  expect(relativeRank(square,rows,s => s.share)).toEqual({place:2,total:40});
  expect(relativeRank(square,properties,s => s.opponentShare)).toEqual({place:1,total:28});
  expect(relativeRank(square,properties,s => s.rentEV)).toEqual({place:11,total:28});
  expect(relativeRank(square,properties,s => s.rentNet)).toEqual({place:12,total:28});
  expect(relativeRank(square,properties,s => s.price)).toEqual({place:9,total:28});
  expect(relativeRank(square,properties,rentPerVisit)).toEqual({place:15,total:28});
  expect(relativeRank(square,properties,paybackRolls)).toEqual({place:21,total:28});
  expect(relativeRank(rows[39],properties,s => s.price)).toEqual({place:1,total:28});
});

test('development ranks compare the same level and count each set once', () => {
  const rows = summarize(createEngine(1891,'campus',4).run(10000));
  const stages = rankedDevelopment(rows[24],rows)!.levels;
  expect(stages[3].ranks.squareEV).toEqual({place:3,total:22});
  expect(stages[3].ranks.groupEV).toEqual({place:3,total:8});
  expect(stages[3].ranks.addedEV).toEqual({place:2,total:8});
  expect(stages[0].ranks.addedEV).toBeNull();
  expect(rankedDevelopment(rows[5],rows)).toBeNull();
  expect(rankedOwnership(rows[5],rows)[3].ranks.rentEV?.total).toBe(4);
  expect(rankedOwnership(rows[5],rows)[3].ranks.cost).toEqual({place:1,total:4});
  expect(rankedOwnership(rows[12],rows)[1].ranks.rentEV?.total).toBe(2);
});
