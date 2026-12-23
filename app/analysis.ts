import squares from './squares.json';
import type {IconName} from './icons';
import {ROLLS, STOPS, type Result, type Rules} from './simulation';

export type Ranking = 'most' | 'least' | 'property' | 'rent' | 'net';
const colors: Record<string, string> = {
  clay: '#9e5844', sky: '#4cadd7', plum: '#b65590', orange: '#ef832d',
  red: '#c7383f', gold: '#e6b02f', green: '#269461', blue: '#3263ac',
  shuttle: '#456784', utility: '#20868a', mail: '#3a82ac', event: '#895a9a',
  start: '#a31d32', study: '#a41e32', rest: '#247355', detour: '#b93728', fee: '#61717d',
};

export const stops = squares.map((s, id) => ({
  ...s, id, icon: s.icon as IconName, kind: s.kind ?? 'landmark', color: colors[s.group ?? s.kind!],
  price: s.price ?? 0, rent: s.rent ?? 0, houseCost: s.houseCost ?? 0, houseRents: s.houseRents ?? [],
}));

export const opponentRollsPerGame = (players: number) => ROLLS * Math.max(1, players - 1);

export function summarize(data: Result) {
  const perPlayer = data.games * ROLLS;
  return stops.map(stop => {
    const visits = data.counts[stop.id];
    const share = visits / (perPlayer * data.players);
    const opponentVisits = data.opponents[stop.id];
    const opponentShare = data.players === 1 ? share : opponentVisits / (perPlayer * (data.players - 1));
    const eligibleVisits = data.players === 1 ? visits : opponentVisits;
    const expectedVisits = eligibleVisits / data.games;
    const income = stop.kind === 'utility'
      ? 4 * data.utilityDice[stop.id] / (perPlayer * Math.max(1, data.players - 1))
      : opponentShare * stop.rent;
    const rentTotal = stop.kind === 'utility' ? 4 * data.utilityDice[stop.id] : eligibleVisits * stop.rent;
    const rentEV = rentTotal / data.games;
    const rentNet = (rentTotal - stop.price*data.games) / data.games;
    return {...stop, visits, share, opponentVisits, opponentShare, expectedVisits, income, rentEV, rentNet};
  });
}
export type Row = ReturnType<typeof summarize>[number];

export type MetricRank = {place:number; total:number};

// Competition rank: equal values share a place, and only defined values count.
export function relativeRank<T>(item:T, peers:readonly T[], measure:(row:T)=>number|null): MetricRank|null {
  const value = measure(item);
  if (value === null || !Number.isFinite(value)) return null;
  const values = peers.map(measure).filter((n): n is number => n !== null && Number.isFinite(n));
  return {place:1+values.filter(n => n > value).length,total:values.length};
}

export function rentPerVisit(s:Row): number|null {
  return s.kind === 'utility' ? (s.expectedVisits > 0 ? s.rentEV/s.expectedVisits : null) : s.rent;
}

export function paybackRolls(s:Row): number|null {
  return s.income > 0 ? s.price/s.income : null;
}

export function rank(rows: Row[], mode: Ranking) {
  const eligible = rows.filter(s => (mode === 'most' || mode === 'least') || s.price > 0);
  const rate = mode === 'rent' ? 'rentEV' : mode === 'net' ? 'rentNet' : mode === 'property' ? 'opponentShare' : 'share';
  eligible.sort((a, b) => mode === 'least' ? a[rate] - b[rate] : b[rate] - a[rate]);
  let place = 1;
  return eligible.map((s,i) => {
    if (i > 0 && s[rate] !== eligible[i-1][rate]) place = i + 1;
    return {...s, place, rate: s[rate]};
  });
}

// Compare legal equal-development snapshots of all deeds in a complete set.
// Level zero doubles the unbuilt rent; level five includes the hotel purchase.
export function developmentScenarios(square: Row, rows: Row[]) {
  if (!square.group) return null;
  const members = rows.filter(s => s.group === square.group);
  const purchaseCost = members.reduce((total,s) => total + s.price,0);
  const upgradeCost = members.reduce((total,s) => total + s.houseCost,0);
  const levels = Array.from({length:square.houseRents.length+1}, (_,level) => {
    const rent = (s:Row) => level === 0 ? 2*s.rent : s.houseRents[level-1];
    const cost = purchaseCost + level*upgradeCost;
    const groupEV = members.reduce((total,s) => total + s.expectedVisits*rent(s),0);
    return {level, rent:rent(square), squareEV:square.expectedVisits*rent(square), cost, groupEV, net:groupEV-cost};
  });
  return {members, purchaseCost, upgradeCost, levels:levels.map((stage,i) => ({
    ...stage, addedCost:i > 0 ? stage.cost-levels[i-1].cost : null,
    addedEV:i > 0 ? stage.groupEV-levels[i-1].groupEV : null,
  }))};
}

export function rankedDevelopment(square:Row, rows:Row[]) {
  const selected = developmentScenarios(square,rows);
  if (!selected) return null;
  const properties = rows.filter(s => s.group).map(s => ({group:s.group, plan:developmentScenarios(s,rows)!}));
  const sets = [...new Map(properties.map(p => [p.group,p])).values()];
  return {...selected, levels:selected.levels.map((stage,i) => {
    const squarePeers = properties.map(p => p.plan.levels[i]);
    const setPeers = sets.map(p => p.plan.levels[i]);
    return {...stage, ranks:{
      rent:relativeRank(stage,squarePeers,s => s.rent),
      squareEV:relativeRank(stage,squarePeers,s => s.squareEV),
      cost:relativeRank(stage,setPeers,s => s.cost),
      groupEV:relativeRank(stage,setPeers,s => s.groupEV),
      net:relativeRank(stage,setPeers,s => s.net),
      addedCost:relativeRank(stage,setPeers,s => s.addedCost),
      addedEV:relativeRank(stage,setPeers,s => s.addedEV),
    }};
  })};
}

export function ownershipScenarios(square: Row) {
  const rents = square.kind === 'shuttle' ? [25,50,100,200] : square.kind === 'utility' ? [4,10] : [];
  return rents.map((rent,i) => {
    const rentEV = square.rentEV*rent/rents[0];
    const averageRent = square.kind === 'shuttle' ? rent : square.expectedVisits > 0 ? rentEV/square.expectedVisits : null;
    return {owned:i+1, rent, cost:(i+1)*square.price, rentEV, averageRent};
  });
}

export function rankedOwnership(square:Row, rows:Row[]) {
  const peers = rows.filter(s => s.kind === square.kind).map(ownershipScenarios);
  return ownershipScenarios(square).map((scenario,i) => {
    const comparable = peers.map(p => p[i]);
    return {...scenario, ranks:{
      rent:relativeRank(scenario,comparable,s => s.averageRent),
      cost:relativeRank(scenario,comparable,s => s.cost),
      rentEV:relativeRank(scenario,comparable,s => s.rentEV),
    }};
  });
}

export function nextStops(data: Result, from: number) {
  // Each player's last roll has no successor in that game.
  const counts = data.next.subarray(from * STOPS, (from + 1) * STOPS);
  const total = counts.reduce((a,b) => a + b, 0);
  const destinations = stops.filter(s => counts[s.id] > 0)
    .map(s => ({...s, visits: counts[s.id], share: counts[s.id] / total}))
    .sort((a,b) => b.share - a.share);
  return destinations.map(s => ({...s, rank:relativeRank(s,destinations,d => d.share)}));
}

export const pct = (share: number) => (share * 100).toFixed(2) + '%';
export const number = (n: number) => n.toLocaleString('en-US');
const dollars = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
export const money = (n: number) => dollars.format(n);

export function exportCSV(data: Result, rules: Rules, seed: number) {
  const fields = 'square,name,simulated_visits,percent,price,base_rent,rent_per_roll,opponent_visits,opponent_percent,players,rolls_per_player,games,rolls_per_game,rules,seed,rent_ev_per_game,rent_less_purchase';
  const lines = summarize(data).map(s => [
    s.id, s.name, s.visits, (100 * s.share).toFixed(4), s.price || '', s.kind === 'utility' ? '4x dice' : s.rent || '',
    s.price ? s.income.toFixed(6) : '', s.opponentVisits, data.players > 1 ? (100 * s.opponentShare).toFixed(4) : '',
    data.players, ROLLS, data.games, ROLLS * data.players, rules, seed,
    s.rentEV.toFixed(2), s.price ? s.rentNet.toFixed(2) : '',
  ].join(','));
  return [fields, ...lines].join('\r\n');
}
