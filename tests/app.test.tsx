import {expect, test} from 'bun:test';
import {renderToStaticMarkup} from 'react-dom/server';
import App from '../app/App';

test('the preview builds a browser bundle', async () => {
  const build = await Bun.build({entrypoints: ['./index.html'], target: 'browser'});
  expect(build.outputs.some(file => file.path.endsWith('.js'))).toBe(true);
});

test('App renders initial content', () => {
  const html = renderToStaticMarkup(<App />);
  expect(html).toMatch(/<header[^>]*><h1><img[^>]*alt="Stanford"[^>]*><span[^>]*>Monopoly Simulator<\/span><\/h1>/);
  expect(html).toContain('Landing odds');
  expect(html).toContain('Number of players');
  expect(html).toContain('4 players');
  expect(html.match(/class="token-dot"/g)).toHaveLength(4);
  expect(html).toContain('4,000,000 simulated rolls');
  expect(html).toContain('Run simulation');
  expect(html).toContain('Study Hall');
  expect(html).not.toContain('NaN');
  expect(html).not.toContain('coin flips');
});

test('the opening board offers a small campus image and only thumbnail artwork', () => {
  const html = renderToStaticMarkup(<App />);
  const campus = html.match(/<img class="flat-campus"[^>]*>/)?.[0];
  expect(campus).toContain('quad-small.webp');
  expect(campus).toContain('quad.webp');
  const pictures = html.match(/<img [^>]*thumb-\d+\.webp[^>]*>/g) ?? [];
  expect(pictures).toHaveLength(5);
  expect(html).not.toMatch(/campus-\d+\.webp/);
});
