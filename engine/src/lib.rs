//! Simulated campus positions, one observation per resolved roll. See MODEL.md.
use std::cell::RefCell;

const STOPS: usize = 40;
const ROLLS: usize = 100;
const MAX_PLAYERS: usize = 6;
const MAX_ROLLS: usize = ROLLS * MAX_PLAYERS;

// Blackman and Vigna's public-domain xoshiro128** 1.1, as in app/simulation.ts.
#[derive(Clone, Copy)]
struct Random([u32; 4]);

impl Random {
    fn new(seed: u32) -> Self {
        // Nonzero even for seed 0. Mix the four words before the first roll.
        let mut rng = Self([seed, 0x9e3779b9, 0x243f6a88, 0xb7e15162]);
        for _ in 0..16 {
            rng.word();
        }
        rng
    }

    fn word(&mut self) -> u32 {
        let [a, b, c, d] = self.0;
        let output = b.wrapping_mul(5).rotate_left(7).wrapping_mul(9);
        let x = c ^ a;
        let y = d ^ b;
        self.0 = [a ^ y, b ^ x, x ^ (b << 9), y.rotate_left(11)];
        output
    }

    fn dice(&mut self) -> (usize, usize) {
        // 2^32 leaves four extra outcomes when split among 36 ordered pairs.
        loop {
            let word = self.word();
            if word < 4_294_967_292 {
                let pair = (word % 36) as usize;
                return (1 + pair / 6, 1 + pair % 6);
            }
        }
    }
}

#[derive(Clone, Copy, PartialEq)]
enum Rules {
    Campus,
    Quick,
    Dice,
}

#[derive(Default)]
struct Token {
    position: usize,
    doubles: u8,
    waiting: u8,
    rolls: usize,
}

impl Token {
    fn study_hall(&mut self, rules: Rules) {
        self.position = 10;
        self.doubles = 0;
        self.waiting = if rules == Rules::Campus { 3 } else { 0 };
    }

    fn roll(&mut self, rules: Rules, a: usize, b: usize, mut card: impl FnMut() -> u8) {
        let destination = (self.position + a + b) % STOPS;
        if rules == Rules::Dice {
            self.position = destination;
            return;
        }
        if self.waiting > 0 {
            self.waiting -= 1;
            if self.waiting > 0 && a != b {
                return;
            }
            self.waiting = 0;
        } else {
            self.doubles = if a == b { self.doubles + 1 } else { 0 };
            if self.doubles == 3 {
                return self.study_hall(rules);
            }
        }
        self.position = destination;
        if destination == 30 {
            return self.study_hall(rules);
        }
        if matches!(destination, 7 | 22 | 36) {
            self.position = match card() {
                0 => 0,
                1 => return self.study_hall(rules),
                2 => 11,
                3 => 24,
                4 => 39,
                5 => 5,
                6 | 7 => match destination {
                    7 => 15,
                    22 => 25,
                    _ => 5,
                },
                8 if destination == 22 => 28,
                8 => 12,
                9 => destination - 3,
                _ => destination,
            };
        }
        // Mail also applies after the Event at 36 sends a token back to 33.
        if matches!(self.position, 2 | 17 | 33) {
            match card() {
                0 => self.position = 0,
                1 => self.study_hall(rules),
                _ => {}
            }
        }
    }
}

// The first seven fields form the fixed buffer copied by dev/wasm.ts.
#[repr(C)]
struct Simulation {
    counts: [u32; STOPS],
    next: [u32; STOPS * STOPS],
    opponents: [u32; STOPS],
    trail: [u8; MAX_ROLLS],
    dice: [[u8; 2]; MAX_ROLLS],
    turns: [u8; MAX_ROLLS],
    utility_dice: [f64; STOPS],
    players: usize,
    rules: Rules,
    rng: Random,
}

impl Simulation {
    fn new(seed: u32, rules: Rules, players: usize) -> Self {
        assert!((1..=MAX_PLAYERS).contains(&players));
        Self {
            counts: [0; STOPS],
            next: [0; STOPS * STOPS],
            opponents: [0; STOPS],
            trail: [0; MAX_ROLLS],
            dice: [[0; 2]; MAX_ROLLS],
            turns: [0; MAX_ROLLS],
            utility_dice: [0.0; STOPS],
            players,
            rules,
            rng: Random::new(seed),
        }
    }

    fn run(&mut self, games: u32) {
        // Keep the generator local for the batch instead of writing it back per roll.
        let mut rng = self.rng;
        for game in 0..games {
            let mut tokens: [Token; MAX_PLAYERS] = Default::default();
            let mut i = 0;
            while i < self.players * ROLLS {
                for (player, token) in tokens[..self.players].iter_mut().enumerate() {
                    // Extra rolls belong to the same turn, up to the player's limit.
                    while token.rolls < ROLLS {
                        let previous = token.position;
                        let (a, b) = rng.dice();
                        token.roll(self.rules, a, b, || (rng.word() >> 28) as u8);
                        self.counts[token.position] += 1;
                        if player != 0 {
                            self.opponents[token.position] += 1;
                        }
                        if matches!(token.position, 12 | 28) && (self.players == 1 || player != 0) {
                            self.utility_dice[token.position] += (a + b) as f64;
                        }
                        if token.rolls > 0 {
                            self.next[previous * STOPS + token.position] += 1;
                        }
                        if game == games - 1 {
                            self.trail[i] = token.position as u8;
                            self.dice[i] = [a as u8, b as u8];
                            self.turns[i] = player as u8;
                        }
                        token.rolls += 1;
                        i += 1;
                        if token.doubles == 0 {
                            break;
                        }
                    }
                }
            }
        }
        self.rng = rng;
    }
}

thread_local! {
    static SIM: RefCell<Simulation> = RefCell::new(Simulation::new(0, Rules::Campus, 4));
}

// SAFETY: these two campus_* exports are unique in this standalone module.
#[unsafe(no_mangle)]
pub extern "C" fn campus_start(seed: u32, mode: u32, players: usize) {
    let rules = match mode {
        1 => Rules::Quick,
        2 => Rules::Dice,
        _ => Rules::Campus,
    };
    SIM.set(Simulation::new(seed, rules, players));
}

// SAFETY: this is the only campus_run export. Copy its buffer before the next call.
#[unsafe(no_mangle)]
pub extern "C" fn campus_run(games: u32) -> *const u32 {
    SIM.with_borrow_mut(|sim| {
        sim.run(games);
        sim.counts.as_ptr()
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn at(position: usize) -> Token {
        Token {
            position,
            ..Token::default()
        }
    }

    #[test]
    fn solo_game_has_one_hundred_rolls_and_ninety_nine_transitions() {
        let mut sim = Simulation::new(0, Rules::Campus, 1);
        sim.run(1);
        let mut expected = [0; STOPS * STOPS];
        for pair in sim.trail[..ROLLS].windows(2) {
            expected[pair[0] as usize * STOPS + pair[1] as usize] += 1;
        }
        assert_eq!(sim.counts.iter().sum::<u32>(), 100);
        assert!(sim.next == expected);
        sim.run(99);
        assert_eq!(sim.counts.iter().sum::<u32>(), 10_000);
        assert_eq!(sim.next.iter().sum::<u32>(), 9_900);
        assert_eq!(sim.counts[30], 0);
    }

    #[test]
    fn solo_replay_preserves_the_original_seeded_path_and_has_no_opponents() {
        let mut sim = Simulation::new(1891, Rules::Campus, 1);
        sim.run(10);
        assert_eq!(
            &sim.trail[..12],
            &[5, 10, 15, 17, 26, 34, 4, 15, 22, 29, 36, 1]
        );
        assert_eq!(&sim.turns[..ROLLS], &[0; ROLLS]);
        assert_eq!(sim.opponents, [0; STOPS]);
    }

    #[test]
    fn dice_only_rotates_in_order_and_advances_only_the_active_token() {
        for players in 2..=MAX_PLAYERS {
            let mut sim = Simulation::new(1891, Rules::Dice, players);
            sim.run(1);
            let mut positions = [0; MAX_PLAYERS];
            assert_eq!(sim.counts.iter().sum::<u32>(), 100 * players as u32);
            for (i, [a, b]) in sim.dice[..players * ROLLS].iter().enumerate() {
                let player = i % players;
                assert_eq!(sim.turns[i] as usize, player);
                positions[player] = (positions[player] + a + b) % 40;
                assert_eq!(sim.trail[i], positions[player]);
            }
        }
    }

    #[test]
    fn extra_rolls_stay_with_the_player_and_counts_follow_each_token_across_turns() {
        for rules in [Rules::Campus, Rules::Quick] {
            let mut sim = Simulation::new(1891, rules, 4);
            sim.run(1);
            let mut previous = [None; 4];
            let mut rolls = [0; 4];
            let mut next = [0; STOPS * STOPS];
            let mut opponents = [0; STOPS];
            let mut extra_rolls = 0;
            assert_eq!(sim.turns[0], 0);
            for i in 0..4 * ROLLS {
                let player = sim.turns[i] as usize;
                let position = sim.trail[i] as usize;
                rolls[player] += 1;
                assert!(rolls[player] <= ROLLS);
                if player != 0 {
                    opponents[position] += 1;
                }
                if let Some(from) = previous[player] {
                    next[from * STOPS + position] += 1;
                }
                previous[player] = Some(position);
                if i + 1 < 4 * ROLLS {
                    let [a, b] = sim.dice[i];
                    let next_player = sim.turns[i + 1] as usize;
                    let next_in_order = (1..=4)
                        .map(|offset| (player + offset) % 4)
                        .find(|&p| rolls[p] < ROLLS)
                        .unwrap();
                    if next_player == player && next_in_order != player {
                        assert_eq!(a, b);
                        extra_rolls += 1;
                    } else {
                        assert_eq!(next_player, next_in_order);
                    }
                }
            }
            assert_eq!(rolls, [ROLLS; 4]);
            assert!(extra_rolls > 0);
            assert!(sim.next == next);
            assert_eq!(sim.opponents, opponents);
            sim.run(19);
            assert_eq!(sim.counts.iter().sum::<u32>(), 20 * 400);
            assert_eq!(sim.next.iter().sum::<u32>(), 20 * 396);
            assert_eq!(sim.opponents.iter().sum::<u32>(), 20 * 300);
        }
    }

    #[test]
    fn refuses_unsupported_player_counts_before_play() {
        for invalid in [0, MAX_PLAYERS + 1] {
            assert!(std::panic::catch_unwind(|| Simulation::new(0, Rules::Dice, invalid)).is_err());
        }
    }

    #[test]
    fn continuation_matches_one_run_and_different_seeds_change_the_trail() {
        let mut sim = Simulation::new(0, Rules::Campus, 6);
        sim.run(5);
        sim.run(12);
        let mut other = Simulation::new(0, Rules::Campus, 6);
        other.run(17);
        assert_eq!(sim.counts, other.counts);
        assert!(sim.next == other.next);
        assert_eq!(sim.trail, other.trail);
        assert_eq!(sim.turns, other.turns);
        assert_eq!(sim.opponents, other.opponents);
        let mut different = Simulation::new(1, Rules::Campus, 6);
        different.run(17);
        assert_ne!(sim.trail, different.trail);
    }

    #[test]
    fn last_game_dice_reconstruct_each_dice_only_position() {
        let mut sim = Simulation::new(1891, Rules::Dice, 1);
        sim.run(500);
        let mut position = 0;
        for ([a, b], stop) in sim.dice[..ROLLS].iter().zip(sim.trail) {
            assert!((1..=6).contains(a) && (1..=6).contains(b));
            position = (position + a + b) % 40;
            assert_eq!(position, stop);
        }
    }

    #[test]
    fn dice_only_ignores_detours_cards_and_triples() {
        let mut token = at(26);
        for expected in [30, 34, 38, 2] {
            token.roll(Rules::Dice, 2, 2, || panic!("unexpected card"));
            assert_eq!(token.position, expected);
        }
    }

    #[test]
    fn visiting_preserves_doubles_but_third_double_sends_you_to_study_hall() {
        let mut token = at(6);
        token.roll(Rules::Campus, 2, 2, || 15);
        token.roll(Rules::Campus, 1, 1, || 15);
        assert_eq!(token.position, 12);
        token.roll(Rules::Campus, 5, 5, || panic!("skip Event"));
        assert_eq!((token.position, token.doubles, token.waiting), (10, 0, 3));
    }

    #[test]
    fn detour_waits_two_misses_then_moves_by_the_third_roll() {
        let mut token = at(25);
        for expected in [10, 10, 10, 15] {
            token.roll(Rules::Campus, 2, 3, || 15);
            assert_eq!(token.position, expected);
        }
    }

    #[test]
    fn release_double_does_not_start_a_new_streak() {
        let mut token = at(0);
        token.roll(Rules::Campus, 1, 1, || 1);
        token.roll(Rules::Campus, 3, 3, || 0);
        assert_eq!((token.position, token.doubles, token.waiting), (16, 0, 0));
    }

    #[test]
    fn quick_release_clears_the_streak_and_moves_on_the_next_roll() {
        let mut token = at(26);
        token.roll(Rules::Quick, 2, 2, || 0);
        assert_eq!((token.position, token.doubles, token.waiting), (10, 0, 0));
        token.roll(Rules::Quick, 2, 3, || 0);
        assert_eq!(token.position, 15);
    }

    #[test]
    fn event_back_three_resolves_mail_and_clears_streak_only_if_sent_to_study_hall() {
        for (mail, expected, streak) in [(0, 0, 1), (1, 10, 0), (9, 33, 1)] {
            let mut token = at(32);
            let mut deck = [9, mail].into_iter();
            token.roll(Rules::Campus, 2, 2, || deck.next().unwrap());
            assert_eq!((token.position, token.doubles), (expected, streak));
            assert_eq!(deck.len(), 0);
        }
    }

    #[test]
    fn event_cards_advance_to_the_correct_stops_even_across_palm_drive() {
        for (event, shuttle, utility) in [(7, 15, 12), (22, 25, 28), (36, 5, 12)] {
            let destinations = [0, 10, 11, 24, 39, 5, shuttle, shuttle, utility];
            for (card, expected) in destinations.into_iter().enumerate() {
                let mut token = at(event - 5);
                token.roll(Rules::Quick, 2, 3, || card as u8);
                assert_eq!(token.position, expected);
            }
        }
    }
}
