import {execFileSync} from 'node:child_process'
import {copyFileSync,writeFileSync} from 'node:fs'

const rate=48000
const dir='scratch/studio/'
function decode(file,channels,filter,region=[]){
  const bytes=execFileSync('ffmpeg',['-v','error',...region,'-i',file,'-af',filter,
    '-ar',String(rate),'-ac',String(channels),'-f','f32le','-'],{maxBuffer:40e6})
  return new Float32Array(bytes.buffer,bytes.byteOffset,bytes.length/4)
}
// The first phrase builds into the heatmap reveal. Stretch only the music.
const music=decode('scratch/detection.mp3',2,[
  'rubberband=tempo=0.75:channels=together:transients=mixed',
  'highpass=f=44','equalizer=f=2700:t=q:w=0.9:g=-3','treble=g=-3:f=5700',
  'loudnorm=I=-14:TP=-2:LRA=8'
].join(','),['-ss','5.648','-t','46'])
const voiceFilter='highpass=f=85,acompressor=threshold=0.12:ratio=3:attack=4:release=100,loudnorm=I=-17.5:TP=-2:LRA=7'
const opening=decode('video/opening.flac',1,voiceFilter)
const narration=decode('video/george.mp3',1,voiceFilter)
const strategy=decode('video/strategies.mp3',1,voiceFilter)
const rent=decode('video/rent.mp3',1,voiceFilter)
// Source, movie start, source in and out (seconds).
const lines=[
  [opening,.82,0,opening.length/rate],
  [narration,7.05,4.35,7.26],
  [narration,9.98,7.26,10.25],
  [narration,13.67,10.25,12.82],
  [strategy,17.2,2.5,17.90],
  [rent,32.67,0,rent.length/rate],
  [strategy,42.77,28.07,strategy.length/rate],
  [narration,54.36,32.89,36]
]
const length=1428*rate/24
if(music.length<length*2)throw Error('Short music bed')
const mix=new Float32Array(length*2)
const gain=new Float32Array(length).fill(.43)
// Fractional indices silently lose speech samples in a typed array.
const attack=Math.round(rate*.56), release=Math.round(rate*.95)
function smooth(v){
  const t=Math.max(0,Math.min(1,v))
  return t*t*(3-2*t)
}
for(let j=0;j<lines.length;j++){
  const [speech,begin,from,to]=lines[j]
  const start=Math.round(begin*rate), offset=Math.round(from*rate)
  const len=Math.round(to*rate)-offset
  const next=j+1<lines.length ? Math.round(lines[j+1][1]*rate) : length
  if(start+len>next)throw Error('Narration overlap')
  if(offset+len>speech.length)throw Error('Short narration clip')
  for(let k=-attack;k<len+release;k++){
    const i=start+k
    if(i<0||i>=gain.length)continue
    const duck=smooth(1+Math.min(k/attack,(len-k)/release))
    gain[i]=Math.min(gain[i],.43-.20*duck)
    if(k<0||k>=len)continue
    const v=speech[offset+k]*Math.min(1,k/160,(len-k)/160)
    mix[i*2]=mix[i*2+1]=v
  }
}
// Keep the voice track on the movie timeline, including the opening and pauses.
execFileSync('ffmpeg',['-v','error','-y','-f','f32le','-ar',String(rate),'-ac','2',
  '-i','pipe:0','-ac','1','-c:a','pcm_s16le','video/voiceover.wav'],{input:mix})
for(let i=0;i<mix.length;i++){
  const fade=smooth(Math.min((mix.length-i)/(rate*7.5),i/(rate*1.2)))
  mix[i]+=music[i]*gain[i>>1]*fade
}
writeFileSync(dir+'mix.f32',mix)
copyFileSync('video/voiceover.wav',dir+'public/voiceover.wav')
execFileSync('ffmpeg',['-v','error','-y','-f','f32le','-ar',String(rate),'-ac','2',
  '-i',dir+'mix.f32','-af','volume=-1dB','-c:a','pcm_s16le',dir+'public/soundtrack.wav'])
