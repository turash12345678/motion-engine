# Pebble Ripple Reveal
Source: Codegrid RzzpTJ8j6IM. Queue #8. Same-to-same look/smoothness.
- Pale blue-grey pinned section, bold black heading + paragraph.
- 7 SVG circles centred bottom edge, alternating navy/pale/white fills,
  radius 0 start. maxRadius = hypot(vw/2, vh), spacing = max(48, 7% vw).
- outer = progress*maxRadius; circle i radius = max(0, outer - i*spacing)
  -> rings appear one after another, trailing by one spacing.
- Reveal section above, clip-path circle(innermost radius at 50% 100%),
  opens in exact sync inside final ring; pinSpacing false + margin pulls
  reveal up through pinned range so no jump at unpin.
- Linear in scrubbed progress; smoothness from Lenis + GSAP ticker sync.
