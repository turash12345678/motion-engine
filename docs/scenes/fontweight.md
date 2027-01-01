# Font-weight cursor ripple

- Scene id: `fontweight`
- Source folder: `scenes/fontweight/`
- Rendered demo (local, not in repo): fontweight-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Font-weight cursor ripple
Source: Codegrid Tq0B10VPnDo. Queue #14. Fast 6s, title only.
- Cream bg, condensed headline, mixed base weights via data-weight
  (thin 100 / medium 450 / black 900), Big Shoulders Display variable
  font wght 100-900, font-variation-settings per char.
- GSAP SplitText chars; each char base/hover/current/target + cached
  centre measured at rest (no jitter from glyph width change).
- Hover logic: base > 500 -> thin, else -> black (trade extremes).
- mousemove: proximity = clamp(1 - dist/300), target = interpolate
  base->hover; ticker lerps current->target smoothing 0.1 (ours 0.16),
  writes integer weight only when changed. Leave resets to base.


## Config constants found in source

- `config` = `{ radius: 300, smoothing: 0.16 }`
- `weights` = `{ thin: 100, medium: 450, black: 900 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
