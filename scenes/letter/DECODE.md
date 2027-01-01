# Letter unfold origami
Source: Codegrid gSnKp332VR8. Queue #16. Helvetica title only, fast 6s.
- Dark spotlight, cream trifold letter. DOM letter captured (html2canvas)
  as CanvasTexture; ours drawn on canvas same role.
- Texture split 3 horizontal panels via UV repeat/offset; each panel =
  front mesh (letter) + back mesh rotated pi (blank paper), FrontSide
  only, 2px back bleed, 1px layer gap.
- Hinge groups exactly on crease lines; panel offset half height inside
  hinge; folded rotation.x -pi (top) / +pi (bottom), open 0.
- Camera distance 1.5x letterHeight, off-axis frustum aligns flat letter
  pixel-perfect, lifted flaps get perspective.
- Paused timeline labels folded/firstOpen/open, each fold 0.75s
  power2.inOut; ScrollTrigger thresholds (not scrub): progress>0 ->
  firstOpen, >0.2 -> open, tweenTo overwrite auto. Lenis defaults.
