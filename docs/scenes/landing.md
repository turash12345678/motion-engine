# Landing page reveal

- Scene id: `landing`
- Source folder: `scenes/landing/`
- Rendered demo (local, not in repo): landing-demo_60fps.mp4
- Entry: `index.html` (interactive; `?render` = deterministic fixed-step mode)

## Mechanism decode

# Landing page reveal
Source: Codegrid hnvj84yfs68. Queue #25. Helvetica titles, fast 6s.
Note: despite title it IS GSAP + CustomEase + SplitText, one timeline.
- Dark preloader: small centre image + 2-digit counter (digit columns in
  masked windows, measured digit height, theatrical stops 42/68/99).
- Image bloom: wrapper clip-path polygon centre point -> corners 1.5s,
  inner scale 2->1 simultaneously, starts index*0.5s, hop CustomEase.
- Overlay clip wipe retreats; content cascade rises masked line-by-line
  (SplitText lines in overflow masks), small fractional offsets.
- Marquee repeated heading seamless loop behind central hero image;
  entrance rise and loop on separate elements.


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
