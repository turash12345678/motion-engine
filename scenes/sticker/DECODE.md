# Sticker cannon cursor trail
Source: Codegrid Q2g6LbGxpq4. Queue #12. Helvetica title only, fast 6s.
- Black hero, centred heading, 10 sticker PNGs, 7rem wide, overflow clip.
- Spawn threshold 100px from anchor; under threshold anchor NOT updated
  (small moves accumulate); leave resets anchor.
- Spawn at previous anchor, GSAP timeline: scale 0 -> 1 while flying to
  cursor + 75% of delta (overshoot = cannon throw), expo.out, random
  rotation +-25deg, hold, shrink power2.inOut, remove from DOM.
- Fast sweep = spaced large trail; pause = hero clears.
