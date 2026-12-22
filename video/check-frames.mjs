// Detect the repeated compositor tiles seen in the previous Chrome export,
// and single-frame flashes that immediately return to the prior image.
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'

const width=480, height=270, size=width*height
const pixels=execFileSync('ffmpeg',['-v','error','-i',process.argv[2]??'video/stanford.mp4',
  '-vf','scale=480:270,format=gray','-f','rawvideo','-'],{maxBuffer:200e6})
const count=pixels.length/size
assert.equal(count,1428)
const flashes=[], tiles=[]
function difference(offset,lag){
  let sum=0
  for(let j=offset;j<offset+size;j+=3) sum+=Math.abs(pixels[j]-pixels[j-lag])
  return 3*sum/size
}
function horizontal(offset,stride){
  let sum=0
  for(let y=0;y<height;y+=4)for(let x=0;x<260;x+=3){
    const pos=offset+y*width+x
    sum+=Math.abs(pixels[pos]-pixels[pos+stride])
  }
  return sum
}
let last=0
for(let f=0;f<count;f++){
  const start=f*size
  const normal=horizontal(start,181)+horizontal(start,197)
  if(normal>15000 && horizontal(start,189)*8<normal)tiles.push(f)
  const now=f?difference(start,size):0
  if(f>=2 && Math.min(last,now)>1 && difference(start,size*2)<Math.min(last,now)*.55)flashes.push(f-1)
  last=now
}
console.log({count,tiles,flashes})
if(tiles.length||flashes.length)process.exitCode=1
