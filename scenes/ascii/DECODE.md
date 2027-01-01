# Preloader + ASCII hero
Source: Codegrid 9vrLnWhtlBI. Queue #28. Helvetica headline, fast 6s.
- Orange preloader: 4 nested blocks hinged left edge, rotate -180 -> 0
  stagger, back.out(1.8) pop. Conic-gradient mask --wipe 0->90deg
  bottom-left anchor, 1s power3.inOut diagonal wipe.
- Headline lines: double block-revealer (orange under white) scaleX
  0->1 left origin power4.inOut, text flips mid-sweep, masks exit right.
- ASCII: canvas downscale 75 cols, luminance 0.299/0.587/0.114 -> char
  ramp sparse->dense, blank below 0.1, opacity 0.1+lum*0.9.
- Reveal delay = distance-from-centre * 0.015 radial wave; second wave
  paints grey -> orange. GSAP + SplitText only, hand-rolled ASCII.
