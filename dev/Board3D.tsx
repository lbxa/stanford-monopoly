import {useContext, useEffect, useRef} from 'react';
import {createPortal} from 'react-dom';
import * as THREE from 'three';
import type {BoardProps} from '../app/Board';
import {tile, locate, playerColors} from '../app/boardGeometry';
import {Icon} from '../app/icons';
import {Sound, type SoundEffects} from '../app/sound';
import {ButtonGroup, ButtonGroupSeparator} from '@/components/ui/button-group';
import {Button} from '@/components/ui/button';
import {createCampus} from './campus';
import {base, boardInk, die, pawn, pawnLayout, placePawns, showRoll} from './boardArt';
import {columnInset, createColumnHighlight, createHeatmap} from './heatmap';
import {createBay} from './bay';
import {advanceTide,frameBoard,impactTide} from './bay-view';

function makeScene(canvas: HTMLCanvasElement, props: BoardProps, sound: SoundEffects) {
  // The fine suspension cables and sail edges need coverage in the final pass.
  const context = canvas.getContext('webgl2', {alpha:true, antialias:true});
  if (!context) return null;
  const renderer = new THREE.WebGLRenderer({canvas, context, alpha:true, antialias:true});
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-8,8,6,-6,.1,100);
  const sunlight = new THREE.DirectionalLight(0xfff3df,2);
  sunlight.position.set(-5,10,6);
  sunlight.castShadow = true;
  Object.assign(sunlight.shadow.camera,{left:-9,right:9,bottom:-9,top:9,near:.2,far:30});
  sunlight.shadow.mapSize.set(2048,2048);
  sunlight.shadow.bias = -.00025;
  sunlight.shadow.normalBias = .013;
  sunlight.shadow.radius = 2;
  scene.add(new THREE.HemisphereLight(0xfff8ee,0xffecd3,1.65),sunlight);

  const print = new THREE.Mesh(new THREE.PlaneGeometry(12,12),
    new THREE.MeshStandardMaterial({map:boardInk(props.rows,false).texture,roughness:.85}));
  print.rotation.x = -Math.PI/2;
  print.receiveShadow = true;
  const labels = boardInk(props.rows,true);
  // A zero-visit cap sits flush with the print. Bias only its depth, not the measured height.
  const caps = new THREE.MeshStandardMaterial({
    map:labels.texture, roughness:.85, polygonOffset:true, polygonOffsetFactor:-1, polygonOffsetUnits:-4,
  });
  const columns = createHeatmap(caps);
  columns.setData(props.rows);
  const pieces = playerColors.map(pawn);
  const highlight = new THREE.Group();
  const flatHighlight = new THREE.Mesh(new THREE.BoxGeometry(1,.02,1),
    new THREE.MeshBasicMaterial({color:0xfeb22f, transparent:true,opacity:.32}));
  const rim = new THREE.LineSegments(new THREE.EdgesGeometry(flatHighlight.geometry),
    new THREE.LineBasicMaterial({color:0x78101a}));
  flatHighlight.add(rim);
  flatHighlight.position.y = .014;
  const columnHighlight = createColumnHighlight();
  highlight.add(flatHighlight,columnHighlight.mesh);
  const ivory = die(false), ruby = die(true);
  scene.add(base(),print,columns.mesh,createCampus(),highlight,...pieces,ivory,ruby);
  const ray = new THREE.Raycaster();
  const bay = createBay(renderer,scene,camera,[ivory,ruby]);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let tide = 0, elapsed = 0, lastTime: number | undefined;
  let settled: boolean | undefined;
  let dirty = true;
  let inView = true;

  let yaw = .42, elevation = .8, zoom = 1;
  let width = 0, height = 0, boardWidth = 0;
  const viewport = canvas.parentElement!;
  const flat = {size:1,centerY:0};
  const orbit = {yaw,elevation,scale:1,centerY:0};
  let frame = 0;
  let previous: BoardProps | undefined;
  let layout: ReturnType<typeof pawnLayout> = [];
  let animate: ((now: number) => boolean) | undefined;
  let liftStart: number | undefined;
  const level = (id: number) => columns.levels[id]*columns.mesh.scale.y;
  function draw(time: number) {
    frame = 0;
    const entering = !previous?.draining;
    // Don't skip over the splash after waking a tab or compiling the shaders.
    const dt = lastTime == null ? 0 : THREE.MathUtils.clamp((time-lastTime)/1000,0,.05);
    lastTime = time;
    if (!reduced.matches) elapsed += dt;
    const fill = reduced.matches ? Number(entering) : advanceTide(tide,entering,dt);
    if (fill !== tide) {
      // Follow the wave itself, even when shader compilation delays the first frame.
      if (tide < .1 && fill >= .1 && fill < impactTide) sound.wave('swell');
      if (tide < impactTide && fill >= impactTide) sound.wave('impact');
      tide = fill;
      viewport.style.setProperty('--tide',String(tide));
      dirty = true;
    }
    if (dirty) {
      frameBoard(camera,width,height,flat,orbit,tide,boardWidth);
      columns.mesh.scale.y = Math.max(.001,THREE.MathUtils.smoothstep(tide,.15,.90));
      const reveal = THREE.MathUtils.smoothstep(tide,.24,.64);
      ivory.scale.setScalar(reveal);
      ruby.scale.setScalar(reveal);
    }
    const refresh = dirty || liftStart !== undefined || !!animate;
    dirty = false;
    if (liftStart !== undefined) {
      const t = THREE.MathUtils.clamp((time-liftStart)/450,0,1);
      columns.lift(t);
      if (t < 1) requestDraw();
      else {
        liftStart = undefined;
        renderer.shadowMap.needsUpdate = true;
      }
    }
    if (previous?.active != null) {
      const {width} = tile(previous.active);
      flatHighlight.visible = !columns.mesh.visible;
      columnHighlight.mesh.visible = columns.mesh.visible;
      flatHighlight.scale.set(width,1,1.5);
      columnHighlight.fit(width-2*columnInset,1.5-2*columnInset,level(previous.active));
    }
    if (animate?.(time)) requestDraw();
    else {
      animate = undefined;
      layout.forEach(({id},i) => { pieces[i].position.y = level(id) + .028; });
    }
    bay.draw(elapsed,tide,refresh);
    if (tide === Number(entering) && settled !== entering) {
      settled = entering;
      previous?.onTideEnd?.(entering);
    }
    if (!reduced.matches && inView && (tide > 0 || entering)) schedule();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function requestDraw() {
    dirty = true;
    schedule();
  }
  function measureFlatBoard() {
    const rect = viewport.querySelector('.flat-board')?.getBoundingClientRect();
    if (!rect) return;
    flat.size = rect.width;
    flat.centerY = rect.top - canvas.getBoundingClientRect().top + rect.height/2;
  }
  function compose() {
    const sin = Math.sin(yaw), cos = Math.cos(yaw);
    const rise = Math.sin(elevation), distance = Math.cos(elevation);
    // Leave room on the canvas for the soft edge of the shadow.
    const innerHeight = Math.max(1,viewport.clientHeight);
    const aspect = boardWidth/innerHeight;
    const extent = (Math.abs(sin)+Math.abs(cos))*6.1;
    // Reserve the same space for the tallest column with the overlay on or off.
    const top = columns.projectedTop(sin,cos,rise,distance);
    const boardHalf = Math.max(extent*rise + .44, (extent+.68) / aspect);
    const shift = Math.max(0,top-boardHalf) / 2;
    const half = boardHalf + shift;
    // Store the user's orbit separately. Reversing a transition keeps this target.
    orbit.yaw = yaw;
    orbit.elevation = elevation;
    orbit.scale = innerHeight*zoom/(2*half);
    orbit.centerY = innerHeight/2 - canvas.offsetTop + shift*orbit.scale;
    // Keep the loose dice in the vacant corner of the tabletop.
    const left = Math.min(half*aspect - 1.45,extent-.75);
    const front = Math.min((half-shift-1.97)/rise,extent-2.15);
    for (const [i,object] of [ivory, ruby].entries()) {
      const across = -left+i*1.06, forward = front-(1-i)*.65;
      object.position.x = cos*across + sin*forward;
      object.position.z = -sin*across + cos*forward;
      object.rotation.y = yaw + (i ? .41 : -.24);
      object.visible = Math.max(Math.abs(object.position.x), Math.abs(object.position.z)) > 6.8;
    }
    requestDraw();
  }
  function size() {
    width = Math.max(1,canvas.clientWidth);
    height = Math.max(1,canvas.clientHeight);
    boardWidth = Math.max(1,viewport.clientWidth);
    renderer.setPixelRatio(Math.min(2,window.devicePixelRatio || 1,Math.sqrt(2_000_000/(width*height))));
    renderer.setSize(width,height,false);
    bay.resize();
    measureFlatBoard();
    compose();
  }
  size();
  const observer = new ResizeObserver(size);
  observer.observe(canvas);
  // Full view changes the room available for the board without resizing the bay.
  observer.observe(viewport);
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    lastTime = undefined;
    if (inView) schedule();
  });
  visibility.observe(canvas);
  reduced.addEventListener('change',schedule);

  const overhead = Math.PI/2 - .001;
  function turn(dx: number, dy: number) {
    yaw -= dx;
    elevation = THREE.MathUtils.clamp(elevation+dy,.45,overhead);
    compose();
  }
  function magnify(factor: number) {
    sound.play(factor > 1 ? 'zoomIn' : 'zoomOut');
    zoom = THREE.MathUtils.clamp(zoom*factor,.7,2.25);
    compose();
  }
  function reset(fromAbove = false) {
    sound.play('reset');
    if (!fromAbove) yaw = .42;
    elevation = fromAbove ? overhead : .8;
    zoom = 1;
    compose();
  }
  function replay(next: BoardProps) {
    const pair = next.dice;
    const start = performance.now();
    const moving = pair && layout.length === next.tokens.length && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const from = layout;
    layout = pawnLayout(next.tokens);
    const cubes = [ivory.children[0],ruby.children[0]];
    const before = cubes.map(c => c.quaternion.clone());
    const after = cubes.map((c,i) => {
      showRoll(c,pair ? pair[i] : 3+i);
      return c.quaternion.clone();
    });
    animate = time => {
      const t = moving ? THREE.MathUtils.clamp((time-start)/520,0,1) : 1;
      const spin = Math.min(t*2.3,1);
      for (let i = 0; i < cubes.length; i++) {
        cubes[i].quaternion.copy(before[i]).slerp(after[i],spin);
        cubes[i].rotateX((i ? -1 : 1)*spin*Math.PI*2);
        cubes[i].position.y = .27 * Math.sin(Math.PI*spin);
      }
      placePawns(pieces,moving ? from : layout,layout,next.player,THREE.MathUtils.smoothstep(t,.28,1),level);
      if (t === 1) renderer.shadowMap.needsUpdate = true;
      return t < 1;
    };
    renderer.shadowMap.needsUpdate = true;
  }
  function update(next: BoardProps) {
    if (previous?.draining !== next.draining) {
      settled = undefined;
      lastTime = undefined;
      measureFlatBoard();
    }
    const newData = previous && previous.rows !== next.rows;
    if (newData) {
      labels.paint(next.rows);
      columns.setData(next.rows);
      compose();
    }
    const toggled = next.heat !== (previous?.heat ?? false);
    if (toggled || (newData && next.heat)) {
      columns.beginLift(next.heat);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        liftStart = undefined;
        columns.lift(1);
        renderer.shadowMap.needsUpdate = true;
      } else liftStart = performance.now();
    }
    pieces.forEach((piece,i) => {
      piece.visible = i < next.tokens.length;
    });
    if (!previous || previous.dice !== next.dice || layout.length !== next.tokens.length) replay(next);
    if (next.draining && !previous?.draining && tide > .12) sound.wave('drain');
    previous = next;
    highlight.visible = next.active !== null;
    if (next.active !== null) {
      const {x,z,angle} = tile(next.active);
      highlight.position.set(x,0,z);
      highlight.rotation.y = -angle;
    }
    requestDraw();
  }
  function pick(x: number, y: number) {
    const bounds = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(2*(x-bounds.left)/width-1,1-2*(y-bounds.top)/height),camera);
    const column = columns.mesh.visible ? ray.intersectObject(columns.mesh)[0] : undefined;
    const hit = column ?? ray.intersectObject(print)[0];
    return hit ? locate(hit.point.x,hit.point.z) : null;
  }
  function dispose() {
    observer.disconnect();
    visibility.disconnect();
    reduced.removeEventListener('change',schedule);
    cancelAnimationFrame(frame);
    viewport.style.removeProperty('--tide');
    bay.dispose();
    const disposed = new Set<THREE.Material>();
    scene.traverse(object => {
      if (object instanceof THREE.InstancedMesh) object.dispose();
      if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
        object.geometry.dispose();
        for (const material of [object.material].flat()) {
          if (disposed.has(material)) continue;
          disposed.add(material);
          material.map?.dispose();
          material.dispose();
        }
      }
    });
    sunlight.shadow.dispose();
    renderer.dispose();
  }
  return {turn, magnify, reset, pick, update, dispose};
}

export default function Board3D(props: BoardProps) {
  const sound = useContext(Sound);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof makeScene>>(null);
  const drag = useRef<{x:number; y:number; moved:boolean} | null>(null);
  useEffect(() => {
    const board = makeScene(canvas.current!,props,sound);
    if (!board) {props.onUnavailable(); return;}
    scene.current = board;
    return () => { board.dispose(); scene.current = null; };
  }, []);
  useEffect(() => {
    scene.current?.update(props);
  },[props.heat, props.active, props.rows, props.tokens, props.player, props.dice, props.draining]);

  return <>
    <canvas ref={canvas} className="tabletop" tabIndex={0}
      aria-label={(props.heat ? 'Column height shows each square’s share of all simulated rolls. ' : '') +
        'Stanford campus in 3D on San Francisco Bay. Drag or use the arrow keys to rotate. End looks down from above. Home resets the view. Select any square in the landing chart.'}
      onKeyDown={e => {
        const commands: Record<string, () => void> = {
          ArrowLeft: () => scene.current?.turn(-.15,0), ArrowRight: () => scene.current?.turn(.15,0),
          ArrowUp: () => scene.current?.turn(0,.12), ArrowDown: () => scene.current?.turn(0,-.12),
          '+': () => scene.current?.magnify(1.15), '-': () => scene.current?.magnify(1/1.15),
          Home: () => scene.current?.reset(), End: () => scene.current?.reset(true),
        };
        if (commands[e.key]) {e.preventDefault(); commands[e.key]();}
      }}
      onPointerDown={e => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = {x:e.clientX,y:e.clientY,moved:false};
      }}
      onPointerMove={e => {
        const anchor = drag.current;
        if (!anchor) {
          const hit = scene.current?.pick(e.clientX,e.clientY) ?? null;
          props.onHover(hit);
          e.currentTarget.style.cursor = hit === null ? 'grab' : 'pointer';
          return;
        }
        const dx = e.clientX-anchor.x, dy = e.clientY-anchor.y;
        if (!anchor.moved && Math.hypot(dx,dy)<4) return;
        e.currentTarget.style.cursor = 'grabbing';
        props.onHover(null);
        scene.current?.turn(-dx*.007,dy*.005);
        drag.current = {x:e.clientX,y:e.clientY,moved:true};
      }}
      onPointerUp={e => {
        if (drag.current && !drag.current.moved) {
          const id = scene.current?.pick(e.clientX,e.clientY);
          if (id != null) props.onSelect(id);
        }
        drag.current = null;
        e.currentTarget.style.cursor = 'grab';
      }}
      onPointerCancel={() => {drag.current = null;}}
      onPointerLeave={() => props.onHover(null)} />
    {props.cameraDock && createPortal(<ButtonGroup className="camera-tools" aria-label="Camera controls">
      <Button variant="ghost" size="icon-sm" aria-label="Zoom out" onClick={() => scene.current?.magnify(1/1.15)}>
        <Icon name="minus-sign" />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Zoom in" onClick={() => scene.current?.magnify(1.15)}>
        <Icon name="plus-sign" />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="View from above" title="View from above (End)"
        onClick={() => scene.current?.reset(true)}><Icon name="grid-view" /></Button>
      <ButtonGroupSeparator />
      <Button variant="ghost" size="icon-sm" aria-label="Reset camera" title="Reset camera (Home)"
        onClick={() => scene.current?.reset()}><Icon name="reload" /></Button>
    </ButtonGroup>,props.cameraDock)}
  </>;
}
