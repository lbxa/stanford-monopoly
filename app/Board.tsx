import type {Row} from './analysis';
import {useContext} from 'react';
import {Controls} from './Controls';
import {pct} from './analysis';
import {tile, heatColor, playerColors} from './boardGeometry';
import {Icon} from './icons';
import quad from './quad.webp';
import quadMedium from './quad-medium.webp';
import quadSmall from './quad-small.webp';

export type BoardProps = {
  cameraDock?: HTMLDivElement | null;
  draining?: boolean;
  onTideEnd?: (full: boolean) => void;
  rows: Row[];
  active: number | null;
  tokens: number[];
  player: number;
  dice?: [number, number];
  heat: boolean;
  onHover: (id: number | null) => void;
  onSelect: (id: number) => void;
  onUnavailable: () => void;
};

export function FlatBoard({rows, active, tokens, player, dice, heat, onHover, onSelect}: BoardProps) {
  const {Button} = useContext(Controls);
  return <div className="flat-board" aria-label="Campus board" role="group">
    <img className="flat-campus" alt="The Quad, Hoover Tower and the Oval at Stanford"
      width="1200" height="1200" src={quadSmall}
      srcSet={`${quadSmall} 560w, ${quadMedium} 840w, ${quad} 1200w`}
      sizes="(max-width: 849px) min(66vw, 428px), min(46vw, calc(71vh - 120px))" />
    {rows.map(s => {
      const {x,z} = tile(s.id);
      const occupants = tokens.flatMap((id,i) => id === s.id ? [i] : []);
      return <Button variant="plot" key={s.id} className="flat-tile" data-side={Math.floor(s.id/10)}
        style={{
          gridColumn: Math.round(x) + 6, gridRow: Math.round(z) + 6,
          background: heat ? heatColor(s.share) : undefined,
          color: heat && s.share >= .026 ? 'white' : undefined,
        }}
        data-active={active === s.id}
        aria-label={`Square ${s.id}, ${s.name}, ${pct(s.share)}` + occupants.map(i => `, Player ${i+1}`).join('')}
        onClick={() => onSelect(s.id)}
        onFocus={() => onHover(s.id)} onBlur={() => onHover(null)}
        onPointerEnter={() => onHover(s.id)} onPointerLeave={() => onHover(null)}>
        {!heat && <i style={{background: s.color}} />}
        <Icon name={s.icon} />
        <span>{s.id}</span>
        {occupants.length > 0 && <span className="token-stack" aria-hidden="true">
          {occupants.map(i => <b key={i} className="token-dot" data-player={i+1}
            data-current={!!dice && i === player} style={{background:playerColors[i]}} />)}
        </span>}
      </Button>;
    })}
  </div>;
}
