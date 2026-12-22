import squares from './squares.json';
import type {IconName} from './icons';
import {ROLLS, STOPS, type Result, type Rules} from './simulation';

export type Ranking = 'most' | 'least' | 'property';
const colors: Record<string, string> = {
  clay: '#9e5844', sky: '#4cadd7', plum: '#b65590', orange: '#ef832d',
  red: '#c7383f', gold: '#e6b02f', green: '#269461', blue: '#3263ac',
  shuttle: '#456784', utility: '#20868a', mail: '#3a82ac', event: '#895a9a',
  start: '#a31d32', study: '#a41e32', rest: '#247355', detour: '#b93728', fee: '#61717d',
};

export const stops = squares.map((s, id) => ({
  ...s, id, icon: s.icon as IconName, kind: s.kind ?? 'landmark', color: colors[s.group ?? s.kind!],
  price: s.price ?? 0, rent: s.rent ?? 0,
}));

export function summarize(data: Result) {
  const perPlayer = data.games * ROLLS;
  return stops.map(stop => {
    const visits = data.counts[stop.id];
    const share = visits / (perPlayer * data.players);
    const opponentVisits = data.opponents[stop.id];
    const opponentShare = data.players === 1 ? share : opponentVisits / (perPlayer * (data.players - 1));
    const income = stop.kind === 'utility'
      ? 4 * data.utilityDice[stop.id] / (perPlayer * Math.max(1, data.players - 1))
      : opponentShare * stop.rent;
    return {...stop, visits, share, opponentVisits, opponentShare, income};
  });
}
export type Row = ReturnType<typeof summarize>[number];

export function rank(rows: Row[], mode: Ranking) {
  const eligible = rows.filter(s => mode !== 'property' || s.price > 0);
  const rate = mode === 'property' ? 'opponentShare' : 'share';
  eligible.sort((a, b) => mode === 'least' ? a[rate] - b[rate] : b[rate] - a[rate]);
  let place = 1;
  return eligible.map((s,i) => {
    if (i > 0 && s[rate] !== eligible[i-1][rate]) place = i + 1;
    return {...s, place, rate: s[rate]};
  });
}

export function nextStops(data: Result, from: number) {
  // Each player's last roll has no successor in that game.
  const counts = data.next.subarray(from * STOPS, (from + 1) * STOPS);
  const total = counts.reduce((a,b) => a + b, 0);
  return stops.filter(s => counts[s.id] > 0)
    .map(s => ({...s, visits: counts[s.id], share: counts[s.id] / total}))
    .sort((a,b) => b.share - a.share);
}

export const pct = (share: number) => (share * 100).toFixed(2) + '%';
export const number = (n: number) => n.toLocaleString('en-US');

export function exportCSV(data: Result, rules: Rules, seed: number) {
  const fields = 'square,name,simulated_visits,percent,price,base_rent,rent_per_roll,opponent_visits,opponent_percent,players,rolls_per_player,games,rolls_per_game,rules,seed';
  const lines = summarize(data).map(s => [
    s.id, s.name, s.visits, (100 * s.share).toFixed(4), s.price || '', s.kind === 'utility' ? '4x dice' : s.rent || '',
    s.price ? s.income.toFixed(6) : '', s.opponentVisits, data.players > 1 ? (100 * s.opponentShare).toFixed(4) : '',
    data.players, ROLLS, data.games, ROLLS * data.players, rules, seed,
  ].join(','));
  return [fields, ...lines].join('\r\n');
}
