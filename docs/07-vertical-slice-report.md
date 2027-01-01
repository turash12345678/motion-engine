# 07 — Vertical Slice Report (blinds → prism → letter)

Verified end-to-end 2027-01-01. Remaining 26 scenes NOT migrated yet.

## What was built

- `scenes/{blinds,prism,letter}/scene.js` — kernel contract modules.
  Zero hardcoded lerp/falloff/ease math: blinds uses kernel `seg` +
  counter-scale, prism shader constants come from HOUSE_STYLE
  deformation caps (squared-edge falloff mirrored in GLSL), letter
  uses house fold beat + `power2InOut`.
- `player.html` — manifest-driven combiner runtime: shared assets,
  per-scene title injection, timeline with transition overlaps
  (wipe clip / clipSnap hard cut), deterministic `__step(frame)`.
- `src/audio-synth.mjs` — docs/04 spec implemented: 8 cue types,
  timing offsets, perceptual gain curve, seeded pitch jitter,
  debounce/cascade-climb/polyphony ducking, bed room tone.
- Output: 6.7s 1280×720 60fps MP4 with mastered audio
  (loudnorm -14 LUFS) + silent copy + seam proof strip.
  Cue count grew 15 → 19 under the new taxonomy (ticks + seam
  sub_hits added); all 19 placed.

## Contract friction / bugs hit

1. **WebGL1 NPOT + REPEAT wrap = black texture.** Prism image is
   non-power-of-two; `TEXTURE_WRAP_T: REPEAT` made the texture
   incomplete and the column rendered black. Fix: CLAMP_TO_EDGE,
   `fract()` in shader handles tiling. Kernel spec should state:
   scenes must not assume repeat wrapping.
2. **Headless WebGL flags.** `--use-gl=swiftshader` alone gives a
   null context; need `--enable-unsafe-swiftshader --use-gl=angle
   --use-angle=swiftshader`. Render script now carries this.
3. **Async asset readiness.** Prism texture loads async; contract
   needed a `ready` getter and player waits on it before stepping.
   Spec addition: `create()` may expose `ready === false` while
   assets load; renderers must wait.
4. **Per-scene title override.** Shared `assets.title` was not enough
   (each scene has its own headline); manifest gained `scene.title`
   which overrides the shared asset. Documented in combiner spec.
5. **Letter folded state.** CSS 3D fold shows mid panel only when
   folded (panels tuck behind); original Three.js version layers
   backs visibly. Acceptable for slice; note for fidelity pass.
6. **Cue recipes live in combiner, not scenes.** Scenes return an
   empty CueTrack; combiner recipes generate cues from beats. Before
   migrating 26 scenes, decide: scene-declared cues (better locality)
   vs combiner recipes (current). Recommendation: scene-declared,
   combiner only offsets + seam cues.

## Verdict

Architecture holds: manifest swap works (titles/images injected,
nothing hardcoded), transitions seam cleanly, audio locks to cue
math. Fix items 3/4/6 in spec, then migrate remaining scenes in
batches.
