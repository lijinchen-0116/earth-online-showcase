// Shared real 1:1 16-bit Everest DEM & 1792px Orthophoto loader for MockLife Flagship WebGL sites
import * as THREE from '../vendor/three.module.js';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  });
}

export async function loadEverestAssets(base = './assets_3d') {
  const [hImg, oImg, dImg] = await Promise.all([
    loadImage(`${base}/everest_tex_0.png`),
    loadImage(`${base}/everest_tex_1.webp`),
    loadImage(`${base}/everest_tex_2.webp`),
  ]);

  const N = hImg.width || 240;
  const c = document.createElement('canvas');
  c.width = N; c.height = N;
  const ctx = c.getContext('2d');
  ctx.drawImage(hImg, 0, 0, N, N);
  const data = ctx.getImageData(0, 0, N, N).data;

  // Decode exact 16-bit elevation (4232m .. 8848.86m) -> normalized [0..1]
  const elevNorm = new Float32Array(N * N);
  let peakU = 0.5, peakV = 0.5, peakVal = 0;
  for (let i = 0; i < N * N; i++) {
    const v = (data[i * 4] * 256 + data[i * 4 + 1]) / 65535.0;
    elevNorm[i] = v;
    if (v > peakVal) {
      peakVal = v;
      peakU = (i % N) / (N - 1);
      peakV = Math.floor(i / N) / (N - 1);
    }
  }

  const orthoTex = new THREE.Texture(oImg);
  orthoTex.colorSpace = THREE.SRGBColorSpace;
  orthoTex.wrapS = orthoTex.wrapT = THREE.ClampToEdgeWrapping;
  orthoTex.anisotropy = 8;
  orthoTex.needsUpdate = true;

  const detailTex = new THREE.Texture(dImg);
  detailTex.wrapS = detailTex.wrapT = THREE.RepeatWrapping;
  detailTex.needsUpdate = true;

  return { N, elevNorm, peakU, peakV, orthoTex, detailTex };
}

/**
 * Builds a high-resolution 1:1 Everest terrain BufferGeometry with analytical normals,
 * radial edge feathering (so edges melt invisibly into pure black or alabaster paper),
 * and normalized elevation attribute `aElev` [0..1] + spherical morph targets `aSpherePos`.
 */
export function buildEverestGeometry(assets, opts = {}) {
  const {
    span = 14.0,
    heightScale = 3.15,
    seg = 192,
    featherInner = 0.34,
    featherOuter = 0.495,
    sphereRadius = 3.4,
    sphereRelief = 0.42,
  } = opts;

  const { N, elevNorm } = assets;
  const sample = (u, v) => {
    const fu = Math.max(0, Math.min(N - 1.001, u * (N - 1)));
    const fv = Math.max(0, Math.min(N - 1.001, v * (N - 1)));
    const x0 = Math.floor(fu), y0 = Math.floor(fv);
    const fx = fu - x0, fy = fv - y0;
    const i = y0 * N + x0;
    const a = elevNorm[i] * (1 - fx) + elevNorm[i + 1] * fx;
    const b = elevNorm[i + N] * (1 - fx) + elevNorm[i + N + 1] * fx;
    return a * (1 - fy) + b * fy;
  };
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  const count = (seg + 1) * (seg + 1);
  const positions = new Float32Array(count * 3);
  const spherePos = new Float32Array(count * 3);
  const uvs = new Float32Array(count * 2);
  const aElev = new Float32Array(count);
  const aMask = new Float32Array(count);

  let ptr = 0, uptr = 0, idx = 0;
  for (let iy = 0; iy <= seg; iy++) {
    const v = iy / seg;
    for (let ix = 0; ix <= seg; ix++) {
      const u = ix / seg;
      const x = (u - 0.5) * span;
      const z = (v - 0.5) * span;
      const r = Math.hypot(u - 0.5, v - 0.5);
      const mask = 1.0 - smoothstep(featherInner, featherOuter, r);
      const e = sample(u, v);
      const y = (e - 0.14) * heightScale * mask;

      positions[ptr] = x;
      positions[ptr + 1] = y;
      positions[ptr + 2] = z;

      // Corresponding relief sphere vertex for seamless terrain <-> orbital globe morph!
      const theta = u * Math.PI * 2.0;
      const phi = (0.06 + v * 0.88) * Math.PI;
      const sr = sphereRadius + e * sphereRelief;
      spherePos[ptr] = sr * Math.sin(phi) * Math.cos(theta);
      spherePos[ptr + 1] = sr * Math.cos(phi);
      spherePos[ptr + 2] = sr * Math.sin(phi) * Math.sin(theta);

      uvs[uptr] = u;
      uvs[uptr + 1] = 1.0 - v;
      aElev[idx] = e;
      aMask[idx] = mask;
      ptr += 3; uptr += 2; idx++;
    }
  }

  const indices = [];
  for (let iy = 0; iy < seg; iy++) {
    for (let ix = 0; ix < seg; ix++) {
      const a = iy * (seg + 1) + ix;
      const b = a + 1;
      const c = a + (seg + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSpherePos', new THREE.BufferAttribute(spherePos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute('aElev', new THREE.BufferAttribute(aElev, 1));
  geo.setAttribute('aMask', new THREE.BufferAttribute(aMask, 1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
