import type {Campus} from './campus-geometry';

const stone = 0xe2bd87;
const carved = 0xffe0aa;
const daylit = 0xffedcb;
const reveal = 0xa27452;
const glass = 0x362c29;
const quarter = Math.PI/2;

function arcade(m: Campus, bays: number, span: number, y: number, z: number, height: number, depth: number) {
  const width = span / bays;
  const spring = height - .55 * width;
  for (let i = 0; i < bays; i++) {
    const x = (i + .5)*width - span/2;
    m.place(m.arch,stone,x,y+spring,z,width,width,depth);
    m.box(carved,x,y+height-.028,z,width,.032,depth+.02);
  }
  for (let i = 0; i <= bays; i++) {
    const x = i*width - span/2;
    m.box(stone,x,y,z,width*.16,spring,depth);
    for (const level of [y,y+spring-.034]) {
      m.box(carved,x,level,z,width*.23,.035,depth+.018);
    }
  }
}

function hooverTower(m: Campus) {
  const ivory = 0xffe6bb;
  m.box(reveal,0,0,0,1.16,.07,1.16);
  m.box(stone,0,.07,0,1.04,.09,1.04);
  m.box(0xd7af7f,0,.15,0,.77,2.5,.77);
  for (let side = 0; side < 4; side++) {
    m.at(0,0,side*quarter,() => {
      m.box(ivory,0,.15,.39,.35,2.08,.055);
      m.box(stone,0,.15,.42,.297,.26,.053);
      m.box(glass,0,.15,.449,.149,.21,.027);
      m.box(carved,0,.409,.417,.321,.035,.073);
      for (const sign of [-1,1]) {
        m.box(0xf4d6af,.244*sign,.15,.39,.097,2.48,.072);
        m.box(ivory,.337*sign,.15,.386,.06,2.34,.047);
        m.box(reveal,.182*sign,.16,.409,.012,1.98,.021);
        m.box(glass,.055*sign,2.28,.39,.045,.107,.01);
      }
      m.box(stone,0,2.45,.39,.352,.2,.056);
      m.box(daylit,0,2.425,.39,.362,.036,.064);
      m.box(reveal,.34,2.56,.34,.145,.18,.145);
      m.box(ivory,.34,2.64,.34,.14,.14,.14);
      m.place(m.cone,stone,.34,2.872,.34,.095,.19,.095);
      arcade(m,1,.37,2.66,.323,.428,.105);
    });
  }
  m.box(ivory,0,2.622,0,.84,.048,.84);
  m.column(0x403027,0,2.67,0,.26,.4);
  m.column(daylit,0,3.07,0,.397,.06);
  m.column(0xaa492d,0,3.12,0,.364,.055);
  m.place(m.dome,0xffb5ae,0,3.165,0,.358,.298,.358);
  m.column(0xffe0b4,0,3.443,0,.103,.035);
  m.column(0x654432,0,3.474,0,.068,.119);
  for (let p = 0; p < 8; p++) {
    m.column(ivory,.07*Math.cos(p*quarter/2),3.478,.07*Math.sin(p*quarter/2),.013,.115);
  }
  m.place(m.globe,0xe4bf89,0,3.588,0,.09,.083,.09);
  m.column(0x975419,0,3.655,0,.012,.055);
}

function memorialChurch(m: Campus) {
  // Local z = 0 is the front porch. The nave runs toward the back of the board.
  for (let i = 0; i < 4; i++) m.box(i%2 ? carved : 0xc5996f,0,.012+i*.035,.085,1.9-i*.105,.035,.68-i*.09);
  m.box(stone,0,.15,-.92,1.58,1.08,1.56);
  m.box(stone,0,.15,-1.09,2.68,.87,.82);
  m.roof(0,1.04,-1.09,2.82,.34,1.0);
  m.place(m.triangle,carved,0,1.21,-.885,1.58,.47,1.56);
  m.at(0,-.89,quarter,() => m.roof(0,1.25,0,1.73,.48,1.73,false));
  m.box(stone,0,1.34,-1.26,1.15,.33,1.12);
  m.roof(0,1.68,-1.26,1.29,.38,1.29);
  m.column(carved,0,2.05,-1.26,.066,.128);
  m.box(0xe8b75b,0,2.147,-1.26,.037,.208,.042);
  m.box(0xe8b75b,0,2.255,-1.26,.143,.04,.04);

  // Dark reveals behind the porch, then the carved facade and colored mosaic.
  m.box(0x39231a,0,.135,-.097,1.5,.49,.1);
  arcade(m,3,1.51,.14,.01,.616,.13);
  for (const x of [-.504,0,.504]) {
    for (const side of [-1,1]) {
      m.box(0x6f422b,x+side*.068,.15,-.045,.123,.303,.022);
      m.box(0x351c12,x+side*.068,.226,-.032,.085,.197,.012);
      m.column(carved,x+side*.194,.145,.072,.023,.333);
    }
    m.place(m.arch,carved,x,.476,.075,.476,.434,.031);
  }
  m.box(reveal,0,.75,0,1.55,.045,.165);
  m.box(carved,0,.796,0,1.55,.042,.195);
  m.box(0x8f694d,0,.838,-.088,1.51,.38,.11);
  m.box(0x233138,0,.84,-.025,1.46,.3,.018);
  arcade(m,3,.553,.843,.007,.35,.05);
  for (const sign of [-1,1]) {
    m.at(.537*sign,0,0,() => arcade(m,3,.38,.843,.007,.29,.05));
    m.box(stone,sign*.309,.843,0,.086,.38,.138);
    m.column(stone,sign*.791,.146,-.084,.089,1.09);
    m.column(carved,sign*.791,1.216,-.084,.109,.044);
    m.place(m.cone,0xae3824,sign*.791,1.381,-.084,.126,.255,.126);
    m.at(sign*.789,-.414,sign*quarter,() => {
      m.box(0x382e25,0,.511,0,.39,.485,.036);
      arcade(m,2,.391,.51,.011,.544,.06);
    });
    m.box(0x654734,sign*1.082,.367,-.69,.358,.429,.044);
    m.at(sign*1.082,-.659,0,() => arcade(m,2,.392,.36,0,.472,.053));
  }
  m.box(stone,0,1.14,-.038,1.48,.11,.092);
  m.place(m.triangle,0xbb8747,0,1.197,-.03,1.427,.434,.09);
  m.place(m.triangle,0xf4cd76,0,1.218,.023,1.27,.373,.02);
  for (let i=-3; i<=3; i++) {
    const tint = [0x456774,0xa05430,0xe7c680,daylit,0x68775f,0x975332,0x627787][i+3];
    const height = .248 - .05*Math.abs(i);
    m.place(m.globe,tint,i*.122,1.221+height*.5,.03,.05,height*.5,.017);
    m.place(m.globe,0x91532d,i*.122,1.243+height,.035,.027,.027,.016);
  }
  m.box(0xffdf80,0,1.695,-.047,.038,.2,.04);
  m.box(0xffdf80,0,1.791,-.047,.135,.035,.04);

  m.at(0,-1.7,Math.PI,() => {
    m.box(reveal,0,.014,0,1.6,.132,.144);
    m.box(carved,0,.288,0,1.58,.042,.105);
    m.box(glass,0,.33,.012,1.046,.547,.033);
    arcade(m,5,1.056,.33,.039,.597,.055);
    m.box(carved,0,.927,.025,1.141,.038,.09);
    for (const sign of [-1,1]) {
      m.box(stone,sign*.677,.114,.036,.109,.978,.138);
      m.box(carved,sign*.677,1.031,.06,.132,.068,.117);
    }
  });
}

function hall(m: Campus, width: number, height: number, depth: number, bays: number) {
  m.box(0xba875d,0,0,0,width,.086,depth);
  m.box(stone,0,.086,0,width,height-.086,depth);
  m.box(carved,0,height-.084,0,width+.05,.074,depth+.05);
  m.roof(0,height,0,width+.135,.33*depth,depth+.14);
  for (const side of [0,Math.PI]) {
    m.at(0,0,side,() => {
      for (let i = 0; i < bays; i++) {
        const x = width*((i+.5)/bays - .5);
        for (const y of height > .79 ? [.14,.48] : [.14]) {
          m.box(reveal,x,y,depth/2,.148,.245,.025);
          m.box(glass,x,y+.026,depth/2+.016,.109,.19,.014);
          m.box(carved,x,y+.018,depth/2+.02,.016,.202,.022);
          m.box(carved,x,y-.008,depth/2+.016,.155,.022,.082);
        }
      }
    });
  }
}

export function mainQuad(m: Campus) {
  m.at(0,-1.496,0,() => memorialChurch(m));
  for (const side of [-1,1]) {
    m.at(side*2.329,-2.957,0,() => hall(m,2.4,.887,.922,8));
    m.at(side*3.127,-1.067,side*quarter,() => hall(m,2.815,.985,.677,10));
    m.at(side*2.71,-1.026,-side*quarter,() => {
      arcade(m,8,2.88,0,.111,.504,.108);
      m.roof(0,.517,.043,2.913,.121,.345);
    });
    m.at(side*1.51,.539,0,() => {
      arcade(m,6,2.156,0,-.141,.444,.092);
      arcade(m,6,2.156,0,.141,.444,.092);
      m.roof(0,.47,0,2.288,.144,.513);
    });
    m.at(side*3.014,.421,0,() => {
      hall(m,.866,.666,.671,3);
      m.box(reveal,0,.045,.372,.617,.39,.073);
      arcade(m,2,.617,.035,.44,.446,.056);
    });
  }
  m.at(0,.535,0,() => {
    for (const sign of [-1,1]) {
      arcade(m,1,.83,0,.162*sign,.69,.113);
      m.place(m.triangle,carved,0,.677,.17*sign,.918,.242,.133);
    }
    m.at(0,0,quarter,() => m.roof(0,.686,0,.634,.271,1.05,false));
    for (const side of [-1,1]) {
      m.box(stone,.364*side,0,0,.122,.68,.38);
      m.box(carved,.364*side,.19,0,.169,.045,.47);
    }
  });
  m.at(2.094,-1.013,0,() => hooverTower(m));
}
