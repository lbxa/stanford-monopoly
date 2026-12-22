import * as THREE from 'three';

const tau = 2 * Math.PI;
export const campusWidth = 8.76;
export type Shade = [x: number, z: number, radius: number];

function surface(size: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return {ctx, map};
}

// Small leaf clusters and sandstone joints still read as texture when zoomed in.
export function leafTexture(random: () => number) {
  const {ctx, map} = surface(128);
  ctx.fillStyle = '#c4caae';
  ctx.fillRect(0,0,128,128);
  for (let i = 0; i < 1260; i++) {
    const size = .98+random()*4.2;
    ctx.fillStyle = ['#546143a8','#708550aa','#dfe7adb6','#ffffe0cc'][i%4];
    ctx.beginPath();
    ctx.ellipse(128*random(),128*random(),size,size*.61,tau*random(),0,tau);
    ctx.fill();
  }
  return map;
}

export function sandstone(random: () => number) {
  const {ctx, map} = surface(256);
  ctx.fillStyle = '#dfc9bc';
  ctx.fillRect(0,0,256,256);
  for (let i = 0; i < 16; i++) {
    for (let x = -(i%2)*16; x < 256; x += 32) {
      const tone = 238 + Math.floor(18*random());
      ctx.fillStyle = `rgb(${tone},${tone-2},${tone-4})`;
      ctx.fillRect(x,16*i,31,15);
    }
  }
  const shade = ctx.createLinearGradient(0,0,0,256);
  shade.addColorStop(0,'#702c134a');
  shade.addColorStop(.16,'#66331600');
  shade.addColorStop(.8,'#78421600');
  shade.addColorStop(1,'#55320f3b');
  ctx.fillStyle = shade;
  ctx.fillRect(0,0,256,256);
  return map;
}

// A repeat of overlapping barrel tiles. Each roof face has its own downhill axis.
export function terraCotta(random: () => number) {
  const {ctx, map} = surface(256);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  for (let x = 0; x < 256; x += 16) {
    const barrel = ctx.createLinearGradient(x, 0, x+16, 0);
    barrel.addColorStop(0, '#7e281b');
    barrel.addColorStop(.17, '#b4492e');
    barrel.addColorStop(.45, '#f68959');
    barrel.addColorStop(.8, '#da5933');
    barrel.addColorStop(1, '#942f1c');
    for (let y = 0; y < 256; y += 32) {
      ctx.fillStyle = barrel;
      ctx.fillRect(x, y, 16, 32);
      ctx.fillStyle = `rgba(74, 16, 2, ${random() * .32})`;
      ctx.fillRect(x, y, 16, 32);
      ctx.fillStyle = '#64110099';
      ctx.fillRect(x, y+30, 16, 2);
    }
  }
  return map;
}

// Keep the paths, planting beds and contact shadows in one texture on the ground.
export function grounds(shade: Shade[], random: () => number) {
  const size = 1024;
  const {ctx, map} = surface(size);
  ctx.translate(size/2, size/2);
  ctx.scale(size/campusWidth, size/campusWidth);
  ctx.lineCap = 'round';

  function oval(x: number, z: number, a: number, b: number, fill: string) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, z, a, b, 0, 0, tau);
    ctx.fill();
  }
  function path(x1: number, z1: number, x2: number, z2: number, width: number, fill = '#e4ceab') {
    ctx.strokeStyle = fill;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, z1);
    ctx.lineTo(x2, z2);
    ctx.stroke();
  }
  ctx.fillStyle = '#829948';
  ctx.fillRect(-4.38, -4.38, campusWidth, campusWidth);
  for (let i = 0; i < 2200; i++) {
    const r = .025 + .23*random();
    oval(9*random()-4.5, 9*random()-4.5, r, r, i%2 ? '#30391916' : '#ecd96a14');
  }

  // Quad paving and transverse walks.
  ctx.fillStyle = '#dfc7a3';
  ctx.fillRect(-3.45, -3.63, 6.9, 4.36);
  for (let i = -20; i <= 4; i++) path(-3.45,i*.18,3.45,i*.18,.009,'#76503b42');
  for (let i = -19; i <= 19; i++) path(i*.18,-3.63,i*.18,.73,.009,'#76503b42');
  path(-4.38, .86, 4.38, .86, .31);
  path(-4.38, -3.89, 4.38, -3.89, .16);
  // Soft contact shade below the arcades and alongside the nave.
  for (let i = 0; i < 8; i++) {
    const spread = i*.035;
    path(-3.305,.506,3.305,.506,.337+spread,'#401e0c16');
    path(1.718,-1.018,2.544,-1.018,1.13+spread,'#3e230e1c');
    path(-3.17,-2.74,3.17,-2.74,.797+spread,'#4729141a');
    for (const sign of [-1,1]) {
      path(sign*2.903,-2.75,sign*2.903,.341,.859+spread,'#30170719');
      path(sign*.656,-1.6,sign*.656,-2.77,.378+spread,'#391c0f1c');
    }
  }
  for (const side of [-1,1]) {
    path(side*3.69, -4.38, side*3.69, 4.38, .16);
    path(side*2.13, 0, side*2.13, 4.38, .13);
    path(0, 2.42, side*4.38, 2.42, .13);
    path(side*1.4, 3, side*3.72, 4.38, .13);
    path(side*3.83, 1.1, side*2.7, 3.56, .11);
    path(side*2.1, 2.5, side*4.38, 3.92, .1);
    for (const z of [-.96,-.06]) {
      oval(side*.98,z,.36,.34,'#aa8c64');
      oval(side*.98,z,.3,.28,'#779145');
    }
    oval(side*2.86,2.43,.55,.55,'#e8d4b5');
  }

  // Palm Drive, the Oval and its central flower bed.
  path(0, 3.35, 0, 4.38, .8);
  path(0, 3.35, 0, 4.38, .51, '#756859');
  path(0, 3.35, 0, 4.38, .095, '#bfd276');
  for (const [margin, color] of [[.33,'#e3cda5'],[.225,'#f7e1c0'],[.195,'#796c5d'],[.06,'#f4dbb1'],[0,'#99b74d']] as const) {
    oval(0,2.45,1.49+margin,1.14+margin,color);
  }
  ctx.save();
  ctx.clip();
  for (let i = -7; i < 8; i++) path(-2,i*.32+1.27,2,i*.32+3.63,.16,'#476d3026');
  ctx.restore();
  path(0,.44,0,3.6,.17);
  path(-1.55,2.45,1.55,2.45,.095);
  oval(0,2.45,.68,.52,'#ecd2a2');
  oval(0,2.45,.59,.44,'#566426');
  oval(0,2.45,.54,.4,'#b11e25');
  ctx.fillStyle = '#fff1d4';
  ctx.font = 'bold .8px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('S',0,2.485);
  for (let i = 0; i < 120; i++) {
    const angle = tau*i/120;
    oval(.56*Math.sin(angle),2.45+.42*Math.cos(angle),.018,.018,i%2 ? '#ffdf71' : '#fff1d6');
  }

  for (const [x,z,r] of shade) {
    const shadow = ctx.createRadialGradient(x,z,0,x,z,r);
    shadow.addColorStop(0,'#18230795');
    shadow.addColorStop(.48,'#23331249');
    shadow.addColorStop(1,'#23331200');
    ctx.fillStyle = shadow;
    ctx.fillRect(x-r,z-r,r*2,r*2);
  }

  const pixels = ctx.getImageData(0,0,size,size);
  for (let i=0; i<pixels.data.length; i+=4) {
    const grain = 32 * (random()-.5);
    pixels.data[i] += grain;
    pixels.data[i+1] += grain;
    pixels.data[i+2] += grain;
  }
  ctx.putImageData(pixels,0,0);
  return map;
}
