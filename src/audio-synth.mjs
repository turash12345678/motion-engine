/* audio-synth.mjs — procedural SFX from cue sheet (docs/04).
   Zero dependencies, pure PCM. Usage:
   node src/audio-synth.mjs examples/cues.json out.wav [durationSec] */
import { readFileSync, writeFileSync } from 'node:fs';

const SR = 48000;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* seeded RNG — deterministic renders */
let seed = 42;
const rand = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

/* noise sources */
function pinkNoise(n) {
  const out = new Float32Array(n); let b0=0,b1=0,b2=0;
  for (let i=0;i<n;i++){ const w=rand()*2-1;
    b0=0.997*b0+0.029591*w; b1=0.985*b1+0.032534*w; b2=0.95*b2+0.048056*w;
    out[i]=(b0+b1+b2+w*0.05)*3.5; }
  return out;
}
function brownNoise(n) {
  const out = new Float32Array(n); let last=0;
  for (let i=0;i<n;i++){ const w=rand()*2-1;
    last=(last+0.02*w)/1.02; out[i]=last*3.5; }
  return out;
}
const whiteNoise = n => Float32Array.from({length:n},()=>rand()*2-1);

/* biquad with per-sample frequency */
function biquad(input, type, freqFn, Q=0.707) {
  const out = new Float32Array(input.length);
  let x1=0,x2=0,y1=0,y2=0;
  for (let i=0;i<input.length;i++){
    const f = clamp(freqFn(i/input.length), 20, 18000);
    const w = 2*Math.PI*f/SR, alpha = Math.sin(w)/(2*Q), cos = Math.cos(w);
    let b0,b1,b2; const a0=1+alpha, a1=-2*cos, a2=1-alpha;
    if (type==='lowpass'){ b0=(1-cos)/2; b1=1-cos; b2=(1-cos)/2; }
    else if (type==='highpass'){ b0=(1+cos)/2; b1=-(1+cos); b2=(1+cos)/2; }
    else { b0=alpha; b1=0; b2=-alpha; } /* bandpass */
    const y=(b0*input[i]+b1*x1+b2*x2-a1*y1-a2*y2)/a0;
    x2=x1; x1=input[i]; y2=y1; y1=y; out[i]=y;
  }
  return out;
}
const sineSweep = (n,f0,f1) => {
  const out=new Float32Array(n); let phase=0;
  for(let i=0;i<n;i++){ const f=f0+(f1-f0)*(i/n);
    phase+=2*Math.PI*f/SR; out[i]=Math.sin(phase); }
  return out;
};
const env = (n,attack,decayCurve=2) => Float32Array.from({length:n},(_,i)=>{
  const p=i/n; return p<attack ? p/attack : Math.pow(1-(p-attack)/(1-attack),decayCurve);
});
const bell = n => Float32Array.from({length:n},(_,i)=>{
  const p=i/n; const s=Math.sin(Math.PI*Math.pow(p,0.9)); return s*s;
});
const mixInto=(dst,src,gain=1)=>{for(let i=0;i<Math.min(dst.length,src.length);i++)dst[i]+=src[i]*gain;};
const scale=(src,g)=>src.map(v=>v*g);

/* gain table (docs/04 §3) */
const GAIN={sub_hit:[-14,-6],whoosh:[-22,-11],fold:[-20,-12],snap:[-18,-10],
  lens:[-24,-14],tick:[-26,-16],settle:[-28,-19],bed:[-42,-38]};
const gainDb=(type,intensity)=>{const[min,max]=GAIN[type]||[-24,-12];
  return min+(max-min)*Math.pow(clamp(intensity,0,1),0.7);};
const dbToLin=db=>Math.pow(10,db/20);

/* timing offsets (docs/04 §2) */
const OFFSET={whoosh:(t,d)=>t-0.55*d,lens:(t,d)=>t-0.40*d,sub_hit:t=>t,
  snap:t=>t+0.012,fold:t=>t+0.010,tick:t=>t+0.008,settle:t=>t-0.035,bed:()=>0};
const DEFAULT_DUR={whoosh:0.34,snap:0.07,fold:0.15,tick:0.02,lens:0.38,
  sub_hit:0.25,settle:0.13,bed:0};

/* recipes (docs/04 §4) — return mono Float32Array, pitch = multiplier */
function synth(type,dur,intensity,pitch=1){
  const n=Math.max(1,Math.round(dur*SR));
  const out=new Float32Array(n);
  if(type==='whoosh'){
    const peak=900+intensity*1800;
    const noise=biquad(pinkNoise(n),'bandpass',
      p=>p<0.55?250+(peak-250)*(p/0.55):peak+(300-peak)*((p-0.55)/0.45),1.8);
    mixInto(out,scale(noise,1)); 
    mixInto(out,sineSweep(n,120*pitch,65*pitch),0.15);
    const e=bell(n); for(let i=0;i<n;i++)out[i]*=e[i];
  }else if(type==='snap'){
    mixInto(out,biquad(whiteNoise(n),'highpass',()=>2200*pitch),0.8);
    mixInto(out,sineSweep(n,900*pitch,180*pitch),0.9);
    const e=env(n,0.02,2.5); for(let i=0;i<n;i++)out[i]*=e[i];
    return biquad(out,'lowpass',()=>8000);
  }else if(type==='fold'){
    const rustle=biquad(pinkNoise(n),'bandpass',()=>850*pitch,2.5);
    const e1=env(n,0.08,1.6); for(let i=0;i<n;i++)rustle[i]*=e1[i];
    mixInto(out,rustle,1.2);
    const thump=sineSweep(Math.round(0.065*SR),190*pitch,75*pitch);
    const e2=env(thump.length,0.03,2); for(let i=0;i<thump.length;i++)thump[i]*=e2[i];
    mixInto(out,thump,0.9);
  }else if(type==='tick'){
    const imp=new Float32Array(n); imp[0]=1;
    for(let i=1;i<Math.round(0.004*SR);i++)imp[i]=(rand()*2-1)*0.5;
    const rung=biquad(imp,'bandpass',()=>2800*pitch,12);
    const e=env(n,0.02,2); for(let i=0;i<n;i++)rung[i]*=e[i];
    return biquad(rung,'highpass',()=>300);
  }else if(type==='lens'){
    const semis=intensity*3, mul=Math.pow(2,semis/12)*pitch;
    mixInto(out,sineSweep(n,523.25*mul,523.25*mul),0.5);
    mixInto(out,sineSweep(n,526*mul,526*mul),0.5);
    mixInto(out,sineSweep(n,1046.5*mul,1046.5*mul),0.18);
    mixInto(out,biquad(pinkNoise(n),'bandpass',()=>1800,3),0.25);
    const e=bell(n); for(let i=0;i<n;i++)out[i]*=e[i];
    return biquad(out,'lowpass',()=>4500);
  }else if(type==='sub_hit'){
    mixInto(out,sineSweep(n,105,42),1);
    const click=biquad(whiteNoise(Math.round(0.01*SR)),'bandpass',()=>600,2);
    mixInto(out,click,0.3);
    const e=env(n,0.01,1.8); for(let i=0;i<n;i++)out[i]=Math.tanh(out[i]*e[i]*1.4);
  }else if(type==='settle'){
    const noise=biquad(brownNoise(n),'lowpass',p=>650+(180-650)*p);
    const e=env(n,0.19,1.6); for(let i=0;i<n;i++)out[i]=noise[i]*e[i];
  }
  return out;
}

/* guardrails (docs/04 §5): debounce 28ms, cascade climb, ducking */
function guardrails(cues){
  const sorted=[...cues].sort((a,b)=>a.t-b.t);
  const kept=[];
  for(const cue of sorted){
    if(kept.some(k=>k.type===cue.type&&Math.abs(k.t-cue.t)<0.028))continue;
    kept.push({...cue,pitch:1,duckDb:0});
  }
  let run=0,lastT=-1;
  for(const cue of kept){
    if((cue.type==='tick'||cue.type==='snap')&&cue.t-lastT<0.4){
      run++; if(run>=2)cue.pitch=Math.min(1.24,Math.pow(1.02,run-1));
    }else run=0;
    if(cue.type==='tick'||cue.type==='snap')lastT=cue.t;
    const jitter={fold:0.04,snap:0.03,tick:0.05,settle:0.03}[cue.type]||0;
    if(jitter)cue.pitch*=1+(rand()*2-1)*jitter;
  }
  for(const cue of kept){
    const overlap=kept.filter(k=>k!==cue&&Math.abs(k.t-cue.t)<0.05).length;
    cue.duckDb=-Math.min(6,1.5*overlap);
  }
  return kept;
}

export function renderCues(cues,duration){
  const total=Math.round(duration*SR);
  const L=new Float32Array(total),R=new Float32Array(total);
  /* bed: room tone full clip */
  const bed=biquad(biquad(pinkNoise(total),'highpass',()=>80),'lowpass',()=>1200);
  const bedGain=dbToLin(-40);
  const fade=Math.round(0.15*SR);
  for(let i=0;i<total;i++){const g=bedGain*Math.min(1,i/fade,(total-i)/fade);
    L[i]+=bed[i]*g;R[i]+=bed[i]*g;}
  const placed=guardrails(cues.filter(c=>c.type!=='bed'));
  for(const cue of placed){
    const dur=cue.dur||DEFAULT_DUR[cue.type]||0.2;
    const start=(OFFSET[cue.type]||(t=>t))(cue.t,dur);
    const buf=synth(cue.type,dur,cue.intensity??1,cue.pitch);
    const gain=dbToLin(gainDb(cue.type,cue.intensity??1)+cue.duckDb);
    const pan=cue.type==='sub_hit'?0:clamp(cue.pan??(cue.type==='whoosh'?0.15:0),-0.4,0.4);
    const gl=gain*Math.cos((pan+1)*Math.PI/4),gr=gain*Math.sin((pan+1)*Math.PI/4);
    const s0=Math.round(start*SR);
    for(let i=0;i<buf.length;i++){const j=s0+i;
      if(j>=0&&j<total){L[j]+=buf[i]*gl;R[j]+=buf[i]*gr;}}
  }
  return {L,R,placed:placed.length};
}

function writeWav(path,L,R){
  const n=L.length,bytes=44+n*4,buf=Buffer.alloc(bytes);
  buf.write('RIFF',0);buf.writeUInt32LE(bytes-8,4);buf.write('WAVEfmt ',8);
  buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(2,22);
  buf.writeUInt32LE(SR,24);buf.writeUInt32LE(SR*4,28);buf.writeUInt16LE(4,32);
  buf.writeUInt16LE(16,34);buf.write('data',36);buf.writeUInt32LE(n*4,40);
  for(let i=0;i<n;i++){
    buf.writeInt16LE(Math.round(clamp(L[i],-1,1)*32767),44+i*4);
    buf.writeInt16LE(Math.round(clamp(R[i],-1,1)*32767),46+i*4);
  }
  writeFileSync(path,buf);
}

if(import.meta.url===`file://${process.argv[1]}`){
  const sheet=JSON.parse(readFileSync(process.argv[2],'utf8'));
  const duration=parseFloat(process.argv[4])||sheet.totalDuration||6.7;
  const {L,R,placed}=renderCues(sheet.cues,duration);
  writeWav(process.argv[3],L,R);
  console.log(`audio: ${placed} cues placed, ${duration}s stereo 48k -> ${process.argv[3]}`);
}
