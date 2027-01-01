# Mosaic Mode crumble hover

- Scene id: `mosaic`
- Source folder: `scenes/mosaic/`
- Rendered demo (local, not in repo): mosaic-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Mosaic Mode crumble hover
Source: Codegrid cQSrEmOS_p8. Queue #9. Helvetica title only, fast 6s.
- Near-black bg, single portrait centre, ring cursor.
- Three.js custom shader per image, no DOM tiles/canvas in markup; canvas
  padded so displaced edge tiles overflow.
- Fragment grid cellSize 30; tile centre distance to smoothed mouse,
  radial falloff radius 0.35; tiles pushed away (push 0.75) + shrunk
  (shrink 0.5) + corners rounded by influence, gap #0f0f0f shows through.
- Tiles sample their own texture slice (cover correction).
- mouseEase 0.125 lerp trailing follow; hoverEase 0.1 strength in/out;
  restore = same math reversing as falloff drops.


## Config constants found in source

- `config` = `{ cellSize: 30, radius: 0.35, push: 0.75, shrink: 0.5,
  gapColor: 0x0f0f0f, mouseEase: 0.125, hoverEase: 0.1 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
