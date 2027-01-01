# Prismatic lens scroll
Source: Codegrid k0BVe_trgM8. Queue #20. Helvetica title only, fast 6s.
- White page, Journey heading, centred portrait column ~50vw 5:6.
- Fixed WebGL canvas over DOM; ortho camera pixel units; one plane per
  image synced to wrapper rect each frame, DOM img transparent in layout.
- Shader: screen-space Y driver; distance to nearest horizontal edge /
  blurZone clamped inverted squared = ease-in falloff, sharp centre.
- 24-tap golden-angle disk blur; chromatic aberration baked into taps
  (R/G/B sampled at offset radii) so fringing grows with blur.
- Config: blurRadius 0.05, blurZone 0.25, aberration 0.05 (fractions of
  viewport height). No ScrollTrigger; GSAP ticker + Lenis defaults.
