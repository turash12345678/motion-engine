# Snow Globe 3D Gallery — decode + replica
Source: Codegrid BFMUwlQZR7o. Queue #6. Transcript summary 2027-01-01.
Assets ours (demo photos/title), mechanism/config his.
- Three.js, white bg, perspective 45, camera z=11, one rotating orb group.
- 30 planes on sphere radius 8.5, Fibonacci/golden-angle distribution,
  10 source images repeated, portrait, random size 1.0-1.5.
- Eye contact: every plane lookAt(camera) each frame (billboard) while
  positions orbit with group.
- Drag: delta -> target rotation (sens 0.0035, X clamped), wheel nudge,
  momentum retained, friction 0.95/frame, rotation lerp ease 0.075.
- Pointer parallax: camera offset strength 1.2, ease 0.05, lookAt centre.
- Custom shader: opacity by depth + facing dot(normal, viewDir),
  transparent, depthWrite false; depth scale 0.5 back -> 1.75 front.
- No tween library; rAF lerp system only.
