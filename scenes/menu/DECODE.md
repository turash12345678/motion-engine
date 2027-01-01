# Editorial menu reveal
Source: Codegrid WYk9_Wwg_T4. Queue #22. Helvetica titles, fast 6s open+close.
- Cream hero, red/black/cream palette, fixed menu overlay + 2 revealer
  layers between page and menu.
- Reveal = clip-path polygon: collapsed vertical slit at 50% expands to
  full rect, second revealer offset 0.35s = layered wipe. Each 0.75s.
- Page scales to 0.9 over 1s (recedes); menu logo un-clips up 0.5s at
  0.65s offset; items base 0.8s + 0.1 stagger, media clip 1.25s,
  index +0.15, title +0.2, both 0.5s fade/slide.
- power3.inOut dominant (heavy editorial), close = quicker item hide
  power2.inOut + timeline reverse. Lenis x2 (page/menu) defaults.
