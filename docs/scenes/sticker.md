# Sticker cannon cursor trail

- Scene id: `sticker`
- Source folder: `scenes/sticker/`
- Rendered demo (local, not in repo): sticker-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Sticker cannon cursor trail
Source: Codegrid Q2g6LbGxpq4. Queue #12. Helvetica title only, fast 6s.
- Black hero, centred heading, 10 sticker PNGs, 7rem wide, overflow clip.
- Spawn threshold 100px from anchor; under threshold anchor NOT updated
  (small moves accumulate); leave resets anchor.
- Spawn at previous anchor, GSAP timeline: scale 0 -> 1 while flying to
  cursor + 75% of delta (overshoot = cannon throw), expo.out, random
  rotation +-25deg, hold, shrink power2.inOut, remove from DOM.
- Fast sweep = spaced large trail; pause = hero clears.


## Config constants found in source

- `config` = `{ threshold: 100, drift: 0.75, rot: 25, grow: 0.55, hold: 0.1, shrink: 0.4 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
