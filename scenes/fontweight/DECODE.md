# Font-weight cursor ripple
Source: Codegrid Tq0B10VPnDo. Queue #14. Fast 6s, title only.
- Cream bg, condensed headline, mixed base weights via data-weight
  (thin 100 / medium 450 / black 900), Big Shoulders Display variable
  font wght 100-900, font-variation-settings per char.
- GSAP SplitText chars; each char base/hover/current/target + cached
  centre measured at rest (no jitter from glyph width change).
- Hover logic: base > 500 -> thin, else -> black (trade extremes).
- mousemove: proximity = clamp(1 - dist/300), target = interpolate
  base->hover; ticker lerps current->target smoothing 0.1 (ours 0.16),
  writes integer weight only when changed. Leave resets to base.
