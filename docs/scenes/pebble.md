# Pebble Ripple Reveal

- Scene id: `pebble`
- Source folder: `scenes/pebble/`
- Rendered demo (local, not in repo): pebble-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Pebble Ripple Reveal
Source: Codegrid RzzpTJ8j6IM. Queue #8. Same-to-same look/smoothness.
- Pale blue-grey pinned section, bold black heading + paragraph.
- 7 SVG circles centred bottom edge, alternating navy/pale/white fills,
  radius 0 start. maxRadius = hypot(vw/2, vh), spacing = max(48, 7% vw).
- outer = progress*maxRadius; circle i radius = max(0, outer - i*spacing)
  -> rings appear one after another, trailing by one spacing.
- Reveal section above, clip-path circle(innermost radius at 50% 100%),
  opens in exact sync inside final ring; pinSpacing false + margin pulls
  reveal up through pinned range so no jump at unpin.
- Linear in scrubbed progress; smoothness from Lenis + GSAP ticker sync.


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
