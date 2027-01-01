# Prismatic lens scroll

- Scene id: `prism`
- Source folder: `scenes/prism/`
- Rendered demo (local, not in repo): prism-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Prismatic lens scroll
Source: Codegrid k0BVe_trgM8. Queue #20. Helvetica title only, fast 6s.
- White page, Journey heading, centred portrait column ~50vw 5:6.
- Fixed WebGL canvas over DOM; ortho camera pixel units; one plane per
  image synced to wrapper rect each frame, DOM img transparent in layout.
- Shader: screen-space Y driver; distance to nearest horizontal edge /
  blurZone clamped inverted squared = ease-in falloff, sharp centre.
- 24-tap golden-angle disk blur; chromatic aberration baked into taps
  (R/G/B sampled at offset radii) so fringing grows with blur.
- Config: blurRadius 0.05, blurZone 0.25, aberration 0.05 (fractions of
  viewport height). No ScrollTrigger; GSAP ticker + Lenis defaults.


## Config constants found in source

- `config` = `{ blurRadius: 0.05, blurZone: 0.25, aberration: 0.05 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
