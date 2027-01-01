# Sticky card stack runway
Source: Codegrid eD6UUtH_Zh0. Queue #29. Helvetica titles only, fast 6s.
- Pinned spotlight (GSAP ScrollTrigger + Lenis in original; pin
  end += 8*innerHeight, scrub 1), two columns: orange headline
  left, card stage right, perspective 1200px.
- Rest depth i: yPercent -50+i*10, scale 1-i*0.15, z descending.
  Cards 70% height, aspect 4/5, radius 1rem, cream label bottom-left.
- Handoff: front card exits up, rotateX -20deg, translateZ 350px
  loom; cards behind step one depth forward simultaneously.
  Segment progress smoothstep-eased. Mobile exit travel larger.
- Palette: #28201d bg, #fe973d headline, #fdf2bd labels.
  Scroll runway converted to 3 fast 1.2s handoffs, short holds.
