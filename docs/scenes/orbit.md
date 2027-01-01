# Orbit cards arc -> fullscreen

- Scene id: `orbit`
- Source folder: `scenes/orbit/`
- Rendered demo (local, not in repo): orbit-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Orbit cards arc -> fullscreen
Source: Codegrid K2HgLyGZ9r4. Queue #17. Helvetica title only, fast 6s.
- Off-white stage, left copy mix-blend difference, 4 square 500px cards
  created reverse order so first paints on top.
- Arc: R=1250, x=R sin(theta), y=R(1-cos theta), rotation=theta deg,
  spacing 0.45 rad, baseAngle 1.5 -> -1.5 over pinned progress (10vh).
- No scrub tween/ease on cards; smoothness from Lenis feeding
  ScrollTrigger onUpdate, gsap.set each update. Copy fades past 0.5.
- Last card: theta < 0.25 expand progress over 1.5 rad; x/y -> centre,
  rotation -> 0, size -> viewport-64px, radius 10->20, img 1.15->1.


## Config constants found in source

- `config` = `{ radius: 1250, spacing: 0.45, startAngle: 1.5, endAngle: -1.5,
  expandThreshold: 0.25, cardSize: 500 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
