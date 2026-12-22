import {expect, test} from 'bun:test';
import {readdirSync, readFileSync} from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {Icon} from '../app/icons';
import {stops} from '../app/analysis';

const directory = 'assets/hugeicons';
const icons = readdirSync(directory).filter(file => file.endsWith('.svg'));

test('every campus square uses a local Hugeicons asset', () => {
  for (const stop of stops) expect(icons, stop.name).toContain(stop.icon + '.svg');
});

test('all Hugeicons keep their original geometry, follow text color and stay out of the tab order', () => {
  for (const file of icons) {
    const name = file.slice(0,-4) as React.ComponentProps<typeof Icon>['name'];
    const svg = renderToStaticMarkup(<Icon name={name} />);
    const source = readFileSync(directory + '/' + file, 'utf8');
    const shapes = (art: string) => art.match(/(?:d|cx|cy|r|stroke-width)="[0-9M][^"]*"/g);
    expect(shapes(svg), file).toEqual(shapes(source));
    expect(svg).toContain('stroke="currentColor"');
    expect(svg).toContain('focusable="false"');
    expect(svg).toContain('aria-hidden="true"');
    expect(svg).toContain('viewBox="0 0 24 24"');
  }
});
