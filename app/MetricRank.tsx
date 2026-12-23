import {useContext, type ReactNode} from 'react';
import type {MetricRank} from './analysis';
import {Controls} from './Controls';

export function RankLabel({rank,numberOnly=false,focusable=false}: {rank:MetricRank|null; numberOnly?:boolean; focusable?:boolean}) {
  const {Tooltip} = useContext(Controls);
  if (!rank) return null;
  const text = `Rank ${rank.place} of ${rank.total}`;
  return <Tooltip text={text}>
    <span className={numberOnly ? 'metric-rank rank-number' : 'metric-rank'} data-rank={rank.place} data-peer-count={rank.total}
      tabIndex={focusable ? 0 : undefined}>
      <span aria-hidden="true">{numberOnly ? rank.place : `#${rank.place}`}</span>
      <span className="sr-only">{text}</span>
    </span>
  </Tooltip>;
}

export function RankedStat({label,value,rank}: {label:ReactNode; value:ReactNode; rank:MetricRank|null}) {
  return <div className="ranked-stat">
    <dt>{label}</dt>
    <dd><span className="metric-value">{value}</span><RankLabel rank={rank} focusable /></dd>
  </div>;
}
