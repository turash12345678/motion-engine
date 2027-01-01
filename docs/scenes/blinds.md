# Venetian blinds image reveal

- Scene id: `blinds`
- Source folder: `scenes/blinds/`
- Rendered demo (local, not in repo): blinds-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Venetian blinds image reveal
Source: Codegrid edRm_AnGGTo. Queue #18. Helvetica title only, fast 6s.
- Black page, cream heading, staggered editorial image column.
- RevealImage: same src rendered 20x, each strip absolute inset 0,
  clip-path inset(0 right% 0 left%) own vertical slice, bleed 1% overlap
  hides seams, z-index strips-index (peels left to right).
- Timeline per image, ScrollTrigger top bottom -> bottom 75%, scrub true.
  Strip fromTo clip collapsed->expanded ease none duration 1 at position
  index*0.08 (total 2.52); extra scale 1.5->1 over full timeline.
- Smoothness from Lenis + scrub; reverse scroll reverses blinds.


## Config constants found in source

- (inline values; see DECODE above)

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
