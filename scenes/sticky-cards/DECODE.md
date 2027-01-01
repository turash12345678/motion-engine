# Overlapping sticky cards
Source: Codegrid WIl3gk3gEZM. Queue #24. Helvetica, fast 5s.
- Cream page, cards left, sticky heading right. 4 cards, last blue.
- Original: CSS position:sticky top var(--pin-top)=10rem for heading
  and every card; track flex column gap .75rem; cards
  clamp(220px,34svh,340px), 1.5px #c9c4b6 border, 1rem radius,
  transform-origin center top. GSAP ScrollTrigger + Lenis
  (ticker-driven, lagSmoothing 0), no pinning, no rotation.
- depth = len-1-i, last card skipped. Each earlier card: scrubbed
  tween trigger itself start `top ${pin}`, endTrigger last card,
  scale 1-0.1*depth, y -20*depth, ease none; inner face opacity->0
  over same range (shell stays opaque as mask). Finals: 01 .7/-60,
  02 .8/-40, 03 .9/-20, 04 untouched.
- Replica: scroll converted to s=0..3 card units; each rise 60f
  power3 in-out + 25f hold, scale/y/fade scrubbed by same formula.
  Interactive: wheel/click advances with lerp.
