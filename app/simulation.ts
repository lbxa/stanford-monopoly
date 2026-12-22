/** Simulated positions after each roll. See MODEL.md for the movement rules. */
export type Rules = 'campus' | 'quick' | 'dice';
export type Result = {
  games: number;
  players: number;
  counts: Uint32Array;
  /** All players except Player 1. Zero in a solo game. */
  opponents: Uint32Array;
  /** Sum of landing dice for each utility, excluding Player 1 unless solo. */
  utilityDice: Float64Array;
  /** Same player's next roll in this game, indexed by from * 40 + to. */
  next: Uint32Array;
  /** Zero-based player who rolled at each step in the last game. */
  turns: number[];
  /** One resolved position per roll in the last game, for replay. */
  trail: number[];
  /** Dice that led to each position, including waiting rolls and redirects. */
  dice: [number, number][];
};
export type Engine = {
  /** Add games to the same seeded stream and return a cumulative snapshot. */
  run: (games: number) => Result;
};

/** Simulated rolls per player in one game, including those spent waiting. */
export const ROLLS = 100;
export const STOPS = 40;
export const MAX_PLAYERS = 6;

export function checkPlayers(players: number) {
  if (!Number.isInteger(players) || players < 1 || players > MAX_PLAYERS) {
    throw new RangeError(`Choose between 1 and ${MAX_PLAYERS} players.`);
  }
}

export function checkedTotal(previous: number, games: number, players: number) {
  const limit = Math.floor(0xffff_ffff / (players * ROLLS));
  if (!Number.isInteger(games) || games <= 0 || previous + games > limit) {
    throw new RangeError(`Choose a whole number of games between 1 and ${limit} in total.`);
  }
  return previous + games;
}

// Blackman and Vigna's public-domain xoshiro128** 1.1. The same stream in
// Rust lets us check all simulated stops against the local WASM engine.
function randomWords(seed: number) {
  let a = seed | 0;
  let b = 0x9e3779b9;
  let c = 0x243f6a88;
  let d = 0xb7e15162;
  function word() {
    const value = Math.imul(b, 5);
    const result = Math.imul((value << 7) | (value >>> 25), 9) >>> 0;
    const x = c ^ a;
    const y = d ^ b;
    a ^= y;
    c = x ^ (b << 9);
    b ^= x;
    d = (y << 11) | (y >>> 21);
    return result;
  }
  for (let i = 0; i < 16; i++) word();
  return word;
}

type Token = {position: number; waiting: number; doubles: number; rolls: number};

export function createEngine(seed: number, rules: Rules, players = 1): Engine {
  checkPlayers(players);
  const rollsPerGame = ROLLS * players;
  const word = randomWords(seed);
  const counts = new Uint32Array(STOPS);
  const opponents = new Uint32Array(STOPS);
  const utilityDice = new Float64Array(STOPS);
  const next = new Uint32Array(STOPS * STOPS);
  const tokens: Token[] = Array.from({length: players}, () => ({
    position: 0, waiting: 0, doubles: 0, rolls: 0,
  }));
  let games = 0;

  function studyHall(token: Token) {
    token.doubles = 0;
    token.waiting = rules === 'campus' ? 3 : 0;
    return 10;
  }

  function roll(token: Token, a: number, b: number) {
    let to = (token.position + a + b) % STOPS;
    if (rules === 'dice') return to;

    if (token.waiting > 0) {
      token.waiting--;
      if (token.waiting > 0 && a !== b) return token.position;
      token.waiting = 0;
    } else {
      token.doubles = a === b ? token.doubles + 1 : 0;
      if (token.doubles === 3) return studyHall(token);
    }

    if (to === 30) return studyHall(token);
    if (to === 7 || to === 22 || to === 36) {
      switch (word() >>> 28) {
        case 0: return 0;
        case 1: return studyHall(token);
        case 2: return 11;
        case 3: return 24;
        case 4: return 39;
        case 5: return 5;
        case 6:
        case 7: return to === 7 ? 15 : to === 22 ? 25 : 5;
        case 8: return to === 22 ? 28 : 12;
        case 9: to -= 3; break;
      }
    }
    // Going back three stops from Event 36 triggers a fresh Mail draw.
    if (to === 2 || to === 17 || to === 33) {
      const card = word() >>> 28;
      if (card === 0) return 0;
      if (card === 1) return studyHall(token);
    }
    return to;
  }

  return {
    run(batch) {
      games = checkedTotal(games, batch, players);
      const trail = new Array<number>(rollsPerGame);
      const turns = new Array<number>(rollsPerGame);
      const dice = new Array<[number, number]>(rollsPerGame);
      for (let game = 0; game < batch; game++) {
        let player = 0;
        for (const token of tokens) {
          token.position = token.doubles = token.waiting = token.rolls = 0;
        }
        for (let i = 0; i < rollsPerGame; i++) {
          while (tokens[player].rolls === ROLLS) player = (player + 1) % players;
          // Reject four extra outcomes so all 36 ordered pairs are equally likely.
          let draw = word();
          while (draw >= 4_294_967_292) draw = word();
          const pair = draw % 36;
          const a = 1 + Math.floor(pair / 6);
          const b = 1 + pair % 6;
          const token = tokens[player];
          const to = roll(token, a, b);
          counts[to]++;
          if (player !== 0) opponents[to]++;
          if ((to === 12 || to === 28) && (players === 1 || player !== 0)) utilityDice[to] += a+b;
          if (token.rolls > 0) next[token.position * STOPS + to]++;
          if (game === batch - 1) {
            turns[i] = player;
            trail[i] = to;
            dice[i] = [a, b];
          }
          token.position = to;
          token.rolls++;
          if (token.doubles === 0) player = (player + 1) % players;
        }
      }
      return {games, players, counts: counts.slice(), opponents: opponents.slice(), utilityDice: utilityDice.slice(), next: next.slice(), turns, trail, dice};
    },
  };
}
