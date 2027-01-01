# Cards dealt from both sides
Source: Codegrid 8qZBXhhqOkU. Queue #15. Helvetica labels, fast 6s.
- Black stage, 5 flat-colour cards 75%x75%, labels Start/Launch/Refine/
  Ship It/Polish (pink/lime/purple/cream/magenta).
- Pinned ScrollTrigger end +=300% scrub 1, Lenis lerp 0.1; manual
  onUpdate from progress, no timeline.
- Config: cardYOffset -4%, cardScaleStep 0.035, enterRotation 50deg,
  enterX 350% (250 mobile), direction alternates by parity.
- Progress x 4 transitions; segment eased power2.out drives entering
  card x/rotation to 0; stacked cards behindCount (base + seg) ->
  y = behind*-4%, scale = 1 - behind*0.035, edges stair-step out.
