import {expect, test} from 'bun:test';
import {stops, rank, relativeRank, nextStops, exportCSV, summarize} from '../app/analysis';

const counts = new Uint32Array(40);
counts[10] = 60;
counts[24] = 25;
counts[5] = 15;
const next = new Uint32Array(1600);
next[10 * 40 + 10] = 17;
next[10 * 40 + 24] = 33;
const data = {games: 1, players: 1, counts, opponents: new Uint32Array(40), utilityDice: new Float64Array(40), next, turns: [], trail: [], dice: []};

test('strategy ranks opponents separately from Player 1 and exports the table size', () => {
  const counts = new Uint32Array(40);
  const opponents = new Uint32Array(40);
  counts[24] = 115;
  counts[5] = 85;
  opponents[24] = 20;
  opponents[5] = 80;
  const table = {...data, players: 2, counts, opponents};
  const rows = summarize(table);
  expect(rank(rows, 'most')[0].id).toBe(24);
  expect(rows[24].share).toBe(115 / 200);
  expect(rows[24].opponentShare).toBe(20 / 100);
  expect(rows[24].income).toBe(stops[24].rent * 0.2);
  expect(rank(rows, 'property')[0]).toMatchObject({id: 5, rate: 0.8});
  const csv = exportCSV(table, 'dice', 31).split(/\r?\n/);
  const values = csv[25].split(',');
  const record = Object.fromEntries(csv[0].split(',').map((field, i) => [field, values[i]]));
  expect(record).toMatchObject({players:'2', rolls_per_game:'200', rolls_per_player:'100',
    opponent_visits:'20', opponent_percent:'20.0000', rent_ev_per_game:'400.00', rent_less_purchase:'160.00'});
});

test('equally visited properties share a rank even when the order is reversed', () => {
  const rows = summarize(data);
  expect(rank(rows,'property').slice(0,4).map(s => s.place)).toEqual([1,2,3,3]);
  expect(rank(rows,'least').slice(0,2).map(s => s.place)).toEqual([1,1]);
});

test('relative ranks are descending, share ties, and exclude undefined values', () => {
  const peers = [null, 4, 2, 2, 1];
  expect(relativeRank(4,peers,n => n)).toEqual({place:1,total:4});
  expect(relativeRank(2,peers,n => n)).toEqual({place:2,total:4});
  expect(relativeRank(1,peers,n => n)).toEqual({place:4,total:4});
  expect(relativeRank(null,peers,n => n)).toBeNull();
});

test('each stop has a unique name, and the path has the special moves in the story', () => {
  expect(new Set(stops.map(s => s.name)).size).toBe(40);
  expect(stops.filter(s => s.kind === 'event').map(s => s.id)).toEqual([7,22,36]);
  expect(stops.filter(s => s.kind === 'mail').map(s => s.id)).toEqual([2,17,33]);
  expect(stops.filter(s => s.kind === 'shuttle').map(s => s.id)).toEqual([5,15,25,35]);
  expect(stops.filter(s => s.kind === 'utility').map(s => s.id)).toEqual([12,28]);
  expect(stops[10].name).toBe('Study Hall');
});

test('property rankings exclude waiting spaces and keep the denominator of all rolls', () => {
  const rows = summarize(data);
  expect(rank(rows, 'most')[0].id).toBe(10);
  expect(rank(rows, 'least')[0].share).toBe(0);
  const properties = rank(rows, 'property');
  expect(properties).toHaveLength(28);
  expect(properties[0].id).toBe(24);
  expect(properties[0].share).toBe(0.25);
  expect(properties[0].income).toBe(stops[24].rent / 4);
  expect(rows[0].id).toBe(0);
});

test('next-roll shares exclude rolls without successors and handle an unvisited square', () => {
  expect(nextStops(data, 10)[0]).toMatchObject({id: 24, visits: 33, share: 33 / 50, rank:{place:1,total:2}});
  expect(nextStops(data, 30)).toEqual([]);
});

test('CSV reports every stop in board order with its reproducible run settings', () => {
  const csv = exportCSV(data, 'campus', 31).trim().split(/\r?\n/);
  expect(csv).toHaveLength(41);
  expect(csv[0]).toContain('seed');
  expect(csv[11]).toContain('Study Hall,60,60.0000');
  expect(csv[11]).toContain('campus,31');
});
