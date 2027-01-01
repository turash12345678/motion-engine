# Preloader + ASCII hero

- Scene id: `ascii`
- Source folder: `scenes/ascii/`
- Rendered demo (local, not in repo): ascii-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Preloader + ASCII hero
Source: Codegrid 9vrLnWhtlBI. Queue #28. Helvetica headline, fast 6s.
- Orange preloader: 4 nested blocks hinged left edge, rotate -180 -> 0
  stagger, back.out(1.8) pop. Conic-gradient mask --wipe 0->90deg
  bottom-left anchor, 1s power3.inOut diagonal wipe.
- Headline lines: double block-revealer (orange under white) scaleX
  0->1 left origin power4.inOut, text flips mid-sweep, masks exit right.
- ASCII: canvas downscale 75 cols, luminance 0.299/0.587/0.114 -> char
  ramp sparse->dense, blank below 0.1, opacity 0.1+lum*0.9.
- Reveal delay = distance-from-centre * 0.015 radial wave; second wave
  paints grey -> orange. GSAP + SplitText only, hand-rolled ASCII.


## Config constants found in source

- `COLS` = `75`
- `s` = `1.8`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
