# Spiral Staircase — decode + replica

- Scene id: `spiral-staircase`
- Source folder: `scenes/spiral-staircase/`
- Rendered demo (local, not in repo): spiral-staircase-demo_60fps.mp4, spiral-staircase-demo-v2_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Spiral Staircase — decode + replica

Source: Codegrid, "ScrollTrigger Sent My Photos Up a Spiral Staircase and
None of Them Came Back Down" (youtube.com/watch?v=433LjE0cJo4, 2026-12-23).
Next in channel order after crop-box. Intro frames checked 2027-01-01.
Discovery test, verdict awaited. Pace/nav learnings from crop-box v2 applied:
no nav bar, faster 9s demo.

## Mechanism
- Dark stage, centre title "BEHIND THE SCENES" + small underlined subline.
- Photos live on a CSS-3D cylinder: each photo rotateY(i * angleStep)
  translateZ(radius), and translateY(i * heightStep) — the height step is
  what turns a carousel into a staircase, forming a diagonal ribbon.
- Scroll (GSAP ScrollTrigger scrub + Lenis) rotates the whole spiral
  group around Y while translating it upward: photos climb around and up,
  front photos large/bright, back photos thin dim slivers.
- Brightness from facing angle cos(angle + groupRotation): front = 1,
  back = 0.28, so depth reads without fog.
- Title starts slightly tilted and settles flat early in the scroll.

## Smoothness
1. Lenis lerp 0.085 eased scroll + ScrollTrigger scrub 1.1 catch-up.
2. One master progress drives rotation + climb together, linear in
   progress (easing lives in the scroll layer, not per-photo).
3. Render: scripted scroll, smoothstep velocity ramp, fixed 1/60 steps.

## Replica config
16 photos, radius 470, angleStep 24deg, heightStep 40px,
rotation 300deg across scroll, climb 340px, tiltX -7deg, perspective 1450.

## v2 correction (transcript summary, 2027-01-01)
His actual mechanism differs from v1 guess: 30 square images (20vw),
transform-origin left center (book-page spine), innerRadius 18vw,
angleGap 18deg, per-image angle = leadAngle - i*18, y from angle vs
path middle, path just over 360deg, totalTurn = path + 29*18,
pin 4 screens, NO tween/scrub — manual onUpdate from progress,
smoothing only from Lenis. Title static z-index 2 on top.
Rebuilt v2 exactly that way; v1 cylinder-group version superseded.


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
