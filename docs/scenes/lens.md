# ORYZO camera lens slider

- Scene id: `lens`
- Source folder: `scenes/lens/`
- Rendered demo (local, not in repo): lens-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# ORYZO camera lens slider
Source: Codegrid -jFwBLNHDbU. Queue #11. Helvetica title only, fast 6s.
- Fixed full-screen dark stage, central portrait frame (dotted viewfinder)
  acts as mask; thumbnail rows past (left) / upcoming (right).
- Pure 2D transforms, no WebGL. GSAP parseEase + ticker only, Lenis
  smooth scroll, NO ScrollTrigger.
- Config: slideCount 6, move 1vh, hold 0.25vh, ease power2.inOut,
  aspect 0.75, thumbnailScale 0.35, gap 12, gutter 15, entryScale 0.25,
  entryRotation 5deg.
- Scroll -> step + move fraction; hold = plateau; offset = index -
  easedProgress drives scale/rotate/translate per slide.


## Config constants found in source

- `config` = `{ slideCount: 6, slideMoveDistance: 1, slideHoldDistance: 0.25,
  slideEase: 'power2.inOut', imageAspectRatio: 0.75, thumbnailScale: 0.35,
  thumbnailGap: 12, frameGutter: 15, entryScale: 0.25, entryR`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
