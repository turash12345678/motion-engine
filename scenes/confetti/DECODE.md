# Hover confetti party
Source: Codegrid -3uSiGKrrT8. Queue #23. Helvetica wordmark, fast 6s.
- Beige page, boxed logo centre. mouseenter fires one burst (not
  continuous); origin = logo rect centre.
- Config: count 20, size 25-50px, burst 850, spread 1000,
  gravity 2000, fadeAfter 1000.
- vx (rand-.5)*spread, vy -(0.5+rand*0.5)*burst, spin +-450deg/s.
- No tween easing: GSAP ticker semi-implicit Euler projectile physics,
  deltaRatio/60 step; gravity shapes arc ease.
- Distance-based fade: past 1000px travel, opacity linear over 150px,
  then DOM remove. Pieces fixed circles, pointer-events none.
