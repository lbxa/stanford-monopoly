# Where do players land on a tour of Stanford?

The question is which squares get the most and fewest visits, especially
when an opponent could owe rent. No observations of actual players are
available. Campus rules are the default because they preserve the option
of waiting for doubles in the classic movement rules. Drawing cards with
replacement makes each draw independent of the previous one.

## Story

Each simulated game starts with one to six players at Palm Drive (0).
The default is four. Player 1 goes first, then players take turns in order.
Each player gets exactly 100 rolls of two fair, independent six-sided dice,
so four players make 400 rolls in total. Skip anyone who has used all 100
rolls, even if the last one was doubles. Every token keeps its own position
on the 40-stop board and its own Study Hall wait. Count only the rolling
player's final position, including a roll spent waiting. Skip starting
positions and squares crossed in transit. Everyone starts fresh each game.
The parameters are player count, game count, seed and movement rules.

Under Campus rules and Quick release, doubles give the player another roll
unless sent to Study Hall or rolling to get out of it. Otherwise the turn
passes to the next player. Dice only gives everyone one roll per turn.

* **Campus rules.** Three doubles in a row send the token directly to Study
  Hall (10) on the third roll. A non-double ends the streak. Detour (30)
  also sends the token there. A token sent there waits for doubles or its
  third attempt, then moves by that roll. Release resets the streak. A normal
  visit to 10 imposes no wait and does not interrupt doubles.
* **Quick release.** Same moves and cards. A token sent to Study Hall moves
  normally on its very next roll. Being sent there clears the doubles streak.
* **Dice only.** Add both dice and wrap around. Ignore all other rules.

Each card draw is independent, with 16 equally likely outcomes numbered
0 through 15. At Mail (2, 17, 33), 0 sends you to Palm Drive and 1 sends you
to Study Hall. At Event (7, 22, 36), 0 and 1 do the same, 2–5 advance to
11, 24, 39 and 5 respectively, 6–7 advance to the next shuttle (5, 15, 25
or 35), 8 advances to the next utility (12 or 28), and 9 moves back three
stops. Resolve Mail if that lands on 33. All other cards leave you in place.
Only being sent to Study Hall clears a doubles streak on a card move.

## What the estimates mean

Divide the count at a stop by all simulated rolls to estimate its share.
For a conditional estimate, follow the same player's next roll in the same
game. Each player's last roll has no successor. Count visits and waiting
rolls together at Study Hall.

The film asks where a player sent to Study Hall lands on the roll that
releases them. Follow one stay until release, even if that would take
more rolls than remain in a game. Exclude ordinary visits. Resolve any
cards on the release roll, including a card that sends the player back.

Memorial Church is six spaces away and Hoover Tower is eight. Each sum
has one double and five possible dice pairs overall. On each of the first
two attempts only the double works. On the third all five pairs work.
The chance of reaching the next attempt is 5/6 each time. For either stop
the total probability is 1/36 + (5/6) × 1/36 + (5/6)² × 5/36 = 191/1296,
or about 14.74%. [The calculation](tests/analytic.ts) checks all destinations.

For property strategy, take Player 1's perspective. Divide the opponents'
visits to each property by their total rolls, including waits. With one
player, use that token's landing share as an estimate for an opponent
following the same rules. Multiply this share by the base rent to estimate
rent per opponent roll. Each campus property uses the price and rent of
the [classic U.S. property](https://www.falstad.com/monopoly.html) at
that position. Assume you own only that property for the whole run.
One shuttle earns $25 per visit. For one utility, sum four times the
landing dice across eligible visits and divide by all eligible rolls.
Cards change where a roll ends, with no extra rent or rerolls for payment.
The simulation omits cash balances, purchases during play, trades,
mortgages and bankruptcies.

## Rent and investment scenarios

The student chose to compare properties as if they were owned at the start
of each 100-roll game. Keep the same simulated movement and assume every
opponent who finishes a roll on an owned property pays its listed rent.
In a solo run, the single player's 100 rolls represent one opponent.

The expected value (EV) of rent for a property is its average opponent
visits per game multiplied by its rent per visit. For utilities, average
the sum of the dice-based rent over the games instead. Rent EV is zero
on a square that cannot collect rent. Rent less purchase price measures
the expected cash collected after paying for the property up front. It
excludes resale value. Payback rolls are the price divided by the mean
rent per opponent roll, assuming the same average rent rate continues.

For a color group, compare owning all its deeds at their printed prices,
with every property at the same level of development (zero through four
houses per property, or one hotel). Unbuilt properties in a complete set
earn twice their base rent. Prices per house and rents at each level come
from the classic U.S. title deeds by board position. A hotel costs one
more building purchase after four houses. The group investment is the
sum of all deed prices and building costs. Group rent EV sums the EV of
each property, and group net cash subtracts the investment. Comparing
adjacent levels shows the extra investment and extra rent EV from adding
one building per property. These are hypothetical up-front investments
with unlimited access to buildings and enough money to pay the rent.

Shuttles and utilities have no buildings. Compare the selected deed's
rent EV as the number of owned shuttles or utilities changes. Shuttle
rent is $25, $50, $100 or $200 for one through four owned shuttles.
Owning both utilities raises the dice multiplier from four to ten.
The scenario continues to use the recorded landing dice, including for
card redirects, without special card payment rules.

## Relative rankings

Rank every displayed metric from highest to lowest before rounding for
display. Equal values share the same rank. Landing odds and total visits
compare all 40 squares. Property purchase, rent and opponent metrics compare
the 28 purchasable properties. Opponent odds on other squares compare all
40 squares. For a utility, rent per visit uses its
observed average dice-based rent. A payback estimate is available only when
the expected rent is positive. A rank of 1 indicates the highest value,
including the most expensive price or longest payback.

At each building level, compare the selected property's rent and EV across
the 22 buildable properties. Set totals and upgrade increments compare the
eight complete color groups at the same level. An ownership bonus compares
the two utilities or four shuttles at the same number of owned deeds.
Conditional next-roll ranks compare the observed destinations from that square.

Development checks use reproducible simulated runs and mathematical
probabilities. They do not evaluate real player behavior. The student chose
to reserve a separate seed for the locked test set. Seed 806451973 is for
the student's final check only, with 10,000 one-player games under campus
rules, preserving the original comparison.
Before opening it, record a prediction and freeze the comparison. The student
decides how to interpret the result.
