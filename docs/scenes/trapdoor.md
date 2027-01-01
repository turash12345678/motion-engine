# Off-canvas trapdoor menu

- Scene id: `trapdoor`
- Source folder: `scenes/trapdoor/`
- Rendered demo (local, not in repo): trapdoor-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Off-canvas trapdoor menu
Source: Codegrid JsXqmhGMJcM. Queue #27. Helvetica titles, fast 6s open+close.
- Menu fixed full-screen black BEHIND page, never moves. Page container
  is 100vh internal scroll slab (Lenis wrapper+content on container).
- Open: page y 70svh desktop/55 mobile, scale 0.95/0.85, radius 20px,
  1s power3.inOut. Close reverses same tween.
- Links SplitText masked words, y 100%->0, 1s power3.out, offset 0.65s
  + 0.1/link; close 0.75s early position.
- Nav hide on scroll down / show up (+-300px, power3.out, overwrite);
  Lenis stopped while open. matchMedia 1000px breakpoint.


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
