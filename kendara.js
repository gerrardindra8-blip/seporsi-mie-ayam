// Sepeda onthel dan ojek online. Arah maju +z, sama seperti karakter.
'use strict';
function buatSepeda() {
  const o = new T.Group(), g = new G(), H = '#1f7a5c', K = '#dfe5e8', A = [0, .33, -.52], B = [0, .33, .56], C = [0, .3, .0], D = [0, .84, -.2], E = [0, .9, .4];
  for (const [a, b, r] of [[C, D, .017], [C, [0, .84, .41], .02], [D, E, .017], [[0, .78, -.17], [0, .82, .42], .013], [E, [0, 1.02, .36], .016], [[.05, .8, .425], [.05, .33, .56], .011], [[-.05, .8, .425], [-.05, .33, .56], .011], [[.045, .78, -.18], [.045, .33, -.52], .011], [[-.045, .78, -.18], [-.045, .33, -.52], .011], [[.045, .3, 0], [.045, .33, -.52], .011], [[-.045, .3, 0], [-.045, .33, -.52], .011]]) g.tulang(a, b, r, H);
  g.tulang([-.27, 1.05, .2], [-.24, 1.05, .34], .013, K); g.tulang([.27, 1.05, .2], [.24, 1.05, .34], .013, K); g.tulang([-.24, 1.05, .34], [.24, 1.05, .34], .013, K); for (const s of [-1, 1]) g.tulang([s * .272, 1.05, .19], [s * .265, 1.05, .25], .019, '#3a2a24');
  g.add(new T.SphereGeometry(1, 14, 8), '#7a4a2c', mat(0, .9, -.24, .06, 0, 0, .1, .035, .14)); g.cyl(.012, .012, .1, K, 0, .85, -.21, 0, 0, 0, 8);
  // boncengan, keranjang, spakbor, lampu, standar
  g.box(.15, .015, .36, '#2a2f34', 0, .72, -.55); for (const s of [-1, 1]) g.tulang([s * .065, .72, -.66], [s * .05, .33, -.52], .008, '#2a2f34'); g.box(.32, .2, .22, '#c8934e', 0, .95, .58); g.box(.27, .02, .17, '#7a5228', 0, 1.045, .58); for (const y of [.88, .95, 1.02]) g.box(.33, .014, .23, '#a87238', 0, y, .58);
  for (const z of [-.52, .56]) g.add(new T.TorusGeometry(.385, .02, 6, 18, 2.5), H, mat(0, .33, z, 0, Math.PI / 2, 0).multiply(mat(0, 0, 0, 0, 0, z > 0 ? .1 : .55, 1, 1, 1.6))); g.bola(.04, '#fff0c0', 0, .84, .72, 1, 1, .8, 1.6); g.tulang([.05, .3, -.1], [.17, .02, -.16], .009, '#2a2f34');
  o.add(benda(g)); const roda = [-.52, .56].map(z => { const w = new G(); w.add(new T.TorusGeometry(.32, .021, 8, 30), '#24262c', mat(0, 0, 0, 0, Math.PI / 2, 0)); w.add(new T.TorusGeometry(.296, .01, 6, 26), K, mat(0, 0, 0, 0, Math.PI / 2, 0)); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI; w.tulang([0, Math.cos(a) * .295, Math.sin(a) * .295], [0, -Math.cos(a) * .295, -Math.sin(a) * .295], .003, '#cfd6da'); } w.cyl(.025, .025, .09, K, 0, 0, 0, 0, 0, Math.PI / 2, 10); const m = benda(w); m.position.set(0, .33, z); o.add(m); return m; });
  const pd = new G(); pd.cyl(.075, .075, .012, K, .04, 0, 0, 0, 0, Math.PI / 2, 18); for (const s of [-1, 1]) { pd.tulang([s * .06, 0, 0], [s * .07, s * .16, 0], .009, K); pd.box(.09, .02, .07, '#2a2f34', s * .12, s * .16, 0); } const pedal = benda(pd); pedal.position.set(0, .3, 0); o.add(pedal);
  return { grup: o, gerak(jarak) { for (const r of roda) r.rotation.x += jarak / .33; pedal.rotation.x += jarak / .33 * .42; } };
}
function buatHelm(w) { const g = new G(); g.add(new T.SphereGeometry(1, 24, 16, 0, TAU, 0, Math.PI * .62), w, mat(0, .02, -.008, -.12, 0, 0, .142, .15, .16)); g.add(new T.SphereGeometry(1, 20, 10, Math.PI * .22, Math.PI * .56, Math.PI * .36, Math.PI * .24), '#9cc4dc', mat(0, .012, -.002, 0, 0, 0, .15, .16, .172)); g.box(.29, .014, .02, '#ffffff', 0, .03, -.165); const o = benda(g); o.position.y = 1.52 - 1.4; return o; }
function buatOjek() {
  const o = new T.Group(), m = new T.Mesh(geoMotor('#f4f1e8', '#2f9a52'), mKilap); m.rotation.y = Math.PI; m.castShadow = true; o.add(m);
  const p = buatOrang({ baju: '#2f9a52', dalam: '#262a33', kerah: '#262a33', celana: '#2f3442', rambut: '#1f1a1c', rambutGaya: 'poni', lengan: 'panjang', kulit: KULIT[2], sepatu: '#2a2c33' }); p.pose = 'motor'; p.grup.position.z = -.2; p.tl[2].add(buatHelm('#2f9a52')); o.add(p.grup);
  const t = papanNama(.26, .12, 256, 118, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(3, 3, w - 6, h - 6, 20); c.fill(); tulis(c, 'OJEK KITA', w / 2, h * .54, 48, '#1f7a40', 0, 0); }); t.position.set(0, .16, -.128); t.rotation.y = Math.PI; p.tl[1].add(t); o.visible = false; return { grup: o, supir: p };
}
