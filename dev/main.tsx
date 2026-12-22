// Local preview only. The course upload has no WebGL or WASM dependencies.
import {lazy, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import {scaleLinear} from 'd3-scale';
import {Simulator} from '../app/Simulator';
import type {BoardProps} from '../app/Board';
import {loadWasm} from './wasm';
import {createEngine} from '../app/simulation';
import {PreviewControls} from './PreviewControls';
import {Skeleton} from '@/components/ui/feedback';

const root = createRoot(document.getElementById('root')!);
const Scene = lazy(() => import('./Board3D'));

function Board3D(props: BoardProps) {
  return <Suspense fallback={<Skeleton className="sr-only" role="status">Loading campus…</Skeleton>}>
    <Scene {...props} />
  </Suspense>;
}

async function loadSounds() {
  const [table, bay] = await Promise.all([import('../app/tableSounds.json'), import('./baySounds.json')]);
  return {table:table.default, bay:bay.default};
}

const scale = (maximum: number) => scaleLinear([0, maximum], [0, 1]);
loadWasm().catch(error => {
  console.warn('Using TypeScript for simulation.', error);
  return createEngine;
}).then(engine => root.render(
  <PreviewControls><Simulator Board3D={Board3D} engine={engine} scale={scale} loadSounds={loadSounds} /></PreviewControls>
));
