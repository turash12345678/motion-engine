/* Prism scene — kernel-migrated. Shader constants (blur radius/zone,
   aberration) come from HOUSE_STYLE deformation caps; falloff is the
   kernel squared-edge curve, mirrored in GLSL. Assets from manifest. */
import { HOUSE_STYLE, seg, clamp01, CueTrack } from '../../src/motion-primitives.js';

export const meta = { id: 'prism', title: 'Prismatic lens scroll', assets: ['hero', 'title'] };

const VERT = `attribute vec2 p; varying vec2 vUv;
  void main(){ vUv = p*0.5+0.5; gl_Position = vec4(p,0.,1.); }`;
const FRAG = `precision highp float;
  varying vec2 vUv; uniform sampler2D uTex;
  uniform float uBlur, uZone, uAberr, uScroll, uAspect;
  vec3 tap(vec2 uv, float r){
    float a = r * 2.399963; /* golden angle */
    vec2 off = vec2(cos(a), sin(a));
    float rad = uBlur * r;
    return vec3(
      texture2D(uTex, uv + off*rad*(1.0+uAberr*4.0)).r,
      texture2D(uTex, uv + off*rad).g,
      texture2D(uTex, uv + off*rad*(1.0-uAberr*4.0)).b);
  }
  void main(){
    vec2 uv = vUv;
    uv.y = fract(uv.y + uScroll);
    /* cover-crop into centred portrait column */
    float colW = 0.42;
    if (abs(vUv.x-0.5) > colW*0.5) { gl_FragColor = vec4(1.0); return; }
    vec2 iuv = vec2((vUv.x-(0.5-colW*0.5))/colW, uv.y);
    float edgeDist = min(vUv.y, 1.0-vUv.y);
    float f = clamp(1.0 - edgeDist/uZone, 0.0, 1.0);
    float distort = f*f; /* kernel falloff.edge */
    vec3 col = texture2D(uTex, iuv).rgb;
    if (distort > 0.001) {
      vec3 acc = vec3(0.0);
      for (int i=0;i<24;i++){
        float r = sqrt((float(i)+0.5)/24.0) * distort;
        acc += tap(iuv, r);
      }
      col = acc/24.0;
    }
    gl_FragColor = vec4(col, 1.0);
  }`;

export function create(stage, assets, style = HOUSE_STYLE) {
  stage.innerHTML = `
    <div class="prism-wrap">
      <h1 class="prism-title">${assets.title || ''}</h1>
      <canvas class="prism-canvas" width="1280" height="720"></canvas>
    </div>
    <style>
      .prism-wrap{position:absolute;inset:0;background:#fff;font-family:${style.font}}
      .prism-title{position:absolute;top:5%;left:0;right:0;margin:0;z-index:2;
        text-align:center;color:#111;font-size:64px;font-weight:700}
      .prism-canvas{position:absolute;inset:0;width:100%;height:100%}
    </style>`;
  const canvas = stage.querySelector('.prism-canvas');
  const gl = canvas.getContext('webgl');
  const compile = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src);
    gl.compileShader(s); return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER,
    new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const img = new Image();
  let ready = false;
  img.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    ready = true;
  };
  img.src = assets.hero;
  const U = n => gl.getUniformLocation(prog, n);
  const cues = new CueTrack('prism');
  return {
    cues,
    get ready() { return ready; },
    render(t, duration) {
      if (!ready) return;
      const beats = style.beats;
      const p = seg(clamp01((t - beats.holdIn) /
        (duration - beats.holdIn - beats.holdOut)), 0, 1, 'power3InOut');
      gl.viewport(0, 0, 1280, 720);
      gl.uniform1f(U('uBlur'), style.deformation.blurRadius);
      gl.uniform1f(U('uZone'), style.deformation.blurZone);
      gl.uniform1f(U('uAberr'), style.deformation.chromaticAberration);
      gl.uniform1f(U('uScroll'), p * 1.4);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}
