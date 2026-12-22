import {expect, test} from 'bun:test';
import {renderToStaticMarkup} from 'react-dom/server';
import {Insights, linear} from '../app/Insights';
import {createEngine} from '../app/simulation';
import {nextStops, pct, stops, summarize} from '../app/analysis';

const result = createEngine(1891,'campus',4).run(100);
const rows = summarize(result);
function detail(selected:number) {
  return renderToStaticMarkup(<Insights selected={selected} active={selected} rows={rows}
    result={result} rules="campus" scale={linear} test={false}
    onBack={() => {}} onSelect={() => {}} onHover={() => {}} />);
}

test('all forty squares have different illustrated cards, including the stop with no landings', () => {
  const scenes = new Set<string>();
  for (const stop of stops) {
    const hero = detail(stop.id).match(/<[^>]+class="square-cover"[^>]*>([\s\S]*?)<\/h3>/)?.[1];
    expect(hero ?? '',stop.name).toContain(stop.name);
    const image = hero?.match(/<img [^>]*>/)?.[0];
    expect(image ?? '',stop.name).toContain('.webp');
    scenes.add(image ?? '');
  }
  expect(scenes.size).toBe(40);
  expect(detail(30)).not.toContain('next-stop');
});

test('next-stop cards show the same player’s conditional odds, including a return to Study Hall', () => {
  const preview = detail(10);
  const stops = nextStops(result,10);
  expect(stops[0].id).toBe(10);
  const cards = preview.match(/<button[^>]*class="[^"]*next-stop[^"]*"[^>]*>[\s\S]*?<\/button>/g) ?? [];
  expect(cards.length).toBeGreaterThanOrEqual(2);
  for (const [i,card] of cards.entries()) {
    expect(card).toContain('<img ');
    expect(card).toContain(stops[i].name);
    expect(card).toContain(pct(stops[i].share));
  }
});
