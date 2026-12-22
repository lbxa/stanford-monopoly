import {useContext, type ReactNode} from 'react';
import {Card, CardAction, CardContent, CardHeader, CardTitle} from './Card';
import {Controls} from './Controls';
import {Icon} from './icons';
import {number, pct, type Row} from './analysis';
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

export function SquareCard({square,place,showStats,children}: {
  square:Row; place:number; showStats:boolean; children?:ReactNode;
}) {
  const {Badge} = useContext(Controls);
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
      <dl className="stats">
        <div><dt>Landing odds</dt><dd>{pct(square.share)}</dd></div>
        <div><dt>Visits</dt><dd>{number(square.visits)}</dd></div>
        <div><dt>Rank</dt><dd>{place} / 40</dd></div>
        {square.price > 0 && <>
          <div><dt>Price</dt><dd>${square.price}</dd></div>
          <div><dt>Base rent</dt><dd>{square.kind === 'utility' ? '4× dice' : '$' + square.rent}</dd></div>
          <div><dt>Rent / roll</dt><dd>${square.income.toFixed(2)}</dd></div>
        </>}
      </dl>
    </CardContent>}
  </Card>;
}
