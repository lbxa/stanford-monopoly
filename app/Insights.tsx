import {useContext, useState} from 'react';
import {ROLLS, type Rules, type Result} from './simulation';
import {nextStops, number, pct, rank, type Ranking, type Row} from './analysis';
import {Controls} from './Controls';
import {SquareArt, SquareCard} from './SquareCard';
import {Icon} from './icons';
import {Sound} from './sound';

export type Scale = (maximum: number) => (share: number) => number;
export const linear: Scale = maximum => share => share / maximum;
type Selection = {
  active: number | null;
  onHover: (id: number | null) => void;
  onSelect: (id: number) => void;
};
type PanelProps = Selection & {
  rows: Row[]; result: Result; rules: Rules; scale: Scale; test: boolean;
  selected: number | null; onBack: () => void;
};

function Distribution({rows, scale, active, onHover, onSelect}: Selection & {rows: Row[]; scale: Scale}) {
  const [cursor,setCursor] = useState(0);
  const top = Math.max(...rows.map(s => s.share));
  const ceiling = Math.max(.04, Math.ceil(top * 50) / 50);
  const height = scale(ceiling);
  const last = rows.length - 1;
  const current = active ?? cursor;
  const label = (s:Row) => `${s.id}. ${s.name}, ${pct(s.share)}`;
  const clamp = (id:number) => Math.max(0,Math.min(last,id));
  function pointAt({currentTarget,clientX}: {currentTarget:HTMLDivElement;clientX:number}) {
    const rect = currentTarget.getBoundingClientRect();
    return clamp(Math.floor((clientX - rect.left) * rows.length / rect.width));
  }
  function preview(id:number) {
    setCursor(id);
    onHover(id);
  }
  // One chart-wide control lets people scrub horizontally and reach all 40
  // positions with arrow keys without tabbing through 40 narrow buttons.
  return <div className="distribution" role="slider" tabIndex={0}
    aria-label="Landing probability by square number" aria-valuemin={0} aria-valuemax={last}
    aria-valuenow={current} aria-valuetext={label(rows[current])} aria-describedby="chart-help"
    onPointerDown={event => preview(pointAt(event))}
    onPointerMove={event => {
      const id = pointAt(event);
      if (id !== active) preview(id);
    }}
    onPointerLeave={() => onHover(null)} onFocus={() => onHover(current)} onBlur={() => onHover(null)}
    onClick={event => onSelect(event.detail ? pointAt(event) : current)}
    onKeyDown={event => {
      switch (event.key) {
        case 'ArrowRight': case 'ArrowUp': preview(clamp(current + 1)); break;
        case 'ArrowLeft': case 'ArrowDown': preview(clamp(current - 1)); break;
        case 'Home': preview(0); break;
        case 'End': preview(last); break;
        case 'Enter': case ' ': onSelect(current); break;
        default: return;
      }
      event.preventDefault();
    }}>
    <span className="sr-only" id="chart-help">Use the arrow keys to explore the squares. Press Enter to open a card.</span>
    {[ceiling, ceiling / 2, 0].map(tick =>
      <div className="tick" key={tick} style={{bottom: height(tick) * 100 + '%'}}>
        <span>{Math.round(tick * 100)}%</span>
      </div>)}
    {rows.map(s =>
      <div role="img" className="column" key={s.id} data-active={active === s.id}
        data-peak={s.share === top} aria-label={label(s)}>
        <span style={{height: height(s.share) * 100 + '%'}} />
        {(s.id % 10 === 0 || s.id === 39) && <small>{s.id}</small>}
      </div>)}
    {active !== null && <div className="chart-tip">
      {rows[active].name} <b>{pct(rows[active].share)}</b>
    </div>}
  </div>;
}

function Rankings({rows, result, scale, active, onHover, onSelect}: PanelProps) {
  const {Button,ToggleGroup,More} = useContext(Controls);
  const sound = useContext(Sound);
  const [mode, setMode] = useState<Ranking>('most');
  const [all, setAll] = useState(false);
  const sorted = rank(rows, mode);
  const width = scale(Math.max(...sorted.map(s => s.rate)));
  const list = (start:number,end?:number) => (
    <ol className="ranking-list" start={start+1}>
      {sorted.slice(start,end).map(s =>
        <li key={s.id}>
          <Button variant="ghost" className="rank-row" data-active={active === s.id}
            onPointerEnter={() => onHover(s.id)} onPointerLeave={() => onHover(null)}
            onFocus={() => onHover(s.id)} onBlur={() => onHover(null)}
            onClick={() => onSelect(s.id)}>
            <span className="rank-number">{s.place}</span>
            <SquareArt id={s.id} thumbnail />
            <span className="rank-entry"><span>{s.name}</span>
              <span className="track"><i style={{width: width(s.rate)*100 + '%', background: s.color}} /></span>
            </span>
            <b>{pct(s.rate)}</b>
          </Button>
        </li>)}
    </ol>
  );
  return <section className="ranking" aria-label="Ranked squares">
    <ToggleGroup<Ranking> label="Ranking" value={mode} onChange={value => {
      if (value !== mode) sound.play('choose');
      setMode(value);
      setAll(false);
    }}
      options={[{value:'most',label:'Most visited'}, {value:'least',label:'Least visited'}, {value:'property',label:'Properties'}]} />
    {mode === 'property' && <p className="explain">{result.players > 1
      ? `Ranked by where Player 1’s opponents landed in ${number((result.players - 1) * ROLLS * result.games)} rolls.`
      : 'Solo mode uses your rolls to estimate where an opponent would land.'}</p>}
    {list(0,5)}
    <More open={all} onChange={open => {
      sound.play(open ? 'expand' : 'shrink');
      setAll(open);
    }}
      label={all ? 'Show fewer' : `View all ${sorted.length} ${mode === 'property' ? 'properties' : 'squares'}`}>
      {all && list(5)}
    </More>
  </section>;
}

function strategy(s: Row, rows: Row[], rules: Rules) {
  if (s.price) {
    const properties = rank(rows, 'property');
    const place = properties.find(p => p.id === s.id)!.place;
    const average = properties.reduce((n,p) => n + p.rate, 0) / properties.length;
    const delta = Math.round(Math.abs(s.opponentShare / average - 1) * 100);
    const comparison = delta < 1 ? 'about as many visits as' : `${delta}% ${s.opponentShare > average ? 'more' : 'fewer'} visits than`;
    const suggestion = rules === 'dice' ? 'With dice alone, small differences can come from chance.'
      : place <= 7 ? 'Prioritize it for frequent rent payments.'
      : place > 21 ? 'If visits matter most, save your money for a busier stop.'
      : 'Compare its price and rent with nearby properties before buying.';
    return `#${place} of ${properties.length} properties. This stop gets ${comparison} the average property. ${suggestion}`;
  }
  if (rules === 'dice') return 'With dice only, this square has no special effect. The most likely next roll totals seven.';
  switch (s.kind) {
    case 'study': return rules === 'campus'
      ? 'This count includes visits and rolls spent waiting. Players sent here leave on doubles or their third attempt. Look at the busiest properties after release.'
      : 'Players sent here leave on their next roll. A normal visit also has no waiting period.';
    case 'detour': return 'Every visitor goes straight to Study Hall. Nobody ends a roll here, even when the dice bring them here.';
    case 'mail': return 'Two of 16 mail cards move you to Palm Drive or Study Hall. The other 14 leave you here.';
    case 'event': return 'Ten of 16 event cards move you elsewhere. Only rolls that end here count toward this square.';
    case 'start': return 'Every game starts here. Only returns by dice or card count as visits.';
    default: return 'No rent is due here. Check the next destinations to see which properties could cost you on the next roll.';
  }
}

type Destinations = ReturnType<typeof nextStops>;

function DestinationCards({stops,active,onHover,onSelect}: Selection & {stops:Destinations}) {
  const {Button} = useContext(Controls);
  return <div className="destinations" role="group" aria-label="Next destinations">
    {stops.map(s => <Button variant="ghost" key={s.id} className="next-stop" data-active={active === s.id}
      aria-label={`${s.name}, square ${s.id}, ${pct(s.share)} on the next roll, ${number(s.visits)} simulated visits`}
      onPointerEnter={() => onHover(s.id)} onPointerLeave={() => onHover(null)}
      onFocus={() => onHover(s.id)} onBlur={() => onHover(null)} onClick={() => onSelect(s.id)}>
      <SquareArt id={s.id} />
      <span className="destination-index">{s.id}</span>
      <span className="destination-name">{s.name}</span>
      <span className="destination-odds">
        <b>{pct(s.share)}</b>
        <Icon name="arrow-right-01" data-icon="inline-end" />
      </span>
    </Button>)}
  </div>;
}

function Detail(props: PanelProps & {next:Destinations; conditional:boolean; toggle:()=>void}) {
  const {Button} = useContext(Controls);
  const {selected,next,conditional,rows,rules,result,onBack,onSelect} = props;
  const s = rows[selected!];
  const place = rows.filter(p => p.visits > s.visits).length + 1;
  return <section className="detail" aria-label="Square details">
    <div className="detail-nav">
      <Button variant="ghost" onClick={onBack}><Icon name="arrow-left-01" data-icon="inline-start" />Rankings</Button>
      <Button variant="ghost" size="icon" aria-label="Previous square" onClick={() => onSelect((s.id+39)%40)}><Icon name="arrow-left-01" /></Button>
      <Button variant="ghost" size="icon" aria-label="Next square" onClick={() => onSelect((s.id+1)%40)}><Icon name="arrow-right-01" /></Button>
    </div>
    <SquareCard square={s} place={place} showStats={!conditional}>
      {next.length > 0 && <Button className="roll-switch" variant="ghost" onClick={props.toggle}>
        {conditional ? 'All rolls' : 'Next roll'}<Icon name={conditional ? 'arrow-left-02' : 'arrow-right-02'} data-icon="inline-end" />
      </Button>}
    </SquareCard>
    {!conditional && <>
      {next.length > 0 && <>
        <div className="odds-heading">
          <h4>Likely next stops</h4>
          {next.length > 4 && <Button variant="ghost" onClick={event => {
            const panel = event.currentTarget.closest('aside');
            props.toggle();
            // This button disappears. Let keyboard users continue with the first destination.
            if (event.detail === 0) requestAnimationFrame(() => panel?.querySelector<HTMLButtonElement>('.next-stop')?.focus());
          }}>
            View all {next.length}<Icon name="arrow-right-01" data-icon="inline-end" />
          </Button>}
        </div>
        <DestinationCards {...props} stops={next.slice(0,4)} />
      </>}
      {s.price > 0 && result.players > 1 && <p className="opponent-stat">
        Player 1’s opponents landed here <b>{number(s.opponentVisits)}</b> times ({pct(s.opponentShare)} of their rolls).
      </p>}
      <p>{strategy(s, rows, rules)}</p>
    </>}
  </section>;
}

export function Insights(props: PanelProps) {
  const {Badge} = useContext(Controls);
  const sound = useContext(Sound);
  const [conditional, setConditional] = useState(false);
  const {selected, result, rows} = props;
  const destinations = selected === null ? [] : nextStops(result, selected);
  const from = conditional && destinations.length ? rows[selected!] : null;
  const count = from ? destinations.reduce((total, s) => total + s.visits, 0) : result.games * ROLLS * result.players;
  const distribution = from ? rows.map(s => ({
    ...s, share: destinations.find(d => d.id === s.id)?.share ?? 0,
  })) : rows;
  return <aside className="insights" aria-label="Simulation results">
    {selected !== null && <Detail {...props} next={destinations} conditional={!!from} toggle={() => {
      sound.play(from ? 'back' : 'choose');
      setConditional(!from);
    }} onBack={() => {
      setConditional(false);
      props.onBack();
    }} />}
    <h2>{from ? 'Next roll' : 'Landing odds'}</h2>
    <p className="sample" aria-live="polite">
      <span>{number(count)} simulated rolls</span>{from ? <> <span className="origin">from {from.name}</span></> :
        ` · ${result.players} ${result.players === 1 ? 'player' : 'players'}`}{props.test && <Badge>Test set</Badge>}
    </p>
    <Distribution {...props} rows={distribution} />
    {from && <DestinationCards {...props} stops={destinations} onSelect={id => {
      setConditional(false);
      props.onSelect(id);
    }} />}
    <div hidden={props.selected !== null}><Rankings {...props} /></div>
  </aside>;
}
