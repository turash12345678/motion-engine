# Snow Globe 3D Gallery — decode + replica

- Scene id: `snow-globe`
- Source folder: `scenes/snow-globe/`
- Rendered demo (local, not in repo): snow-globe-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Snow Globe 3D Gallery — decode + replica
Source: Codegrid BFMUwlQZR7o. Queue #6. Transcript summary 2027-01-01.
Assets ours (demo photos/title), mechanism/config his.
- Three.js, white bg, perspective 45, camera z=11, one rotating orb group.
- 30 planes on sphere radius 8.5, Fibonacci/golden-angle distribution,
  10 source images repeated, portrait, random size 1.0-1.5.
- Eye contact: every plane lookAt(camera) each frame (billboard) while
  positions orbit with group.
- Drag: delta -> target rotation (sens 0.0035, X clamped), wheel nudge,
  momentum retained, friction 0.95/frame, rotation lerp ease 0.075.
- Pointer parallax: camera offset strength 1.2, ease 0.05, lookAt centre.
- Custom shader: opacity by depth + facing dot(normal, viewDir),
  transparent, depthWrite false; depth scale 0.5 back -> 1.75 front.
- No tween library; rAF lerp system only.


## Config constants found in source

- `config` = `{
  totalItems: 10, itemCount: 30, orbRadius: 8.5,
  minItemSize: 1.0, maxItemSize: 1.5,
  depthScaleBack: 0.5, depthScaleFront: 1.75,
  cameraDistance: 11, dragSensitivity: 0.0035, wheelSensitivity: `

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
