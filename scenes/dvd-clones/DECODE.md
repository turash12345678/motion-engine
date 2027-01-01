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
