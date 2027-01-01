# Cursor trail magnet

- Scene id: `magnet`
- Source folder: `scenes/magnet/`
- Rendered demo (local, not in repo): magnet-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Cursor trail magnet
Source: Codegrid ABnI27QseXk. Queue #21. Helvetica title only, fast 6s.
- Dark hero, headline, canvas behind text, 12 images on grid homes.
- Config: gridSize 0.075, spacing 0.05, cursorReach 0.35,
  maxImageScale 3.5, driftSpeed 75, followSpeed 5, reveal 0.5s.
- Smoothed follower lags cursor (exp lerp, followSpeed) = comet trail.
- Influence quartic falloff within reach; target pos blends home->cursor
  by influence, scale 1->3.5; far items drift back home.
- Canvas 2D draw each frame, GSAP ticker only. No physics/DOM transforms.


## Config constants found in source

- `config` = `{ imageCount: 12, gridSize: 0.075, gridSpacing: 0.05,
  cursorReach: 0.35, maxImageScale: 3.5, driftSpeed: 75,
  followSpeed: 5, revealDuration: 0.5 }`
- `cursor` = `{ x: -9999, y: -9999 }`
- `follower` = `{ x: -9999, y: -9999 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
