# DVD Clones / Card Trail — decode + replica

- Scene id: `dvd-clones`
- Source folder: `scenes/dvd-clones/`
- Rendered demo (local, not in repo): dvd-clones-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# DVD Clones / Card Trail — decode + replica
Source: Codegrid SC7qRXfmvDs. Queue #4. Intro+transcript summary 2027-01-01.
- Pale sage stage, white card min(250px,35vw), 4:3, thin black border,
  "FRAMES PER SECOND MATTER" heading + small paragraph, text scales with card.
- Plain JS rAF, no GSAP/easing. Start centre, velocity (+2,-2) px/frame,
  flip component on edge hit, clamp inside bounds. Card stays white.
- 100 clones created once, prepended (farther behind), solid colour via
  color-mix across 8 stops green->blue->violet->magenta->red->orange->yellow.
- Trail lags by distance: framesPerCopy = trailGap/(speed*sqrt2) ~2.12,
  history ~215 entries prefilled with start; clone i lerps between the two
  history positions around (i+1)*framesPerCopy. Spacing stays 6px on path.
- No interaction; bounces forever, ribbon folds at each bounce.


## Config constants found in source

- `config` = `{
  trailCount: 100,
  speed: 2,        // px per frame, per axis
  trailGap: 6,     // px spacing between clones along the path
  colors: ['#00c853','#00b0ff','#2979ff','#651fff','#d500f9','#ff1744',`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
