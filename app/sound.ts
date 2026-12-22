import {createContext, useEffect, useState} from 'react';
import type clips from './tableSounds.json';

type Recordings = {table:typeof clips; bay?:{swell:number[]; splash:number[]}};
export type LoadSounds = () => Promise<Recordings>;
type Note = [pcm: number[], volume: number, rate?: number, delay?: number, offset?: number];
type Channel = 'controls' | 'replay' | 'result' | 'water';
type Voice = {source: AudioBufferSourceNode; gain: GainNode};

// Rates transpose the same two soft mallet sounds. A small rising interval
// opens a control, a falling one closes it. Times are in seconds.
function arrange({table, bay}: Recordings) {
  const {bell,pop,tick,page,card,token,wood,chip,finish,roll1,roll2,roll3,roll4} = table;
  const cues = {
    enabled: [[bell,.088,.48],[bell,.076,.72,.105]],
    choose: [[pop,.16,1.12]],
    square: [[token,.32,1.08],[wood,.075,1.14,.008]],
    open: [[page,.20,1.12],[pop,.085,1.12,.085]],
    back: [[pop,.14,.83]],
    export: [[card,.26],[tick,.16,1.14,.145]],
    raise: [[bell,.067,.48],[bell,.065,.605,.085],[bell,.068,.72,.17]],
    lower: [[bell,.06,.72],[bell,.056,.605,.07],[bell,.065,.48,.14]],
    expand: [[pop,.11,.84],[pop,.12,1.12,.062]],
    shrink: [[pop,.11,1.12],[pop,.12,.84,.058]],
    zoomIn: [[tick,.25,1.12]],
    zoomOut: [[tick,.25,.86]],
    reset: [[wood,.115,1.24]],
    play: [[chip,.155,.91]],
    pause: [[wood,.12,.9]],
    run: [[roll1,.28,1.18]],
    cancel: [[wood,.14,1.08],[wood,.10,.8,.078]],
    complete: [[finish,.125,1,.07],[bell,.042,.642,.445]],
  } satisfies Record<string, Note[]>;
  return {table, bay, cues, throws:[roll1,roll2,roll3,roll4]};
}

export class SoundEffects {
  private sounds?: ReturnType<typeof arrange>;
  private context?: AudioContext;
  private output?: GainNode;
  private buffers = new Map<number[],AudioBuffer>();
  private voices = new Map<Channel,Set<Voice>>();

  // Only the speaker button calls this, inside the user gesture.
  async enable(loadSounds: LoadSounds) {
    const context = new AudioContext();
    this.context = context;
    try {
      const [,recordings] = await Promise.all([context.resume(),loadSounds()]);
      if (this.context !== context) return false;
      this.sounds = arrange(recordings);
      this.output = context.createGain();
      this.output.connect(context.destination);
      this.play('enabled');
      return true;
    } catch (error) {
      if (this.context !== context) return false;
      this.disable();
      throw error;
    }
  }

  disable() {
    const context = this.context;
    if (!context) return;
    this.quiet();
    this.context = undefined;
    this.output = undefined;
    this.sounds = undefined;
    this.buffers.clear();
    // Give the release ramp a chance to finish before closing this device.
    window.setTimeout(() => { void context.close(); }, 30);
  }

  quiet() {
    for (const channel of this.voices.keys()) this.stop(channel);
  }

  stop(channel: Channel) {
    const active = this.voices.get(channel);
    if (!active) return;
    for (const {source,gain} of active) {
      const now = source.context.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(0,now,.003);
      source.stop(now+.016);
    }
    this.voices.delete(channel);
  }

  private playNotes(channel: Channel, notes: Note[]) {
    const output = this.output;
    if (!output || output.context.state !== 'running' || document.hidden) return;
    this.stop(channel);
    const context = output.context;
    const voices = new Set<Voice>();
    this.voices.set(channel,voices);
    const now = context.currentTime;
    for (const [pcm,volume,rate=1,delay=0,offset=0] of notes) {
      let buffer = this.buffers.get(pcm);
      if (!buffer) {
        buffer = context.createBuffer(1,pcm.length,24000);
        buffer.copyToChannel(Float32Array.from(pcm, sample => sample / 32768),0);
        this.buffers.set(pcm,buffer);
      }
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = rate;
      const gain = context.createGain();
      gain.gain.value = volume;
      if (offset) {
        gain.gain.setValueAtTime(0,now+delay);
        gain.gain.linearRampToValueAtTime(volume,now+delay+.055);
      }
      source.connect(gain).connect(output);
      const voice = {source,gain};
      voices.add(voice);
      source.onended = () => {
        voices.delete(voice);
        source.disconnect();
        gain.disconnect();
      };
      source.start(now+delay,offset);
    }
  }

  play(name: keyof ReturnType<typeof arrange>['cues']) {
    if (this.sounds) this.playNotes(name === 'complete' ? 'result' : 'controls',this.sounds.cues[name]);
  }

  roll(index: number, player: number, dice: [number,number], kind: string, last: boolean) {
    if (!this.sounds) return;
    const {throws,table:{card,chip,token,bell,wood}} = this.sounds;
    // Vary throws without drawing from the simulated players' random stream.
    const [a,b] = dice;
    // Alternate pairs so adjacent turns never repeat a recording.
    const throwSound = throws[index % 2 + 2 * ((a+b) % 2)];
    const notes: Note[] = [[throwSound,.165,1.12 + .025*(a-b)]];
    // The 3D pawn touches down near the end of its 520 ms move.
    if (kind === 'event' || kind === 'mail') notes.push([card,.16,1.15,.385]);
    else if (kind === 'fee') notes.push([chip,.11,.88,.48]);
    else notes.push([token,.14,.94 + .046*player,.48]);
    if (last) notes.push([bell,.075,.48,.52],[bell,.075,.72,.635]);
    else if (a === b) notes.push([wood,.075,1.24,.545]);
    this.playNotes('replay',notes);
  }

  wave(phase: 'swell' | 'impact' | 'drain') {
    const bay = this.sounds?.bay;
    if (!bay) return;
    const recording = phase === 'swell' ? bay.swell : bay.splash;
    // Start the drain partway through the splash, after its initial impact.
    if (phase === 'swell') this.playNotes('water',[[recording,.095,1.13]]);
    if (phase === 'impact') this.playNotes('water',[[recording,.235,1.07]]);
    if (phase === 'drain') this.playNotes('water',[[recording,.18,1.14,0,.84]]);
  }
}

export const Sound = createContext(new SoundEffects());

export function useSoundEffects(loadSounds:LoadSounds) {
  const [sound] = useState(() => new SoundEffects());
  const [status,setStatus] = useState<'off' | 'starting' | 'on' | 'unavailable'>('off');
  useEffect(() => {
    function onVisibility() { if (document.hidden) sound.quiet(); }
    document.addEventListener('visibilitychange',onVisibility);
    return () => {
      document.removeEventListener('visibilitychange',onVisibility);
      sound.disable();
    };
  },[sound]);
  function toggle() {
    if (status === 'on' || status === 'starting') {
      sound.disable();
      setStatus('off');
    } else {
      setStatus('starting');
      sound.enable(loadSounds).then(ready => {
        if (ready) setStatus('on');
      }).catch(() => setStatus('unavailable'));
    }
  }
  return {sound,status,toggle};
}
