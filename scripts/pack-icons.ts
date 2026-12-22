// Serialize the original SVG geometry for both the course upload and the canvas.
// No icon library, XML parser or external assets are needed at runtime.
import {readdirSync, readFileSync} from 'node:fs';

const directory = 'assets/hugeicons';
const files = readdirSync(directory).filter(file => file.endsWith('.svg')).sort();
type Shape = {strokeWidth: number} & ({d: string} | {cx: number; cy: number; r: number});
const catalog = Object.fromEntries(files.map(file => {
  const shapes: Shape[] = [];
  new HTMLRewriter().on('svg > *', {
    element(el) {
      const width = Number(el.getAttribute('stroke-width'));
      const d = el.getAttribute('d');
      if (el.tagName === 'path' && d) {
        shapes.push({d, strokeWidth:width});
      } else if (el.tagName === 'circle') {
        const {cx,cy,r} = Object.fromEntries(el.attributes);
        shapes.push({cx:Number(cx), cy:Number(cy), r:Number(r), strokeWidth:width});
      } else throw new Error('Unexpected element in ' + file);
    },
  }).transform(readFileSync(directory + '/' + file, 'utf8'));
  if (!shapes.length) throw new Error('Empty icon in ' + file);
  return [file.slice(0,-4), shapes];
}));
await Bun.write('app/hugeicons.json', JSON.stringify(catalog, null, 2) + '\n');
