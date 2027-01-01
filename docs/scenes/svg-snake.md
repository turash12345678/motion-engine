# SVG Snake Path — decode + replica

- Scene id: `svg-snake`
- Source folder: `scenes/svg-snake/`
- Rendered demo (local, not in repo): svg-snake-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# SVG Snake Path — decode + replica
Source: Codegrid PTD7t7IUE0Q. Queue #5. Transcript summary 2027-01-01.
Assets are our similar self-built ones (stations/icons/copy), not his.
- His: tall section, SVG overlay 1400x5200 viewBox stretched over section,
  one shared coordinate system so badges never lose place on resize.
- Path generated from hand-placed points via Catmull-Rom smoothing;
  faint track + solid progress stroke, dasharray = getTotalLength.
- Height->length: sample path 800x getPointAtLength, lookup length whose
  y matches scroll height; tip stays level with viewport centre.
- ScrollTrigger.create top center -> bottom center, onUpdate only,
  no pin/scrub tween; threshold toggles per service, both directions.
- Words offset outward, elastic.out(1,0.55) ~0.9s settle; icon scale 0
  rotated -> 1 back-ease ~0.6s; Lottie icons play once at 1.75x on trigger.
- Lenis + GSAP ticker smoothing.
Replica: single-screen stage version, same dash/pop/elastic system,
our stations Video Editing / Motion Design / Brand Films / Fast Delivery.


## Config constants found in source

- `c` = `1.70158`
- `state` = `{ p: 0 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
