# Letter unfold origami

- Scene id: `letter`
- Source folder: `scenes/letter/`
- Rendered demo (local, not in repo): letter-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Letter unfold origami
Source: Codegrid gSnKp332VR8. Queue #16. Helvetica title only, fast 6s.
- Dark spotlight, cream trifold letter. DOM letter captured (html2canvas)
  as CanvasTexture; ours drawn on canvas same role.
- Texture split 3 horizontal panels via UV repeat/offset; each panel =
  front mesh (letter) + back mesh rotated pi (blank paper), FrontSide
  only, 2px back bleed, 1px layer gap.
- Hinge groups exactly on crease lines; panel offset half height inside
  hinge; folded rotation.x -pi (top) / +pi (bottom), open 0.
- Camera distance 1.5x letterHeight, off-axis frustum aligns flat letter
  pixel-perfect, lifted flaps get perspective.
- Paused timeline labels folded/firstOpen/open, each fold 0.75s
  power2.inOut; ScrollTrigger thresholds (not scrub): progress>0 ->
  firstOpen, >0.2 -> open, tweenTo overwrite auto. Lenis defaults.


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
