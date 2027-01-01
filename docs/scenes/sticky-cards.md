# Overlapping sticky cards

- Scene id: `sticky-cards`
- Source folder: `scenes/sticky-cards/`
- Rendered demo (local, not in repo): sticky-cards-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Overlapping sticky cards
Source: Codegrid WIl3gk3gEZM. Queue #24. Helvetica, fast 5s.
- Cream page, cards left, sticky heading right. 4 cards, last blue.
- Original: CSS position:sticky top var(--pin-top)=10rem for heading
  and every card; track flex column gap .75rem; cards
  clamp(220px,34svh,340px), 1.5px #c9c4b6 border, 1rem radius,
  transform-origin center top. GSAP ScrollTrigger + Lenis
  (ticker-driven, lagSmoothing 0), no pinning, no rotation.
- depth = len-1-i, last card skipped. Each earlier card: scrubbed
  tween trigger itself start `top ${pin}`, endTrigger last card,
  scale 1-0.1*depth, y -20*depth, ease none; inner face opacity->0
  over same range (shell stays opaque as mask). Finals: 01 .7/-60,
  02 .8/-40, 03 .9/-20, 04 untouched.
- Replica: scroll converted to s=0..3 card units; each rise 60f
  power3 in-out + 25f hold, scale/y/fade scrubbed by same formula.
  Interactive: wheel/click advances with lerp.


## Config constants found in source

- `config` = `{scaleStep:0.1,yStep:20,rise:560,move:60,hold:25,finalHold:45}`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
