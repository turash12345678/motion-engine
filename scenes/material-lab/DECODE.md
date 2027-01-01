# Material Lab — geometry depth flip
Source: Codegrid h8UkwgFtc24. Queue #7. Same-to-same per Turash 2027-01-01.
- Dark section, huge pale MATERIAL LAB headline behind central portrait card.
- Pinned section, ScrollTrigger scrub 1, pinLength 5, Lenis; single
  render(progress) recomputes all transforms, no timeline.
- Rise 0-0.35 from +60vh to centre. Flip 0.45-0.80: width *= |cos(angle)|
  (fake rotateY), height perspective correction (perspectiveRatio 1.5),
  maskFlipGrowth 1.05, faces swap edge-on at midpoint.
- Depth: inner image counter-scaled 1.25/maskScale, so picture zooms out
  slower than mask window grows = parallax behind opening.
- Expand after flip to 100vw/100vh, radius -> 0, image scale settles to 1.
