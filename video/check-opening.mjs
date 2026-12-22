import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'

// Compare the decoded AAC with the voice take, filtering out bass from the music.
const rate=48000
function samples(file){
  const bytes=execFileSync('ffmpeg',['-v','error','-i',file,'-t','7','-vn','-ac','1',
    '-ar',String(rate),'-af','highpass=f=350','-f','f32le','-'],{maxBuffer:2e6})
  return new Float32Array(bytes.buffer,bytes.byteOffset,bytes.length/4)
}
const take=samples('video/opening.flac')
const movie=samples(process.argv[2]??'video/stanford.mp4')
const lead=Math.round(.82*rate)
for(const [word,start,end] of [['Stan',.22,.50],['ford',.50,.80],['Monopoly',.86,1.43],
  ['One',1.87,2.08],['property',2.1,2.7]]){
  let dot=0,original=0,exported=0
  for(let i=Math.round(start*rate);i<Math.round(end*rate);i++){
    const a=take[i], b=movie[i+lead]
    dot+=a*b
    original+=a*a
    exported+=b*b
  }
  const correlation=dot/Math.sqrt(original*exported)
  console.log(word,correlation.toFixed(3))
  assert(correlation>.75,'Missing or mistimed opening audio at '+word)
}
