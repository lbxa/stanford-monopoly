import type * as THREE from 'three';
import {Campus} from './campus-geometry';
import {mainQuad} from './campus-buildings';

const tau = 2*Math.PI;
const greens = [0x41694c, 0x789037, 0x41875b, 0xa9bc36, 0x335c32, 0x83a63e, 0xb1bc4f, 0x417953];

function oak(m: Campus, x: number, z: number, r: number, height = 2.42*r) {
  const color = greens[Math.floor(m.random()*greens.length)];
  m.shade.push([x,z,r*1.55]);
  m.place(m.trunk,0x5d361c,x,height*.29,z,.108*r,height*.58,.108*r);
  m.place(m.leaves,color,x,height-r*.71,z,r*.787,r*.881,r*.815,1);
  for (let j=0; j<5; j++) {
    const angle = tau*j/5 + .58*m.random();
    const size = r*(.44+.26*m.random());
    m.place(m.leaves,color,x+r*.48*Math.cos(angle),height-(.724+.649*m.random())*r,
      z+r*.48*Math.sin(angle),size,size*.99,size,angle);
  }
}

function palm(m: Campus, x: number, z: number, height: number) {
  m.shade.push([x,z,.28]);
  m.place(m.trunk,0x775336,x,height/2,z,.033,height,.033);
  m.place(m.leaves,0x574e20,x,height-.032,z,.065,.107,.065);
  for (let j=0; j<17; j++) {
    const length = (.25+.102*m.random()) * Math.sqrt(height);
    const angle = j*2.4;
    if (j<10) m.place(m.frond,0x285420,x,height,z,length,1.29*length,length,angle);
    else m.place(m.frond,0x678324,x,height+.021,z,length,length*.64,length*.766,angle);
  }
}

function fountain(m: Campus, x: number, z: number) {
  m.shade.push([x,z,.54]);
  m.column(0xb18051,x,0,z,.362,.056);
  m.column(0xffdfaa,x,.05,z,.349,.054);
  m.column(0x3c8f96,x,.105,z,.306,.012);
  m.column(0xdea365,x,.111,z,.066,.147);
  m.column(0xffdfaa,x,.254,z,.151,.032);
  m.column(0x57c9c6,x,.286,z,.128,.012);
  m.place(m.globe,0xd4eee6,x,.325,z,.038,.088,.038);
}

function lantern(m: Campus, x: number, z: number) {
  m.place(m.trunk,0x2a241d,x,.137,z,.016,.263,.016);
  m.box(0x423522,x,.258,z,.064,.021,.064);
  m.place(m.globe,0xfff9e3,x,.3,z,.033,.044,.033);
}

function plantCampus(m: Campus) {
  for (const sign of [-1,1]) {
    fountain(m,sign*2.86,2.43);
    for (const [x,z,h] of [[.98,-.96,1.06],[.98,-.06,.847],[.63,4.051,.74],[1.48,3.469,.89],[1.485,1.459,1.05]]) {
      palm(m,x*sign,z,h);
    }
    for (const [x,z,r] of [[2.44,1.36,.3],[3.24,1.49,.383],[1.986,1.29,.19],[2.48,3.724,.312],
      [2.056,3.996,.223],[2.194,3.349,.164],[3.268,3.203,.236],[3.26,3.926,.256],[1.183,4.085,.167],
      [1.43,-1.848,.197],[1.471,-.235,.214],[.61,-.934,.132]]) {
      oak(m,x*sign,z,r,1.99*r+m.random()*.28);
    }
    // Groves frame the perimeter. Gaps preserve the views along the three crosswalks.
    for (let i=0; i<17; i++) {
      const z = -3.95+i*.484;
      if (Math.abs(z-.86)<.2 || Math.abs(z-2.42)<.24) continue;
      if (i%4 === 2) {
        const height = .928+.409*m.random();
        m.place(m.leaves,0x284d27,4.029*sign,.557*height,z,.137,.443*height,.166);
        m.shade.push([4.029*sign,z,.263]);
      } else {
        const r = .184+.111*m.random();
        oak(m,sign*(3.859 + .082*m.random()),z+.129*m.random(),r,r*(2+1.41*m.random()));
      }
    }
    for (let i=0; i<8; i++) {
      oak(m,sign*(.246+.464*i),-3.924+.19*m.random(),.179+m.random()*.138,.476+m.random()*.61);
    }
    for (const [x,z] of [[.37,1.028],[1.907,2.158],[1.913,2.734],[.379,3.965],[.452,-.021]]) {
      lantern(m,x*sign,z);
    }
    for (const [x,z] of [[2.361,1.796],[2.422,3.177],[1.16,3.815],[1.682,-.107]]) {
      m.at(x*sign,z,0,() => {
        m.box(0xa64a1e,0,.061,0,.242,.029,.091);
        m.box(0x753718,0,.08,.034,.242,.071,.017);
        for (const leg of [-1,1]) m.box(0x5a3623,leg*.084,0,0,.032,.07,.096);
      });
    }
    for (const [x,z] of [[2.54,1.079],[2.82,3.674],[1.236,1.165],[.923,-.15],[2.15,-.338]]) {
      m.shade.push([x*sign,z,.32]);
      for (let i = 0; i<7; i++) {
        const r = .085 + .05*m.random();
        m.place(m.leaves,greens[i],(x-.326+.102*i)*sign,.113,z+.067*m.random(),r,.7*r,r);
      }
    }
  }
  // A small shaded garden opposite the tower.
  for (const [x,z,r] of [[-2.145,-1.902,.305],[-1.743,-1.26,.229],[-2.156,-.56,.276],[-1.92,-1.58,.32]]) {
    oak(m,x,z,r);
  }
}

export function createCampus(): THREE.Group {
  const campus = new Campus();
  mainQuad(campus);
  plantCampus(campus);
  return campus.finish();
}
