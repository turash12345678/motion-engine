/* ============================================================
   motion-primitives.js — Core Kernel
   Extracted from the 28 Codegrid replica scenes. Every scene
   imports this so the FEEL is identical across the library:
   one progress driver, one lerp smoother, one falloff kit,
   one velocity-to-deformation mapping, one sound cue layer.
   Works in browser (ES module) and Node (for cue-sheet export).
   ============================================================ */

/* ---------- House Style preset (single source of truth) ---------- */
export const HOUSE_STYLE = {
  name: 'Turash House Style v1',
  /* typography */
  font: 'Helvetica, Arial, sans-serif',
  titleOnly: true,            // no small/subtitle text in videos
  /* timing beats (seconds) — fast motion-video pace, never slow-mo */
  beats: {
    holdIn: 0.3,              // brief settle before action
    action: 1.0,              // standard single move
    fold: 0.75,               // threshold fold (letter unfold)
    reveal: 1.25,             // clip-path media reveal (menu/blinds)
    wipe: 0.75,               // layered revealer wipe
    settle: 0.45,             // ease-out landing
    holdOut: 0.6,             // final hold before cut
    sceneDuration: 6.0,       // default demo length
  },
  /* smoothing */
  lerp: {
    base: 0.075,              // THE house lerp (bubble, snow-globe, polaroid)
    cursor: 0.125,            // cursor tracking (mosaic)
    hover: 0.1,               // hover amount (mosaic)
    follower: 5,              // exp follow rate /s (magnet trail)
    scrub: 1,                 // ScrollTrigger scrub catch-up (s)
    lenis: 'default',         // Lenis defaults everywhere
  },
  /* deformation caps — distortion is seasoning, not the meal */
  deformation: {
    chromaticAberration: 0.05,  // fraction of viewport height (prism)
    blurRadius: 0.05,
    blurZone: 0.25,             // edge zone where distortion ramps in
    bulgeMaxPx: 250,            // velocity bulge cap (OSPLY)
    bulgeSpeedNorm: 2200,       // px/s that maps to full bulge
    rgbSplit: 0.008,            // bubble colour shift
  },
  /* counter-scale ratios — frame opens, content settles inside */
  counterScale: {
    revealFrom: 1.5,            // blinds / orbit img start scale
    bloomFrom: 2.0,             // landing preloader image
    depthFrom: 1.25,            // material-lab inner image
    settleTo: 1.0,
  },
  /* standard eases (names map to EASES below) */
  eases: {
    move: 'power3InOut',        // heavy editorial moves
    reveal: 'power4InOut',      // mask sweeps
    settle: 'power3Out',        // landings, link rises
    fold: 'power2InOut',        // physical folds
    exit: 'power2In',           // fling past camera (runway)
    pop: 'backOut',             // overshoot pops (tags, blocks)
    hop: 'hop',                 // fast attack soft settle (landing)
    elastic: 'elasticOut',      // word/icon pops (snake)
    linear: 'none',             // scrub-mapped (smoothness from Lenis)
  },
  /* falloff exponents */
  falloff: {
    magnet: 4,                  // quartic influence
    edge: 2,                    // squared edge distortion
    dome: 2,                    // (1-d^2)^2 bubble
  },
};

/* ---------- Math helpers ---------- */
export const clamp01 = v => Math.min(1, Math.max(0, v));
export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const wrap = (min, max, v) => {
  const range = max - min;
  return min + ((v - min) % range + range) % range;
};
export const smoothstep = p => { p = clamp01(p); return p * p * (3 - 2 * p); };

/* ---------- Ease kit (exact curves used across scenes) ---------- */
export const EASES = {
  none: p => p,
  power2In: p => p * p,
  power2Out: p => 1 - (1 - p) * (1 - p),
  power2InOut: p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2,
  power3Out: p => 1 - Math.pow(1 - p, 3),
  power3InOut: p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2,
  power4InOut: p => p < .5 ? 8 * p ** 4 : 1 - Math.pow(-2 * p + 2, 4) / 2,
  expoOut: p => p >= 1 ? 1 : 1 - Math.pow(2, -10 * p),
  hop: p => 1 - Math.pow(1 - p, 4),
  backOut: (p, s = 1.8) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2),
  elasticOut: (p, amp = 1, period = 0.55) =>
    p === 0 || p === 1 ? p :
    amp * Math.pow(2, -10 * p) * Math.sin((p - period / 4) * 2 * Math.PI / period) + 1,
};
export const ease = (name, p) => (EASES[name] || EASES.none)(clamp01(p));

/* Segment helper: eased 0..1 progress of t inside [start, start+dur] */
export const seg = (t, start, dur, easeName = 'power3InOut') =>
  ease(easeName, (t - start) / dur);

/* ---------- Falloff curves (distance -> influence) ---------- */
export const falloff = {
  /* magnet: quartic, only nearby items react */
  quartic: (dist, reach) => Math.pow(Math.max(0, 1 - dist / reach), HOUSE_STYLE.falloff.magnet),
  /* prism lens: squared ramp inside edge zone, sharp centre */
  edge: (edgeDist, zone = HOUSE_STYLE.deformation.blurZone) => {
    const f = clamp01(1 - edgeDist / zone);
    return f * f;
  },
  /* bubble dome: (1-d^2)^2, d normalized 0..1 */
  dome: d => { const v = Math.max(0, 1 - d * d); return v * v; },
  /* linear proximity (font weight ripple) */
  proximity: (dist, radius) => clamp01(1 - dist / radius),
};

/* ---------- Lerp smoother (the house feel) ---------- */
export class Smoother {
  constructor(value = 0, factor = HOUSE_STYLE.lerp.base) {
    this.value = value;
    this.target = value;
    this.factor = factor;
  }
  set(target) { this.target = target; return this; }
  /* frame-rate independent step; dt in seconds, 60fps reference */
  step(dt = 1 / 60) {
    const k = 1 - Math.pow(1 - this.factor, dt * 60);
    this.value += (this.target - this.value) * k;
    if (Math.abs(this.target - this.value) < 0.0005) this.value = this.target;
    return this.value;
  }
  get settled() { return this.value === this.target; }
}
/* exponential follower (magnet trail): rate per second */
export const expFollow = (current, target, rate, dt) =>
  current + (target - current) * (1 - Math.exp(-rate * dt));

/* ---------- Progress driver (one scalar drives everything) ---------- */
export class ProgressDriver {
  /* mode: 'scrub' (scroll/drag progress), 'timed' (seconds),
     'threshold' (timed tweens fired at progress marks) */
  constructor({ mode = 'timed', duration = HOUSE_STYLE.beats.sceneDuration,
                holdIn = HOUSE_STYLE.beats.holdIn } = {}) {
    this.mode = mode;
    this.duration = duration;
    this.holdIn = holdIn;
    this.progress = 0;
    this.thresholds = [];   // {at, label, fired}
  }
  onThreshold(at, label) { this.thresholds.push({ at, label, fired: false }); return this; }
  /* timed: t seconds -> 0..1 with hold-in; scrub: pass raw progress */
  update(input) {
    const prev = this.progress;
    this.progress = this.mode === 'timed'
      ? clamp01((input - this.holdIn) / (this.duration - this.holdIn - HOUSE_STYLE.beats.holdOut))
      : clamp01(input);
    const crossed = [];
    for (const th of this.thresholds) {
      const nowPast = this.progress >= th.at;
      if (nowPast && !th.fired) { th.fired = true; crossed.push({ ...th, direction: 'forward' }); }
      if (!nowPast && th.fired) { th.fired = false; crossed.push({ ...th, direction: 'reverse' }); }
    }
    return { progress: this.progress, delta: this.progress - prev, crossed };
  }
}

/* ---------- Velocity -> deformation ---------- */
export class VelocityDeformer {
  constructor({ max = HOUSE_STYLE.deformation.bulgeMaxPx,
                norm = HOUSE_STYLE.deformation.bulgeSpeedNorm,
                smoothing = HOUSE_STYLE.lerp.base } = {}) {
    this.max = max; this.norm = norm;
    this.amount = new Smoother(0, smoothing);
    this.lastPos = null; this.lastT = null;
  }
  /* feed position (px) + time (s); returns smoothed deformation 0..max */
  update(pos, t) {
    if (this.lastPos !== null && t > this.lastT) {
      const speed = Math.abs(pos - this.lastPos) / (t - this.lastT);
      this.amount.set(Math.min(1, speed / this.norm) * this.max);
    }
    this.lastPos = pos; this.lastT = t;
    return this.amount.step();
  }
  get normalized() { return this.amount.value / this.max; }
}

/* ---------- Sound cue layer ----------
   Scenes declare cues against the SAME math that drives motion.
   Types: velocityPeak | thresholdFold | clipSnap | settle |
          reveal | wipe | pop | exit
   Each cue: {t, type, label, intensity 0..1, scene}
   Export a cue sheet (JSON/CSV) and map SFX in the edit by
   timestamp + intensity instead of eyeballing waveforms.      */
export class CueTrack {
  constructor(sceneName = 'scene') {
    this.sceneName = sceneName;
    this.cues = [];
  }
  add(t, type, label, intensity = 1) {
    this.cues.push({ t: +t.toFixed(3), type, label,
                     intensity: +clamp01(intensity).toFixed(3), scene: this.sceneName });
    return this;
  }
  /* standard cue set for a timed segment: attack, peak, settle */
  segment(start, dur, label, { peakAt = 0.5, intensity = 1 } = {}) {
    this.add(start, 'reveal', `${label}:start`, intensity * 0.7);
    this.add(start + dur * peakAt, 'velocityPeak', `${label}:peak`, intensity);
    this.add(start + dur, 'settle', `${label}:settle`, intensity * 0.5);
    return this;
  }
  threshold(t, label, intensity = 1) { return this.add(t, 'thresholdFold', label, intensity); }
  clipSnap(t, label, intensity = 1) { return this.add(t, 'clipSnap', label, intensity); }
  sorted() { return [...this.cues].sort((a, b) => a.t - b.t); }
  toJSON() { return this.sorted(); }
  toCSV() {
    const rows = [['time_s', 'type', 'label', 'intensity', 'scene']];
    for (const c of this.sorted()) rows.push([c.t, c.type, c.label, c.intensity, c.scene]);
    return rows.map(r => r.join(',')).join('\n');
  }
}

/* Detect velocity peaks from a sampled progress/position series.
   samples: [{t, v}] -> cue-ready peak list. */
export function detectVelocityPeaks(samples, { minIntensity = 0.35 } = {}) {
  const vel = samples.map((s, i) => i === 0 ? 0 :
    Math.abs(s.v - samples[i - 1].v) / Math.max(1e-6, s.t - samples[i - 1].t));
  const maxV = Math.max(...vel, 1e-6);
  const peaks = [];
  for (let i = 1; i < vel.length - 1; i++) {
    if (vel[i] > vel[i - 1] && vel[i] >= vel[i + 1] && vel[i] / maxV >= minIntensity) {
      peaks.push({ t: +samples[i].t.toFixed(3), type: 'velocityPeak',
                   intensity: +(vel[i] / maxV).toFixed(3) });
    }
  }
  return peaks;
}

/* ---------- Scene contract ----------
   Every scene module exports:
     meta: {id, title, duration, assets: [...]}
     create(stage, assets, style) -> {render(t), cues: CueTrack}
   render(t) is a pure function of time (deterministic 60fps
   fixed-step rendering, same as the replica pipeline).       */
export const SCENE_CONTRACT = {
  required: ['meta', 'create'],
  renderSignature: 'render(tSeconds) — pure, deterministic',
  cueTypes: ['velocityPeak', 'thresholdFold', 'clipSnap', 'settle',
             'reveal', 'wipe', 'pop', 'exit'],
};

export default { HOUSE_STYLE, EASES, ease, seg, falloff, Smoother,
                 expFollow, ProgressDriver, VelocityDeformer,
                 CueTrack, detectVelocityPeaks, clamp01, clamp,
                 lerp, wrap, smoothstep };
