/* ---------- kebersihan: tong sampah lima level, sampah di lantai, sapu OB, gerobak tukang sampah, lampu kreator ---------- */
const TONG_ISI = [12, 25, 50, 90, 160], TONG_RP = [1000, 1300, 1700, 2300, 3000], OB_V = [1.9, 2.5, 3.3, 4.8, 7.5], LANTAI_MAKS = 30;
function buatTong() {
  const o = new T.Group(), L = [], K = '#23262d';
  const roda = (g, x, z, r = .07) => { for (const s of [-1, 1]) g.cyl(r, r, .05, '#17181c', x + s * .17, r, z, 0, 0, Math.PI / 2, 12); };
  const bak = (g, x, w, h, c, c2) => { g.box(w, h, .42, c, x, h / 2 + .06, 0); g.box(w + .05, .05, .47, c2, x, h + .08, 0); g.box(w + .03, .09, .45, c2, x, h + .14, 0); g.box(w * .5, .07, .02, K, x, h * .88, -.215); g.box(w * .42, .16, .012, '#f4efe2', x, h * .52, -.216); roda(g, x, .17); };
  { const g = new G(); g.cyl(.2, .155, .44, '#3f8fce', 0, .24, 0, 0, 0, 0, 18); g.cyl(.215, .215, .035, '#2f74ad', 0, .46, 0, 0, 0, 0, 18); g.cyl(.175, .175, .01, '#20242b', 0, .481, 0, 0, 0, 0, 18); for (const y of [.14, .3]) g.cyl(.19, .18, .02, '#62a9de', 0, y, 0, 0, 0, 0, 18); L.push(g); }
  { const g = new G(); bak(g, 0, .44, .66, '#3f9a55', '#2f7c42'); L.push(g); }
  { const g = new G(); bak(g, -.27, .46, .7, '#3f9a55', '#2f7c42'); bak(g, .27, .46, .7, '#e0b02e', '#b98a1a'); L.push(g); }
  { const g = new G(); [['#3f9a55', '#2f7c42'], ['#e0b02e', '#b98a1a'], ['#d0473a', '#a5332a']].forEach((c, i) => bak(g, (i - 1) * .5, .44, .76, ...c)); g.box(1.6, .04, .5, '#6b727c', 0, .03, 0); for (const s of [-1, 1]) g.tulang([s * .8, 0, .2], [s * .8, 1.5, .2], .025, '#6b727c'); g.box(1.66, .26, .03, '#2b3a33', 0, 1.42, .2); L.push(g); }
  { const g = new G(); g.box(1.9, .95, .62, '#c9ced4', 0, .56, 0); g.box(1.96, .07, .7, '#8f979f', 0, 1.06, 0); g.box(1.94, .1, .66, '#7d858d', 0, .06, 0); ['#3f9a55', '#e0b02e', '#d0473a', '#3f8fce'].forEach((c, i) => { const x = (i - 1.5) * .46; g.box(.4, .62, .02, c, x, .5, -.315); g.box(.26, .1, .02, K, x, .74, -.326); g.cyl(.07, .07, .015, '#f4efe2', x, .42, -.33, Math.PI / 2, 0, 0, 14); }); for (const s of [-1, 1]) g.tulang([s * .92, 1.08, .24], [s * .92, 1.72, .24], .025, '#8f979f'); g.box(1.96, .05, .8, '#4f8f5f', 0, 1.74, .05); L.push(g); }
  const M = L.map(g => { const q = benda(g); q.visible = false; o.add(q); return q; });
  const kg = new G(); for (const [x, y, z, r] of [[0, .08, 0, .14], [.16, .04, .05, .11], [-.15, .05, -.03, .12]]) { kg.bola(r, '#24272e', x, y, z, 1, .85, 1); kg.tulang([x, y + r * .7, z], [x + .02, y + r * 1.05, z], .02, '#3a3f49'); }
  const isi = benda(kg); o.add(isi); const Y = [.5, .86, .9, .96, 1.1], X = [.8, 1, 1.5, 1.9, 2.4];
  return { o, set(l, u) { M.forEach((q, i) => q.visible = i === l - 1); isi.visible = u > .6; isi.position.y = Y[l - 1]; isi.scale.set(X[l - 1], .7 + u * .5, 1); }, lebar: l => [.22, .25, .5, .8, .98][l - 1] };
}
// tiga rupa sampah: gelas plastik, tisu, bungkus
function geoSampah() {
  const a = new G(), b = new G(), c = new G();
  a.cyl(.04, .03, .11, '#dfeaf0', 0, .038, 0, 0, 0, Math.PI / 2 - .12, 10); a.cyl(.042, .042, .012, '#c9402c', .055, .045, 0, 0, 0, Math.PI / 2 - .12, 10); a.tulang([.06, .05, 0], [.16, .02, .03], .006, '#e05a46');
  b.bola(.055, '#f7f3e8', 0, .035, 0, 1.2, .6, 1); b.bola(.035, '#ece5d4', .05, .03, .03, 1, .7, 1.2); b.box(.1, .006, .08, '#fbf8ef', -.06, .008, -.03, 0, 0, .5, .08);
  c.box(.15, .012, .11, '#c9a24a', 0, .012, 0, 0, .05, .3, .1); c.box(.1, .02, .07, '#a87a3a', .03, .025, .02, 0, .2, .9, -.15); c.bola(.03, '#8a5a30', -.04, .03, .01, 1.3, .6, 1);
  return [a, b, c].map(g => g.jadi());
}
function buatSapu() { const g = new G(); g.tulang([0, 1.25, -.06], [0, .2, .34], .014, '#b9824a'); g.box(.2, .07, .07, '#a5402e', 0, .2, .345, 0, -.35); for (let i = -4; i <= 4; i++) g.tulang([i * .021, .18, .35], [i * .032, .01, .42], .013, '#d9b45a'); return benda(g); }
function buatGerobakSampah() {
  const g = new G(); g.box(.86, .06, 1.35, '#6a4a30', 0, .5, 0); for (const s of [-1, 1]) { g.box(.04, .5, 1.35, '#3f8f5f', s * .43, .76, 0); for (const z of [-.5, 0, .5]) g.box(.05, .5, .05, '#2f6f48', s * .445, .76, z); g.cyl(.33, .33, .06, '#17181c', s * .5, .33, .05, 0, 0, Math.PI / 2, 20); g.cyl(.22, .22, .07, '#c9ced4', s * .5, .33, .05, 0, 0, Math.PI / 2, 14); g.tulang([s * .34, .55, -.66], [s * .3, .92, -1.15], .022, '#8a6238'); g.tulang([s * .3, .5, .55], [s * .3, .02, .6], .022, '#6a4a30'); } g.box(.86, .5, .04, '#3f8f5f', 0, .76, .66); g.box(.86, .34, .04, '#3f8f5f', 0, .68, -.66); g.tulang([-.3, .92, -1.15], [.3, .92, -1.15], .022, '#8a6238');
  for (const [x, y, z, r, c] of [[-.18, 1.02, .3, .2, '#24272e'], [.18, 1.0, .1, .19, '#2c3038'], [-.12, .98, -.25, .18, '#24272e'], [.16, .96, -.35, .15, '#3f6fae'], [.05, 1.12, .28, .15, '#2c3038']]) g.bola(r, c, x, y, z, 1, .9, 1); return benda(g);
}
// lampu cincin dan HP di tripod, dipasang di samping kreator yang sedang makan
function buatCincin() { const o = new T.Group(), g = new G(); for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + .5; g.tulang([0, .34, 0], [Math.sin(a) * .2, 0, Math.cos(a) * .2], .011, '#22252c'); } g.tulang([0, .3, 0], [0, 1.28, 0], .013, '#22252c'); g.box(.085, .16, .012, '#16181d', 0, 1.45, 0); g.box(.072, .14, .004, '#7fc4ea', 0, 1.45, -.008, 1.1); o.add(benda(g)); const c = new T.Mesh(new T.TorusGeometry(.17, .018, 8, 28), new T.MeshBasicMaterial({ color: 0xfff3dc })); c.position.y = 1.45; o.add(c); return o; }
const GAYA_TUKANG_SAMPAH = { baju: '#e8782a', dalam: '#f0ead8', celana: '#3f4a3a', rambut: '#231a1c', rambutGaya: 'topi', topi: '#2f6f48', lengan: 'panjang', kulit: KULIT[2], sepatu: '#2b2b2b' };
const NAMA_KREATOR = [['Raka Jajan', '240 rb'], ['Nisa Nyemil', '610 rb'], ['Bang Doyan', '1,2 jt'], ['Mbak Kenyang', '85 rb'], ['Dua Sendok', '430 rb']];
