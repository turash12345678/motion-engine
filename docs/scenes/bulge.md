# OSPLY bulging strip intro

- Scene id: `bulge`
- Source folder: `scenes/bulge/`
- Rendered demo (local, not in repo): bulge-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# OSPLY bulging strip intro
Source: Codegrid 1AQZHIxXDG0. Queue #10. Helvetica title only, fast 6s.
- Timed intro, NO ScrollTrigger/Lenis: GSAP timeline + ticker, CustomEase
  hop cubic-bezier(0.75,0,0.075,1) for big moves, power3.out text.
- Loader: white bar wipe + % counter riding its edge, random stops.
- Logo letters rise from mask stagger; header lifts to top during travel.
- Three.js: 12 planes 350x325 gap 10, shared 32x32 geometry, perspective
  camera 600 back, 1 unit = 1px. Vertex shader pushes z toward camera by
  distance to bump centre (radius 0.5 vh, offset 15% below middle).
- Bulge height from strip SPEED: target = min(1, speed/2200)*250,
  lerp smoothing 0.075 — swells accelerating, sinks slowing.
- Highlight smoothstep zone: plane widens +25% and grayscale->colour.
- Entry + travel tweens overlap = second momentum wave feeds bulge.


## Config constants found in source

- `config` = `{ count: 12, planeW: 350, planeH: 325, gap: 10, camera: 600,
  highlightExpand: 0.25, bumpRadius: 0.5, bumpMaxHeight: 250,
  bumpFullSpeed: 2200, bumpSmoothing: 0.075 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
