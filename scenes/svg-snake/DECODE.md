# SVG Snake Path — decode + replica
Source: Codegrid PTD7t7IUE0Q. Queue #5. Transcript summary 2027-01-01.
Assets are our similar self-built ones (stations/icons/copy), not his.
- His: tall section, SVG overlay 1400x5200 viewBox stretched over section,
  one shared coordinate system so badges never lose place on resize.
- Path generated from hand-placed points via Catmull-Rom smoothing;
  faint track + solid progress stroke, dasharray = getTotalLength.
- Height->length: sample path 800x getPointAtLength, lookup length whose
  y matches scroll height; tip stays level with viewport centre.
- ScrollTrigger.create top center -> bottom center, onUpdate only,
  no pin/scrub tween; threshold toggles per service, both directions.
- Words offset outward, elastic.out(1,0.55) ~0.9s settle; icon scale 0
  rotated -> 1 back-ease ~0.6s; Lottie icons play once at 1.75x on trigger.
- Lenis + GSAP ticker smoothing.
Replica: single-screen stage version, same dash/pop/elastic system,
our stations Video Editing / Motion Design / Brand Films / Fast Delivery.
