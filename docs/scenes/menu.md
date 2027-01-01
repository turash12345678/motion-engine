# Editorial menu reveal

- Scene id: `menu`
- Source folder: `scenes/menu/`
- Rendered demo (local, not in repo): menu-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Editorial menu reveal
Source: Codegrid WYk9_Wwg_T4. Queue #22. Helvetica titles, fast 6s open+close.
- Cream hero, red/black/cream palette, fixed menu overlay + 2 revealer
  layers between page and menu.
- Reveal = clip-path polygon: collapsed vertical slit at 50% expands to
  full rect, second revealer offset 0.35s = layered wipe. Each 0.75s.
- Page scales to 0.9 over 1s (recedes); menu logo un-clips up 0.5s at
  0.65s offset; items base 0.8s + 0.1 stagger, media clip 1.25s,
  index +0.15, title +0.2, both 0.5s fade/slide.
- power3.inOut dominant (heavy editorial), close = quicker item hide
  power2.inOut + timeline reverse. Lenis x2 (page/menu) defaults.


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
