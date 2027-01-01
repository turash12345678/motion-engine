# Off-canvas trapdoor menu
Source: Codegrid JsXqmhGMJcM. Queue #27. Helvetica titles, fast 6s open+close.
- Menu fixed full-screen black BEHIND page, never moves. Page container
  is 100vh internal scroll slab (Lenis wrapper+content on container).
- Open: page y 70svh desktop/55 mobile, scale 0.95/0.85, radius 20px,
  1s power3.inOut. Close reverses same tween.
- Links SplitText masked words, y 100%->0, 1s power3.out, offset 0.65s
  + 0.1/link; close 0.75s early position.
- Nav hide on scroll down / show up (+-300px, power3.out, overwrite);
  Lenis stopped while open. matchMedia 1000px breakpoint.
