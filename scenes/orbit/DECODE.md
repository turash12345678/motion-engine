# Orbit cards arc -> fullscreen
Source: Codegrid K2HgLyGZ9r4. Queue #17. Helvetica title only, fast 6s.
- Off-white stage, left copy mix-blend difference, 4 square 500px cards
  created reverse order so first paints on top.
- Arc: R=1250, x=R sin(theta), y=R(1-cos theta), rotation=theta deg,
  spacing 0.45 rad, baseAngle 1.5 -> -1.5 over pinned progress (10vh).
- No scrub tween/ease on cards; smoothness from Lenis feeding
  ScrollTrigger onUpdate, gsap.set each update. Copy fades past 0.5.
- Last card: theta < 0.25 expand progress over 1.5 rad; x/y -> centre,
  rotation -> 0, size -> viewport-64px, radius 10->20, img 1.15->1.
