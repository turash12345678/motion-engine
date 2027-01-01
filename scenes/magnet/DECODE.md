# Cursor trail magnet
Source: Codegrid ABnI27QseXk. Queue #21. Helvetica title only, fast 6s.
- Dark hero, headline, canvas behind text, 12 images on grid homes.
- Config: gridSize 0.075, spacing 0.05, cursorReach 0.35,
  maxImageScale 3.5, driftSpeed 75, followSpeed 5, reveal 0.5s.
- Smoothed follower lags cursor (exp lerp, followSpeed) = comet trail.
- Influence quartic falloff within reach; target pos blends home->cursor
  by influence, scale 1->3.5; far items drift back home.
- Canvas 2D draw each frame, GSAP ticker only. No physics/DOM transforms.
