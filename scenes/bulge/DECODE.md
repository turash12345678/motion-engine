# OSPLY bulging strip intro
Source: Codegrid 1AQZHIxXDG0. Queue #10. Helvetica title only, fast 6s.
- Timed intro, NO ScrollTrigger/Lenis: GSAP timeline + ticker, CustomEase
  hop cubic-bezier(0.75,0,0.075,1) for big moves, power3.out text.
- Loader: white bar wipe + % counter riding its edge, random stops.
- Logo letters rise from mask stagger; header lifts to top during travel.
- Three.js: 12 planes 350x325 gap 10, shared 32x32 geometry, perspective
  camera 600 back, 1 unit = 1px. Vertex shader pushes z toward camera by
  distance to bump centre (radius 0.5 vh, offset 15% below middle).
- Bulge height from strip SPEED: target = min(1, speed/2200)*250,
  lerp smoothing 0.075 — swells accelerating, sinks slowing.
- Highlight smoothstep zone: plane widens +25% and grayscale->colour.
- Entry + travel tweens overlap = second momentum wave feeds bulge.
