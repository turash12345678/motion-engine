# 02 — House Style Preset

One locked constant set (`src/house-style.json`, mirrored as
`HOUSE_STYLE` in the kernel). Scenes may override duration and assets
only. Lerp/ease/deformation constants are never overridden — that rule
is what makes combined scenes one visual system instead of a collage.

## Typography

Helvetica/Arial only. Title only, normal title size. No small text, no
subtitles, no paragraph copy inside video. Exception: when type itself
is the effect (font-weight ripple), the variable font is the subject.

Rationale: these are motion videos for edits, not websites. Small copy
reads as clutter at edit pace and dates the asset.

## Timing beats

| beat | seconds | use |
|---|---|---|
| holdIn | 0.3 | settle before action |
| action | 1.0 | standard single move |
| fold | 0.75 | threshold fold |
| reveal | 1.25 | clip-path media reveal |
| wipe | 0.75 | layered revealer |
| settle | 0.45 | ease-out landing |
| holdOut | 0.6 | final hold before cut |
| sceneDuration | 6.0 | default demo |

The reference tutorials are websites with scroll pace. Ours are motion
graphics: same curves, compressed clock, eyes must follow. Slow-motion
pacing is a defect, not a style.

## Smoothing

Base lerp 0.075 · cursor 0.125 · hover 0.1 · follower 5/s ·
ScrollTrigger scrub 1s · Lenis defaults driven from GSAP ticker with
`lagSmoothing(0)`.

## Deformation caps

Chromatic aberration 0.05 · blur radius 0.05 · blur zone 0.25 ·
bulge max 250px at 2200px/s · RGB split 0.008. Distortion grows with
velocity/proximity only; centre and rest states are always clean.

## Counter-scale

Frame opens, content de-zooms inside it: reveal 1.5→1, bloom 2→1,
depth 1.25→1. Never scale frame and content together — that reads as
a zoom, not a reveal.

## Render spec

60fps fixed-step, 1280×720, H.264 yuv420p crf 17 faststart.
One video file per delivery, no preview/contact sheet beside it.
