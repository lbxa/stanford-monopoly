import {useMemo} from 'react';
import {money, number, opponentRollsPerGame, paybackRolls, rankedDevelopment, rankedOwnership, relativeRank, type Row} from './analysis';
import {RankLabel, RankedStat} from './MetricRank';

function Development({square,rows}: {square:Row; rows:Row[]}) {
  const scenarios = useMemo(() => rankedDevelopment(square,rows),[square,rows]);
  if (!scenarios) return null;
  const {members,upgradeCost,levels} = scenarios;
  return <section className="development" aria-label="House and hotel investment">
    <h4>Houses &amp; hotels</h4>
    <p className="investment-note">{members.length}-property set · {money(upgradeCost)} per building level</p>
    <div className="investment-table" role="region" aria-label="Development comparison" tabIndex={0}>
      <table>
        <caption className="sr-only">Rent EV per game for this property and the complete set at each building level</caption>
        <thead><tr><th scope="col">Level</th><th scope="col">Square EV</th><th scope="col">Set cost</th><th scope="col">Set EV</th></tr></thead>
        <tbody>{levels.map(({level,rent,squareEV,cost,groupEV,net,addedCost,addedEV,ranks}) => <tr key={level}>
          <th scope="row" aria-label={level === 0 ? 'Unbuilt' : level === 5 ? 'Hotel' : `${level} ${level === 1 ? 'house' : 'houses'} per property`}>{level === 5 ? 'Hotel' : level}</th>
          <td><b>{money(squareEV)} <RankLabel rank={ranks.squareEV} /></b>
            <span>{money(rent)} / visit <RankLabel rank={ranks.rent} /></span></td>
          <td><b>{money(cost)} <RankLabel rank={ranks.cost} /></b>
            {addedCost !== null && <span>+{money(addedCost)} <RankLabel rank={ranks.addedCost} /></span>}</td>
          <td><b>{money(groupEV)} <RankLabel rank={ranks.groupEV} /></b>
            <span>Net {money(net)} <RankLabel rank={ranks.net} /></span>
            {addedEV !== null && <span>+{money(addedEV)} rent <RankLabel rank={ranks.addedEV} /></span>}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p className="investment-note">Set figures include every deed and building. Ranks compare 22 buildable properties or eight color sets at the same development level.</p>
  </section>;
}

function Ownership({square,rows}: {square:Row; rows:Row[]}) {
  const scenarios = rankedOwnership(square,rows);
  if (!scenarios.length) return null;
  const kind = square.kind === 'utility' ? 'utilities' : 'shuttles';
  return <section className="development" aria-label="Ownership bonus">
    <h4>Own more {kind}</h4>
    <p className="investment-note">Expected rent from {square.name} at each ownership count.</p>
    <div className="investment-table" role="region" aria-label="Ownership comparison" tabIndex={0}>
      <table>
        <caption className="sr-only">Rent EV for this property at each ownership count</caption>
        <thead><tr><th scope="col">Owned</th><th scope="col">Rent / visit</th><th scope="col">Total cost</th><th scope="col">Square EV</th></tr></thead>
        <tbody>{scenarios.map(({owned,rent,cost,rentEV,averageRent,ranks}) => <tr key={owned}>
          <th scope="row">{owned}</th>
          <td>{averageRent === null ? '—' : money(averageRent)} <RankLabel rank={ranks.rent} />
            {square.kind === 'utility' && <span>{rent}× dice</span>}</td>
          <td>{money(cost)} <RankLabel rank={ranks.cost} /></td>
          <td><b>{money(rentEV)} <RankLabel rank={ranks.rentEV} /></b></td>
        </tr>)}</tbody>
      </table>
    </div>
    <p className="investment-note">Ranks compare up to {square.kind === 'utility' ? 'two utilities' : 'four shuttles'} at the same ownership count.</p>
  </section>;
}

export function PropertyInvestment({square,rows,players}: {square:Row; rows:Row[]; players:number}) {
  if (!square.price) return null;
  const properties = rows.filter(s => s.price > 0);
  const payback = paybackRolls(square);
  return <section className="property-investment" aria-label="Expected rent and investment">
    <p className="investment-note">Per game · {number(opponentRollsPerGame(players))} opponent rolls</p>
    <dl className="investment-stats">
      <RankedStat label="Rent less price" value={money(square.rentNet)} rank={relativeRank(square,properties,s => s.rentNet)} />
      <RankedStat label="Rent / opp. roll" value={'$'+square.income.toFixed(2)} rank={relativeRank(square,properties,s => s.rentEV)} />
      <RankedStat label="Payback rolls" value={payback === null ? '—' : number(Math.ceil(payback))}
        rank={relativeRank(square,properties,paybackRolls)} />
    </dl>
    {square.group ? <Development square={square} rows={rows} /> : <Ownership square={square} rows={rows} />}
  </section>;
}
