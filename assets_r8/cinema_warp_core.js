/**
 * MockLife Round-8 Dual-Realm Spatial Cinema & Portal-Warp WebGL Engine
 * Mount Everest (+8,848m) ⇄ Skjervøy Arctic Orcas (-18m)
 *
 * Features:
 * - Real-time AMD FidelityFX CAS (Contrast-Adaptive Sharpening) + ACES Filmic micro-contrast
 * - 30° concave 3D depth-parallax + autonomous Ken Burns glide (zero required operation!)
 * - 4 signature WebGL spatial portal transitions:
 *     0: Radial Hyper-Warp Chasm Plunge (blizzard velocity streaks -> icy splash shockwave -> abyss)
 *     1: SDF Refractive Glacier-to-Ocean Iris Portal (reversible scroll-driven OR auto-pierce)
 *     2: Elevation-to-Bathymetry Topographic Contour Wavefront (+8,848m amber -> 0m -> -18m cyan)
 *     3: Optical Forward Dolly Cross-Warp (smooth intra-world vantage glide)
 * - Pixel-locked 1:1 Engine Raw ⇄ 8K Super-Res Real-Time Optical Scan Toggle
 * - Live alpine spindrift snow + snow crystal glint & Arctic 2K Voronoi caustics + sunbeams + bubbles
 */
import * as THREE from '../vendor/three.module.js';

export const R8_EVEREST_SHOTS = [
  {
    id: 'ev-summit',
    realm: 'everest',
    idx: '01',
    altNum: 8848,
    alt: '+8,848 m',
    temp: '−29°C',
    extra: 'O₂ 33%',
    coord: '27.9881° N · 86.9250° E',
    zhTitle: '珠穆朗玛绝顶 · 8,848m 云海雪脊',
    enTitle: 'Everest Summit · 8,848m Cloud Ridge',
    zhCap: '红衣分身立于地球最高雪刃，极目 120 公里喜马拉雅真地形与绒布冰川云海。',
    enCap: 'Stand on Earth’s highest snow ridge overlooking 120km of surveyed Himalayan valleys and cloud seas.',
    zhFix: '消除远景天空盒硬切缝 · 升级风蚀雪脊/冰爪深脚印/冲锋衣结霜褶皱与平流层钴蓝天顶',
    enFix: 'Eliminated horizon cut · Upgraded wind-carved sastrugi, crampon tracks, frosted down folds & cobalt zenith',
    hd: './assets_r8/ev_summit_hd.webp',
    raw: './assets_r8/ev_summit_raw.webp',
    focusX: 0.50, focusY: 0.54,
    durMs: 6800
  },
  {
    id: 'ev-bridge',
    realm: 'everest',
    idx: '02',
    altNum: 5950,
    alt: '+5,950 m',
    temp: '−18°C',
    extra: 'CREVASSE −90m',
    coord: '27.9938° N · 86.8712° E',
    zhTitle: '昆布冰裂缝 · 铝梯凌空跃深渊',
    enTitle: 'Khumbu Icefall · Crevasse Ladder Crossing',
    zhCap: '双梯并架于幽蓝万年冰缝之上，低头即是直穿北极极海的蓝色光裂。',
    enCap: 'Step across lashed aluminum ladders suspended over sapphire glacial chasms.',
    zhFix: '重构半透明蓝冰次表面散射与悬垂冰锥 · 补全雪桩锚点、结霜安全绳与拉丝铝梯微阴影',
    enFix: 'Added translucent sapphire ice SSS, icicles, anchored snow pickets, frosted ropes & brushed aluminum AO',
    hd: './assets_r8/ev_bridge_hd.webp',
    raw: './assets_r8/ev_bridge_raw.webp',
    focusX: 0.59, focusY: 0.50,
    durMs: 6600
  },
  {
    id: 'ev-seracs',
    realm: 'everest',
    idx: '03',
    altNum: 5750,
    alt: '+5,750 m',
    temp: '−16°C',
    extra: 'SERAC WALLS',
    coord: '27.9951° N · 86.8684° E',
    zhTitle: '昆布蓝冰塔林 · 万年冰川迷宫',
    enTitle: 'Khumbu Seracs · Ancient Blue Ice Maze',
    zhCap: '在数层楼高的透光蓝冰塔之间自由穿行，感受冰壁内部折射的冷蓝微光。',
    enCap: 'Walk freely among towering translucent glacial seracs glowing with internal sapphire bounce light.',
    zhFix: '彻底根治低模方块棱角 · 升级贝壳状断口透光蓝冰、垂挂冰挂与自然积雪踩踏足迹',
    enFix: 'Replaced boxy low-poly blocks with fractured translucent turquoise seracs, icicle curtains & boot tracks',
    hd: './assets_r8/ev_seracs_hd.webp',
    raw: './assets_r8/ev_seracs_raw.webp',
    focusX: 0.49, focusY: 0.52,
    durMs: 5200
  },
  {
    id: 'ev-basecamp',
    realm: 'everest',
    idx: '04',
    altNum: 5364,
    alt: '+5,364 m',
    temp: '−11°C',
    extra: 'EBC LAUNCH',
    coord: '28.0026° N · 86.8528° E',
    zhTitle: '珠峰大本营 · 5,364m 冰碛远征营',
    enTitle: 'Everest Base Camp · 5,364m Moraine Outpost',
    zhCap: '橙色高山帐篷与迎风五彩经幡铺展在七千米雪壁脚下，所有远征从这里出发。',
    enCap: 'Expedition domes and fluttering prayer flags pitched on glacial moraine beneath 7,000m snow walls.',
    zhFix: '消除塑料复制感 · 补充拉绳压石、碎石平整地台微阴影、冰碛砾石锐度与山壁空气透视雾',
    enFix: 'Added natural tent folds, rock-anchored guy-lines, leveled gravel pads, boulder micro-AO & aerial haze',
    hd: './assets_r8/ev_basecamp_hd.webp',
    raw: './assets_r8/ev_basecamp_raw.webp',
    focusX: 0.50, focusY: 0.55,
    durMs: 5200
  }
];

export const R8_ORCA_SHOTS = [
  {
    id: 'orca-pod',
    realm: 'orca',
    idx: '01',
    altNum: -8,
    alt: '−8 m',
    temp: '+2.4°C',
    extra: 'VIS 28m',
    coord: '69.9689° N · 20.9765° E',
    zhTitle: '斯凯沃伊峡湾 · 虎鲸母子破光同游',
    enTitle: 'Skjervøy Fjord · Mother & Calf Orcas',
    zhCap: '穿越 8,856 米垂直落差直抵北极圈水下，与母子虎鲸及漫天银鲱擦肩同行。',
    enCap: 'Pierce straight beneath the Arctic surface to glide alongside a mother orca and her calf.',
    zhFix: '彻底升级橡胶鲸皮 · 注入湿润表皮划痕、实时折射焦散光网、背鳍微气泡与金属银鲱鳞片',
    enFix: 'Upgraded matte skin to glistening scarred wet skin with dancing caustics, fin bubbles & chrome herring',
    hd: './assets_r8/orca_pod_hd.webp',
    raw: './assets_r8/orca_pod_raw.webp',
    focusX: 0.36, focusY: 0.45,
    durMs: 6200
  },
  {
    id: 'orca-face',
    realm: 'orca',
    idx: '02',
    altNum: -14,
    alt: '−14 m',
    temp: '+2.1°C',
    extra: 'HERRING VORTEX',
    coord: '69.9714° N · 20.9802° E',
    zhTitle: '极海迎面对视 · 银鲱漩涡与天窗圣光',
    enTitle: 'Apex Encounter · Head-On Orca & Herring Column',
    zhCap: '顶级掠食者从万千北极银鲱漩涡旁迎面游来，冬日海面斯涅尔天窗在头顶碎裂生辉。',
    enCap: 'An apex predator emerges beside a swirling column of silver herring under winter Snell’s window.',
    zhFix: '重构锐利冰海斯涅尔波纹与水下丁达尔光束 · 提亮鲸额焦散轮廓光与鱼群碎银尾流气泡',
    enFix: 'Rebuilt crisp Snell’s window refraction, god-rays, rim-lit orca forehead & flashing silver fish column',
    hd: './assets_r8/orca_face_hd.webp',
    raw: './assets_r8/orca_face_raw.webp',
    focusX: 0.48, focusY: 0.62,
    durMs: 6000
  },
  {
    id: 'orca-bait',
    realm: 'orca',
    idx: '03',
    altNum: -18,
    alt: '−18 m',
    temp: '+1.9°C',
    extra: 'BAITBALL 10K+',
    coord: '69.9742° N · 20.9841° E',
    zhTitle: '液态白银饵球 · 北极圈斜射圣光',
    enTitle: 'Liquid Silver Baitball · Nordic Crepuscular Rays',
    zhCap: '数万条北极鲱鱼聚成旋转银球，在斜切深海的冬日极地光束下宛如流动的液态星河。',
    enCap: 'Tens of thousands of Arctic herring wheel in unison, catching diagonal winter sunbeams like liquid silver.',
    zhFix: '把灰暗粒子团蜕变为数万尾反光金属银鲱 · 强化斜向丁达尔受光缘与前景浅景深海洋雪',
    enFix: 'Transformed grey fish cluster into flashing liquid-silver flanks illuminated by crisp crepuscular rays',
    hd: './assets_r8/orca_bait_hd.webp',
    raw: './assets_r8/orca_bait_raw.webp',
    focusX: 0.44, focusY: 0.56,
    durMs: 5800
  }
];

export const ALL_R8_SHOTS = [...R8_EVEREST_SHOTS, ...R8_ORCA_SHOTS];

/**
 * Mounts the full-bleed WebGL Cinema + CAS Sharpening + Spatial Portal-Warp stage.
 * Can operate in TWO modes:
 *  - Transition mode (W1 / W3): call triggerTransition(nextShot, warpType, durationMs)
 *  - Continuous Aperture mode (W2): call setAperture(0..1) to scrub live Everest <-> Orca portal in real time!
 */
export function mountPortalCinema(canvas, opts = {}) {
  const isMobile = window.innerWidth < 640;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.8 : 2.0));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 1;

  const loader = new THREE.TextureLoader();
  const texCache = new Map();
  function getTex(url) {
    if (texCache.has(url)) return texCache.get(url);
    const t = loader.load(url, () => {
      if (t.image) t.userData.asp = t.image.width / Math.max(t.image.height, 1);
    });
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    texCache.set(url, t);
    return t;
  }

  // Eagerly warm primary assets so transitions have zero blank frames
  const causticsTex = loader.load('./assets_r7/uw_caustics_tex.webp');
  causticsTex.wrapS = causticsTex.wrapT = THREE.RepeatWrapping;
  ALL_R8_SHOTS.forEach(s => { getTex(s.hd); });

  const initA = opts.initialShotA || R8_EVEREST_SHOTS[0];
  const initB = opts.initialShotB || R8_ORCA_SHOTS[0];

  const uniforms = {
    uTexAHd: { value: getTex(initA.hd) },
    uTexARaw: { value: getTex(initA.raw) },
    uTexBHd: { value: getTex(initB.hd) },
    uTexBRaw: { value: getTex(initB.raw) },
    uCaustics: { value: causticsTex },
    uFocusA: { value: new THREE.Vector2(initA.focusX, initA.focusY) },
    uFocusB: { value: new THREE.Vector2(initB.focusX, initB.focusY) },
    uRealmA: { value: initA.realm === 'orca' ? 1.0 : 0.0 },
    uRealmB: { value: initB.realm === 'orca' ? 1.0 : 0.0 },
    uMix: { value: opts.initialMix ?? 0.0 },        // 0 = pure A, 1 = pure B
    uWarpType: { value: opts.warpType ?? 0.0 },    // 0=radial plunge, 1=SDF iris aperture, 2=contour wipe, 3=cinema dolly
    uPortalCenter: { value: new THREE.Vector2(0.5, 0.5) },
    uRawMix: { value: 0.0 },                       // 0 = 8K Photoreal, 1 = Engine Raw 3D
    uRawScan: { value: -1.0 },                     // optical scan line position during toggle
    uCasStrength: { value: opts.casStrength ?? 0.42 },
    uTime: { value: 0.0 },
    uShotAgeA: { value: 0.0 },
    uShotAgeB: { value: 0.0 },
    uParallax: { value: new THREE.Vector2(0, 0) },
    uResolution: { value: new THREE.Vector2(1280, 720) },
    uMobile: { value: isMobile ? 1.0 : 0.0 }
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      uniform sampler2D uTexAHd, uTexARaw, uTexBHd, uTexBRaw, uCaustics;
      uniform vec2 uFocusA, uFocusB, uPortalCenter, uParallax, uResolution;
      uniform float uRealmA, uRealmB, uMix, uWarpType, uRawMix, uRawScan, uCasStrength, uTime, uShotAgeA, uShotAgeB, uMobile;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      // Aspect-preserving focal-anchored UV + gentle 30-deg concave depth bowl + Ken Burns Z-push
      vec2 computeShotUv(vec2 uv, vec2 focus, float shotAge, float extraZoom, vec2 extraShift) {
        float viewAsp = uResolution.x / max(uResolution.y, 1.0);
        float imgAsp = 16.0 / 9.0;
        vec2 p = uv - 0.5;
        vec2 fShift = vec2(0.0);
        if (viewAsp > imgAsp) {
          p.y *= imgAsp / viewAsp;
          float maxY = 0.5 * (1.0 - imgAsp / viewAsp);
          fShift.y = clamp((0.5 - focus.y) * 0.75, -maxY, maxY);
        } else {
          p.x *= viewAsp / imgAsp;
          float maxX = 0.5 * (1.0 - viewAsp / imgAsp);
          fShift.x = clamp((focus.x - 0.5) * 0.92, -maxX, maxX);
        }
        // Autonomous subtle Ken Burns slow Z-push (1.00 -> 1.065) so zero input feels like living cinema
        float kb = 1.0 - clamp(shotAge * 0.011, 0.0, 0.062);
        float r2 = dot(p, p);
        p *= (0.945 - r2 * 0.038) * kb / max(extraZoom, 0.5);
        p += uParallax * (0.024 + r2 * 0.012) + extraShift + fShift;
        return clamp(p + 0.5, 0.002, 0.998);
      }

      // Real-time AMD FidelityFX CAS (Contrast-Adaptive Sharpening) 5-tap pass
      vec3 sampleCAS(sampler2D tex, vec2 uv, float strength) {
        vec2 px = 1.0 / max(uResolution, vec2(320.0));
        vec3 c = texture2D(tex, uv).rgb;
        if (strength < 0.01) return c;
        vec3 n = texture2D(tex, uv + vec2(0.0, px.y)).rgb;
        vec3 s = texture2D(tex, uv - vec2(0.0, px.y)).rgb;
        vec3 e = texture2D(tex, uv + vec2(px.x, 0.0)).rgb;
        vec3 w = texture2D(tex, uv - vec2(px.x, 0.0)).rgb;
        vec3 mn = min(c, min(min(n, s), min(e, w)));
        vec3 mx = max(c, max(max(n, s), max(e, w)));
        vec3 rcpM = 1.0 / max(mx, vec3(0.001));
        vec3 amp = clamp(min(mn, 1.0 - mx) * rcpM, 0.0, 1.0);
        amp = sqrt(amp);
        vec3 wt = -amp * (0.125 * strength);
        vec3 res = (c + (n + s + e + w) * wt) / (1.0 + 4.0 * wt);
        return clamp(res, 0.0, 1.0);
      }

      // Live atmosphere overlay: Everest spindrift + glint OR Skjervoy 2K Voronoi caustics + sunbeams + marine snow
      vec3 applyAtmosphere(vec3 col, vec2 uv, float realm, float rawMix) {
        float fxGain = mix(1.0, 0.35, rawMix); // Keep Raw Engine mode ultra-transparent & honest
        if (realm > 0.5) {
          // Skjervoy Arctic Fjord: dual-octave real 2K Voronoi caustics + Nordic crepuscular sunbeams + rising micro-bubbles
          vec2 c1Uv = uv * 1.18 + vec2(uTime * 0.020, uTime * 0.012);
          vec2 c2Uv = vec2(uv.x * 0.82 - uv.y * 0.58, uv.x * 0.58 + uv.y * 0.82) * 1.65 - vec2(uTime * 0.017, -uTime * 0.014);
          float c1 = texture2D(uCaustics, c1Uv).g;
          float c2 = uMobile > 0.5 ? c1 : texture2D(uCaustics, c2Uv).b;
          float cNet = smoothstep(0.72, 1.52, c1 + c2);
          float luma = dot(col, vec3(0.299, 0.587, 0.114));
          float topFade = exp(-(1.0 - uv.y) * 1.35);

          // Swaying diagonal Nordic volumetric sunshafts
          float sway = sin(uTime * 0.32) * 0.05;
          float bx = uv.x + (1.0 - uv.y) * (0.34 + sway + uParallax.x * 0.07);
          float shafts = pow(max(0.0, sin(bx * 17.0 + uTime * 0.42) * 0.5 + 0.5), 4.5) * 0.55
                       + pow(max(0.0, sin(bx * 10.5 - uTime * 0.28 + 1.7) * 0.5 + 0.5), 5.0) * 0.45;
          float beamMask = shafts * exp(-(1.0 - uv.y) * 1.95);

          // Delicate varied-depth rising micro-bubbles / Arctic marine snow (multi-layer organic jitter, zero grid!)
          float bTotal = 0.0;
          for (int k = 0; k < 2; k++) {
            float fk = float(k);
            float sc = 11.0 + fk * 9.0;
            vec2 bUv = uv * vec2(sc * 1.4, sc) - vec2(sin(uTime * (0.28 + fk * 0.15) + uv.y * 2.5) * 0.35, uTime * (0.22 + fk * 0.16));
            vec2 bi = floor(bUv);
            vec2 bf = fract(bUv) - 0.5;
            float br = hash21(bi + fk * 37.1);
            vec2 jitter = (vec2(fract(br * 13.7), fract(br * 29.3)) - 0.5) * 0.65;
            float rad = 0.045 + fract(br * 7.1) * 0.045;
            bTotal += step(0.89, br) * smoothstep(rad, rad * 0.15, length(bf - jitter)) * (0.14 + fk * 0.08);
          }

          vec3 uwAdd = vec3(0.48, 0.90, 1.0) * cNet * smoothstep(0.18, 0.85, luma) * topFade * 0.22
                     + vec3(0.72, 0.95, 1.0) * beamMask * 0.14
                     + vec3(0.80, 0.96, 1.0) * bTotal;
          // Screen-blend so deep Arctic blues stay rich obsidian without washout
          col = 1.0 - (1.0 - col) * (1.0 - uwAdd * fxGain);
        } else {
          // Mount Everest: silky wind-driven diagonal high-altitude spindrift mist + ultra-fine soft snow motes (ZERO grid squares/ovals!)
          vec2 w1 = vec2(uv.x * 5.5 - uv.y * 1.8 - uTime * 0.65, uv.y * 9.5 + sin(uv.x * 3.8 + uTime * 0.45) * 0.45);
          vec2 w2 = vec2(uv.x * 11.0 - uv.y * 3.2 - uTime * 1.15, uv.y * 16.0 - cos(uv.x * 6.2 - uTime * 0.55) * 0.35);
          float wispy = pow(max(0.0, sin(w1.x) * cos(w1.y) * 0.5 + 0.5), 4.0) * 0.55
                      + pow(max(0.0, sin(w2.x) * sin(w2.y) * 0.5 + 0.5), 5.0) * 0.45;
          // Two rotated organic layers of pinpoint wind-blown ice-crystal dust (tiny radius, never blocky!)
          float snowDust = 0.0;
          for (int k = 0; k < 2; k++) {
            float fk = float(k);
            float sc = 16.0 + fk * 12.0;
            vec2 sUv = uv * vec2(sc * 1.6, sc) - vec2(uTime * (0.95 + fk * 0.55), -uTime * (0.18 + fk * 0.12));
            vec2 si = floor(sUv);
            vec2 sf = fract(sUv) - 0.5;
            float sr = hash21(si + fk * 53.7);
            vec2 off = (vec2(fract(sr * 19.1), fract(sr * 41.3)) - 0.5) * 0.68;
            vec2 d = sf - off;
            // Thin wind-streaked pinpoint mote
            float mote = step(0.90, sr) * smoothstep(0.065, 0.008, length(vec2(d.x * 0.48, d.y * 1.35)));
            snowDust += mote * (0.20 + fk * 0.10);
          }
          float ridgeZone = smoothstep(0.12, 0.65, uv.y) * (1.0 - smoothstep(0.78, 0.98, uv.y));
          col += vec3(0.94, 0.97, 1.0) * (wispy * ridgeZone * 0.065 + snowDust * smoothstep(0.08, 0.88, 1.0 - uv.y * 0.5)) * fxGain;
        }
        return col;
      }

      // Subtle ACES Filmic micro-contrast lift + 1.5% cinema grain (keeps 98% crisp fidelity!)
      vec3 gradeCinema(vec3 col, vec2 uv) {
        vec3 lifted = pow(max(col, vec3(0.0)), vec3(1.015));
        float g = (hash21(uv * uResolution + fract(uTime) * 113.0) - 0.5) * 0.016;
        return clamp(lifted + g, 0.0, 1.0);
      }

      vec3 fetchDual(sampler2D texHd, sampler2D texRaw, vec2 uv, float rawMix, float casStr) {
        vec3 hd = sampleCAS(texHd, uv, casStr);
        if (rawMix < 0.002) return hd;
        vec3 rw = texture2D(texRaw, uv).rgb;
        if (rawMix > 0.998) return rw;
        return mix(hd, rw, rawMix);
      }

      void main() {
        float viewAsp = uResolution.x / max(uResolution.y, 1.0);
        float m = clamp(uMix, 0.0, 1.0);
        vec3 col = vec3(0.0);

        // Optical scan-wipe for Engine Raw <-> 8K HD toggle
        float localRaw = uRawMix;
        float scanGlow = 0.0;
        if (uRawScan >= 0.0 && uRawScan <= 1.0) {
          float edge = smoothstep(uRawScan - 0.012, uRawScan + 0.012, vUv.x);
          localRaw = uRawMix > 0.5 ? (1.0 - edge) : edge;
          scanGlow = exp(-pow((vUv.x - uRawScan) * 55.0, 2.0));
        }

        if (m <= 0.001) {
          vec2 uvA = computeShotUv(vUv, uFocusA, uShotAgeA, 1.0, vec2(0.0));
          col = fetchDual(uTexAHd, uTexARaw, uvA, localRaw, uCasStrength);
          col = applyAtmosphere(col, vUv, uRealmA, localRaw);
        } else if (m >= 0.999) {
          vec2 uvB = computeShotUv(vUv, uFocusB, uShotAgeB, 1.0, vec2(0.0));
          col = fetchDual(uTexBHd, uTexBRaw, uvB, localRaw, uCasStrength);
          col = applyAtmosphere(col, vUv, uRealmB, localRaw);
        } else if (uWarpType < 0.5) {
          // =====================================================================
          // MODE 0: RADIAL HYPER-WARP CHASM PLUNGE (W1 Signature "穿穿就下一个场景")
          // Accelerates forward through Everest ridge -> velocity blizzard streaks ->
          // glacial-cyan splash flash & refractive ripple -> locks into Skjervoy Orcas!
          // =====================================================================
          float accel = smoothstep(0.0, 0.56, m);
          float decel = 1.0 - smoothstep(0.44, 1.0, m);
          float bell = sin(m * 3.14159265);
          float speed = pow(bell, 1.35);

          vec2 dir = vUv - uPortalCenter;
          float dist = length(dir * vec2(viewAsp, 1.0));
          vec2 radDir = dir / max(length(dir), 0.001);

          // Multi-sample radial speed streaks during peak warp
          vec3 colA = vec3(0.0);
          vec3 colB = vec3(0.0);
          float zoomA = 1.0 + accel * accel * 1.45;
          float zoomB = 1.0 + decel * decel * 0.72;
          float chroma = speed * 0.016 * (0.35 + dist);

          // 5-tap radial hyper-zoom streak for true visceral plunge sensation
          for (int i = 0; i < 5; i++) {
            float fi = float(i) / 4.0;
            float tapScaleA = zoomA * (1.0 + fi * speed * 0.24);
            float tapScaleB = zoomB * (1.0 + fi * speed * 0.18);
            vec2 uvA = computeShotUv(vUv, uFocusA, uShotAgeA, tapScaleA, vec2(0.0));
            vec2 uvB = computeShotUv(vUv, uFocusB, uShotAgeB, tapScaleB, vec2(0.0));
            if (i == 0 && speed > 0.15) {
              colA.r += fetchDual(uTexAHd, uTexARaw, clamp(uvA + radDir * chroma, 0.002, 0.998), localRaw, 0.0).r * 0.28;
              colA.g += fetchDual(uTexAHd, uTexARaw, uvA, localRaw, 0.0).g * 0.28;
              colA.b += fetchDual(uTexAHd, uTexARaw, clamp(uvA - radDir * chroma, 0.002, 0.998), localRaw, 0.0).b * 0.28;
              colB.r += fetchDual(uTexBHd, uTexBRaw, clamp(uvB + radDir * chroma, 0.002, 0.998), localRaw, 0.0).r * 0.28;
              colB.g += fetchDual(uTexBHd, uTexBRaw, uvB, localRaw, 0.0).g * 0.28;
              colB.b += fetchDual(uTexBHd, uTexBRaw, clamp(uvB - radDir * chroma, 0.002, 0.998), localRaw, 0.0).b * 0.28;
            } else {
              float w = (i == 0) ? 0.28 : 0.18;
              colA += fetchDual(uTexAHd, uTexARaw, uvA, localRaw, 0.0) * w;
              colB += fetchDual(uTexBHd, uTexBRaw, uvB, localRaw, 0.0) * w;
            }
          }

          colA = applyAtmosphere(colA, vUv, uRealmA, localRaw);
          colB = applyAtmosphere(colB, vUv, uRealmB, localRaw);

          // Radial shockwave breach ring expanding from portal center at midpoint
          float waveR = smoothstep(0.32, 0.78, m) * 1.45;
          float breachRing = exp(-pow((dist - waveR) * 12.0, 2.0)) * bell;
          float blend = smoothstep(0.38, 0.64, m);
          col = mix(colA, colB, blend);

          // Glacial mist -> Arctic splash foam burst at apex (m ~ 0.5)
          float splashPeak = exp(-pow((m - 0.50) * 7.5, 2.0));
          float angle = atan(dir.y, dir.x);
          float rays = pow(max(0.0, sin(angle * 28.0 + uTime * 8.0) * 0.5 + 0.5), 3.0) * smoothstep(0.05, 0.7, dist);
          vec3 burstCol = mix(vec3(0.86, 0.96, 1.0), vec3(0.28, 0.85, 0.98), clamp(uRealmB, 0.0, 1.0));
          col = mix(col, burstCol, splashPeak * 0.42);
          col += burstCol * (rays * speed * 0.28 + breachRing * 0.62);
        } else if (uWarpType < 1.5) {
          // =====================================================================
          // MODE 1: SDF REFRACTIVE GLACIER-TO-OCEAN IRIS PORTAL (W2 Scroll-Scrub!)
          // A crystalline refractive portal dilates out of Everest revealing live Orcas!
          // =====================================================================
          vec2 delta = (vUv - uPortalCenter) * vec2(viewAsp, 1.0);
          float angle = atan(delta.y, delta.x);
          // Organic crystalline water-meniscus edge modulation
          float wobble = sin(angle * 6.0 + uTime * 1.6) * 0.012 + cos(angle * 11.0 - uTime * 2.1) * 0.006;
          float maxR = length(vec2(viewAsp * 0.56, 0.58)) + 0.12;
          float portalR = smoothstep(0.0, 1.0, m) * maxR;
          float sdf = length(delta) + wobble * smoothstep(0.02, 0.22, m) * (1.0 - smoothstep(0.82, 1.0, m)) - portalR;

          float insideMask = 1.0 - smoothstep(-0.025, 0.025, sdf);
          float rimBand = exp(-pow(sdf * 28.0, 2.0)) * smoothstep(0.0, 0.06, m) * (1.0 - smoothstep(0.92, 1.0, m));
          float outerGlass = exp(-pow((sdf - 0.035) * 18.0, 2.0)) * smoothstep(0.0, 0.08, m) * (1.0 - smoothstep(0.90, 1.0, m));

          // Camera physically zooms slightly forward into Everest as the portal opens
          vec2 radDir = delta / max(length(delta), 0.001);
          vec2 uvA = computeShotUv(vUv, uFocusA, uShotAgeA, 1.0 + m * 0.28, -radDir * rimBand * 0.025);
          vec2 uvB = computeShotUv(vUv, uFocusB, uShotAgeB, 1.18 - m * 0.18, radDir * rimBand * 0.032);

          vec3 colA = applyAtmosphere(fetchDual(uTexAHd, uTexARaw, uvA, localRaw, 0.0), vUv, uRealmA, localRaw);
          vec3 colB = applyAtmosphere(fetchDual(uTexBHd, uTexBRaw, uvB, localRaw, 0.0), vUv, uRealmB, localRaw);

          // Chromatic Fresnel liquid-ice dispersion right along the aperture rim!
          if (rimBand > 0.02) {
            vec2 refrOff = radDir * rimBand * 0.014;
            colB.r = mix(colB.r, fetchDual(uTexBHd, uTexBRaw, clamp(uvB + refrOff, 0.002, 0.998), localRaw, 0.0).r, 0.7);
            colB.b = mix(colB.b, fetchDual(uTexBHd, uTexBRaw, clamp(uvB - refrOff, 0.002, 0.998), localRaw, 0.0).b, 0.7);
          }

          col = mix(colA, colB, insideMask);
          // Crisp refractive frosted-ice + Arctic cyan Fresnel ring
          col += vec3(0.48, 0.92, 1.0) * rimBand * 0.72 + vec3(0.92, 0.98, 1.0) * outerGlass * 0.28;
        } else if (uWarpType < 2.5) {
          // =====================================================================
          // MODE 2: ELEVATION-TO-BATHYMETRY TOPOGRAPHIC CONTOUR WAVEFRONT (W3)
          // Sweeps glowing +8,848m amber -> 0m white -> -18m Arctic cyan contour curtain!
          // =====================================================================
          float wave = sin(vUv.x * 10.0 + uTime * 3.2) * 0.022 + cos(vUv.x * 21.0 - uTime * 2.4) * 0.009;
          float front = 1.08 - m * 1.16 + wave;
          float maskB = smoothstep(front - 0.045, front + 0.045, vUv.y);
          float band = exp(-pow((vUv.y - front) * 14.0, 2.0));

          vec2 uvA = computeShotUv(vUv, uFocusA, uShotAgeA, 1.0 + m * 0.10, vec2(0.0, band * 0.012));
          vec2 uvB = computeShotUv(vUv, uFocusB, uShotAgeB, 1.10 - m * 0.10, vec2(0.0, -band * 0.016));
          vec3 colA = applyAtmosphere(fetchDual(uTexAHd, uTexARaw, uvA, localRaw, 0.0), vUv, uRealmA, localRaw);
          vec3 colB = applyAtmosphere(fetchDual(uTexBHd, uTexBRaw, uvB, localRaw, 0.0), vUv, uRealmB, localRaw);

          // Glowing iso-contour lines inside the transition ribbon
          float lumMix = dot(mix(colA, colB, maskB), vec3(0.299, 0.587, 0.114));
          float iso = 1.0 - smoothstep(0.03, 0.09, abs(fract(lumMix * 12.0 + vUv.y * 5.0) - 0.5));
          vec3 isoCol = mix(vec3(0.96, 0.66, 0.30), vec3(0.22, 0.84, 0.98), smoothstep(0.25, 0.75, m));

          col = mix(colA, colB, maskB);
          col += isoCol * band * (0.45 + iso * 0.75);
        } else {
          // =====================================================================
          // MODE 3: OPTICAL FORWARD DOLLY CROSS-WARP (Smooth Intra-World Cuts)
          // =====================================================================
          float sm = smoothstep(0.0, 1.0, m);
          float bell = sin(sm * 3.14159265);
          vec2 uvA = computeShotUv(vUv, uFocusA, uShotAgeA, 1.0 + sm * 0.12, vec2(0.0));
          vec2 uvB = computeShotUv(vUv, uFocusB, uShotAgeB, 1.08 - sm * 0.08, vec2(0.0));
          vec3 colA = applyAtmosphere(fetchDual(uTexAHd, uTexARaw, uvA, localRaw, 0.0), vUv, uRealmA, localRaw);
          vec3 colB = applyAtmosphere(fetchDual(uTexBHd, uTexBRaw, uvB, localRaw, 0.0), vUv, uRealmB, localRaw);
          col = mix(colA, colB, sm);
          col += mix(vec3(0.85, 0.94, 1.0), vec3(0.32, 0.86, 0.98), uRealmB) * bell * 0.07;
        }

        // Optical scan beam highlight when toggling Raw 3D <-> 8K Super-Res
        if (scanGlow > 0.01) {
          col += vec3(0.55, 0.94, 1.0) * scanGlow * 0.85;
        }

        col = gradeCinema(col, vUv);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  scene.add(quad);

  // Runtime state
  let currentA = initA;
  let currentB = initB;
  let active = true;
  let trans = null; // { startMs, durMs, onDone, fromAlt, toAlt }
  let rawAnim = null;
  let isRawMode = false;
  let onFrameCb = opts.onFrame || null;

  const targetP = new THREE.Vector2(0, 0);
  const currP = new THREE.Vector2(0, 0);

  function resize() {
    const p = canvas.parentElement || document.body;
    const w = Math.max(p.clientWidth || window.innerWidth, 1);
    const h = Math.max(p.clientHeight || window.innerHeight, 1);
    renderer.setSize(w, h, false);
    uniforms.uResolution.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
    uniforms.uMobile.value = window.innerWidth < 640 ? 1.0 : 0.0;
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('pointermove', (e) => {
    if (window.innerWidth < 640) return;
    const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    const ny = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    targetP.set(nx, ny);
  }, { passive: true });

  function setSlotA(shot) {
    currentA = shot;
    uniforms.uTexAHd.value = getTex(shot.hd);
    uniforms.uTexARaw.value = getTex(shot.raw);
    uniforms.uFocusA.value.set(shot.focusX, shot.focusY);
    uniforms.uRealmA.value = shot.realm === 'orca' ? 1.0 : 0.0;
    uniforms.uShotAgeA.value = 0.0;
  }

  function setSlotB(shot) {
    currentB = shot;
    uniforms.uTexBHd.value = getTex(shot.hd);
    uniforms.uTexBRaw.value = getTex(shot.raw);
    uniforms.uFocusB.value.set(shot.focusX, shot.focusY);
    uniforms.uRealmB.value = shot.realm === 'orca' ? 1.0 : 0.0;
    uniforms.uShotAgeB.value = 0.0;
  }

  const clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    if (!active) return;

    const rawDt = clock.getDelta();
    const dt = Math.min(rawDt, 0.05);
    const dtState = Math.min(rawDt, 0.35);
    const t = clock.elapsedTime;
    uniforms.uTime.value = t;
    uniforms.uShotAgeA.value += dt;
    uniforms.uShotAgeB.value += dt;

    // Gentle autonomous figure-8 cinematic drift even when user touches nothing!
    const idleAmp = window.innerWidth < 640 ? 0.24 : 0.32;
    const idleX = Math.sin(t * 0.44) * idleAmp;
    const idleY = Math.cos(t * 0.34) * (idleAmp * 0.62);
    currP.x += (targetP.x * 0.72 + idleX - currP.x) * Math.min(1, dtState * 4.2);
    currP.y += (targetP.y * 0.72 + idleY - currP.y) * Math.min(1, dtState * 4.2);
    uniforms.uParallax.value.copy(currP);

    if (trans) {
      const p = Math.min(1.0, (performance.now() - trans.startMs) / trans.durMs);
      uniforms.uMix.value = p;
      if (trans.onProgress) trans.onProgress(p);
      if (p >= 1.0) {
        const doneCb = trans.onDone;
        setSlotA(currentB);
        uniforms.uMix.value = 0.0;
        trans = null;
        if (doneCb) doneCb();
      }
    }

    if (rawAnim) {
      const p = Math.min(1.0, (performance.now() - rawAnim.startMs) / 480);
      uniforms.uRawScan.value = p;
      if (p >= 1.0) {
        uniforms.uRawScan.value = -1.0;
        rawAnim = null;
      }
    }

    renderer.render(scene, camera);
    if (onFrameCb) onFrameCb({ t, dt, uniforms, currentA, currentB });
  }
  tick();

  return {
    uniforms,
    setSlotA,
    setSlotB,
    setAperture(val, centerX = 0.5, centerY = 0.5) {
      uniforms.uWarpType.value = 1.0;
      uniforms.uPortalCenter.value.set(centerX, centerY);
      uniforms.uMix.value = Math.max(0, Math.min(1, val));
    },
    triggerTransition(nextShot, warpType = 3, durMs = 760, { centerX = 0.5, centerY = 0.5, onProgress, onDone } = {}) {
      if (trans) {
        // Snap previous finish cleanly before starting new warp
        setSlotA(currentB);
        uniforms.uMix.value = 0.0;
      }
      setSlotB(nextShot);
      uniforms.uWarpType.value = warpType;
      uniforms.uPortalCenter.value.set(centerX, centerY);
      uniforms.uMix.value = 0.0;
      trans = { startMs: performance.now(), durMs, onProgress, onDone };
    },
    setRawMode(rawOn) {
      isRawMode = !!rawOn;
      // Ensure raw textures are warmed when toggled
      ALL_R8_SHOTS.forEach(s => getTex(s.raw));
      uniforms.uRawMix.value = isRawMode ? 1.0 : 0.0;
      rawAnim = { startMs: performance.now() };
      return isRawMode;
    },
    getRawMode() { return isRawMode; },
    setCasStrength(v) { uniforms.uCasStrength.value = v; },
    setActive(v) { active = v; if (v) resize(); },
    resize
  };
}
