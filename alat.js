// Dunia: tema, langit, jalan, bangunan, kendaraan, orang.
'use strict';
const T = THREE, TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const HP = matchMedia('(pointer:coarse)').matches;
// Safari lama belum punya roundRect
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r = 0) { r = Math.min(+r || 0, w / 2, h / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };
// nomor kelompok untuk baris data yang sama persis: U = Uint32Array berisi n baris selebar s
function kelompok(U, n, s) { let m = 16; while (m < n * 2) m *= 2; const H = new Int32Array(m).fill(-1), id = new Uint32Array(n), wk = new Uint32Array(n); let k = 0; for (let i = 0; i < n; i++) { const o = i * s; let h = 2166136261; for (let j = 0; j < s; j++) { h = Math.imul(h ^ U[o + j], 16777619); h ^= h >>> 15; } h &= m - 1; for (; ;) { const q = H[h]; if (q < 0) { H[h] = k; wk[k] = i; id[i] = k++; break; } const w = wk[q] * s; let sama = true; for (let j = 0; j < s; j++) if (U[w + j] !== U[o + j]) { sama = false; break; } if (sama) { id[i] = q; break; } h = h + 1 & m - 1; } } return { id, wk, k }; }

const TEMA = [
  { id: 'glodok', nama: 'Hujan Glodok', ket: 'Hujan malam, lampion, ala film', atas: '#090d1c', tengah: '#232438', bawah: '#6a4634', aTerang: '#6e5a62', aTengah: '#43404f', aGelap: '#1a1c2c', kota: '#33262c', kabut: 0x573c31, kd: 8, kj: 175, matahari: [-.4, .8, -.3], sinar: 0x8fa4d8, kuat: .2, hemi: [0x7382b0, 0x5a3a2c, .85], basah: .52, nyala: 1, hujan: 1, lampion: 1, daun: [0x4b7348, 0x587c42, 0x3f6a50], bunga: [0xd05a7a, 0xc77a4a, 0x9a5fb0], tanah: 0x39383a, gedung: 5, ruko: [6, 0, 4, 4], pohon: 2, mrt: 0, kelopak: 0, awan: .5, warna: { gelap: [.90, .98, 1.10], terang: [1.06, 1.0, .9], mekar: .62, ambang: .62 } },
  { id: 'hujan', nama: 'Habis Hujan', ket: 'Kampung kota, jalan jadi cermin', atas: '#0668c9', tengah: '#22a4ea', bawah: '#bfe9f4', aTerang: '#fff4ee', aTengah: '#f3cfdc', aGelap: '#a3b6ea', kota: '#7fb4d6', kabut: 0xb4dff0, matahari: [-.55, .75, -.35], sinar: 0xfff0d2, kuat: .95, hemi: [0xbfe4ff, 0xc9bfa6, .95], basah: .5, nyala: 0, daun: [0x8fd13c, 0x6fbd3a, 0xa9d94a], bunga: [0xc9a5f0, 0xf4d4f7, 0xff6fae], tanah: 0x7fae4c, gedung: 3, ruko: [3, 6, 2, 0], pohon: 5, mrt: 0, kelopak: 0, awan: 1 },
  { id: 'tabebuya', nama: 'Tabebuya Pagi', ket: 'Menteng waktu bunganya gugur', atas: '#3b8fe0', tengah: '#8accf3', bawah: '#ffe9e2', aTerang: '#fffaf2', aTengah: '#ffd9dc', aGelap: '#b9b3e6', kota: '#a9c3e0', kabut: 0xf6e0e4, matahari: [.6, .55, -.45], sinar: 0xffe6c4, kuat: .92, hemi: [0xe2ecff, 0xf0c8c4, .98], basah: .38, nyala: 0, daun: [0xff9cc4, 0xffb7d2, 0xf97fb0], bunga: [0xff8fbd, 0xffffff, 0xffd0e2], tanah: 0x9cbc62, gedung: 2, ruko: [0, 8, 1, 0], pohon: 8, mrt: 0, kelopak: 1, awan: .7 },
  { id: 'senja', nama: 'Senja Sudirman', ket: 'Gedung kaca, langit jingga', atas: '#3c4fae', tengah: '#e0719f', bawah: '#ffc57a', aTerang: '#ffd9a8', aTengah: '#f58d8f', aGelap: '#7d5fae', kota: '#a8629a', kabut: 0xf0a08c, matahari: [.25, .3, -.9], sinar: 0xffb070, kuat: .85, hemi: [0xb7a0e8, 0xb87a78, .92], basah: .46, nyala: .55, daun: [0x6f9a4a, 0x86a848, 0x5c8a50], bunga: [0xff5f8f, 0xffa06b, 0xe86bd0], tanah: 0x7d8a58, gedung: 7, ruko: [2, 0, 2, 3], pohon: 6, mrt: 1, kelopak: 0, awan: .9 },
  { id: 'malam', nama: 'Malam Blok M', ket: 'Neon, izakaya, dan nasi goreng', atas: '#070d33', tengah: '#1c2a72', bawah: '#7a4c96', aTerang: '#6f78c8', aTengah: '#474f9e', aGelap: '#1f2860', kota: '#1d2358', kabut: 0x3b3170, matahari: [-.4, .7, -.5], sinar: 0x9db4ff, kuat: .42, hemi: [0x6a78d8, 0x7a4a80, .85], basah: .6, nyala: 1, daun: [0x4f8a68, 0x5d9a62, 0x3f7a66], bunga: [0xff5f9f, 0xa070ff, 0xff8fbd], tanah: 0x40506a, gedung: 5, ruko: [5, 0, 3, 5], pohon: 3, mrt: 1, kelopak: 0, awan: .55 }
];

/* ---------- detail bertingkat: benda jauh memakai lebih sedikit segitiga ---------- */
const MUTU = { k: 1, bayang: 16 }; // k: pengali jarak detail; bayang: jarak benda yang masih berbayangan
// indeks ringkas: titik yang berdekatan, sewarna, dan searah dilebur jadi satu; atributnya tetap dipakai bersama
function ringkasGeo(g, sel) { const p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, u = g.attributes.uv, N = p.count, K = new Int32Array(N * 6); for (let i = 0; i < N; i++) { const o = i * 6, x = n.getX(i), y = n.getY(i), z = n.getZ(i), a = Math.abs(x), b = Math.abs(y), d = Math.abs(z); K[o] = Math.round(p.getX(i) / sel); K[o + 1] = Math.round(p.getY(i) / sel); K[o + 2] = Math.round(p.getZ(i) / sel); K[o + 3] = c ? (c.getX(i) * 31 | 0) << 10 | (c.getY(i) * 31 | 0) << 5 | (c.getZ(i) * 31 | 0) : 0; K[o + 4] = a > b && a > d ? (x > 0 ? 0 : 1) : b > d ? (y > 0 ? 2 : 3) : (z > 0 ? 4 : 5); K[o + 5] = u ? Math.round(u.getX(i) * 24) * 1000 + Math.round(u.getY(i) * 24) : 0; }
  const { id, wk } = kelompok(new Uint32Array(K.buffer), N, 6), I = g.index, T0 = I ? I.count : N, H = []; for (let t = 0; t < T0; t += 3) { const a = id[I ? I.getX(t) : t], b = id[I ? I.getX(t + 1) : t + 1], d = id[I ? I.getX(t + 2) : t + 2]; if (a !== b && b !== d && a !== d) H.push(wk[a], wk[b], wk[d]); }
  const q = new T.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(new T.BufferAttribute(N < 65536 ? new Uint16Array(H) : new Uint32Array(H), 1)); if (!g.boundingSphere) g.computeBoundingSphere(); q.boundingSphere = g.boundingSphere; if (!g.boundingBox) g.computeBoundingBox(); q.boundingBox = g.boundingBox; return q; }
const LODS = [], lodCache = new WeakMap(), vL = new T.Vector3();
function pasangLod(m, garis, sel, jarak, bayang = true) { const g = m.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / 3; if (n < 300 && !garis) return; let L = lodCache.get(g); if (!L) { L = [g]; if (n >= 300) for (const s of sel) L.push(ringkasGeo(g, s)); lodCache.set(g, L); } if (!g.boundingSphere) g.computeBoundingSphere(); LODS.push({ m, garis, L, jarak, r: Math.min(g.boundingSphere.radius, 3), c: g.boundingSphere.center, b: bayang && m.castShadow }); }
function segarLod(cam) { const x = cam.position.x, y = cam.position.y, z = cam.position.z, k = MUTU.k; for (const o of LODS) { vL.copy(o.c).applyMatrix4(o.m.matrixWorld); const d = Math.hypot(vL.x - x, vL.y - y, vL.z - z) - o.r, t = d < o.jarak[0] * k ? 0 : d < o.jarak[1] * k ? 1 : 2; if (o.t !== t) { o.t = t; o.m.geometry = o.L[Math.min(t, o.L.length - 1)]; if (o.garis) o.garis.visible = t === 0; } if (o.b) o.m.castShadow = d < MUTU.bayang; } }

/* ---------- langit lukis ---------- */
function lukisLangit(t, W, H) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), R = rng(t.id.length * 977 + t.id.charCodeAt(0)), k = H / 1024;
  const hz = H * .945; // garis cakrawala
  let gr = g.createLinearGradient(0, 0, 0, hz);
  gr.addColorStop(0, t.atas); gr.addColorStop(.35, t.atas); gr.addColorStop(.72, t.tengah); gr.addColorStop(1, t.bawah);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const wrap = (x, r, f) => { f(x); if (x - r < 0) f(x + W); if (x + r > W) f(x - W); };
  if (t.nyala === 1 && !t.hujan) {
    for (let i = 0; i < 900 * k; i++) { g.globalAlpha = .3 + R() * .7; g.fillStyle = '#fff'; const r = (.6 + R() * 1.5) * k; g.fillRect(R() * W, R() * hz * .8, r, r); }
    g.globalAlpha = 1; const mx = W * .8, my = H * .56; gr = g.createRadialGradient(mx, my, 10 * k, mx, my, 170 * k); gr.addColorStop(0, '#fff6d8aa'); gr.addColorStop(1, '#fff6d800'); g.fillStyle = gr; g.fillRect(mx - 200 * k, my - 200 * k, 400 * k, 400 * k);
    g.fillStyle = '#fff3d0'; g.beginPath(); g.arc(mx, my, 42 * k, 0, TAU); g.fill();
  }
  if (t.id === 'senja') { const mx = W * .77, my = hz - 105 * k; gr = g.createRadialGradient(mx, my, 20 * k, mx, my, 480 * k); gr.addColorStop(0, '#fff3c4'); gr.addColorStop(.12, '#ffdf92cc'); gr.addColorStop(1, '#ffb35c00'); g.fillStyle = gr; g.fillRect(mx - 480 * k, my - 480 * k, 960 * k, 960 * k); g.fillStyle = '#fffbe0'; g.beginPath(); g.arc(mx, my, 46 * k, 0, TAU); g.fill(); }
  // serpihan awan tinggi
  g.fillStyle = t.aTerang;
  for (let j = 0; j < 26; j++) { const cx = R() * W, cy = hz * (.18 + R() * .42), n = 5 + R() * 9; for (let i = 0; i < n; i++) { g.globalAlpha = .35 + R() * .35; const x = cx + (R() - .5) * 260 * k, y = cy + (R() - .5) * 60 * k, r = (8 + R() * 26) * k; wrap(x, r * 2, x => { g.beginPath(); g.ellipse(x, y, r * 1.5, r * .32, -.12, 0, TAU); g.fill(); }); } }
  g.globalAlpha = 1;
  // sapuan awan: warna tergantung posisi dalam awan, tepi lembut, tanpa garis luar
  const campur = (a, b, u) => '#' + new T.Color(a).lerp(new T.Color(b), clamp(u, 0, 1)).getHexString();
  const warnaAwan = u => u < .5 ? campur(t.aGelap, t.aTengah, u * 2) : campur(t.aTengah, t.aTerang, u * 2 - 1);
  const puff = (x, y, r, u) => wrap(x, r * 1.3, x => {
    const w = warnaAwan(u), q = g.createRadialGradient(x, y, r * .35, x, y, r); q.addColorStop(0, w); q.addColorStop(.62, w + 'e0'); q.addColorStop(1, w + '00');
    g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  });
  const cumulus = (cx, lebar, tinggi) => {
    const list = []; // gumpalan besar
    for (let i = 0; i < 7; i++) { const ox = (R() - .5) * lebar, th = tinggi * (.3 + R() * .7) * (1 - Math.abs(ox) / lebar * .8), w = lebar * (.12 + R() * .1); for (let v = 0; v < 1; v += .11) { const r = w * (1.15 - v * .55) * (.8 + R() * .4); list.push([cx + ox + (R() - .5) * w * .9, hz - 10 * k - v * th, r, v]); } }
    list.sort((a, b) => a[1] - b[1]);
    for (const [x, y, r, v] of list) {
      puff(x, y, r * 1.1, .12 + v * .3);
      const n = 26; for (let i = 0; i < n; i++) { const a = R() * TAU, d = Math.sqrt(R()) * r * .95, dx = Math.cos(a) * d, dy = Math.sin(a) * d, L = (-dx * .5 - dy * .85) / r; puff(x + dx, y + dy, r * (.16 + R() * .2), .42 + L * .62 + v * .16 + (R() - .5) * .16); }
      for (let i = 0; i < 12; i++) { const a = -Math.PI * (.12 + R() * .95), rr = r * (.08 + R() * .1); puff(x + Math.cos(a) * r * .98, y + Math.sin(a) * r * .98, rr, .82 + R() * .3); }
    }
  };
  const nA = Math.round(13 * t.awan + 2);
  for (let i = 0; i < nA; i++) cumulus((i + R() * .7) / nA * W, (300 + R() * 330) * k, (150 + R() * 210) * k);
  for (const [u, w, h] of [[.655, 420, 520], [.85, 400, 460], [.74, 330, 230]]) cumulus(u * W, w * k, h * k * (.55 + t.awan * .45));
  // kabut cakrawala
  gr = g.createLinearGradient(0, hz - 210 * k, 0, hz); gr.addColorStop(0, t.bawah + '00'); gr.addColorStop(1, t.bawah + 'ee'); g.fillStyle = gr; g.fillRect(0, hz - 210 * k, W, H);
  // siluet kota berlapis
  for (let l = 0; l < 3; l++) {
    g.globalAlpha = .3 + l * .22; g.fillStyle = t.kota; let x = 0;
    while (x < W) { const w = (12 + R() * 34) * k, h = (18 + Math.pow(R(), 2.2) * (150 - l * 30)) * k; g.fillRect(x, hz - h, w, h + 90 * k); if (R() < .3) g.fillRect(x + w * .45, hz - h - 16 * k, 2 * k, 16 * k); if (t.nyala > .3) { g.save(); g.globalAlpha = .75; g.fillStyle = '#ffd98a'; for (let i = 0; i < h * w / (90 * k * k); i++) g.fillRect(x + 2 + R() * (w - 5), hz - h + 4 + R() * h, 1.8 * k, 1.8 * k); g.restore(); } x += w * (.7 + R() * .8); }
  }
  // monumen nasional di kejauhan
  g.globalAlpha = .92; g.fillStyle = t.kota; const m = W * .715, my = hz;
  g.beginPath(); g.moveTo(m - 40 * k, my - 34 * k); g.quadraticCurveTo(m - 12 * k, my - 30 * k, m - 8 * k, my - 42 * k); g.lineTo(m - 3.5 * k, my - 176 * k); g.lineTo(m + 3.5 * k, my - 176 * k); g.lineTo(m + 8 * k, my - 42 * k); g.quadraticCurveTo(m + 12 * k, my - 30 * k, m + 40 * k, my - 34 * k); g.lineTo(m + 20 * k, my); g.lineTo(m - 20 * k, my); g.fill();
  g.fillRect(m - 9 * k, my - 181 * k, 18 * k, 5 * k); g.fillStyle = '#ffd25e'; g.beginPath(); g.moveTo(m - 6 * k, my - 181 * k); g.quadraticCurveTo(m - 7 * k, my - 194 * k, m + 1 * k, my - 205 * k); g.quadraticCurveTo(m + 8 * k, my - 192 * k, m + 6 * k, my - 181 * k); g.fill();
  g.globalAlpha = 1; return c;
}

/* ---------- derau: dipakai shader dan logika genangan ---------- */
const NZ = 256, nzData = new Uint8Array(NZ * NZ * 4);
{
  const R = rng(42), oct = (p, seed) => { const a = Float32Array.from({ length: p * p }, R); return (x, y) => { const fx = x / NZ * p, fy = y / NZ * p, ix = fx | 0, iy = fy | 0; let u = fx - ix, v = fy - iy; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const q = (i, j) => a[(j % p) * p + i % p]; return lerp(lerp(q(ix, iy), q(ix + 1, iy), u), lerp(q(ix, iy + 1), q(ix + 1, iy + 1), u), v); }; };
  const A = [6, 12, 24, 48].map(p => oct(p)), B = [20, 40, 80, 160].map(p => oct(p)); const w = [.5, .27, .15, .08];
  for (let y = 0; y < NZ; y++) for (let x = 0; x < NZ; x++) { let a = 0, b = 0; for (let i = 0; i < 4; i++) { a += A[i](x, y) * w[i]; b += B[i](x, y) * w[i]; } const o = (y * NZ + x) * 4; nzData[o] = clamp((a - .22) * 1.8, 0, 1) * 255; nzData[o + 1] = clamp((b - .2) * 1.7, 0, 1) * 255; nzData[o + 2] = R() * 255; nzData[o + 3] = 255; }
}
const nzTex = new T.DataTexture(nzData, NZ, NZ); nzTex.wrapS = nzTex.wrapT = T.RepeatWrapping; nzTex.magFilter = T.LinearFilter; nzTex.minFilter = T.LinearMipmapLinearFilter; nzTex.generateMipmaps = true; nzTex.anisotropy = 8; nzTex.needsUpdate = true;
const genangan = (x, z) => { const m = v => ((v % NZ) + NZ) % NZ | 0; return nzData[(m(z / 64 * NZ) * NZ + m(x / 64 * NZ)) * 4] / 255 > 1 - U.uBasah.value + .03; };

/* ---------- material ---------- */
const U = { uNyala: { value: 0 }, uBasah: { value: .5 }, uNz: { value: nzTex }, uRef: { value: null }, uRes: { value: new T.Vector2(1, 1) }, uT: { value: 0 }, uHujan: { value: 0 }, uKotor: { value: .4 }, uSt: { value: new T.Vector4() }, uStir: { value: 0 }, uKedip: { value: 0 }, uTanah: { value: new T.Color() }, uLangit: { value: new T.Color() } };
let noT = 0; function tambal(m, f) { const id = 'narik' + noT++; m.onBeforeCompile = s => { Object.assign(s.uniforms, U); f(s); }; m.customProgramCacheKey = () => id; return m; } // kunci unik supaya shader tidak tertukar
const sis = (s, k, a, b) => { s[k] = s[k].replace(a, b); };
// PBR: noda, lelehan air, dan tekstur kasar dihitung di shader dari posisi lokal objek
const KEND_A = '#include <common>\nattribute vec4 rd;attribute float op;varying vec4 vSt;uniform float uStir;\n#ifdef USE_INSTANCING\nattribute vec4 aSt;attribute float aMk;\n#else\nuniform vec4 uSt;\n#endif\nvec4 stK(){\n#ifdef USE_INSTANCING\nreturn aSt;\n#else\nreturn uSt;\n#endif\n}\nvec3 pr(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);}\nvec3 bl(vec3 v){\n#ifndef USE_INSTANCING\nif(rd.x>1.5){float c=cos(uStir),s=sin(uStir);v=vec3(v.x*c+v.z*s,v.y,-v.x*s+v.z*c);}\n#endif\nreturn v;}';
const KEND_N = 'if(rd.x>.5)objectNormal=bl(pr(objectNormal,-stK().z));';
const KEND_V = `vSt=stK();if(rd.x>.5){transformed=bl(pr(transformed-rd.yzw,-vSt.z))+rd.yzw;}else transformed.y+=transformed.z*vSt.y*.03;
#ifdef USE_INSTANCING
if(op>.5&&mod(floor(aMk/pow(2.,op-1.)+.01),2.)<.5)transformed*=0.;
#endif`;
const KEND_C = `vColor=color;
#ifdef USE_INSTANCING_COLOR
if(glow<-2.5&&glow>-3.5)vColor*=instanceColor;if(glow<-3.5){float h=fract(dot(instanceColor,vec3(7.3,3.7,5.1))+aMk*.29);vColor=.34+.3*cos(6.283*(h+vec3(0.,.33,.6)));}
#endif`;
const KEND_E = `if(vG>4.5){float n=vG<5.5?.75*uNyala+2.2*vSt.x:(vG<6.5?step(vSt.w,-.5):step(.5,vSt.w))*uKedip*2.6;totalEmissiveRadiance+=diffuseColor.rgb*n;}else totalEmissiveRadiance+=diffuseColor.rgb*max(vG,0.)*max(uNyala,.12)*1.1;`;
function pbr(kotor, opsi, kend) {
  return tambal(new T.MeshStandardMaterial({ vertexColors: true, ...opsi }), s => {
    sis(s, 'vertexShader', '#include <common>', '#include <common>\nattribute float glow;varying float vG,vAcak;varying vec3 vO,vNo;'); sis(s, 'vertexShader', '#include <begin_vertex>', `#include <begin_vertex>
vG=glow;vO=position;vNo=normal;vAcak=0.;
#ifdef USE_INSTANCING
vAcak=${kend ? 'fract(aMk*.37+dot(instanceColor,vec3(3.1,5.7,9.3)))' : 'fract(instanceMatrix[3].x*.173+instanceMatrix[3].z*.097)'};
#endif
${kend ? KEND_V : ''}`);
    if (kend) { sis(s, 'vertexShader', '#include <common>', KEND_A); sis(s, 'vertexShader', '#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + KEND_N); sis(s, 'vertexShader', '#include <color_vertex>', KEND_C); sis(s, 'fragmentShader', '#include <common>', '#include <common>\nvarying vec4 vSt;uniform float uKedip;'); }
    sis(s, 'fragmentShader', '#include <common>', '#include <common>\nvarying float vG,vAcak;varying vec3 vO,vNo;uniform float uNyala,uHujan,uKotor;uniform sampler2D uNz;');
    sis(s, 'fragmentShader', '#include <color_fragment>', `#include <color_fragment>
  vec3 an=abs(vNo);vec2 uvd=an.y>.6?vO.xz:(an.x>an.z?vO.zy:vO.xy);uvd+=vAcak*37.;
  float hal=texture2D(uNz,uvd/2.6).g,ksr=texture2D(uNz,uvd/9.).r,leleh=texture2D(uNz,vec2(uvd.x/3.,uvd.y/42.)).g;
  float noda=smoothstep(.45,.8,leleh)*(1.-step(.6,an.y));float KT=uKotor*${kotor.toFixed(2)}*(1.-clamp(vG,0.,1.))*(vG<-.5&&vG>-2.5?.15:1.);
  diffuseColor.rgb*=1.-KT*(.34*noda+.30*smoothstep(.62,.25,ksr)+.22*(hal-.5));
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.58,.52),KT*.55*smoothstep(1.1,.0,vO.y)*step(.0,vO.y));
  ${kend ? KEND_E : 'totalEmissiveRadiance+=diffuseColor.rgb*vG*uNyala*.92;'}`);
    if (kend) sis(s, 'fragmentShader', '#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nif(vG<-.5&&vG>-1.5){roughnessFactor=.06;metalnessFactor=.72;}else if(vG<-1.5&&vG>-2.5){roughnessFactor=.16;metalnessFactor=.92;}else if(vG<-2.5&&vG>-3.5){roughnessFactor=clamp(.2+.25*KT*ksr-uHujan*.08,.08,1.);metalnessFactor=.22;}else if(vG<-3.5||vG==0.)roughnessFactor=max(roughnessFactor,.55-uHujan*.2);');
    sis(s, 'fragmentShader', '#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*(.8+.45*hal)-uHujan*.32*(.4+ksr),.09,1.);');
    sis(s, 'fragmentShader', '#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  {vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);float am=${(kotor > .5 ? .035 : .003).toFixed(3)}/(1.+length(sp)*.12);vec3 gd=sign(dt)*(dFdx(hal)*r1+dFdy(hal)*r2);normal=normalize(abs(dt)*normal-gd*am);}`);
  });
}
const mVC = pbr(1, { roughness: .86, metalness: 0, envMapIntensity: .28 }), mKilap = pbr(.32, { roughness: .36, metalness: .12, envMapIntensity: 1 }, true);
function cvs(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
const daunTex = new T.CanvasTexture(cvs(256, 256, g => { const R = rng(7); for (let i = 0; i < 130; i++) { const a = R() * TAU, d = Math.sqrt(R()) * 100, v = 175 + R() * 80 | 0; g.save(); g.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); g.rotate(R() * TAU); g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.ellipse(0, 0, 16, 8.5, 0, 0, TAU); g.fill(); g.restore(); } }));
const mDaun = new T.MeshLambertMaterial({ map: daunTex, alphaTest: .5, vertexColors: true, side: T.DoubleSide });
mDaun.onBeforeCompile = s => { sis(s, 'fragmentShader', '#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;'); };
const mGlow = new T.MeshBasicMaterial({ map: new T.CanvasTexture(cvs(128, 128, g => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, '#fff'); q.addColorStop(.25, '#999'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); })), blending: T.AdditiveBlending, depthWrite: false, transparent: true, fog: false });

const mJalan = tambal(new T.MeshStandardMaterial({ color: 0xffffff, roughness: .8, envMapIntensity: 0 }), s => {
  sis(s, 'vertexShader', '#include <common>', '#include <common>\nattribute vec2 aD;varying vec2 vD;varying vec3 vP;'); sis(s, 'vertexShader', '#include <begin_vertex>', '#include <begin_vertex>\nvD=aD;vP=(modelMatrix*vec4(position,1.)).xyz;');
  sis(s, 'fragmentShader', '#include <common>', '#include <common>\nvarying vec2 vD;varying vec3 vP;uniform sampler2D uNz,uRef;uniform vec2 uRes;uniform float uBasah,uT,uHujan;\nvec2 riak(vec2 p){vec2 o=vec2(0.);for(int k=0;k<2;k++){vec2 q=p*(k==0?2.1:3.3)+float(k)*17.3;vec2 id=floor(q);vec2 f=fract(q)-.5;vec3 h=fract(sin(vec3(dot(id,vec2(127.1,311.7)),dot(id,vec2(269.5,183.3)),dot(id,vec2(419.2,371.9))))*43758.5);f-=(h.xy-.5)*.5;float t=fract(uT*1.3+h.z),d=length(f);o+=normalize(f+1e-4)*sin((d-t*.42)*46.)*smoothstep(.09,.0,abs(d-t*.42))*(1.-t);}return o;}');
  sis(s, 'fragmentShader', '#include <map_fragment>', `
  float ad=abs(vD.x),aus=texture2D(uNz,vP.xz/11.).g,besar=texture2D(uNz,vP.xz/64.).r,butir=texture2D(uNz,vP.xz/2.3).b;
  vec3 asp=mix(vec3(.40,.40,.44),vec3(.57,.56,.57),aus)*(.88+.2*butir);
  asp*=1.-.16*smoothstep(.5,.0,abs(fract(ad/3.5)-.5)*2.-.25);
  float retak=1.-smoothstep(.0,.018,abs(texture2D(uNz,vP.xz/23.).g-.5));asp*=1.-.42*retak*step(.52,texture2D(uNz,vP.xz/37.).r);
  float px=fwidth(vD.x)+.01,cat=0.;
  cat=max(cat,smoothstep(.09+px,.09,abs(ad-6.55)));
  float putus=smoothstep(.02,.06,.42-fract(vD.y/8.));cat=max(cat,smoothstep(.08+px,.08,abs(ad-3.5))*putus);
  float zb=step(200.,mod(vD.y,240.))*step(mod(vD.y,240.),204.)*step(fract(vD.x+.25),.5)*step(ad,6.3);
  cat=max(cat,zb);cat*=.72+.28*smoothstep(.25,.5,aus);
  asp=mix(asp,vec3(.96,.95,.92),cat);
  float tg=smoothstep(.07+px,.07,abs(ad-.17))*(1.-step(200.,mod(vD.y,240.))*step(mod(vD.y,240.),204.));asp=mix(asp,vec3(1.,.72,.12),tg*.95);
  float gen=smoothstep(0.,.05,besar-(1.-uBasah));float tepi=smoothstep(-.09,.0,besar-(1.-uBasah));
  asp*=1.-.3*tepi;diffuseColor.rgb=asp;vec2 rk2=uHujan>.0?riak(vP.xz)*uHujan/(1.+.05*length(vViewPosition)):vec2(0.);`);
  sis(s, 'fragmentShader', '#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(.92,.42,min(1.,uBasah*.9+uHujan*.4))*(.85+.3*butir),.07,gen);');
  sis(s, 'fragmentShader', '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{float e=.05;float h0=texture2D(uNz,vP.xz/3.1).g,hx=texture2D(uNz,(vP.xz+vec2(e,0.))/3.1).g,hz=texture2D(uNz,(vP.xz+vec2(0.,e))/3.1).g;vec2 bg=vec2(h0-hx,h0-hz)*(1.-gen)*1.6/(1.+.06*length(vViewPosition))+rk2*.22;normal=normalize(normal+(viewMatrix*vec4(bg.x,0.,bg.y,0.)).xyz);}');
  sis(s, 'fragmentShader', '#include <fog_fragment>', `
  vec3 V=normalize(cameraPosition-vP);float fr=pow(1.-max(V.y,0.),3.);
  vec2 ru=gl_FragCoord.xy/uRes;ru.x=1.-ru.x;vec2 rp=vec2(texture2D(uNz,vP.xz/26.+uT*.012).g,texture2D(uNz,vP.zx/26.-uT*.012).g)-.5;
  vec3 rf=texture2D(uRef,ru+rp*vec2(.012,.035)+rk2*.018).rgb;
  vec3 rk=vec3(0.);for(int k=0;k<6;k++){float o=(float(k)-2.+butir)*.026;rk+=texture2D(uRef,ru+vec2((aus-.5)*.03+(butir-.5)*.012,o)).rgb;}rk/=6.;
  float lb=min(1.,uBasah*.75+uHujan*.45);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,rk,(.10+.62*fr)*lb*(.7+.5*aus));
  gl_FragColor.rgb=mix(gl_FragColor.rgb,rf*vec3(.93,.97,1.),gen*(.42+.52*fr));
  #include <fog_fragment>`);
});
const mSisi = tambal(new T.MeshStandardMaterial({ color: 0xffffff, roughness: .85, envMapIntensity: .2 }), s => {
  sis(s, 'vertexShader', '#include <common>', '#include <common>\nattribute vec2 aD;varying vec2 vD;varying vec3 vP;'); sis(s, 'vertexShader', '#include <begin_vertex>', '#include <begin_vertex>\nvD=aD;vP=position;');
  sis(s, 'fragmentShader', '#include <common>', '#include <common>\nvarying vec2 vD;varying vec3 vP;uniform sampler2D uNz;uniform vec3 uTanah;uniform float uHujan;');
  sis(s, 'fragmentShader', '#include <map_fragment>', `
  float ad=abs(vD.x),n=texture2D(uNz,vP.xz/9.).g;vec3 c;
  if(ad<7.32)c=mix(vec3(.16,.17,.2),vec3(.97,.96,.92),step(.5,fract(vD.y/2.4)));
  else if(ad<11.2){vec2 q=vec2(vD.x,vD.y)/.6;float r=floor(q.y);q.x+=mod(r,2.)*.5;vec2 f=fract(q);float id=fract(sin(dot(floor(q),vec2(12.9,78.2)))*437.5);float far=clamp(fwidth(q.y)*1.5,0.,1.);
   c=mix(vec3(.74,.70,.68),vec3(.86,.80,.76),mix(id,.5,far));c*=1.-.22*(1.-far)*(step(f.x,.06)+step(f.y,.06));if(abs(ad-8.9)<.2)c=vec3(.98,.78,.22);}
  else c=mix(uTanah*.72,uTanah*1.2,n);
  diffuseColor.rgb=c*(.78+.34*n)*(1.-.28*uHujan);`);
  sis(s, 'fragmentShader', '#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.88,.3+.35*n,uHujan);');
});
const mGedung = tambal(new T.MeshStandardMaterial({ color: 0xffffff, roughness: .4, metalness: .1, envMapIntensity: .2 }), s => {
  sis(s, 'vertexShader', '#include <common>', '#include <common>\nvarying vec3 vL,vNn;varying float vI;'); sis(s, 'vertexShader', '#include <begin_vertex>', '#include <begin_vertex>\nvec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=position*sc;vNn=normal;vI=fract(instanceMatrix[3].x*.137+sc.y*.31);');
  sis(s, 'fragmentShader', '#include <common>', '#include <common>\nvarying vec3 vL,vNn;varying float vI;uniform float uNyala;uniform vec3 uLangit;');
  sis(s, 'fragmentShader', '#include <color_fragment>', `#include <color_fragment>
  if(abs(vNn.y)<.5){vec2 q=vec2(abs(vNn.x)>.5?vL.z:vL.x,vL.y)/vec2(vI>.5?2.2:3.4,3.4);vec2 f=fract(q),id=floor(q);float h=fract(sin(dot(id,vec2(41.3,17.9))+vI*50.)*4375.5);
  float w=step(.1,f.x)*step(vI>.5?.12:.3,f.y);float jauh=clamp(fwidth(q.y)*1.2,0.,1.);w=mix(w,.75,jauh);
  vec3 kaca=mix(uLangit*.55,uLangit*1.05,clamp(vL.y/90.+.25*h,0.,1.));diffuseColor.rgb=mix(diffuseColor.rgb,kaca,w*.86);
  float ny=step(1.-.45*uNyala,mix(h,.75,0.))*w;totalEmissiveRadiance+=ny*uNyala*mix(vec3(1.,.66,.32),vec3(.7,.84,1.),step(.8,fract(h*7.)))*.6;diffuseColor.rgb*=1.-ny*.6;}`);
});

// cahaya volumetrik: kerucut aditif, lembut di tepi, berdebu oleh derau
const mSorot = (warna, kuat, turun) => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { uNz: U.uNz, uT: U.uT, w: { value: new T.Color(warna) }, k: { value: kuat } }, vertexShader: `varying vec3 vN,vV,vW;varying float vH;void main(){vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
p=modelMatrix*p;vW=p.xyz;vN=normalize(mat3(modelMatrix)*n);vV=cameraPosition-p.xyz;vH=uv.y;gl_Position=projectionMatrix*viewMatrix*p;}`, fragmentShader: `varying vec3 vN,vV,vW;varying float vH;uniform sampler2D uNz;uniform float uT,k;uniform vec3 w;void main(){float d=length(vV);float f=pow(abs(dot(normalize(vN),vV/d)),${turun.toFixed(1)});float n=texture2D(uNz,vec2(vW.x+vW.z,vW.y*.6)/14.+vec2(uT*.01,uT*.05)).r;float a=f*pow(vH,1.6)*(.45+.9*n)*smoothstep(1.,6.,d)*exp(-d*.011);gl_FragColor=vec4(w*a*k,1.);}` });

/* ---------- pembangun geometri gabungan ---------- */
const col = c => new T.Color(c);
class G {
  constructor() { this.p = []; this.n = []; this.c = []; this.g = []; this.r = []; this.o = []; this.rdv = [0, 0, 0, 0]; this.opv = 0; }
  add(geo, warna, m, glow = 0) { const q = geo.index ? geo.toNonIndexed() : geo.clone(); if (m) q.applyMatrix4(m); const P = q.attributes.position, N = q.attributes.normal, c = col(warna); glow = glow || this.peta && this.peta[warna] || 0; for (let i = 0; i < P.count; i++) { this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(c.r, c.g, c.b); this.g.push(glow); if (this.peta) { this.r.push(...this.rdv); this.o.push(this.opv); } } return this; }
  box(w, h, d, warna, x, y, z, glow = 0, rx = 0, ry = 0, rz = 0) { return this.add(new T.BoxGeometry(w, h, d), warna, mat(x, y, z, rx, ry, rz), glow); }
  cyl(r1, r2, h, warna, x, y, z, rx = 0, ry = 0, rz = 0, seg = 10, glow = 0) { return this.add(new T.CylinderGeometry(r1, r2, h, seg), warna, mat(x, y, z, rx, ry, rz), glow); }
  bola(r, warna, x, y, z, sx = 1, sy = 1, sz = 1, glow = 0) { return this.add(DT < .6 ? new T.SphereGeometry(r, 6, 5) : r < .07 || DT < 1 ? new T.SphereGeometry(r, 9, 6) : new T.SphereGeometry(r, 16, 12), warna, mat(x, y, z, 0, 0, 0, sx, sy, sz), glow); }
  tulang(a, b, r, warna, r2 = r) { if (DT < .6 && r < .03) return this; const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length(), seg = DT < .6 ? 5 : r < .03 ? 6 : r < .06 || DT < 1 ? 8 : 12; const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); this.add(new T.CylinderGeometry(r2, r, L, seg, 1, r >= .045), warna, new T.Matrix4().compose(A.clone().add(B).multiplyScalar(.5), q, new T.Vector3(1, 1, 1))); if (r >= .045) { this.bola(r, warna, ...a); this.bola(r2, warna, ...b); } return this; }
  // profil samping (z ke depan negatif, y) diekstrusi selebar w
  prof(pts, w, warna, bevel = .06, glow = 0, x = 0) { const s = new T.Shape(pts.map(([z, y]) => new T.Vector2(z, y))); const e = new T.ExtrudeGeometry(s, { depth: w - bevel * 2, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, steps: 1 }); e.translate(0, 0, -(w - bevel * 2) / 2); e.rotateY(-Math.PI / 2); e.scale(-1, 1, 1); e.translate(x, 0, 0); const P = e.index ? e.toNonIndexed() : e, a = P.attributes.position.array; for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) { const t = a[i + 3 + k]; a[i + 3 + k] = a[i + 6 + k]; a[i + 6 + k] = t; } P.computeVertexNormals(); return this.add(P, warna, null, glow); }
  jadi() { const b = new T.BufferGeometry(); if (!this.peta) { // titik yang sama dipakai bersama: memori jauh lebih kecil, bentuk tetap
      const n = this.p.length / 3, F = new Float32Array(n * 10); for (let i = 0; i < n; i++) { const o = i * 10, q = i * 3; for (let j = 0; j < 3; j++) { F[o + j] = this.p[q + j]; F[o + 3 + j] = Math.round(this.n[q + j] * 4096) / 4096; F[o + 6 + j] = this.c[q + j]; } F[o + 9] = this.g[i]; } this.p = this.n = this.c = this.g = this.r = this.o = null;
      for (let i = 0; i < F.length; i++) if (F[i] === 0) F[i] = 0; const { id, wk, k } = kelompok(new Uint32Array(F.buffer), n, 10), A = [3, 3, 3, 1].map(s => new Float32Array(k * s)); for (let i = 0; i < k; i++) { const o = wk[i] * 10; for (let j = 0; j < 3; j++) { A[0][i * 3 + j] = F[o + j]; A[1][i * 3 + j] = F[o + 3 + j]; A[2][i * 3 + j] = F[o + 6 + j]; } A[3][i] = F[o + 9]; }
      ['position', 'normal', 'color', 'glow'].forEach((nm, i) => b.setAttribute(nm, new T.BufferAttribute(A[i], i < 3 ? 3 : 1))); b.setIndex(new T.BufferAttribute(k < 65536 ? new Uint16Array(id) : id, 1)); return b; } b.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); b.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); b.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); b.setAttribute('glow', new T.Float32BufferAttribute(this.g, 1)); if (this.peta) { b.setAttribute('rd', new T.Float32BufferAttribute(this.r, 4)); b.setAttribute('op', new T.Float32BufferAttribute(this.o, 1)); } return b; }
}
function mat(x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) { return new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz)); }

/* ---------- bangunan: muka menghadap +x, lebar sepanjang z ---------- */
const KACA = '#5f93b8', LAMPU = '#ffdf9a';
function jendela(g, x, y, z, w, h) { g.box(.08, h + .2, w + .2, '#f5f0e6', x, y, z); g.box(.1, h, w, LAMPU2(), x + .03, y, z, .9); g.box(.12, h, .06, '#f5f0e6', x + .04, y, z); g.box(.2, .08, w + .35, '#d9cfc0', x + .06, y - h / 2 - .1, z); }
let jw = 0; const LAMPU2 = () => ['#7fb0cc', '#8dbbd2', '#a9c4c0', '#78a3c4'][jw++ % 4];
function ac(g, x, y, z) { g.box(.35, .55, .8, '#eeeae0', x + .2, y, z); g.cyl(.2, .2, .03, '#9aa0a4', x + .39, y, z - .12, 0, 0, Math.PI / 2, 12); g.tulang([x + .1, y - .2, z + .4], [x + .08, y - 2.4, z + .42], .025, '#d8d2c4'); }
function toren(g, x, y, z) { for (const a of [-.4, .4]) for (const b of [-.4, .4]) g.box(.08, 1.1, .08, '#7a7f86', x + a, y + .55, z + b); g.cyl(.62, .62, 1.3, '#ff8a2b', x, y + 1.75, z, 0, 0, 0, 14); g.cyl(.2, .62, .3, '#ff9a45', x, y + 2.55, z, 0, 0, 0, 14); }
function rolling(g, x, z, w, h, c) { g.box(.1, h, w, c, x, h / 2 + .15, z); for (let y = .4; y < h; y += .28) g.box(.13, .04, w, '#84959a', x, y, z); }
function geoRukoA() { const g = new G(); g.box(9, 10, 6, '#ffffff', -4.5, 5, 0); g.box(.3, .35, 6.05, '#cfc6b8', .05, 3.7, 0); g.box(.3, .35, 6.05, '#cfc6b8', .05, 6.9, 0); g.box(9.2, .5, 6.1, '#ded6c8', -4.5, 10.2, 0);
  g.box(.1, 2.8, 2.5, '#6b8fa8', .03, 1.55, -1.45, .9); rolling(g, .04, 1.45, 2.5, 2.8, '#9fb0b4'); g.box(1.5, .1, 5.7, '#e2553f', .75, 3.25, 0, 0, 0, 0, -.22); for (let i = 0; i < 6; i++) g.box(1.51, .11, .48, '#fff6e6', .75, 3.253, -2.6 + i * .98, 0, 0, 0, -.22);
  for (const y of [5.3, 8.5]) for (const z of [-1.5, 1.5]) jendela(g, .02, y, z, 1.7, 1.5); ac(g, 0, 7.4, 0); ac(g, 0, 4.3, 2.4); for (let i = 0; i < 9; i++) g.box(.05, .8, .05, '#48606c', .75, 7.35, -2.6 + i * .32); g.box(.06, .06, 2.7, '#48606c', .75, 7.75, -1.35); g.box(.8, .1, 2.8, '#d8cfc2', .4, 6.95, -1.35);
  g.box(.5, .35, 1.2, '#7a4d38', .5, .4, -1.4); toren(g, -3, 10.4, 1.4); return g.jadi(); }
function atap(g, w, d, y, t, warna, cx) { // pelana, bubungan sejajar jalan
  const L = Math.hypot(w / 2, t), a = Math.atan2(t, w / 2); for (const s of [-1, 1]) { g.box(L + .5, .16, d + .7, warna, cx + s * w / 4, y + t / 2, 0, 0, 0, 0, -s * a); for (let i = 0; i < 9; i++) g.box(L + .5, .07, .12, '#a5462c', cx + s * w / 4, y + t / 2 + .1, -d / 2 + i * d / 8, 0, 0, 0, -s * a); } g.box(.3, .25, d + .7, '#8f3c28', cx, y + t + .1, 0); }
function geoRumah() { const g = new G(); g.box(7, 6, 5.4, '#ffffff', -5, 3, 0); atap(g, 8.4, 5.6, 6, 2, '#d2623c', -5); g.box(2.2, .14, 5.5, '#c9573a', -.6, 3.35, 0, 0, 0, 0, -.3); for (const z of [-2.5, 2.5]) g.box(.16, 3.1, .16, '#f3ead8', .2, 1.55, z);
  g.box(.1, 2.2, 1.1, '#7a4d32', -1.47, 1.2, -1.2); jendela(g, -1.48, 1.7, 1.1, 1.8, 1.3); jendela(g, -1.48, 4.7, -1.2, 1.6, 1.2); jendela(g, -1.48, 4.7, 1.2, 1.6, 1.2); ac(g, -1.5, 3.6, 2.2);
  for (let i = 0; i < 14; i++) if (i < 5 || i > 8) g.box(.05, 1.2, .05, '#2f5a52', .55, .75, -2.6 + i * .4); g.box(.25, .5, 1.9, '#d8c9b2', .55, .25, -1.7); g.box(.25, .5, 1.9, '#d8c9b2', .55, .25, 1.75); for (const z of [-2.2, -1.5, 1.6, 2.2]) { g.cyl(.2, .15, .35, '#c4643c', .95, .3, z); g.bola(.3, '#5fae3c', .95, .75, z, 1, 1.2, 1); }
  toren(g, -7.5, 5.9, 1.5); return g.jadi(); }
function geoToko() { const g = new G(); g.box(9, 4.6, 6, '#ffffff', -4.5, 2.3, 0); g.box(.12, 2.7, 5.4, '#d8f1f5', .05, 1.6, 0, 1); for (let i = 0; i < 5; i++) g.box(.16, 2.7, .07, '#f7f7f2', .07, 1.6, -2.7 + i * 1.35); for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) g.box(.14, .3, .95, ['#ff7a4d', '#ffd257', '#59b7d8', '#79c257'][(i + k) % 4], .06, .7 + k * .55, -2 + i * 1.35, .8);
  g.box(1.2, .18, 6, '#f7f4ea', .6, 3.2, 0); g.box(1.22, .1, 6, '#ff7a35', .61, 3.05, 0, .6); g.box(9.2, .3, 6.1, '#cfd4d2', -4.5, 4.7, 0); g.box(.8, 1.9, 1.05, '#e8463c', .7, 1.05, 2.3); g.box(.1, 1.1, .85, '#dff4ff', 1.08, 1.35, 2.3, 1); ac(g, 0, 4.1, -2.3); return g.jadi(); }
function geoTinggi() { const g = new G(); g.box(10, 19, 6, '#ffffff', -5, 9.5, 0); g.box(10.2, .6, 6.1, '#c9c4bc', -5, 19.2, 0); g.box(.12, 2.8, 5.2, '#ffe2b0', .05, 1.6, 0, 1); g.box(1.3, .16, 5.8, '#343c56', .65, 3.3, 0); for (let i = 0; i < 5; i++) { g.cyl(.2, .2, .42, '#ff5638', 1.05, 2.85, -2.2 + i * 1.1, 0, 0, 0, 10, 1); }
  for (let f = 0; f < 5; f++) { const y = 5.3 + f * 2.9; for (const z of [-1.8, 0, 1.8]) jendela(g, .02, y, z, 1.35, 1.5); g.box(.22, .22, 6.04, '#bdb6ac', .05, y - 1.25, 0); if (f % 2) ac(g, 0, y - .75, .9); }
  for (let i = 0; i < 14; i++) g.box(.8, .05, 1, '#5b6476', .45, 4.2 + i, -2.75 - .2 * (i % 2)); g.box(.05, 14, .05, '#5b6476', .8, 11, -2.4); toren(g, -4, 19.4, 0); return g.jadi(); }
function geoTiang() { const g = new G(); g.cyl(.13, .18, 9.5, '#8d8a86', 0, 4.75, 0); for (let i = 0; i < 4; i++) g.cyl(.185, .185, .22, i % 2 ? '#23272c' : '#ffc62e', 0, 1 + i * .22, 0); g.box(2.2, .12, .12, '#6d6660', .1, 8.9, 0); g.box(1.7, .12, .12, '#6d6660', .1, 8.2, 0); for (const x of [-.9, -.45, .5, 1.1]) g.cyl(.06, .08, .2, '#e6e2da', x, 9.05, 0); g.cyl(.3, .3, .85, '#77808a', -.45, 7.2, 0); g.box(.4, .6, .3, '#c2c6c8', .25, 5.4, 0); g.tulang([0, 6.6, 0], [2.4, 7.3, 0], .05, '#6d6660'); g.box(.9, .12, .28, '#59636c', 2.6, 7.32, 0); g.box(.8, .05, .22, '#fff1c4', 2.6, 7.24, 0, 1.6); return g.jadi(); }
function geoGerobak() { const g = new G(); g.box(1, .8, 1.9, '#3f8fd0', 0, .95, 0); g.box(1.02, .2, 1.92, '#ffd24d', 0, 1.2, 0); g.box(.95, .7, 1.8, '#cfe9f0', 0, 1.75, 0, .7); g.box(1.4, .08, 2.3, '#e94b3c', 0, 2.25, 0); for (const z of [-.55, .55]) for (const x of [-.52, .52]) g.cyl(.32, .32, .07, '#2b2f34', x, .33, z, 0, 0, Math.PI / 2, 14); g.cyl(.03, .03, 2.8, '#d8d8d8', .3, 1.9, 1.7); g.add(new T.ConeGeometry(1.5, .6, 8), '#2f7fe0', mat(.3, 3.3, 1.7)); g.bola(.12, '#fff3c0', 0, 2.1, .3, 1, 1, 1, 2); for (const z of [1.3, 2]) { g.cyl(.17, .14, .42, '#e8463c', .7, .4, z); } return g.jadi(); }
function geoJPO() { const g = new G(); g.box(23, .35, 2.6, '#c9cdd0', 0, 6.2, 0); for (const z of [-1.3, 1.3]) { g.box(23, .1, .08, '#ff7a35', 0, 7.35, z); g.box(23, .55, .05, '#dfe5e6', 0, 6.65, z); for (let i = 0; i < 16; i++) g.box(.07, 2.6, .07, '#8b949a', -11.2 + i * 1.5, 7.6, z); } g.box(23.6, .14, 3.2, '#4d8fb8', 0, 8.95, 0); for (const x of [-9.8, 9.8]) for (const z of [-1, 1]) g.box(.4, 6.1, .4, '#b2b7ba', x, 3.05, z); for (const s of [-1, 1]) for (let i = 0; i < 12; i++) g.box(1.6, .14, .5, '#b9bec0', s * 10.6, 6 - i * .5, 1.7 + i * .5); return g.jadi(); }
function geoUmbul() { const g = new G(), n = 22; for (let i = 0; i < n; i++) { const t = i / n, x = -8.8 + t * 17.6, y = 6.9 - Math.sin(t * Math.PI) * 1.1; const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute([x, y, 0, x + .55, y - .03, 0, x + .27, y - .62, 0, x + .55, y - .03, 0, x, y, 0, x + .27, y - .62, 0], 3)); q.setAttribute('normal', new T.Float32BufferAttribute([0, .5, 1, 0, .5, 1, 0, .5, 1, 0, .5, -1, 0, .5, -1, 0, .5, -1], 3)); g.add(q, i % 2 ? '#fffdf6' : '#e5332c'); g.box(.82, .025, .025, '#8a8580', x + .4, y - .01, 0, 0, 0, 0, Math.cos(t * Math.PI) * -.19); } return g.jadi(); }
function geoLampion() { const g = new G(), n = 9; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = -7.9 + t * 15.8, y = 7 - Math.sin(t * Math.PI) * 1.2; g.box(1.8, .025, .025, '#3a2a26', x, y, 0, 0, 0, 0, Math.cos(t * Math.PI) * -.2); g.bola(.3, '#ff2410', x, y - .42, 0, 1, .82, 1, 1.25); g.cyl(.13, .13, .07, '#ffc24a', x, y - .16, 0, 0, 0, 0, 10, .6); g.cyl(.13, .13, .07, '#ffc24a', x, y - .68, 0, 0, 0, 0, 10, .6); g.cyl(.03, .05, .28, '#ffb02e', x, y - .85, 0, 0, 0, 0, 6, .5); } return g.jadi(); }
function geoPolisi() { const g = new G(); for (let i = 0; i < 14; i++) g.add(new T.CylinderGeometry(.42, .42, 1, 14, 1, false, -Math.PI / 2, Math.PI), i % 2 ? '#2a2c31' : '#ffc62e', mat(-6.5 + i, 0, 0, 0, 0, 0, 1, 1, 1).multiply(mat(0, 0, 0, 0, 0, Math.PI / 2, .35, 1, 1))); return g.jadi(); }
function geoKerucut() { const g = new G(); g.box(.5, .06, .5, '#e8552a', 0, .03, 0); g.cyl(.05, .19, .75, '#ff6a2b', 0, .42, 0); g.cyl(.1, .135, .16, '#fff', 0, .48, 0); return g.jadi(); }

/* ---------- pohon ---------- */
function geoDaun(blobs, nq, uk, seed) { const R = rng(seed), p = [], n = [], u = [], c = []; let lo = 1e9, hi = -1e9; for (const b of blobs) { lo = Math.min(lo, b[1] - b[3] * .7); hi = Math.max(hi, b[1] + b[3] * .7); }
  for (const [bx, by, bz, r, sy = .75] of blobs) for (let i = 0; i < nq; i++) { const v = new T.Vector3(R() * 2 - 1, R() * 2 - 1, R() * 2 - 1).normalize(); const rr = r * (.55 + .45 * R()), P = new T.Vector3(bx + v.x * rr, by + v.y * rr * sy, bz + v.z * rr); const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(v.x + (R() - .5) * 1.2, v.y + (R() - .5), v.z + (R() - .5) * 1.2).normalize()), s = uk * (.7 + R() * .6), rot = R() * TAU; const co = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => new T.Vector3((a * Math.cos(rot) - b * Math.sin(rot)) * s, (a * Math.sin(rot) + b * Math.cos(rot)) * s, 0).applyQuaternion(q).add(P)); const N = v.clone().add(new T.Vector3(0, .45, 0)).normalize(); for (const k of [0, 1, 2, 0, 2, 3]) { const w = co[k]; p.push(w.x, w.y, w.z); n.push(N.x, N.y, N.z); u.push([0, 1, 1, 0][k], [0, 0, 1, 1][k]); const h = clamp((w.y - lo) / (hi - lo), 0, 1) * (.75 + .25 * (rr / r)); c.push(lerp(.6, 1.12, h), lerp(.62, 1.08, h), lerp(.76, .98, h)); } }
  const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(p, 3)); b.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); b.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); b.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return b; }
function geoBatang() { const g = new G(), b = '#6d5244'; g.tulang([0, 0, 0], [.15, 2.4, 0], .26, b, .19); g.tulang([.15, 2.4, 0], [1.3, 4.2, .3], .17, b, .1); g.tulang([.15, 2.4, 0], [-1.2, 4.3, -.4], .17, b, .1); g.tulang([.15, 2.4, 0], [.1, 4.8, .9], .14, b, .09); return g.jadi(); }
function geoPalem() { const g = new G(); let p = [0, 0, 0]; for (let i = 1; i <= 7; i++) { const q = [Math.sin(i * .16) * .9, i * 1.15, 0]; g.tulang(p, q, .2 - i * .012, i % 2 ? '#9c7c5c' : '#8a6c50'); p = q; } for (let k = 0; k < 11; k++) { const a = k / 11 * TAU + .2, l = 2.9 + (k % 3) * .3; let o = p; for (let j = 1; j <= 6; j++) { const t = j / 6, r = l * t, y = p[1] + Math.sin(t * 2.5) * .95 - t * t * 1.5, q = [p[0] + Math.cos(a) * r, y, Math.sin(a) * r]; const mx = (o[0] + q[0]) / 2, my = (o[1] + q[1]) / 2, mz = (o[2] + q[2]) / 2, L = Math.hypot(q[0] - o[0], q[1] - o[1], q[2] - o[2]); const pit = Math.atan2(q[1] - o[1], l / 6); for (const s of [-1, 1]) g.add(new T.BoxGeometry(L * 1.05, .03, .42 * (1 - t * .55)), j % 2 ? '#6fb83a' : '#5aa334', mat(mx, my, mz, 0, -a, 0).multiply(mat(0, 0, 0, 0, 0, pit)).multiply(mat(0, -.05, s * .17, s * .45, 0, 0))); o = q; } } for (let i = 0; i < 4; i++) g.bola(.2, '#b7a03c', p[0] + Math.cos(i * 1.6) * .3, p[1] - .3, Math.sin(i * 1.6) * .3); return g.jadi(); }

/* ---------- orang ---------- */
function kepala(g, y, z, helm, kulit = '#d9a07a', kaca = true) { if (kaca === 0) { g.bola(.125, kulit, 0, y, z - .02, .95, 1.12, 1); g.bola(.145, helm, 0, y + .05, z + .03, 1, .98, 1); g.box(.22, .02, .14, helm, 0, y + .09, z - .14); return; } g.bola(.125, kulit, 0, y, z - .02, .95, 1.12, 1); g.bola(.175, helm, 0, y + .06, z + .015, 1, 1.02, 1.08); if (kaca) g.add(new T.SphereGeometry(.18, 14, 8, Math.PI * 1.18, Math.PI * .64, 1.15, .75), '#2a4458', mat(0, y + .06, z + .01)); g.box(.36, .045, .05, '#fff', 0, y + .02, z + .165); }
function geoDuduk(baju, celana, helm, z0, tangan, topi) { const g = new G(), k = '#d9a07a'; // pinggul di (0,.98,z0)
  g.tulang([0, 1.02, z0], [0, 1.42, z0 - .1], .175, baju, .19); g.bola(.2, baju, 0, 1.4, z0 - .1, 1.25, .8, .9); g.tulang([0, 1.5, z0 - .1], [0, 1.62, z0 - .12], .06, k); kepala(g, 1.74, z0 - .13, helm, k, topi ? 0 : true);
  for (const s of [-1, 1]) { const b = [s * .22, 1.42, z0 - .1], sk = tangan ? [s * .33, 1.2, z0 - .28] : [s * .3, 1.16, z0 - .12], t = tangan ? [s * .31, 1.14, -.34] : [s * .16, 1.12, z0 - .34]; g.tulang(b, sk, .075, baju, .065); g.tulang(sk, t, .062, baju, .05); g.bola(.055, tangan ? '#2a2d33' : k, ...t); const p = [s * .11, 1, z0], l = [s * .2, .86, z0 - .46], f = tangan ? [s * .16, .43, z0 - .42] : [s * .24, .42, z0 - .22]; g.tulang(p, l, .1, celana, .08); g.tulang(l, f, .075, celana, .055); g.box(.11, .1, .28, '#f3efe6', f[0], f[1] - .06, f[2] - .06); }
  return g.jadi(); }
function geoOrang(baju, celana, rambut, jilbab, melambai) { const g = new G(), k = '#d9a07a'; for (const s of [-1, 1]) { g.tulang([s * .09, .85, 0], [s * .1, .1, s * .06], .085, celana, .06); g.box(.11, .09, .26, '#f3efe6', s * .1, .05, s * .06 - .05); } g.tulang([0, .9, 0], [0, 1.32, 0], .16, baju, .17); g.bola(.18, baju, 0, 1.32, 0, 1.2, .7, .85); g.tulang([0, 1.4, 0], [0, 1.5, 0], .055, k); g.bola(.13, k, 0, 1.63, -.02, .92, 1.1, .96); if (jilbab) { g.bola(.165, rambut, 0, 1.65, .03, 1, 1.05, 1); g.bola(.2, rambut, 0, 1.42, .02, 1, .8, .9); } else { g.bola(.15, rambut, 0, 1.68, .03, 1.02, 1, 1); g.bola(.09, rambut, 0, 1.76, -.07, 1.3, .6, 1); }
  g.tulang([-.2, 1.34, 0], [-.27, 1.05, .02], .06, baju); g.tulang([-.27, 1.05, .02], [-.25, .82, -.05], .045, k); if (melambai) { g.tulang([.2, 1.34, 0], [.4, 1.55, 0], .06, baju); g.tulang([.4, 1.55, 0], [.36, 1.88, -.02], .045, k); } else { g.tulang([.2, 1.34, 0], [.27, 1.05, .02], .06, baju); g.tulang([.27, 1.05, .02], [.25, .82, -.05], .045, k); } return g.jadi(); }

/* ---------- papan nama ---------- */
const PH = ['WARTEG MBAK YUL', 'NASI GORENG GILA', 'SATE MADURA', 'BAKSO URAT', 'TAMBAL BAN 24 JAM', 'PULSA & KUOTA', 'LAUNDRY KILOAN', 'KOPI SUSU SENJA', 'AYAM GEPREK', 'FOTOCOPY & JILID', 'APOTEK SEHAT', 'TOKO 24', 'PEMPEK CIK LINA', 'RUJAK CINGUR', 'SOTO BETAWI', 'KOST PUTRI', 'BUBUR AYAM', 'SERVIS HP', 'ANGKRINGAN MAS JO', 'MARTABAK MANIS', 'WARUNG KOPI', 'PANGKAS RAMBUT', 'ES TEH JUMBO', 'KARAOKE KELUARGA', 'GADO-GADO', 'TOKO BANGUNAN', 'TOKO KELONTONG', 'SEBLAK LEVEL 10', 'OPTIK JAYA', 'ROTI BAKAR', 'CUCI MOTOR', 'PECEL LELE'];
const PV = ['RUJAK', 'KOPI', 'JAMU', 'BAKSO', 'BATIK', 'HOTEL', 'SATE', 'LELE', 'KOST', 'SOTO', 'PULSA', 'WARNET', 'APOTEK', 'PEMPEK', 'PIJAT', 'BENGKEL'];
const PW = [['#e8392f', '#fff'], ['#ffd23c', '#7a1c10'], ['#1f6fd0', '#fff'], ['#fffaf0', '#d8302a'], ['#0f8f7c', '#fff'], ['#ff7a2b', '#2b0d00'], ['#243058', '#ffe08a'], ['#ff5f9a', '#fff']];
let papanTex; function buatPapan() { const c = cvs(2048, 2048, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; const F = '"Mochiy Pop One","Noto Sans CJK JP","Hiragino Sans","Yu Gothic",sans-serif';
  PH.forEach((s, i) => { const x = i % 4 * 512, y = (i >> 2) * 128, [a, b] = PW[(i * 5 + (i >> 2)) % 8]; g.fillStyle = a; g.fillRect(x, y, 512, 128); g.strokeStyle = b; g.lineWidth = 6; g.strokeRect(x + 9, y + 9, 494, 110); g.fillStyle = b; let f = 58; do { g.font = f + 'px ' + F; f -= 2; } while (g.measureText(s).width > 450); g.fillText(s, x + 256, y + 68); });
  PV.forEach((s, i) => { const x = i * 128, [a, b] = PW[(i * 3 + 1) % 8]; g.fillStyle = a; g.fillRect(x, 1024, 128, 512); g.strokeStyle = b; g.lineWidth = 5; g.strokeRect(x + 7, 1031, 114, 498); g.fillStyle = b; const L = [...s], h = 460 / L.length, f = Math.min(88, h * .92); g.font = f + 'px ' + F; L.forEach((ch, k) => { g.save(); g.translate(x + 64, 1024 + 28 + h * (k + .5)); if (ch === 'ー') g.rotate(Math.PI / 2); g.fillText(ch, 0, 0); g.restore(); }); });
  // rambu arah
  [['Blok M', 'Senayan'], ['Sudirman', 'Tanah Abang'], ['Menteng', 'Cikini'], ['Kota Tua', 'Glodok']].forEach(([a, b], i) => { const x = i * 512; g.fillStyle = '#0c7a55'; g.fillRect(x, 1536, 512, 256); g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect(x + 11, 1547, 490, 234); g.fillStyle = '#fff'; g.font = '800 58px "Plus Jakarta Sans",sans-serif'; g.textAlign = 'left'; g.fillText('↑  ' + a, x + 44, 1612); g.fillText('←  ' + b, x + 44, 1706, 430); g.textAlign = 'center'; });
}); papanTex = new T.CanvasTexture(c); papanTex.anisotropy = 8; return papanTex; }
const sel = { h: i => [i % 4 / 4, 1 - ((i >> 2) + 1) / 16, .25, 1 / 16], v: i => [i / 16, .25, 1 / 16, .25], r: i => [i / 4, .125, .25, .125] };
