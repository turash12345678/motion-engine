# Landing page reveal
Source: Codegrid hnvj84yfs68. Queue #25. Helvetica titles, fast 6s.
Note: despite title it IS GSAP + CustomEase + SplitText, one timeline.
- Dark preloader: small centre image + 2-digit counter (digit columns in
  masked windows, measured digit height, theatrical stops 42/68/99).
- Image bloom: wrapper clip-path polygon centre point -> corners 1.5s,
  inner scale 2->1 simultaneously, starts index*0.5s, hop CustomEase.
- Overlay clip wipe retreats; content cascade rises masked line-by-line
  (SplitText lines in overflow masks), small fractional offsets.
- Marquee repeated heading seamless loop behind central hero image;
  entrance rise and loop on separate elements.
