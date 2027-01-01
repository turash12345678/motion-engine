# ORYZO camera lens slider
Source: Codegrid -jFwBLNHDbU. Queue #11. Helvetica title only, fast 6s.
- Fixed full-screen dark stage, central portrait frame (dotted viewfinder)
  acts as mask; thumbnail rows past (left) / upcoming (right).
- Pure 2D transforms, no WebGL. GSAP parseEase + ticker only, Lenis
  smooth scroll, NO ScrollTrigger.
- Config: slideCount 6, move 1vh, hold 0.25vh, ease power2.inOut,
  aspect 0.75, thumbnailScale 0.35, gap 12, gutter 15, entryScale 0.25,
  entryRotation 5deg.
- Scroll -> step + move fraction; hold = plateau; offset = index -
  easedProgress drives scale/rotate/translate per slide.
