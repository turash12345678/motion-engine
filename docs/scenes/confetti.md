# Hover confetti party

- Scene id: `confetti`
- Source folder: `scenes/confetti/`
- Rendered demo (local, not in repo): confetti-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Hover confetti party
Source: Codegrid -3uSiGKrrT8. Queue #23. Helvetica wordmark, fast 6s.
- Beige page, boxed logo centre. mouseenter fires one burst (not
  continuous); origin = logo rect centre.
- Config: count 20, size 25-50px, burst 850, spread 1000,
  gravity 2000, fadeAfter 1000.
- vx (rand-.5)*spread, vy -(0.5+rand*0.5)*burst, spin +-450deg/s.
- No tween easing: GSAP ticker semi-implicit Euler projectile physics,
  deltaRatio/60 step; gravity shapes arc ease.
- Distance-based fade: past 1000px travel, opacity linear over 150px,
  then DOM remove. Pieces fixed circles, pointer-events none.


## Config constants found in source

- `config` = `{ count: 20, sizeMin: 25, sizeMax: 50, burst: 850,
  spread: 1000, gravity: 2000, fadeAfter: 1000 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
