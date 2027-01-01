/* saas-primitives.js — SaaS Narrative Engine (docs/08).
   Problem -> trigger -> feedback -> data change -> transformation.
   Built on the kernel; no local ease/lerp math. */
import { HOUSE_STYLE, seg, clamp01, lerp } from './motion-primitives.js';

export const SAAS = {
  focusDimOpacity: 0.45,     // background UI during active focus
  focusBlurPx: 2,
  staggerMs: 45,             // row cascade step
  feedbackMs: 140,           // trigger -> feedback acknowledgment
  driftScale: 1.04,          // slow in-shot camera drift
  punchScale: 2.2,           // macro punch-in on one control
  arc: ['pain', 'trigger', 'feedback', 'data', 'transformed'],
};

/* Beat sequencer: named narrative beats with house timing.
   beats: [{name, at, dur}] seconds. phase(t) -> {name, local 0..1} */
export class NarrativeArc {
  constructor(beats) { this.beats = beats; }
  phase(t) {
    let current = this.beats[0];
    for (const b of this.beats) if (t >= b.at) current = b;
    return { name: current.name,
             local: clamp01((t - current.at) / current.dur) };
  }
  progress(t, name) {
    const b = this.beats.find(x => x.name === name);
    return b ? seg(t, b.at, b.dur, 'power3Out') : 0;
  }
}

/* Camera: drift inside shot + punch-in to a tracked rect.
   Spatial continuity = element stays at known coordinates. */
export class Camera {
  constructor(w = 1280, h = 720) { this.w = w; this.h = h; }
  /* transform string framing rect {x,y,w,h} (stage coords) */
  frame(rect, amount, drift = 0) {
    const scale = lerp(1, Math.min(SAAS.punchScale,
      this.w / (rect.w * 2.4)), amount) * lerp(1, SAAS.driftScale, drift);
    const cx = lerp(this.w / 2, rect.x + rect.w / 2, amount);
    const cy = lerp(this.h / 2, rect.y + rect.h / 2, amount);
    return `translate(${this.w/2 - cx*scale}px,${this.h/2 - cy*scale}px) scale(${scale})`;
  }
}

/* Focus dim: everything except the focal element recedes */
export const focusDim = (isFocal, amount) => ({
  opacity: isFocal ? 1 : lerp(1, SAAS.focusDimOpacity, amount),
  filter: isFocal ? 'none' : `blur(${(SAAS.focusBlurPx * amount).toFixed(2)}px)`,
});

/* Staggered cascade progress for item i (reading direction) */
export const stagger = (t, start, i, dur = 0.45) =>
  seg(t, start + i * (SAAS.staggerMs / 1000), dur, 'expoOut');

/* Chart reveal: clip-path left->right, hero bar last */
export const chartClip = p => `inset(0 ${(1 - clamp01(p)) * 100}% 0 0)`;

/* Count-up number with ease-out settle */
export const countUp = (from, to, p) =>
  Math.round(lerp(from, to, seg(p, 0, 1, 'power3Out')));

/* Typewriter: chars visible + grey->black frontier (Cursor cards) */
export const typewriter = (text, p) => {
  const n = Math.floor(clamp01(p) * text.length);
  return { done: text.slice(0, n), pending: text.slice(n) };
};

/* FLIP: transform from rect A to rect B at progress p */
export function flipTo(a, b, p) {
  const e = seg(p, 0, 1, 'power3InOut');
  const x = lerp(a.x, b.x, e), y = lerp(a.y, b.y, e);
  const sx = lerp(a.w, b.w, e) / b.w, sy = lerp(a.h, b.h, e) / b.h;
  return `translate(${x - b.x}px,${y - b.y}px) scale(${sx},${sy})`;
}
export { HOUSE_STYLE };
