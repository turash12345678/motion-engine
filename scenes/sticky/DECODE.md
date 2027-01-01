# Overlapping sticky cards
Source: Codegrid WIl3gk3gEZM. Queue #24. Helvetica titles, fast 6s.
- Cream spotlight, 2-col grid 1200px: card track left, sticky headline.
- Pinning = native CSS position sticky top var(--pin-top 10rem), NOT
  ScrollTrigger pin. Later cards in flow rise over earlier sticky ones.
- Card height clamp(220px,34svh,340px), origin centre top, thin border.
- depth = count-1-index; last skipped. ScrollTrigger per card start own
  top at pin, endTrigger final card top at pin, scrub true.
- Twin tweens ease none: card scale 1-0.1*depth, y -20*depth; inner face
  opacity -> 0 (shell edge stays). Smoothness from scrub + Lenis.
