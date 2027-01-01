# Sticky card stack runway

- Scene id: `runway`
- Source folder: `scenes/runway/`
- Rendered demo (local, not in repo): runway-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Sticky card stack runway
Source: Codegrid eD6UUtH_Zh0. Queue #29. Helvetica titles only, fast 6s.
- Pinned spotlight (GSAP ScrollTrigger + Lenis in original; pin
  end += 8*innerHeight, scrub 1), two columns: orange headline
  left, card stage right, perspective 1200px.
- Rest depth i: yPercent -50+i*10, scale 1-i*0.15, z descending.
  Cards 70% height, aspect 4/5, radius 1rem, cream label bottom-left.
- Handoff: front card exits up, rotateX -20deg, translateZ 350px
  loom; cards behind step one depth forward simultaneously.
  Segment progress smoothstep-eased. Mobile exit travel larger.
- Palette: #28201d bg, #fe973d headline, #fdf2bd labels.
  Scroll runway converted to 3 fast 1.2s handoffs, short holds.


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
