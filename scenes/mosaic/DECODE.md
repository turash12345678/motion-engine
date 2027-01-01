# Mosaic Mode crumble hover
Source: Codegrid cQSrEmOS_p8. Queue #9. Helvetica title only, fast 6s.
- Near-black bg, single portrait centre, ring cursor.
- Three.js custom shader per image, no DOM tiles/canvas in markup; canvas
  padded so displaced edge tiles overflow.
- Fragment grid cellSize 30; tile centre distance to smoothed mouse,
  radial falloff radius 0.35; tiles pushed away (push 0.75) + shrunk
  (shrink 0.5) + corners rounded by influence, gap #0f0f0f shows through.
- Tiles sample their own texture slice (cover correction).
- mouseEase 0.125 lerp trailing follow; hoverEase 0.1 strength in/out;
  restore = same math reversing as falloff drops.
