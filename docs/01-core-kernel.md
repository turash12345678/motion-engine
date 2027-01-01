# 01 — Core Kernel (`src/motion-primitives.js`)

Every scene imports the same feel. The kernel was extracted from 28
rebuilt Codegrid scenes; nothing here is invented — each primitive is
the shared form of code that appeared scene after scene.

## The one-scalar rule

Almost every effect is a pure function of ONE scalar: scroll progress,
cursor distance, drag position, or time. Position, rotation, scale,
blur, opacity and deformation all derive from that scalar. This is why
the motion feels coherent: there is only one thing moving, everything
else is a readout.

Examples: orbit cards (one angle θ → x, y, tangent rotation),
infinite 3D slider (one scroll scalar, offset = scroll − index wrapped
modulo), prism lens (screen-space Y → blur + aberration), magnet trail
(distance → quartic influence → position + scale).

## ProgressDriver

Three modes, matching the three ways scenes are driven:

- `scrub` — raw scroll/drag progress 0..1, linear mapping, smoothness
  comes from Lenis + ScrollTrigger scrub catch-up (1s).
- `timed` — seconds → progress with house hold-in (0.3s) and hold-out
  (0.6s) baked in, so chained scenes breathe identically.
- `threshold` — progress marks fire timed tweens instead of scrubbing
  (letter unfold: >0 first fold, >0.2 second fold). Threshold motion
  feels physical because the fold runs on its own clock.

`update()` returns `{progress, delta, crossed}` — crossed thresholds
are also sound-cue events (see 04).

## Smoother (house lerp)

`value += (target − value) × 0.075` per 60fps frame, frame-rate
independent via `1 − (1−k)^(dt×60)`. This exact factor recurs in the
magnifying bubble, snow-globe rotation, OSPLY bulge and polaroid fan.
Exponential approach: fast attack, soft settle, never overshoots,
never quite arrives — so we snap inside epsilon 0.0005.

Variants: cursor tracking 0.125 (mosaic), hover amount 0.1,
exponential follower rate 5/s (magnet comet trail).

## Falloff curves

Distance → influence, the real easing of interactive scenes:

- **Quartic** `(1 − d/reach)^4` — magnet. Only nearby items react;
  edge fades with no hard cutoff.
- **Squared edge** — prism lens. Sharp centre, distortion only in the
  outer 25% zone, ease-in ramp.
- **Dome** `(1 − d²)²` — bubble vertex displacement + RGB split,
  zero at rim so no seam.
- **Proximity linear** — font-weight ripple.

## Velocity → deformation

`VelocityDeformer`: deformation = `min(1, speed/2200) × 250px`,
smoothed by house lerp. Motion itself becomes a material property
(OSPLY bulge). Rest state is always clean — deformation exists only
while moving. Same principle: confetti gravity arcs, sticker cannon
overshoot (fly to cursor + 75% of delta).

## Ease kit

Exact curves from the scenes, named by job: `power3InOut` heavy moves,
`power4InOut` mask sweeps, `power3Out` landings, `power2InOut` folds,
`power2In` fling exits, `backOut(1.8)` pops, `hop` fast-attack settle,
`elasticOut(1, 0.55)` word pops, `none` for scrub-mapped motion.

## Scene contract

```js
export const meta = { id, title, duration, assets };
export function create(stage, assets, style) {
  return { render(t), cues };  // render pure + deterministic
}
```

Determinism is non-negotiable: fixed-step 60fps rendering must produce
identical frames every run (seeded randomness where needed, e.g.
confetti). No wall-clock, no unseeded Math.random in render path.
