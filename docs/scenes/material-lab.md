# Material Lab — geometry depth flip

- Scene id: `material-lab`
- Source folder: `scenes/material-lab/`
- Rendered demo (local, not in repo): material-lab-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Material Lab — geometry depth flip
Source: Codegrid h8UkwgFtc24. Queue #7. Same-to-same per Turash 2027-01-01.
- Dark section, huge pale MATERIAL LAB headline behind central portrait card.
- Pinned section, ScrollTrigger scrub 1, pinLength 5, Lenis; single
  render(progress) recomputes all transforms, no timeline.
- Rise 0-0.35 from +60vh to centre. Flip 0.45-0.80: width *= |cos(angle)|
  (fake rotateY), height perspective correction (perspectiveRatio 1.5),
  maskFlipGrowth 1.05, faces swap edge-on at midpoint.
- Depth: inner image counter-scaled 1.25/maskScale, so picture zooms out
  slower than mask window grows = parallax behind opening.
- Expand after flip to 100vw/100vh, radius -> 0, image scale settles to 1.


## Config constants found in source

- `config` = `{
  pinLength: 5, riseEnd: 0.35, maskStartScale: 0.45, maskFlipGrowth: 1.05,
  perspectiveRatio: 1.5, frontImageStartScale: 1.25, backImageStartScale: 1.25,
  flipStart: 0.45, flipEnd: 0.80,
}`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
