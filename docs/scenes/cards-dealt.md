# Cards dealt from both sides

- Scene id: `cards-dealt`
- Source folder: `scenes/cards-dealt/`
- Rendered demo (local, not in repo): cards-dealt-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Cards dealt from both sides
Source: Codegrid 8qZBXhhqOkU. Queue #15. Helvetica labels, fast 6s.
- Black stage, 5 flat-colour cards 75%x75%, labels Start/Launch/Refine/
  Ship It/Polish (pink/lime/purple/cream/magenta).
- Pinned ScrollTrigger end +=300% scrub 1, Lenis lerp 0.1; manual
  onUpdate from progress, no timeline.
- Config: cardYOffset -4%, cardScaleStep 0.035, enterRotation 50deg,
  enterX 350% (250 mobile), direction alternates by parity.
- Progress x 4 transitions; segment eased power2.out drives entering
  card x/rotation to 0; stacked cards behindCount (base + seg) ->
  y = behind*-4%, scale = 1 - behind*0.035, edges stair-step out.


## Config constants found in source

- `config` = `{ cardYOffset: -4, cardScaleStep: 0.035,
  cardEnterRotation: 50, cardEnterX: 350 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
