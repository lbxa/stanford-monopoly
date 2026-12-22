import {useContext, useState} from 'react';
import {ROLLS, type Rules} from './simulation';
import {number} from './analysis';
import {Controls} from './Controls';
import {Icon} from './icons';
import {Sound} from './sound';

export function Help({games, players, wasm, has3D, running, onClose, opened, onOpen}: {
  games: number; players: number; wasm: boolean; has3D: boolean; running: boolean; onClose: () => void; opened: boolean; onOpen: () => void;
}) {
  const [confirm, setConfirm] = useState(false);
  const sound = useContext(Sound);
  const {Dialog,Button} = useContext(Controls);
  if (confirm) return <Dialog key="test" title="Locked test set" onClose={onClose}
    confirm={{label:'Open final run',action:onOpen}}>
    <p>Save your prediction first. This final check uses a separate seed and 10,000 one-player games with classic movement. It always produces the same result.</p>
    <p>Open it once at the end. This offline page forgets that you opened it when you reload.</p>
  </Dialog>;
  return <Dialog title="How it works" onClose={onClose}>
    <p>Which Stanford squares get the most visits? Pick the number of players and games, then run the simulation. Each player starts at Palm Drive and rolls two fair dice {ROLLS} times per game.</p>
    <p>Player 1 goes first. Players take turns in order. The replay shows who rolled in the last simulated game. Each player stops after {ROLLS} rolls, even on doubles.</p>
    <p>The chart and heatmap count where each roll ended. Select a square for its visits, rent and likely next stops. Choose Next roll to see every destination reached from there in this simulation. Each percentage follows the same player’s next roll, so it excludes that player’s final roll in each game.</p>
    <h3>Movement</h3>
    <p>Doubles give you another roll. Three doubles in a row or a Detour sends you to Study Hall and ends your turn. Stay until you roll doubles or reach your third attempt. Each wait counts. Doubles that get you out give no extra roll. A normal visit has no wait.</p>
    <p>Each draw is independent. Of 16 possible cards, two Mail cards and ten Event cards move you. The others leave you in place. Only your final stop counts.</p>
    <p>Quick release skips the wait. Dice only gives one roll per turn and ignores special squares. Use settings to compare runs with the same seed.</p>
    <h3>Property strategy</h3>
    <p>Properties ranks squares by how often Player 1’s opponents land there. In solo mode, your rolls stand in for an opponent’s. Rent per roll assumes you own just that property. Multiply the landing share by the base rent. A shuttle pays $25. A utility pays four times the dice total on each landing. Cards affect movement only.</p>
    <p>Current run · {number(games)} games · {players} {players === 1 ? 'player' : 'players'} · {wasm ? 'WebAssembly' : 'TypeScript'}</p>
    <p>Data: simulated rolls, <a href="https://www.falstad.com/monopoly.html">classic U.S. Monopoly prices and rents</a> by board position, <a href="https://visit.stanford.edu/tours/virtual">Stanford landmarks</a> and <a href="https://www.hasbro.com/common/instruct/monins.pdf">Hasbro’s movement rules</a>.</p>
    <p>The cards use AI-generated illustrations of the campus and fictional game events.</p>
    {has3D && <p>The 3D board floats in a miniature San Francisco Bay. The waves move independently of the dice. See the <a href="https://www.goldengate.org/bridge/history-research/bridge-features/color-art-deco-styling/">Golden Gate Bridge design</a> that inspired the model.</p>}
    <p>The <a href="https://commons.wikimedia.org/wiki/File:Stanford_wordmark_%282012%29.svg">Stanford wordmark</a> is a trademark of Stanford University. Icons by <a href="https://hugeicons.com/icons/stroke-rounded">Hugeicons</a> (<a href="https://github.com/hugeicons/hugeicons/blob/main/LICENSE.md">MIT</a>).</p>
    <p>Use the speaker beside the expand button to turn on sound. Reloading mutes it.
      Sounds by Kenney (
      <a href="https://kenney.nl/assets/casino-audio">dice and cards</a>,{' '}
      <a href="https://kenney.nl/assets/impact-sounds">wood</a>,{' '}
      <a href="https://kenney.nl/assets/rpg-audio">pages</a>,{' '}
      <a href="https://kenney.nl/assets/interface-sounds">controls</a> and{' '}
      <a href="https://kenney.nl/assets/music-jingles">jingles</a>){has3D && <> and{' '}
      <a href="https://freesound.org/people/qubodup/sounds/442773/">qubodup (splash)</a></>} under{' '}
      <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>.</p>
    <Button variant="outline" disabled={running} onClick={() => {
      if (opened) return onOpen();
      sound.play('choose');
      setConfirm(true);
    }}>
      <Icon name={opened ? 'view' : 'square-lock-01'} data-icon="inline-start" />{opened ? 'Show test result' : 'Locked test set'}
    </Button>
  </Dialog>;
}

export function Settings({games, players, seed, rules, onClose, onRun}: {
  games: number; players: number; seed: number; rules: Rules; onClose: () => void;
  onRun: (count: number, seed: number, rules: Rules) => void;
}) {
  const {Dialog,Button,SettingsFields} = useContext(Controls);
  const sound = useContext(Sound);
  return <Dialog title="Simulation settings" onClose={onClose}>
    <form onSubmit={event => {
      event.preventDefault();
      const fields = new FormData(event.currentTarget);
      onRun(games, Number(fields.get('seed')), fields.get('rules') as Rules);
    }}>
      <SettingsFields rules={rules} seed={seed} onRuleChange={() => sound.play('choose')} />
      <p>{players} {players === 1 ? 'player' : 'players'} · {ROLLS} rolls each<br />{number(players * ROLLS * games)} simulated rolls</p>
      <Button type="submit"><Icon name="play" data-icon="inline-start" />Run {number(games)} games</Button>
    </form>
  </Dialog>;
}
