import type {Rules} from '../app/simulation';

// States 0–39, 40–79 and 80–119 track zero, one and two consecutive doubles.
// States 120–122 track the three release attempts in Study Hall.
const firstAttempt = 120;
const position = (state: number) => state < firstAttempt ? state % 40 : 10;

// The shuttle appears twice because two of the sixteen cards send you there.
const eventTrips: Partial<Record<number, number[]>> = {
  7: [11, 24, 39, 5, 15, 15, 12, 4],
  22: [11, 24, 39, 5, 25, 25, 28, 19],
  36: [11, 24, 39, 5, 5, 5, 12, 33],
};

function oneRoll(state: number, rules: Rules) {
  const sent = rules === 'campus' ? firstAttempt : 10;
  const moves = new Map<number, number>();
  function add(destination: number, chance: number) {
    moves.set(destination, (moves.get(destination) ?? 0) + chance);
  }

  function land(stop: number, streak: number, chance: number) {
    if (stop === 30) return add(sent, chance);
    const trips = eventTrips[stop];
    if (trips || [2, 17, 33].includes(stop)) {
      const card = chance / 16;
      add(streak * 40, card); // Palm Drive
      add(sent, card);
      // Of the eight trips, only 36 → 33 leads to another draw.
      if (trips) {
        for (const destination of trips) land(destination, streak, card);
      }
      chance = (trips ? 6 : 14) * card;
    }
    add(streak * 40 + stop, chance);
  }

  for (let a = 1; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) {
      const stop = (position(state) + a + b) % 40;
      if (rules === 'dice') {
        add(stop, 1 / 36);
      } else if (state >= firstAttempt) {
        if (a === b || state === firstAttempt + 2) land(stop, 0, 1 / 36);
        else add(state + 1, 1 / 36);
      } else {
        const streak = a === b ? Math.floor(state / 40) + 1 : 0;
        if (streak === 3) add(sent, 1 / 36);
        else land(stop, streak, 1 / 36);
      }
    }
  }
  return moves;
}

// Follow a single detention through the release roll, including any cards.
export function releaseOdds() {
  const odds = new Float64Array(40);
  let waiting = 1;
  for (let state = firstAttempt; state <= firstAttempt + 2; state++) {
    const moves = oneRoll(state, 'campus');
    for (const [to, chance] of moves) {
      // A card sending the player back starts a new detention.
      if (to !== state + 1) odds[position(to)] += waiting * chance;
    }
    waiting *= moves.get(state + 1) ?? 0;
  }
  return odds;
}

// Expected counts for one game, calculated without sampling any dice or cards.
export function expectedGame(rules: Rules, rolls = 100) {
  const counts = new Float64Array(40);
  const next = new Float64Array(40 * 40);
  const moves = Array.from({length: firstAttempt + 3}, (_, state) => oneRoll(state, rules));
  let before = new Float64Array(moves.length);
  before[0] = 1; // Every game starts at Palm Drive.
  for (let roll = 1; roll <= rolls; roll++) {
    // Split the probability of each starting state among all its possible
    // destinations. Add each share to the expected visits for this roll.
    const after = new Float64Array(moves.length);
    for (let from = 0; from < before.length; from++) {
      if (!before[from]) continue;
      for (const [to, chance] of moves[from]) {
        const probability = before[from] * chance;
        after[to] += probability;
        counts[position(to)] += probability;
        if (roll > 1) next[position(from) * 40 + position(to)] += probability;
      }
    }
    before = after;
  }
  return {counts, next};
}
