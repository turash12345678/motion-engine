# Infinite slider polaroids fan

- Scene id: `polaroid`
- Source folder: `scenes/polaroid/`
- Rendered demo (local, not in repo): polaroid-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Infinite slider polaroids fan
Source: Codegrid jCk0yHZWQ4s "Infinite Image Slider That Fans Out
Like Someone Spilled a Box of Polaroids (GSAP)". Queue #26.
No text in video (Helvetica rule), fast 5.5s.
- Near-black bg, one large flat upright active photo left-of-center,
  ~8 queued cards fanning right: progressively rotated/tilted,
  smaller, blurrier, darker, compressed spacing, trailing off.
  Incoming card lifts out of the fan, straightens, scales up and
  glides over the current card; old active slips down-left out.
- Original: scroll-driven (wheel + touch), GSAP ticker render loop,
  wrapping/modulo position so it loops forever without cloning.
- Replica: single continuous p (card units); rel = wrap(i-p, 10),
  rel>9 remapped negative = exiting left. rel>=0 drives compressed
  x = 870*(1-exp(-0.38*rel)), rot up to 16deg, rotateY to -42deg
  (edge-on queue), scale 1-0.058*rel, blur/brightness by depth,
  z by rel. All interpolated together = damped smoothness.
- Timeline: 5 advances, 48f power3 in-out each + 12f holds, 330f
  total. Interactive: wheel/touch target with lerp 0.085, snap to
  nearest card after 200ms idle.


## Config constants found in source

- `config` = `{count:10,move:48,hold:12,startHold:15,finalHold:27}`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
