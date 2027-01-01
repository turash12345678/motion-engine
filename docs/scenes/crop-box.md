# Crop Box Scroll — decode + replica

- Scene id: `crop-box`
- Source folder: `scenes/crop-box/`
- Rendered demo (local, not in repo): crop-box-demo_60fps.mp4, crop-box-demo-v2_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Crop Box Scroll — decode + replica

Source: Codegrid, "This GSAP Scroll Animation Drags a Crop Box Open and Text
Starts Popping Out of Nowhere" (youtube.com/watch?v=r0xuzW8Sjf8, 2026-12-27).
Picked 2027-01-01 as the next video after the circular-gallery one
(that was the channel's latest upload). Intro frames + transcript summary
checked via Turash's browser. Discovery test, verdict awaited.

## Mechanism (his stack: GSAP + ScrollTrigger + Lenis)
- Dark rounded card inset on a light page; on scroll it grows to fill screen.
- Central crop box: four shared CSS variables (--crop-l/r/t/b) hold its
  edges. Frame lines, corner handles and both copy blocks all read those
  variables, so one interpolation drags the whole box open in sync.
- Sentence split left/right; copy rides the crop edges apart as it opens.
- Brackets ( ) start together at centre, drift apart until they frame the
  tag stack (open bracket top-left, close bracket bottom-right).
- 11 pill tags pop in sequentially: per-tag progress window, staggered,
  scale + opacity + blur together (easeOutBack settle).
- Blurred dark background image under everything, vignette on top.

## Where the smoothness comes from
1. Lenis eased scroll (lerp ~0.085): wheel input never reaches the page raw.
2. ScrollTrigger scrub catch-up (~1.1s): timeline chases scroll position
   instead of snapping to it. Two layers of lag = the buttery feel.
3. Every phase (card grow, crop open, brackets, tags) is a smootherstep
   window inside one master progress value — overlaps are choreographed,
   nothing starts/stops abruptly.
4. Tags ease individually with back-out overshoot, blur resolving as they land.

## Replica
- index.html: same stack (GSAP 3.12.5 + ScrollTrigger + Lenis, local files),
  interactive on scroll; ?render=1 drives the same timeline with a scripted
  scroll at fixed 1/60 steps for deterministic video rendering.
- Demo video: 12s, 1280x720, 60fps, hold -> slow scroll -> hold.

## v2 (Turash feedback 2027-01-01)
- Nav bar removed, white side margins removed after expansion.
- New opening: 4x4 grid box opens on full white screen -> grows to
  fullscreen -> four crop lines fade in -> copy/brackets/tags from there.
- Faster: 12s -> 8s, tag stagger tightened, scroll easing lightened
  (smoothstep instead of quintic) so it stops feeling slow-motion.


## Config constants found in source

- `c` = `1.70158`
- `crop` = `{}`
- `state` = `{ p: 0 }`

## How it fits the engine

- Progress driver: see mechanism above (scrub / timed / threshold / cursor).
- Smoothing: house lerp family (base 0.075) unless decode states otherwise.
- Eases: house ease kit names in `src/motion-primitives.js`.
- Sound cues: declare via CueTrack recipes (velocityPeak / thresholdFold /
  clipSnap / settle) — see `docs/04-sound-cue-layer.md`.
- Assets: demo images are local placeholders, excluded from repo (binary);
  swap via manifest asset keys when combining scenes.
