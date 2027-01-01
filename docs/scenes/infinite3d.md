# Infinite 3D slider

- Scene id: `infinite3d`
- Source folder: `scenes/infinite3d/`
- Rendered demo (local, not in repo): infinite3d-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Infinite 3D slider
Source: Codegrid Mmk5KdnufS0. Queue #13. Helvetica titles only, fast 6s.
- Vanilla JS + CSS 3D only. Stage perspective 1400px, preserve-3d.
- 6 projects; wheel 0.0015, ease lerp 0.05 (ours 0.09 for motion pace).
- One continuous scroll scalar, lerp-smoothed; offset = scroll - index
  wrapped modulo count into -3..3; visible window -1..1, others parked
  translateZ(-2000px) scale(.01). No cloning = seamless infinite.
- Enter (-1->0): translateZ -700->0, inner img scale 1.25->1.
- Exit (0->1): origin top corner alternating by parity, up -75vh,
  sideways 30vw, +300px Z, scale 1.5, rotateX40/Y50/Z8 = peel off deck.
- Title swaps when rounded active index changes.


## Config constants found in source

- `config` = `{ wheel: 0.0015, ease: 0.09 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
