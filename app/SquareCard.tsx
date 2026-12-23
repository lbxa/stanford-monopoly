import {useContext, type ReactNode} from 'react';
import {Card, CardAction, CardContent, CardHeader, CardTitle} from './Card';
import {Controls} from './Controls';
import {Icon} from './icons';
import {money, number, pct, relativeRank, rentPerVisit, type Row} from './analysis';
import {RankedStat} from './MetricRank';
import palm from './campus-00.webp';
import study from './campus-10.webp';
import oval from './campus-20.webp';
import detour from './campus-30.webp';
import palmThumb from './thumb-00.webp';
import studyThumb from './thumb-10.webp';
import ovalThumb from './thumb-20.webp';
import detourThumb from './thumb-30.webp';

const sheets = [palm,study,oval,detour];
const thumbnails = [palmThumb,studyThumb,ovalThumb,detourThumb];

// Each sheet follows the board in five rows of two. Center the scene in its
// frame so a small ranking thumbnail and a full card can use the same print.
export function SquareArt({id,thumbnail=false}: {id:number;thumbnail?:boolean}) {
  const x = (id % 2) * 50 + 25;
  const y = Math.floor((id % 10) / 2) * 20 + 10;
  return <span className="square-art">
    <img alt="" draggable={false} decoding="async" loading="lazy"
      width={thumbnail ? 176 : 1122} height={thumbnail ? 220 : 1402}
      src={(thumbnail ? thumbnails : sheets)[Math.floor(id / 10)]}
      style={{transform:`translate(-${x}%, -${y}%)`}} />
  </span>;
}

export function SquareCard({square,rows,showStats,children}: {
  square:Row; rows:Row[]; showStats:boolean; children?:ReactNode;
}) {
  const {Badge} = useContext(Controls);
  const properties = rows.filter(s => s.price > 0);
  return <Card className="square-card">
    <CardHeader className="square-cover">
      <SquareArt id={square.id} />
      <Badge>
        <Icon name={square.icon} style={{color:square.color}} />
        <span className="sr-only">Square </span>{square.id}
      </Badge>
      <CardTitle>{square.name}</CardTitle>
      {children && <CardAction>{children}</CardAction>}
    </CardHeader>
    {showStats && <CardContent>
      <dl className="stats" data-purchasable={square.price > 0}>
        <RankedStat label="Landing odds" value={pct(square.share)} rank={relativeRank(square,rows,s => s.share)} />
        {square.price > 0 && <>
          <RankedStat label={<>Rent EV<span className="sr-only"> per game</span></>} value={money(square.rentEV)}
            rank={relativeRank(square,properties,s => s.rentEV)} />
          <RankedStat label="Price" value={money(square.price)} rank={relativeRank(square,properties,s => s.price)} />
        </>}
        {!square.price && <RankedStat label="Visits" value={number(square.visits)} rank={relativeRank(square,rows,s => s.visits)} />}
      </dl>
    </CardContent>}
  </Card>;
}

export function SquareInformationStats({square,rows,players}: {square:Row; rows:Row[]; players:number}) {
  const properties = rows.filter(s => s.price > 0);
  const rent = rentPerVisit(square);
  return <dl className="stats square-info-stats">
    {square.price > 0 && <RankedStat label="Visits" value={number(square.visits)} rank={relativeRank(square,rows,s => s.visits)} />}
    <RankedStat label="Opponent odds" value={pct(square.opponentShare)}
      rank={relativeRank(square,square.price > 0 ? properties : rows,s => s.opponentShare)} />
    {square.price > 0 && <>
      <RankedStat label={players === 1 ? 'Proxy visits' : 'Opponent visits'}
        value={number(players === 1 ? square.visits : square.opponentVisits)} rank={relativeRank(square,properties,s => s.opponentShare)} />
      <RankedStat label={square.kind === 'utility' ? 'Avg. rent' : 'Base rent'}
        value={rent === null ? '—' : money(rent)} rank={relativeRank(square,properties,rentPerVisit)} />
    </>}
  </dl>;
}
