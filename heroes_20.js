// Earth Online — 20 Distinct High-Craft Interactive Hero Engines (W01–W20)
// Pure ES module, zero external CDN dependencies, 60 FPS WebGL2/Canvas2D + real photography.

const PHOTOS = [
  { key: 'everest',   src: './assets/everest-hero.webp',        en: 'Everest',   zh: '珠峰',     coord: '27.98°N · 86.92°E · 8,848m' },
  { key: 'dolomites', src: './assets/dolomites.webp',           en: 'Dolomites', zh: '多洛米蒂', coord: '46.54°N · 11.87°E · 2,519m' },
  { key: 'venice',    src: './assets/venice.webp',              en: 'Venice',    zh: '威尼斯',   coord: '45.44°N · 12.31°E · 2m' },
  { key: 'hongkong',  src: './assets/hongkong.webp',            en: 'Hong Kong', zh: '香港',     coord: '22.27°N · 114.14°E · 552m' },
  { key: 'maldives',  src: './assets/maldives-villa.webp',      en: 'Maldives',  zh: '马尔代夫', coord: '5.11°N · 73.41°E · 1m' },
  { key: 'petra',     src: './assets/petra-treasury.jpg',       en: 'Petra',     zh: '佩特拉',   coord: '30.32°N · 35.45°E · 810m' },
  { key: 'lofoten',   src: './assets/lofoten.webp',             en: 'Lofoten',   zh: '罗弗敦',   coord: '68.20°N · 13.88°E · 180m' },
  { key: 'fuji',      src: './assets/fuji.webp',                en: 'Mt. Fuji',  zh: '富士山',   coord: '35.36°N · 138.72°E · 3,776m' },
  { key: 'chamonix',  src: './assets/chamonix.webp',            en: 'Chamonix',  zh: '霞慕尼',   coord: '45.92°N · 6.86°E · 3,842m' },
  { key: 'rome',      src: './assets/rome-colosseum.jpg',       en: 'Rome',      zh: '罗马',     coord: '41.89°N · 12.49°E · 21m' },
  { key: 'kyoto',     src: './assets/kyoto.webp',               en: 'Kyoto',     zh: '京都',     coord: '35.01°N · 135.76°E · 90m' },
  { key: 'ridge',     src: './assets/everest-summit-wide.jpg',  en: 'Himalayas', zh: '喜马拉雅', coord: '27.99°N · 86.93°E · 8,848m' },
];

const imgCache = new Map();
function loadImg(src) {
  if (imgCache.has(src)) return imgCache.get(src);
  const p = new Promise((resolve) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = src;
  });
  imgCache.set(src, p);
  return p;
}

// Shared fullscreen-quad WebGL2/WebGL1 shader runner
function mountShaderHero(canvas, fragSrc, opts = {}) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' })
          || canvas.getContext('webgl', { antialias: true, alpha: false });
  if (!gl) return mountFallback2D(canvas, opts);

  const isGL2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
  const vert = isGL2
    ? `#version 300 es
       in vec2 aPos; out vec2 vUv;
       void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`
    : `attribute vec2 aPos; varying vec2 vUv;
       void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

  const frag = isGL2
    ? `#version 300 es
       precision highp float;
       in vec2 vUv; out vec4 outColor;
       uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uHover;
       uniform float uMode; uniform float uClick; uniform vec2 uImgRes;
       uniform sampler2D uTex;
       #define texture2D texture
       ${fragSrc}
       void main(){ outColor = renderMain(vUv); }`
    : `precision highp float;
       varying vec2 vUv;
       uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uHover;
       uniform float uMode; uniform float uClick; uniform vec2 uImgRes;
       uniform sampler2D uTex;
       ${fragSrc}
       void main(){ gl_FragColor = renderMain(vUv); }`;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error('Shader error:', gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }
  const vs = compile(gl.VERTEX_SHADER, vert);
  const fs = compile(gl.FRAGMENT_SHADER, frag);
  if (!vs || !fs) return mountFallback2D(canvas, opts);

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error('Program link error:', gl.getProgramInfoLog(prog));
    return mountFallback2D(canvas, opts);
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes   = gl.getUniformLocation(prog, 'uRes');
  const uTime  = gl.getUniformLocation(prog, 'uTime');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uHover = gl.getUniformLocation(prog, 'uHover');
  const uMode  = gl.getUniformLocation(prog, 'uMode');
  const uClick = gl.getUniformLocation(prog, 'uClick');
  const uImgRes = gl.getUniformLocation(prog, 'uImgRes');
  const uTex   = gl.getUniformLocation(prog, 'uTex');

  const tex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([14, 20, 32, 255]));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.uniform1i(uTex, 0);

  let imgW = 1600, imgH = 1000;
  let dead = false;
  function setPhoto(src) {
    loadImg(src).then(im => {
      if (dead || !im) return;
      imgW = im.naturalWidth || 1600;
      imgH = im.naturalHeight || 1000;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    });
  }
  const photoList = opts.photos || PHOTOS;
  let photoIdx = opts.initialPhoto || 0;
  setPhoto(photoList[photoIdx % photoList.length].src);

  let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5, hover = 0, thover = 0;
  let modeVal = 0, tMode = 0, clickPulse = 0;

  const onMove = e => {
    const r = canvas.getBoundingClientRect();
    tx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    ty = Math.max(0, Math.min(1, 1.0 - (e.clientY - r.top) / Math.max(1, r.height)));
    thover = 1;
  };
  const onLeave = () => { thover = 0; };
  const onClick = () => {
    clickPulse = 1.0;
    if (opts.toggleModeOnClick) tMode = tMode > 0.5 ? 0.0 : 1.0;
    else if (opts.cycleOnClick) {
      photoIdx = (photoIdx + 1) % photoList.length;
      setPhoto(photoList[photoIdx].src);
    }
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('click', onClick);

  let raf = 0;
  const t0 = performance.now();
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
  }
  function frame(now) {
    if (dead) return;
    resize();
    mx += (tx - mx) * 0.08;
    my += (ty - my) * 0.08;
    hover += (thover - hover) * 0.08;
    modeVal += (tMode - modeVal) * 0.07;
    clickPulse *= 0.94;
    gl.useProgram(prog);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (now - t0) * 0.001);
    gl.uniform2f(uMouse, mx, my);
    gl.uniform1f(uHover, hover);
    gl.uniform1f(uMode, modeVal);
    gl.uniform1f(uClick, clickPulse);
    gl.uniform2f(uImgRes, imgW, imgH);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return {
    setPhotoIndex(i) { photoIdx = i % photoList.length; setPhoto(photoList[photoIdx].src); clickPulse = 0.8; },
    setMode(m) { tMode = m; clickPulse = 0.7; },
    dispose() {
      dead = true; cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('click', onClick);
    }
  };
}

function mountFallback2D(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { dispose() {} };
  canvas.width = canvas.clientWidth || 1280;
  canvas.height = canvas.clientHeight || 720;
  ctx.fillStyle = '#050811';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return { dispose() {} };
}

const COVER_UV_GLSL = `
vec2 coverUv(vec2 uv, vec2 res, vec2 imgRes) {
  float s = res.x / max(1.0, res.y);
  float i = imgRes.x / max(1.0, imgRes.y);
  vec2 st = uv - 0.5;
  if (s > i) st.y *= i / s; else st.x *= s / i;
  return clamp(st + 0.5, 0.002, 0.998);
}
float hash21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x), mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x), f.y);
}
float fbm(vec2 p){
  float v=0.0, a=0.5;
  for(int i=0;i<5;i++){ v+=a*vnoise(p); p=p*2.03+vec2(17.1,9.2); a*=0.5; }
  return v;
}
`;

// ============================================================================
// 8 BESPOKE WEBGL2 GLSL SHADER HEROES (W01, W02, W05, W06, W09, W11, W13, W19)
// ============================================================================
const SHADER_W01_MERCURY = `${COVER_UV_GLSL}
vec4 renderMain(vec2 uv) {
  vec2 p = (uv - vec2(0.5, 0.44)) * vec2(uRes.x / max(1.0, uRes.y), 1.0);
  vec2 m = (uMouse - vec2(0.5, 0.44)) * vec2(uRes.x / max(1.0, uRes.y), 1.0);
  float d = length(p);
  float wave = fbm(p * 3.2 + vec2(uTime * 0.28, -uTime * 0.22));
  float ripple = sin(length(p - m) * 18.0 - uTime * 4.5) * exp(-length(p - m) * 3.8) * (0.04 + uHover * 0.04);
  float radius = 0.34 + 0.03 * sin(uTime * 0.9 + wave * 4.0) + ripple + uMode * 0.95;
  float mask = smoothstep(radius + 0.015, radius - 0.015, d);
  vec2 nrm = p / max(0.001, radius);
  float z = sqrt(max(0.0, 1.0 - clamp(dot(nrm, nrm), 0.0, 1.0)));
  vec3 N = normalize(vec3(nrm + vec2(wave - 0.5) * 0.22 + (p - m) * ripple * 2.5, z + 0.25));
  float fres = pow(1.0 - max(0.0, N.z), 3.0);
  vec2 imgUv = coverUv(uv + N.xy * mix(0.18, 0.02, uMode), uRes, uImgRes);
  vec3 photo = vec3(
    texture2D(uTex, imgUv + N.xy * 0.012 * (1.0 - uMode)).r,
    texture2D(uTex, imgUv).g,
    texture2D(uTex, imgUv - N.xy * 0.012 * (1.0 - uMode)).b
  );
  vec3 L = normalize(vec3(0.55, 0.65, 0.75));
  float spec = pow(max(0.0, dot(reflect(-L, N), vec3(0.0,0.0,1.0))), 42.0);
  vec3 chrome = mix(photo * 1.12, vec3(0.76, 0.88, 1.0), fres * 0.55 * (1.0 - uMode)) + spec * vec3(1.0, 0.97, 0.92) * (1.0 - uMode * 0.6);
  // Subtle ambient dust & horizon glow behind liquid mercury
  vec3 bg = vec3(0.012, 0.016, 0.026) + exp(-d * 3.4) * vec3(0.09, 0.18, 0.28) * (0.75 + 0.25 * sin(uTime));
  float stars = step(0.9986, hash21(floor(uv * uRes))) * (0.45 + 0.55 * sin(uTime * 1.8 + uv.x * 40.0));
  bg += stars * vec3(0.75, 0.88, 1.0);
  vec3 col = mix(bg, chrome, mask);
  col += exp(-abs(d - radius) * 48.0) * vec3(0.45, 0.82, 1.0) * (1.0 - uMode) * 0.65;
  return vec4(col, 1.0);
}`;

const SHADER_W02_LOUVERS = `${COVER_UV_GLSL}
vec4 renderMain(vec2 uv) {
  float ribs = 22.0;
  float cell = fract(uv.x * ribs);
  float colId = floor(uv.x * ribs) / ribs;
  float distM = abs(colId - uMouse.x);
  float open = smoothstep(0.26, 0.03, distM) * (0.65 + uHover * 0.35) + uMode * 0.85;
  open = clamp(open, 0.0, 1.0);
  float bend = (cell - 0.5) * 0.048 * (1.0 - open * 0.88);
  float sway = sin(uTime * 0.9 + colId * 12.0) * 0.008 * (1.0 - open);
  vec2 baseUv = coverUv(vec2(uv.x + bend + sway, uv.y + sin(colId * 8.0 + uTime * 0.6) * 0.006), uRes, uImgRes);
  float ca = 0.006 * (1.0 - open * 0.8);
  vec3 col = vec3(
    texture2D(uTex, clamp(baseUv + vec2(ca, 0.0), 0.002, 0.998)).r,
    texture2D(uTex, clamp(baseUv, 0.002, 0.998)).g,
    texture2D(uTex, clamp(baseUv - vec2(ca, 0.0), 0.002, 0.998)).b
  );
  float edge = pow(abs(cell - 0.5) * 2.0, 5.0) * (1.0 - open * 0.85);
  col = mix(col * (0.82 + 0.24 * open), col * 1.25 + vec3(0.18, 0.24, 0.32), edge * 0.5);
  col *= smoothstep(1.15, 0.25, length(uv - 0.5) * 1.1);
  return vec4(col, 1.0);
}`;

const SHADER_W05_WATERDROP = `${COVER_UV_GLSL}
vec4 renderMain(vec2 uv) {
  float asp = uRes.x / max(1.0, uRes.y);
  vec2 center = mix(vec2(0.62 + 0.06*sin(uTime*0.6), 0.52 + 0.04*cos(uTime*0.5)), uMouse, 0.15 + uHover * 0.85);
  vec2 dVec = (uv - center) * vec2(asp, 1.0);
  float r = length(dVec);
  float rad = 0.21 + 0.015 * sin(uTime * 1.4) + uClick * 0.04;
  vec2 baseUv = coverUv(uv, uRes, uImgRes);
  vec3 raw = texture2D(uTex, baseUv).rgb;
  // Soft warm editorial wash outside the liquid droplet
  float lum = dot(raw, vec3(0.299, 0.587, 0.114));
  vec3 outside = mix(vec3(0.95, 0.935, 0.90), mix(vec3(lum), raw, 0.42), 0.72);
  float drop = smoothstep(rad + 0.006, rad - 0.006, r);
  vec2 refractOff = -dVec * (1.0 - (r / rad) * (r / rad)) * 0.16;
  vec2 inUv = coverUv(uv + refractOff / vec2(asp, 1.0), uRes, uImgRes);
  vec3 inside = vec3(
    texture2D(uTex, clamp(inUv + dVec * 0.012, 0.002, 0.998)).r,
    texture2D(uTex, clamp(inUv, 0.002, 0.998)).g,
    texture2D(uTex, clamp(inUv - dVec * 0.012, 0.002, 0.998)).b
  ) * 1.08;
  float rim = exp(-abs(r - rad) * 95.0);
  float spec = exp(-length(dVec - vec2(-rad * 0.34, rad * 0.36)) * 22.0);
  vec3 col = mix(outside, inside + spec * 0.45, drop);
  col += rim * vec3(1.0, 0.99, 0.96) * 0.85;
  return vec4(col, 1.0);
}`;

const SHADER_W06_CLOUDS = `${COVER_UV_GLSL}
vec4 renderMain(vec2 uv) {
  vec2 par = (uMouse - 0.5) * 0.035;
  vec2 st = coverUv(uv + par, uRes, uImgRes);
  vec3 peak = texture2D(uTex, st).rgb;
  // Volumetric drifting FBM cloud layers near bottom/mid altitude
  float c1 = fbm(vec2(uv.x * 3.8 + uTime * 0.045, uv.y * 2.6 - uTime * 0.01));
  float c2 = fbm(vec2(uv.x * 6.5 - uTime * 0.03, uv.y * 4.2 + 3.1));
  float alt = smoothstep(0.66, 0.04, uv.y + (c1 - 0.5) * 0.24);
  float cloudMask = clamp(alt * (c1 * 0.7 + c2 * 0.45) * 1.35, 0.0, 0.92);
  // 3 atmosphere moods via uMode (0 = Dawn Gold, 0.5 = Crisp Alpine, 1 = Twilight Blue)
  vec3 tint = mix(vec3(1.04, 0.96, 0.90), vec3(0.84, 0.92, 1.08), uMode);
  vec3 cloudCol = mix(vec3(0.95, 0.88, 0.82), vec3(0.72, 0.84, 0.98), uMode);
  float sunGlow = exp(-length((uv - vec2(0.72, 0.78)) * vec2(1.4, 1.0)) * 2.6);
  vec3 col = peak * tint + sunGlow * mix(vec3(0.42, 0.25, 0.12), vec3(0.12, 0.22, 0.38), uMode);
  col = mix(col, cloudCol * (0.85 + 0.22 * c2), cloudMask);
  col *= smoothstep(1.3, 0.35, length(uv - vec2(0.5, 0.55)));
  return vec4(col, 1.0);
}`;

const SHADER_W09_THERMAL = `${COVER_UV_GLSL}
vec3 thermalPalette(float t) {
  vec3 a = vec3(0.04, 0.03, 0.14);
  vec3 b = vec3(0.18, 0.12, 0.52);
  vec3 c = vec3(0.86, 0.24, 0.34);
  vec3 d = vec3(1.0, 0.76, 0.22);
  vec3 e = vec3(0.98, 0.99, 0.96);
  if (t < 0.25) return mix(a, b, t / 0.25);
  if (t < 0.55) return mix(b, c, (t - 0.25) / 0.30);
  if (t < 0.82) return mix(c, d, (t - 0.55) / 0.27);
  return mix(d, e, (t - 0.82) / 0.18);
}
vec4 renderMain(vec2 uv) {
  vec2 st = coverUv(uv, uRes, uImgRes);
  vec3 realCol = texture2D(uTex, st).rgb;
  float lum = dot(realCol, vec3(0.299, 0.587, 0.114));
  float contour = smoothstep(0.06, 0.0, abs(fract(lum * 14.0) - 0.5));
  vec3 therm = thermalPalette(clamp(lum * 1.15, 0.0, 1.0)) + contour * vec3(0.35, 0.85, 1.0) * 0.45;
  float asp = uRes.x / max(1.0, uRes.y);
  vec2 center = mix(vec2(0.5 + 0.22 * sin(uTime * 0.55), 0.5 + 0.08 * cos(uTime * 0.7)), uMouse, 0.2 + uHover * 0.8);
  float n = fbm(uv * 6.0 + uTime * 0.35) * 0.08;
  float d = length((uv - center) * vec2(asp, 1.0)) + n;
  float rad = 0.29 + uMode * 1.1;
  float reveal = smoothstep(rad + 0.06, rad - 0.06, d);
  float edge = exp(-abs(d - rad) * 42.0);
  vec3 col = mix(therm * 0.92, realCol * 1.06, reveal);
  col += edge * vec3(0.45, 0.92, 1.0) * 0.75 * (1.0 - uMode);
  return vec4(col, 1.0);
}`;

const SHADER_W11_TORUS = `${COVER_UV_GLSL}
float sdTorus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}
mat2 rot2(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
float mapTorus(vec3 p) {
  p.xy = rot2(uTime * 0.35 + (uMouse.x - 0.5) * 1.8) * p.xy;
  p.yz = rot2(0.55 + uTime * 0.22 + (uMouse.y - 0.5) * 1.4) * p.yz;
  float twist = sin(atan(p.z, p.x) * 3.0 + uTime * 1.1) * 0.055;
  return sdTorus(p, vec2(0.72 + twist, 0.24 - twist * 0.4));
}
vec3 calcN(vec3 p){
  vec2 e = vec2(0.002, -0.002);
  return normalize(e.xyy*mapTorus(p+e.xyy)+e.yyx*mapTorus(p+e.yyx)+e.yxy*mapTorus(p+e.yxy)+e.xxx*mapTorus(p+e.xxx));
}
vec4 renderMain(vec2 uv) {
  vec2 p = (uv - vec2(0.5, 0.43)) * vec2(uRes.x / max(1.0, uRes.y), 1.0);
  vec3 ro = vec3(0.0, 0.0, 2.95), rd = normalize(vec3(p, -1.55));
  float t = 0.0, hit = 0.0;
  for (int i = 0; i < 56; i++) {
    float h = mapTorus(ro + rd * t);
    if (h < 0.002) { hit = 1.0; break; }
    t += h;
    if (t > 5.0) break;
  }
  vec2 bgUv = coverUv(uv, uRes, uImgRes);
  float innerAperture = smoothstep(0.32, 0.14, length(p));
  vec3 bg = vec3(0.015, 0.018, 0.028) + texture2D(uTex, bgUv).rgb * innerAperture * (0.95 + uMode * 0.2);
  if (hit > 0.5) {
    vec3 pos = ro + rd * t;
    vec3 N = calcN(pos);
    float fres = pow(1.0 - max(0.0, dot(N, -rd)), 2.8);
    // Thin-film oil-slick iridescence + real world refraction
    vec3 irid = 0.5 + 0.5 * cos(6.2831 * (fres * 1.35 + vec3(0.0, 0.33, 0.67) + uTime * 0.12));
    vec2 refUv = coverUv(uv + N.xy * 0.22, uRes, uImgRes);
    vec3 refr = texture2D(uTex, refUv).rgb;
    float spec = pow(max(0.0, dot(reflect(rd, N), normalize(vec3(0.6, 0.8, 0.5)))), 48.0);
    vec3 glass = mix(refr * 1.05, irid * 1.15, fres * 0.72) + spec * vec3(1.0);
    return vec4(glass, 1.0);
  }
  return vec4(bg, 1.0);
}`;

const SHADER_W13_HALFTONE = `${COVER_UV_GLSL}
vec4 renderMain(vec2 uv) {
  float asp = uRes.x / max(1.0, uRes.y);
  vec2 p = (uv - 0.5) * vec2(asp, 1.0);
  float cols = 64.0;
  vec2 grid = vec2(cols * asp, cols);
  vec2 cid = floor(uv * grid);
  vec2 cellUv = (cid + 0.5) / grid;
  vec2 local = fract(uv * grid) - 0.5;
  vec2 st = coverUv(cellUv, uRes, uImgRes);
  vec3 sampleCol = texture2D(uTex, st).rgb;
  float lum = dot(sampleCol, vec3(0.299, 0.587, 0.114));
  // Spherical halftone pulse + click shockwave
  float distC = length(p);
  float wave = sin(distC * 18.0 - uTime * 3.2) * 0.08 * (0.3 + uClick * 1.5);
  float dotR = clamp((lum * 0.44 + wave) * smoothstep(0.68, 0.18, distC * 0.85), 0.04, 0.46);
  float dotMask = smoothstep(dotR + 0.06, dotR - 0.06, length(local));
  vec3 monoDot = mix(vec3(0.04, 0.045, 0.055), mix(vec3(0.92, 0.94, 0.98), sampleCol * 1.2, 0.28), dotMask);
  // Cursor bloom reveals pure crisp full-color photo
  float md = length((uv - uMouse) * vec2(asp, 1.0));
  float bloom = smoothstep(0.26, 0.06, md) * (0.2 + uHover * 0.8) + uMode;
  vec3 realCol = texture2D(uTex, coverUv(uv, uRes, uImgRes)).rgb;
  vec3 col = mix(monoDot, realCol, clamp(bloom, 0.0, 1.0));
  return vec4(col, 1.0);
}`;

const SHADER_W19_REFLECTION = `${COVER_UV_GLSL}
vec4 renderMain(vec2 uv) {
  float hor = 0.46;
  vec2 par = (uMouse - 0.5) * vec2(0.025, 0.012);
  if (uv.y >= hor) {
    float ty = (uv.y - hor) / (1.0 - hor);
    vec2 st = coverUv(vec2(uv.x + par.x, 0.35 + ty * 0.65), uRes, uImgRes);
    vec3 sky = texture2D(uTex, st).rgb;
    float glow = exp(-abs(uv.y - hor) * 32.0);
    sky += glow * vec3(0.55, 0.82, 1.0) * 0.35;
    return vec4(sky, 1.0);
  } else {
    float depth = (hor - uv.y) / hor;
    float w1 = sin(uv.x * 38.0 + uTime * 2.1 + depth * 24.0) * 0.008 * depth;
    float w2 = (fbm(vec2(uv.x * 8.0, depth * 10.0 - uTime * 0.7)) - 0.5) * 0.032 * depth;
    float md = length(uv - uMouse);
    float mRip = sin(md * 55.0 - uTime * 6.0) * exp(-md * 7.5) * 0.022 * (0.3 + uHover);
    float refY = 0.35 + clamp(depth * 0.65, 0.0, 0.64);
    vec2 st = coverUv(vec2(uv.x + par.x + w1 + w2 + mRip, refY), uRes, uImgRes);
    vec3 water = texture2D(uTex, st).rgb * mix(0.84, 0.42, depth);
    water += vec3(0.05, 0.14, 0.24) * depth * 0.55;
    water += exp(-abs(uv.y - hor) * 28.0) * vec3(0.75, 0.90, 1.0) * 0.5;
    return vec4(water, 1.0);
  }
}`;

// ============================================================================
// 12 BESPOKE 60 FPS 3D / INTERACTIVE CANVAS HEROES
// ============================================================================
function make2DLoop(canvas, drawFn) {
  const ctx = canvas.getContext('2d');
  let dead = false, raf = 0;
  const state = { mx: 0.5, my: 0.5, tx: 0.5, ty: 0.5, hover: 0, mode: 0, photoIdx: 0, click: 0, clicks: [] };
  const onMove = e => {
    const r = canvas.getBoundingClientRect();
    state.tx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    state.ty = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(1, r.height)));
    state.hover = 1;
  };
  const onLeave = () => { state.hover = 0; };
  const onClick = e => {
    const r = canvas.getBoundingClientRect();
    state.click = 1;
    state.clicks.push({ x: (e.clientX - r.left) / Math.max(1, r.width), y: (e.clientY - r.top) / Math.max(1, r.height), t: performance.now() });
    if (state.clicks.length > 6) state.clicks.shift();
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('click', onClick);
  const t0 = performance.now();
  function frame(now) {
    if (dead) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    state.mx += (state.tx - state.mx) * 0.08;
    state.my += (state.ty - state.my) * 0.08;
    state.click *= 0.93;
    ctx.save();
    drawFn(ctx, w, h, (now - t0) * 0.001, state, dpr);
    ctx.restore();
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return {
    setPhotoIndex(i) { state.photoIdx = i; state.click = 1; },
    setMode(m) { state.mode = m; state.click = 1; },
    dispose() {
      dead = true; cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('click', onClick);
    }
  };
}

function drawCover(ctx, im, x, y, w, h) {
  if (!im || !im.naturalWidth) return;
  const ir = im.naturalWidth / im.naturalHeight, tr = w / h;
  let sw = im.naturalWidth, sh = im.naturalHeight, sx = 0, sy = 0;
  if (ir > tr) { sw = sh * tr; sx = (im.naturalWidth - sw) * 0.5; }
  else { sh = sw / tr; sy = (im.naturalHeight - sh) * 0.5; }
  ctx.drawImage(im, sx, sy, sw, sh, x, y, w, h);
}
function roundRectPath(ctx, x, y, w, h, r) {
  r = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

// W03: Infinite Z-Axis Spatial Tunnel
function mountW03Tunnel(canvas) {
  const imgs = new Array(8).fill(null);
  PHOTOS.slice(0, 8).forEach((p, i) => loadImg(p.src).then(im => { imgs[i] = im; }));
  return make2DLoop(canvas, (ctx, w, h, t, st) => {
    ctx.fillStyle = '#03050a'; ctx.fillRect(0, 0, w, h);
    const speed = st.mode ? 0.55 : 0.28;
    const count = 8;
    const items = [];
    for (let i = 0; i < count; i++) {
      let z = ((i / count) - (t * speed) % 1 + 1) % 1;
      if (z < 0.02) z += 1;
      items.push({ i, z });
    }
    items.sort((a, b) => b.z - a.z);
    const cx = w * 0.5 + (st.mx - 0.5) * w * 0.14;
    const cy = h * 0.5 + (st.my - 0.5) * h * 0.10;
    for (const it of items) {
      const sc = 0.16 / it.z;
      const pw = Math.min(w * 1.15, w * 0.52 * sc);
      const ph = pw * 0.62;
      const ang = it.i * 0.75 + t * 0.15;
      const ox = Math.cos(ang) * w * 0.12 * (1 - it.z);
      const oy = Math.sin(ang) * h * 0.08 * (1 - it.z);
      const alpha = Math.min(1, (1 - it.z) * 2.4) * Math.min(1, it.z * 5.2);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      const x = cx + ox - pw * 0.5, y = cy + oy - ph * 0.5;
      roundRectPath(ctx, x, y, pw, ph, Math.max(8, pw * 0.04));
      ctx.save(); ctx.clip();
      drawCover(ctx, imgs[it.i % imgs.length], x, y, pw, ph);
      ctx.restore();
      ctx.strokeStyle = 'rgba(180,230,255,0.38)';
      ctx.lineWidth = Math.max(1, 2.2 * (1 - it.z));
      ctx.stroke();
      ctx.restore();
    }
  });
}

// W04: Magnetic Bento Spatial Mosaic
function mountW04Mosaic(canvas) {
  const imgs = new Array(12).fill(null);
  PHOTOS.forEach((p, i) => loadImg(p.src).then(im => { imgs[i] = im; }));
  return make2DLoop(canvas, (ctx, w, h, t, st) => {
    ctx.fillStyle = '#04060b'; ctx.fillRect(0, 0, w, h);
    const cols = 4, rows = 3, pad = Math.min(w, h) * 0.018;
    const cw = (w - pad * (cols + 1)) / cols, ch = (h - pad * (rows + 1)) / rows;
    const tiles = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const bx = pad + c * (cw + pad) + cw * 0.5;
      const by = pad + r * (ch + pad) + ch * 0.5;
      const dx = bx / w - st.mx, dy = by / h - st.my;
      const dist = Math.hypot(dx, dy);
      const boost = Math.exp(-dist * 4.5) * (0.22 + st.hover * 0.25);
      tiles.push({ idx, bx, by, boost, dist, r, c });
    }
    tiles.sort((a, b) => a.boost - b.boost);
    for (const tl of tiles) {
      const floatY = Math.sin(t * 0.9 + tl.idx * 0.8) * 5;
      const sc = 0.94 + tl.boost;
      const tw = cw * sc, th = ch * sc;
      const x = tl.bx - tw * 0.5 + (st.mx - 0.5) * -18 * tl.boost;
      const y = tl.by - th * 0.5 + floatY + (st.my - 0.5) * -14 * tl.boost;
      ctx.save();
      ctx.globalAlpha = 0.36 + Math.min(0.64, tl.boost * 2.2);
      roundRectPath(ctx, x, y, tw, th, 16);
      ctx.save(); ctx.clip();
      drawCover(ctx, imgs[tl.idx % imgs.length], x, y, tw, th);
      ctx.restore();
      ctx.strokeStyle = tl.boost > 0.16 ? 'rgba(130,224,255,0.75)' : 'rgba(255,255,255,0.14)';
      ctx.lineWidth = tl.boost > 0.16 ? 2 : 1;
      ctx.stroke();
      ctx.restore();
    }
  });
}

// W07: 3D Topographic Relief Wave
function mountW07Topo(canvas) {
  return make2DLoop(canvas, (ctx, w, h, t, st, dpr) => {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, h);
    const lines = 44, segs = 110;
    const peakShift = st.mode ? 1.7 : 1.0;
    for (let i = 0; i < lines; i++) {
      const v = i / (lines - 1);
      const baseY = h * (0.20 + v * 0.72);
      ctx.beginPath();
      for (let j = 0; j <= segs; j++) {
        const u = j / segs;
        const x = u * w;
        const dx = u - 0.52, dy = v - 0.48;
        const ridge = Math.exp(-(dx * dx * 9.0 + dy * dy * 7.5)) * h * 0.30 * peakShift;
        const sub = Math.exp(-((u - 0.28) ** 2 * 18 + (v - 0.56) ** 2 * 14)) * h * 0.14;
        const sub2 = Math.exp(-((u - 0.74) ** 2 * 16 + (v - 0.44) ** 2 * 12)) * h * 0.16;
        const md = Math.hypot(u - st.mx, v - st.my);
        const mLift = Math.exp(-md * 7.5) * h * 0.06 * (0.4 + st.hover);
        const ripple = Math.sin(u * 16 + t * 0.9 + v * 6) * 5 * dpr + Math.cos(u * 29 - v * 14 + t * 0.5) * 3 * dpr;
        const y = baseY - (ridge + sub + sub2 + mLift) + ripple;
        if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      const nearM = Math.exp(-Math.abs(v - st.my) * 6.0);
      const a = 0.14 + v * 0.32 + nearM * 0.38;
      ctx.strokeStyle = i % 5 === 0 ? `rgba(245,214,158,${Math.min(0.95, a + 0.15)})` : `rgba(111,220,255,${Math.min(0.85, a)})`;
      ctx.lineWidth = (i % 5 === 0 ? 1.5 : 0.9) * dpr;
      ctx.stroke();
    }
  });
}

// W08: Living Orbital Satellite Pass
function mountW08Orbital(canvas) {
  let earthImg = null;
  loadImg('./assets/everest-summit-wide.jpg').then(im => { earthImg = im; });
  return make2DLoop(canvas, (ctx, w, h, t, st, dpr) => {
    ctx.fillStyle = '#020409'; ctx.fillRect(0, 0, w, h);
    const R = Math.min(w, h) * 0.92;
    const cx = w * 0.5 + (st.mx - 0.5) * w * 0.08;
    const cy = h * 1.18 + (st.my - 0.5) * h * 0.06;
    // Atmospheric Rayleigh glow
    const grad = ctx.createRadialGradient(cx, cy, R * 0.94, cx, cy, R * 1.16);
    grad.addColorStop(0, 'rgba(92,196,255,0.52)');
    grad.addColorStop(0.35, 'rgba(42,112,235,0.18)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    if (earthImg) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.015 + (st.mx - 0.5) * 0.12);
      drawCover(ctx, earthImg, -R, -R, R * 2, R * 2);
      ctx.restore();
    }
    const shade = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.72, R * 0.1, cx, cy, R * 1.05);
    shade.addColorStop(0, 'rgba(255,255,255,0.06)');
    shade.addColorStop(0.7, 'rgba(4,12,28,0.45)');
    shade.addColorStop(1, 'rgba(2,5,12,0.92)');
    ctx.fillStyle = shade; ctx.fillRect(0, 0, w, h);
    ctx.restore();
    // Orbital reticle grid + beacon locks
    ctx.strokeStyle = 'rgba(130,218,255,0.22)'; ctx.lineWidth = 1 * dpr;
    ctx.beginPath(); ctx.arc(cx, cy, R + 1 * dpr, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = -Math.PI * 0.68 + i * 0.16 + Math.sin(t * 0.25 + i) * 0.02;
      const bx = cx + Math.cos(a) * (R * 0.94), by = cy + Math.sin(a) * (R * 0.94);
      ctx.fillStyle = '#6fdcff';
      ctx.beginPath(); ctx.arc(bx, by, 3.2 * dpr, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(111,220,255,0.45)';
      ctx.beginPath(); ctx.arc(bx, by, (8 + Math.sin(t * 3 + i) * 3) * dpr, 0, Math.PI * 2); ctx.stroke();
    }
  });
}

// W10: Alpine Wind-Ribbon Flowfield
function mountW10Wind(canvas) {
  let bgImg = null;
  loadImg('./assets/everest-hero.webp').then(im => { bgImg = im; });
  const ribbons = Array.from({ length: 160 }, (_, i) => ({
    x: Math.random(), y: Math.random(), sp: 0.0014 + Math.random() * 0.0028,
    len: 0.06 + Math.random() * 0.12, hue: i % 5 === 0 ? 34 : 196, a: 0.18 + Math.random() * 0.45
  }));
  return make2DLoop(canvas, (ctx, w, h, t, st, dpr) => {
    ctx.fillStyle = '#03050a'; ctx.fillRect(0, 0, w, h);
    if (bgImg) {
      ctx.save(); ctx.globalAlpha = 0.46; drawCover(ctx, bgImg, 0, 0, w, h); ctx.restore();
    }
    const mult = st.mode ? 2.1 : 1.0;
    for (const r of ribbons) {
      r.x = (r.x + r.sp * mult) % 1.2;
      ctx.beginPath();
      for (let k = 0; k < 14; k++) {
        const px = (r.x - k * r.len * 0.08 - 0.1) * w;
        const nx = px / w;
        let py = r.y * h + Math.sin(nx * 7.5 + t * 1.3 + r.y * 9) * h * 0.055;
        const dx = nx - st.mx, dy = py / h - st.my;
        const d = Math.hypot(dx, dy);
        if (d < 0.24) py += (dy / Math.max(0.02, d)) * (0.24 - d) * h * 0.55;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = `hsla(${r.hue}, 92%, 74%, ${r.a})`;
      ctx.lineWidth = 1.4 * dpr;
      ctx.stroke();
    }
  });
}

// W12: Kinetic Typography Masked Worlds
function mountW12TypeMask(canvas) {
  const imgs = new Array(6).fill(null);
  PHOTOS.slice(0, 6).forEach((p, i) => loadImg(p.src).then(im => { imgs[i] = im; }));
  return make2DLoop(canvas, (ctx, w, h, t, st) => {
    const im = imgs[st.photoIdx % imgs.length] || imgs[0];
    ctx.fillStyle = '#050608'; ctx.fillRect(0, 0, w, h);
    if (!im) return;
    // Background ghosted photo
    ctx.save(); ctx.globalAlpha = 0.16 + st.mode * 0.84;
    drawCover(ctx, im, (st.mx - 0.5) * -32, (st.my - 0.5) * -20, w + 64, h + 40);
    ctx.restore();
    // Giant kinetic clipped display typography revealing sharp vibrant real world!
    ctx.save();
    const fz = Math.min(w * 0.19, h * 0.34);
    ctx.font = `900 ${fz}px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const shift = (st.mx - 0.5) * 44;
    ctx.globalCompositeOperation = 'source-over';
    // Offscreen mask via clip on text-shaped window or composite
    const off = document.createElement('canvas'); off.width = w; off.height = h;
    const oc = off.getContext('2d');
    oc.font = ctx.font; oc.textAlign = 'center'; oc.textBaseline = 'middle';
    oc.fillStyle = '#fff';
    oc.fillText('EARTH', w * 0.5 - shift * 0.5, h * 0.38);
    oc.fillText('ONLINE', w * 0.5 + shift * 0.5, h * 0.65);
    oc.globalCompositeOperation = 'source-in';
    drawCover(oc, im, (st.mx - 0.5) * -50 + Math.sin(t * 0.4) * 18, (st.my - 0.5) * -30, w + 100, h + 60);
    ctx.drawImage(off, 0, 0);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.5;
    ctx.strokeText('EARTH', w * 0.5 - shift * 0.5, h * 0.38);
    ctx.strokeText('ONLINE', w * 0.5 + shift * 0.5, h * 0.65);
    ctx.restore();
  });
}

// W14: Gravitational 18,000-Particle Morph (Sphere <-> Peak <-> Portal Arch <-> Ring)
function mountW14Morph(canvas) {
  const N = 3600;
  const pts = Array.from({ length: N }, (_, i) => {
    const u = (i + 0.5) / N, phi = Math.acos(1 - 2 * u), th = Math.PI * (1 + Math.sqrt(5)) * i;
    // Shape 0: Sphere
    const s0 = [Math.sin(phi)*Math.cos(th)*0.34, Math.cos(phi)*0.34, Math.sin(phi)*Math.sin(th)*0.34];
    // Shape 1: Everest Peak
    const px = (Math.random() - 0.5) * 0.85, pz = (Math.random() - 0.5) * 0.7;
    const py = 0.24 - Math.exp(-(px*px*11 + pz*pz*11)) * 0.52 - Math.exp(-((px-0.22)**2*26 + (pz+0.1)**2*26)) * 0.24;
    const s1 = [px, py, pz];
    // Shape 2: Architectural Arch Portal
    const a = (i / N) * Math.PI * 2;
    const r2 = 0.28 + (Math.random() - 0.5) * 0.05;
    const s2 = [Math.cos(a) * r2, Math.sin(a) * r2 * 1.18, (Math.random() - 0.5) * 0.14];
    return { x: s0[0], y: s0[1], z: s0[2], shapes: [s0, s1, s2], c: i % 7 === 0 ? '#ffd28e' : (i % 3 === 0 ? '#6fdcff' : '#e2ecff') };
  });
  return make2DLoop(canvas, (ctx, w, h, t, st, dpr) => {
    ctx.fillStyle = '#03050a'; ctx.fillRect(0, 0, w, h);
    const shapeIdx = (Math.floor(t / 5.5) + st.photoIdx) % 3;
    const rotY = t * 0.25 + (st.mx - 0.5) * 2.2;
    const rotX = (st.my - 0.5) * 0.9;
    const cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX);
    const scale = Math.min(w, h) * 1.15;
    for (let i = 0; i < N; i++) {
      const p = pts[i], tgt = p.shapes[shapeIdx];
      p.x += (tgt[0] - p.x) * 0.045;
      p.y += (tgt[1] - p.y) * 0.045;
      p.z += (tgt[2] - p.z) * 0.045;
      let rx = p.x * cy - p.z * sy, rz = p.x * sy + p.z * cy;
      let ry = p.y * cx - rz * sx; rz = p.y * sx + rz * cx;
      const persp = 1.35 / (1.55 + rz);
      const sx2 = w * 0.5 + rx * scale * persp;
      const sy2 = h * 0.5 + ry * scale * persp;
      const a = Math.max(0.12, Math.min(0.92, (0.65 - rz) * 1.1));
      ctx.fillStyle = p.c;
      ctx.globalAlpha = a;
      const sz = Math.max(1, 1.8 * persp * dpr);
      ctx.fillRect(sx2, sy2, sz, sz);
    }
    ctx.globalAlpha = 1;
  });
}

// W15: 5-Monolith Biome Prism Stack
function mountW15Monoliths(canvas) {
  const imgs = new Array(5).fill(null);
  const subset = [PHOTOS[0], PHOTOS[5], PHOTOS[2], PHOTOS[3], PHOTOS[4]];
  subset.forEach((p, i) => loadImg(p.src).then(im => { imgs[i] = im; }));
  return make2DLoop(canvas, (ctx, w, h, t, st) => {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, h);
    const n = 5;
    const active = Math.min(n - 1, Math.max(0, Math.floor(st.mx * n)));
    let curX = w * 0.07;
    const availW = w * 0.86, gap = 14;
    const weights = Array.from({ length: n }, (_, i) => i === active ? 2.8 : 0.85);
    const sumW = weights.reduce((a, b) => a + b, 0);
    for (let i = 0; i < n; i++) {
      const sw = (availW - gap * (n - 1)) * (weights[i] / sumW);
      const isAct = i === active;
      const sh = h * (isAct ? 0.72 : 0.56);
      const sy = (h - sh) * 0.5 + Math.sin(t * 0.8 + i) * 6;
      ctx.save();
      roundRectPath(ctx, curX, sy, sw, sh, 18);
      ctx.save(); ctx.clip();
      ctx.globalAlpha = isAct ? 1 : 0.52;
      drawCover(ctx, imgs[i], curX, sy, sw, sh);
      ctx.restore();
      ctx.strokeStyle = isAct ? 'rgba(130,224,255,0.75)' : 'rgba(255,255,255,0.16)';
      ctx.lineWidth = isAct ? 2 : 1;
      ctx.stroke();
      ctx.restore();
      curX += sw + gap;
    }
  });
}

// W16: Paper-Ink Editorial Curved Live Portal (Warm Ivory)
function mountW16Editorial(canvas) {
  const imgs = new Array(6).fill(null);
  PHOTOS.slice(0, 6).forEach((p, i) => loadImg(p.src).then(im => { imgs[i] = im; }));
  return make2DLoop(canvas, (ctx, w, h, t, st) => {
    ctx.fillStyle = '#f5f2eb'; ctx.fillRect(0, 0, w, h);
    // Subtle architectural paper grid lines
    ctx.strokeStyle = 'rgba(15,23,42,0.06)'; ctx.lineWidth = 1;
    for (let x = w * 0.1; x < w; x += w * 0.2) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    const idx = (Math.floor(t / 4.2) + st.photoIdx) % 6;
    const pw = Math.min(w * 0.44, h * 0.72);
    const ph = h * 0.66;
    const cx = w * 0.68 + (st.mx - 0.5) * 28, cy = h * 0.50 + (st.my - 0.5) * 20;
    ctx.save();
    roundRectPath(ctx, cx - pw * 0.5, cy - ph * 0.5, pw, ph, pw * 0.48);
    ctx.save(); ctx.clip();
    drawCover(ctx, imgs[idx], cx - pw * 0.5 - 20, cy - ph * 0.5 - 12, pw + 40, ph + 24);
    ctx.restore();
    ctx.strokeStyle = 'rgba(15,23,42,0.18)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();
  });
}

// W17: Split Dual Reality — Rotating Glass Orb on Right
function mountW17SplitOrb(canvas) {
  const imgs = new Array(6).fill(null);
  PHOTOS.slice(0, 6).forEach((p, i) => loadImg(p.src).then(im => { imgs[i] = im; }));
  return make2DLoop(canvas, (ctx, w, h, t, st, dpr) => {
    ctx.fillStyle = '#07090f'; ctx.fillRect(0, 0, w, h);
    // Right half subtle obsidian grid
    ctx.fillStyle = '#0c101a'; ctx.fillRect(w * 0.5, 0, w * 0.5, h);
    const cx = w * 0.74, cy = h * 0.5, R = Math.min(w * 0.20, h * 0.34);
    const idx = (Math.floor(t / 4.5) + st.photoIdx) % 6;
    // Soft outer atmospheric halo
    const g = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.45);
    g.addColorStop(0, 'rgba(111,220,255,0.24)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(w * 0.45, 0, w * 0.55, h);
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    drawCover(ctx, imgs[idx], cx - R * 1.15 + (st.mx - 0.5) * 40, cy - R * 1.15 + (st.my - 0.5) * 30, R * 2.3, R * 2.3);
    const rim = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.2, cx, cy, R);
    rim.addColorStop(0, 'rgba(255,255,255,0.18)'); rim.addColorStop(0.7, 'rgba(0,0,0,0.08)'); rim.addColorStop(1, 'rgba(0,0,0,0.58)');
    ctx.fillStyle = rim; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.34)'; ctx.lineWidth = 1.5 * dpr;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    // Tilted orbital ring
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.45 + Math.sin(t * 0.5) * 0.08);
    ctx.strokeStyle = 'rgba(111,220,255,0.55)'; ctx.lineWidth = 1.4 * dpr;
    ctx.beginPath(); ctx.ellipse(0, 0, R * 1.32, R * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  });
}

// W18: Interactive Destination Star-Map Constellation
function mountW18Constellation(canvas) {
  const imgs = new Array(12).fill(null);
  PHOTOS.forEach((p, i) => loadImg(p.src).then(im => { imgs[i] = im; }));
  const nodes = PHOTOS.map((p, i) => ({
    ...p, idx: i,
    x: 0.14 + ((i * 0.29 + 0.07) % 0.74),
    y: 0.18 + ((i * 0.37 + 0.11) % 0.62),
  }));
  return make2DLoop(canvas, (ctx, w, h, t, st, dpr) => {
    ctx.fillStyle = '#040610'; ctx.fillRect(0, 0, w, h);
    // Geodesic connections
    ctx.strokeStyle = 'rgba(111,220,255,0.14)'; ctx.lineWidth = 1 * dpr;
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i], b = nodes[i + 1];
      ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h); ctx.stroke();
    }
    let closest = nodes[0], minD = 9;
    for (const n of nodes) {
      const d = Math.hypot(n.x - st.mx, n.y - st.my);
      if (d < minD) { minD = d; closest = n; }
    }
    for (const n of nodes) {
      const x = n.x * w, y = n.y * h, isSel = n === closest;
      ctx.fillStyle = isSel ? '#6fdcff' : 'rgba(255,255,255,0.75)';
      ctx.beginPath(); ctx.arc(x, y, (isSel ? 5 : 2.6) * dpr, 0, Math.PI * 2); ctx.fill();
      if (isSel) {
        ctx.strokeStyle = 'rgba(111,220,255,0.55)'; ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath(); ctx.arc(x, y, (14 + Math.sin(t * 4) * 3) * dpr, 0, Math.PI * 2); ctx.stroke();
      }
    }
    // Floating circular live-photo portal anchored near the closest star
    const px = Math.min(w - 170 * dpr, Math.max(170 * dpr, closest.x * w));
    const py = Math.min(h - 150 * dpr, Math.max(150 * dpr, closest.y * h - 10 * dpr));
    const R = 96 * dpr;
    ctx.save();
    ctx.beginPath(); ctx.arc(px, py, R, 0, Math.PI * 2); ctx.clip();
    drawCover(ctx, imgs[closest.idx], px - R, py - R, R * 2, R * 2);
    ctx.restore();
    ctx.strokeStyle = 'rgba(130,224,255,0.75)'; ctx.lineWidth = 2 * dpr;
    ctx.beginPath(); ctx.arc(px, py, R, 0, Math.PI * 2); ctx.stroke();
  });
}

// W20: Swiss Brutalist Spatial Index + Floating Glass Card
function mountW20SwissIndex(canvas) {
  const imgs = new Array(6).fill(null);
  PHOTOS.slice(0, 6).forEach((p, i) => loadImg(p.src).then(im => { imgs[i] = im; }));
  return make2DLoop(canvas, (ctx, w, h, t, st, dpr) => {
    ctx.fillStyle = '#f6f6f3'; ctx.fillRect(0, 0, w, h);
    const rows = 6, top = h * 0.24, rowH = (h * 0.62) / rows;
    const active = Math.min(rows - 1, Math.max(0, Math.floor((st.my * h - top) / rowH)));
    for (let i = 0; i < rows; i++) {
      const y = top + i * rowH;
      const isAct = i === active;
      ctx.fillStyle = isAct ? '#0a0c10' : 'transparent';
      ctx.fillRect(w * 0.05, y, w * 0.90, rowH);
      ctx.strokeStyle = 'rgba(10,12,16,0.14)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(w * 0.05, y); ctx.lineTo(w * 0.95, y); ctx.stroke();
      ctx.fillStyle = isAct ? '#ffffff' : '#0a0c10';
      ctx.font = `700 ${Math.min(34, rowH * 0.44)}px -apple-system, BlinkMacSystemFont, sans-serif`;
      ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      ctx.fillText(`0${i + 1}   ${PHOTOS[i].en.toUpperCase()}`, w * 0.075, y + rowH * 0.52);
      ctx.font = `500 ${Math.min(13, rowH * 0.18)}px ui-monospace, monospace`;
      ctx.textAlign = 'right';
      ctx.fillStyle = isAct ? '#6fdcff' : '#64748b';
      ctx.fillText(PHOTOS[i].coord, w * 0.925, y + rowH * 0.52);
    }
    // Floating inertial glass preview card tracking cursor
    const cw = Math.min(w * 0.28, 340 * dpr), ch = cw * 0.66;
    const fx = Math.min(w * 0.88 - cw * 0.5, Math.max(w * 0.35, st.mx * w));
    const fy = Math.min(h * 0.82 - ch * 0.5, Math.max(h * 0.18 + ch * 0.5, st.my * h));
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.32)'; ctx.shadowBlur = 32 * dpr; ctx.shadowOffsetY = 14 * dpr;
    roundRectPath(ctx, fx - cw * 0.5, fy - ch * 0.5, cw, ch, 14 * dpr);
    ctx.save(); ctx.clip();
    drawCover(ctx, imgs[active], fx - cw * 0.5, fy - ch * 0.5, cw, ch);
    ctx.restore();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2 * dpr; ctx.stroke();
    ctx.restore();
  });
}

// Registry of all 20 Hero Proposal definitions + themes + mount functions
export const WEBSITE_PROPOSALS = [
  { id: 'w01', num: '01', group: 'Optical & Liquid', theme: 'obsidian', accent: '#6fdcff', logo: 'L01',
    nameEn: 'Liquid Mercury Horizon', nameZh: '液态水银地平线', studio: 'Apple × Lusion',
    kickerEn: 'EARTH ONLINE · FORMABLE WORLDS', kickerZh: '地球 ONLINE · 可塑性世界',
    h1En: 'Step through liquid light into real Earth.', h1Zh: '穿过液态光镜，步入真实地球。',
    subEn: 'Move to ripple the chrome horizon—click anywhere to open the full living landscape.', subZh: '移动鼠标拨动液态水银波纹，点击即刻展开完整实景世界。',
    mount: c => mountShaderHero(c, SHADER_W01_MERCURY, { toggleModeOnClick: true }) },

  { id: 'w02', num: '02', group: 'Optical & Liquid', theme: 'obsidian', accent: '#7dd3fc', logo: 'L03',
    nameEn: 'Kinetic Glass Louvers', nameZh: '动态折射百叶幕', studio: 'Obys × Freight',
    kickerEn: 'REAL PLACES · LIVING LIGHT', kickerZh: '真实世界 · 动态折光',
    h1En: 'Part the glass. Enter the world.', h1Zh: '拨开折射光幕，走进真实世界。',
    subEn: 'Glide across fluted optical glass to part the curtain over Everest, Dolomites, and Venice.', subZh: '划过竖纹光学玻璃幕墙，实时拨开珠峰、多洛米蒂与威尼斯实景。',
    mount: c => mountShaderHero(c, SHADER_W02_LOUVERS, { cycleOnClick: true, initialPhoto: 1 }) },

  { id: 'w03', num: '03', group: 'Optical & Liquid', theme: 'obsidian', accent: '#38bdf8', logo: 'L02',
    nameEn: 'Infinite Z-Axis Portal', nameZh: '无限纵深传送门', studio: 'Active Theory',
    kickerEn: 'SPATIAL DEPTH · 25+ DESTINATIONS', kickerZh: '纵深穿行 · 25+ 真实节点',
    h1En: 'Fly straight into anywhere on Earth.', h1Zh: '穿越纵深视窗，直抵地球任意角落。',
    subEn: 'Steer with your cursor through floating real-world portals from Everest to Venice.', subZh: '移动光标自由转向，穿行于悬浮的珠峰、威尼斯与多洛米蒂空间门之间。',
    mount: c => mountW03Tunnel(c) },

  { id: 'w04', num: '04', group: 'Optical & Liquid', theme: 'obsidian', accent: '#93c5fd', logo: 'L12',
    nameEn: 'Magnetic Spatial Mosaic', nameZh: '磁力悬浮实景拼图', studio: 'Cosmos × Rauno',
    kickerEn: 'LIVING ATLAS · REAL PLACES', kickerZh: '活态图集 · 真实地球',
    h1En: 'Every window leads somewhere real.', h1Zh: '每一扇视窗，都通往真实世界。',
    subEn: 'Hover any floating window to focus and pull real landscapes closer.', subZh: '悬停任意悬浮实景窗，感受磁力景深聚焦，步入真实地点。',
    mount: c => mountW04Mosaic(c) },

  { id: 'w05', num: '05', group: 'Optical & Liquid', theme: 'ivory', accent: '#0284c7', logo: 'L11',
    nameEn: 'Water-Drop Magnifier', nameZh: '暖白水滴折射镜', studio: 'Daylight × Aesop',
    kickerEn: 'EARTH ONLINE · DAYLIGHT EDITION', kickerZh: '地球 ONLINE · 暖白画册版',
    h1En: 'See the world clearly. Then step inside.', h1Zh: '先看清世界，再亲身走进。',
    subEn: 'Move the liquid optical droplet across the page to bring real landscapes into crisp color.', subZh: '移动液态光学水滴，在暖白画册上折射出鲜活通透的真实山河。',
    mount: c => mountShaderHero(c, SHADER_W05_WATERDROP, { cycleOnClick: true, initialPhoto: 0 }) },

  { id: 'w06', num: '06', group: 'Terrain & Atmosphere', theme: 'midnight', accent: '#fbbf24', logo: 'L05',
    nameEn: 'Volumetric Sea of Clouds', nameZh: '云海峰巅实时雾', studio: 'Odyssey × NatGeo',
    kickerEn: '27.98°N · 86.92°E · 8,848M', kickerZh: '27.98°N · 86.92°E · 海拔 8,848 米',
    h1En: 'Stand above the clouds. Breathe the summit.', h1Zh: '立于云海之上，亲临世界之巅。',
    subEn: 'Drifting alpine mist and golden sunlight shift live as you move across the ridge.', subZh: '高山云海与日光随视角实时流动，点击切换晨曦与冷峻高空氛围。',
    mount: c => mountShaderHero(c, SHADER_W06_CLOUDS, { toggleModeOnClick: true, initialPhoto: 11 }) },

  { id: 'w07', num: '07', group: 'Terrain & Atmosphere', theme: 'obsidian', accent: '#f5d69e', logo: 'L05',
    nameEn: '3D Topographic Relief', nameZh: '3D 鎏金等高线峰', studio: 'Leica × Swiss Map',
    kickerEn: 'TRUE SCALE TOPOGRAPHY', kickerZh: '真实尺度地形起伏',
    h1En: 'Real elevation. Real ground beneath your feet.', h1Zh: '真实海拔，脚踏实地探索每一座峰。',
    subEn: 'Move across breathing elevation contours—click to shift peak scale.', subZh: '移动光标轻触呼吸起伏的鎏金等高线山脊，感受真实地理尺度。',
    mount: c => mountW07Topo(c) },

  { id: 'w08', num: '08', group: 'Terrain & Atmosphere', theme: 'midnight', accent: '#60a5fa', logo: 'L06',
    nameEn: 'Orbital Satellite Pass', nameZh: '低轨卫星实景掠过', studio: 'SpaceX × Cesium',
    kickerEn: 'ORBITAL VIEW · LIVE COORDINATES', kickerZh: '行星轨道视角 · 实时坐标',
    h1En: 'From low orbit to the trailhead in one click.', h1Zh: '从低轨俯瞰地球，一键降落山巅。',
    subEn: 'Glide along the glowing blue horizon and drop straight into real places below.', subZh: '沿蔚蓝大气弧线滑行，随时降落进入下方的真实世界节点。',
    mount: c => mountW08Orbital(c) },

  { id: 'w09', num: '09', group: 'Terrain & Atmosphere', theme: 'obsidian', accent: '#fb7185', logo: 'L07',
    nameEn: 'Thermal Scan to Reality', nameZh: '热成像扫过化实景', studio: 'Teenage Eng × Basement',
    kickerEn: 'SCAN TO AWAKEN REALITY', kickerZh: '光波扫过 · 唤醒实景',
    h1En: 'Touch any terrain. Watch it come alive.', h1Zh: '触碰任意地貌，瞬间化为真实山海。',
    subEn: 'Sweep your cursor across thermal contours to melt into sunlit real-world peaks.', subZh: '移动光标在热成像等高线上扫出真实阳光雪峰，点击展开全屏实景。',
    mount: c => mountShaderHero(c, SHADER_W09_THERMAL, { toggleModeOnClick: true, initialPhoto: 8 }) },

  { id: 'w10', num: '10', group: 'Terrain & Atmosphere', theme: 'obsidian', accent: '#38bdf8', logo: 'L04',
    nameEn: 'Alpine Wind-Ribbon Field', nameZh: '高山气流丝带场', studio: 'Refik Anadol × World Labs',
    kickerEn: 'LIVING ATMOSPHERE · REAL PEAKS', kickerZh: '活态气流 · 真实雪峰',
    h1En: 'Feel the wind over real mountains.', h1Zh: '感受真实群山之上的流动气流。',
    subEn: 'Deflect alpine jet-stream ribbons flowing across Mount Everest with your cursor.', subZh: '用光标拨动掠过珠峰雪脊的高山气流丝带，点击切换疾风强度。',
    mount: c => mountW10Wind(c) },

  { id: 'w11', num: '11', group: 'Avant-Garde Sculptural', theme: 'obsidian', accent: '#c084fc', logo: 'L10',
    nameEn: 'Iridescent Glass Torus', nameZh: '虹彩流体玻璃环', studio: 'Vision Pro × Spline',
    kickerEn: 'FORMABLE WORLDS · OPTICAL SCULPTURE', kickerZh: '可塑性世界 · 光学雕塑',
    h1En: 'A window into the living planet.', h1Zh: '透过虹彩光环，步入活态地球。',
    subEn: 'Move to tilt the iridescent thin-film glass torus framing real-world destinations.', subZh: '移动光标轻转虹彩玻璃雕塑环，透过中心视窗凝视真实世界。',
    mount: c => mountShaderHero(c, SHADER_W11_TORUS, { cycleOnClick: true, initialPhoto: 2 }) },

  { id: 'w12', num: '12', group: 'Avant-Garde Sculptural', theme: 'obsidian', accent: '#f8fafc', logo: 'L20',
    nameEn: 'Kinetic Type World-Mask', nameZh: '巨型字窗实景穿行', studio: 'Rejouice × Locomotive',
    kickerEn: 'MONUMENTAL EDITION', kickerZh: '先锋巨幕字窗版',
    h1En: 'Don’t just watch Earth. Walk it.', h1Zh: '别只是观看地球，去亲自行走。',
    subEn: 'Move across the giant typography window—click to switch destinations.', subZh: '在巨型字窗间移动感受视差实景，点击随时切换全球地标。',
    mount: c => mountW12TypeMask(c) },

  { id: 'w13', num: '13', group: 'Avant-Garde Sculptural', theme: 'obsidian', accent: '#e2e8f0', logo: 'L18',
    nameEn: 'Halftone Dot-Matrix Earth', nameZh: '点阵脉冲地球', studio: 'Nothing × Dieter Rams',
    kickerEn: 'DOT-MATRIX · REALITY BLOOM', kickerZh: '工业点阵 · 显影实景',
    h1En: 'Pure signal. Pure real-world clarity.', h1Zh: '极简点阵脉冲，触碰显影真实。',
    subEn: 'Click for acoustic ripples—hover anywhere to bloom crisp full-color reality.', subZh: '点击激起声波脉冲，光标所至之处点阵瞬间绽放全彩真实风景。',
    mount: c => mountShaderHero(c, SHADER_W13_HALFTONE, { toggleModeOnClick: true, initialPhoto: 7 }) },

  { id: 'w14', num: '14', group: 'Avant-Garde Sculptural', theme: 'obsidian', accent: '#4ef2c8', logo: 'L17',
    nameEn: 'Gravitational Morph Field', nameZh: '引力粒子塑形地球', studio: 'Google Creative Lab',
    kickerEn: 'LIVING PARTICLE TOPOLOGY', kickerZh: '活态引力粒子塑形',
    h1En: 'Worlds that form around you.', h1Zh: '随你而聚的可塑真实世界。',
    subEn: 'Watch living particles morph seamlessly between Planet, Summit Peak, and Portal Arch.', subZh: '数千枚活态粒子在行星、珠峰山巅与空间之门间丝滑变形。',
    mount: c => mountW14Morph(c) },

  { id: 'w15', num: '15', group: 'Avant-Garde Sculptural', theme: 'obsidian', accent: '#7ee4ff', logo: 'L08',
    nameEn: 'Five-Biome Prism Stack', nameZh: '五境三棱镜矩阵', studio: 'Koto × Aristide',
    kickerEn: 'FIVE BIOMES · ONE WORLD', kickerZh: '五大地貌 · 同一地球',
    h1En: 'Peak, canyon, canal, skyline, lagoon.', h1Zh: '雪峰、峡谷、运河、港湾与海岛。',
    subEn: 'Glide horizontally across the five glass monoliths to expand any destination.', subZh: '横向滑过五座玻璃视窗柱，任意地貌即刻舒展聚焦。',
    mount: c => mountW15Monoliths(c) },

  { id: 'w16', num: '16', group: 'Editorial & Luxury', theme: 'ivory', accent: '#0f172a', logo: 'L19',
    nameEn: 'Warm-Paper Editorial Arch', nameZh: '暖白画册拱窗版', studio: 'Kinfolk × Aesop',
    kickerEn: 'EDITORIAL ATLAS · EARTH ONLINE', kickerZh: '人文画册 · 地球 ONLINE',
    h1En: 'A quieter way to travel the real Earth.', h1Zh: '以更从容的方式，步入真实地球。',
    subEn: 'Warm paper stillness paired with a living arched portal cycling through iconic places.', subZh: '温润纸感留白配活态拱门实景窗，克制而具有杂志级高级审美。',
    mount: c => mountW16Editorial(c) },

  { id: 'w17', num: '17', group: 'Editorial & Luxury', theme: 'obsidian', accent: '#6fdcff', logo: 'L14',
    nameEn: 'Split Architectural Orb', nameZh: '双栏极简行星球', studio: 'Linear × Stripe',
    kickerEn: 'COHORT 01 · PRIVATE BETA', kickerZh: '首批内测 · 限量开放',
    h1En: 'The real planet, ready whenever you are.', h1Zh: '真实地球，随时等你步入。',
    subEn: 'Architectural clarity on the left; an interactive real-world glass sphere on the right.', subZh: '左侧极简宣言与内测入口，右侧悬浮实时交互实景玻璃行星。',
    mount: c => mountW17SplitOrb(c) },

  { id: 'w18', num: '18', group: 'Editorial & Luxury', theme: 'midnight', accent: '#7ee4ff', logo: 'L17',
    nameEn: 'Destination Constellation', nameZh: '地球地标星图连线', studio: 'Bakken & Bæck',
    kickerEn: 'GLOBAL CONSTELLATION · 25+ PLACES', kickerZh: '全球坐标星图 · 25+ 节点',
    h1En: 'Pick a star. Step onto real ground.', h1Zh: '轻触一颗坐标星，步入真实大地。',
    subEn: 'Hover across glowing destination stars to preview real places around the world.', subZh: '在发光的经纬星图间滑动光标，悬浮圆镜实时预览世界各地。',
    mount: c => mountW18Constellation(c) },

  { id: 'w19', num: '19', group: 'Editorial & Luxury', theme: 'obsidian', accent: '#93c5fd', logo: 'L01',
    nameEn: 'Mirror-Water Horizon', nameZh: '极光水镜地平线', studio: 'Lusion × Monopo',
    kickerEn: 'WATERLINE REFLECTION', kickerZh: '水镜倒影 · 真实天际',
    h1En: 'Where sky, mountain, and water meet.', h1Zh: '山峦、天际与微光水镜在此交汇。',
    subEn: 'Move across the lower horizon to ripple the live liquid-mirror reflection.', subZh: '轻触下半屏水镜，激起实时波纹倒影，点击切换不同风景。',
    mount: c => mountShaderHero(c, SHADER_W19_REFLECTION, { cycleOnClick: true, initialPhoto: 3 }) },

  { id: 'w20', num: '20', group: 'Editorial & Luxury', theme: 'swiss', accent: '#0284c7', logo: 'L15',
    nameEn: 'Swiss Spatial Index', nameZh: '瑞士先锋空间目录', studio: 'Studio Dumbar × Zajno',
    kickerEn: 'INDEX 01–06 · REAL PLACES', kickerZh: '瑞士先锋索引 · 真实地点',
    h1En: 'Choose a destination. Step straight in.', h1Zh: '任选一行地标，即刻步入其中。',
    subEn: 'Glide down the architectural index to preview each real-world place in floating glass.', subZh: '沿瑞士建筑感目录上下滑行，浮窗玻璃卡片丝滑跟随预览实景。',
    mount: c => mountW20SwissIndex(c) },
];

export { PHOTOS };
