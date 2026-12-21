import {expect, test} from 'bun:test';
import {renderToStaticMarkup} from 'react-dom/server';
import App from '../app/App';

test('the preview builds a browser bundle', async () => {
  const build = await Bun.build({entrypoints: ['./index.html'], target: 'browser'});
  expect(build.outputs.some(file => file.path.endsWith('.js'))).toBe(true);
});

test('App renders initial content', () => {
  expect(renderToStaticMarkup(<App />).trim()).not.toBe('');
});
