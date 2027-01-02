// Usaha: data level (semua 1 sampai 5), bahan premium, hiasan gerobak, tabung gas, penjaga, karyawan, dan kelompok ormas (semuanya fiktif).
'use strict';
const rb = n => n * 1000;
// harga[i] = biaya naik ke level i + 1; mulai = level awal; gaji = upah per hari di tiap level
const KEND = { nama: ['', 'Otoped', 'Sepeda butut', 'Motor matic', 'Drone tumpang', 'Motor balap'], laju: [0, 6.4, 9, 14, 22, 30], pose: ['', 'otoped', 'sepeda', 'motor', 'motor', 'balap'] }, MUATAN = [10, 16, 26, 44, 80];
const USIR = [.3, .45, .6, .8, 1]; // peluang penjaga mencegat pengamen, ondel-ondel, manusia silver, badut, dan ormas
const NAIK = {
  gerobak: { app: 'toko', nama: 'Gerobak', mulai: 0, harga: [rb(200), rb(600), rb(2000), rb(6000), rb(18000)], sebut: ['Gerobak lebar', 'Lapak di rumput', 'Kios street food', 'Ruko sendiri', 'Resto VIP tepi sungai'], dasar: 'Gerobak biru' },
  gas: { app: 'toko', nama: 'Gas LPG', mulai: 1, harga: [0, rb(75), rb(250), rb(700), rb(2000)], sebut: ['Melon 3 kg', 'Tabung 5 kg', 'Tabung 12 kg', 'Tabung ganda', 'Tabung 50 kg'], efek: l => `${GAS_ISI[l - 1]} porsi, mie matang ${GAS_MATANG[l - 1].toLocaleString('id-ID')} detik` },
  panci: { app: 'toko', nama: 'Baskom rebus', mulai: 1, harga: [0, rb(90), rb(400), rb(1400), rb(5000)], sebut: ['Baskom aluminium', 'Baskom besar', 'Baskom tembaga', 'Baskom baja', 'Baskom emas'] },
  freezer: { app: 'toko', nama: 'Freezer', mulai: 0, harga: [rb(100), rb(300), rb(800), rb(2200), rb(6000)], sebut: ['Freezer peti', 'Freezer besar', 'Lemari dingin', 'Showcase ganda', 'Ruang pendingin'], dasar: 'Kotak es' },
  mejaes: { app: 'toko', nama: 'Meja minuman', mulai: 1, harga: [0, rb(80), rb(300), rb(1100), rb(4000)], sebut: ['Meja es', 'Kotak es bening', 'Dispenser keran', 'Bar es otomatis', 'Bar premium'] },
  pisau: { app: 'toko', nama: 'Pisau potong', mulai: 1, harga: [0, rb(60), rb(240), rb(800), rb(3000)], sebut: ['Pisau dapur', 'Pisau santoku', 'Pisau chef', 'Pisau Damaskus', 'Parang emas'] },
  tong: { app: 'toko', nama: 'Tong sampah', mulai: 1, harga: [0, rb(50), rb(180), rb(600), rb(2000)], sebut: ['Ember plastik', 'Tong beroda', 'Tong pilah dua', 'Tong pilah tiga', 'Bank sampah'] },
  mejakas: { app: 'toko', nama: 'Meja kasir', mulai: 1, harga: [0, rb(90), rb(350), rb(1300), rb(4500)], sebut: ['Laci tunai', 'Papan QRIS', 'Mesin tap NFC', 'Kasir layar sentuh', 'Kasir pindai wajah'] },
  kendaraan: { app: 'toko', nama: 'Kendaraan', mulai: 1, harga: [0, rb(120), rb(600), rb(2500), rb(8000)], sebut: KEND.nama.slice(1) },
  penjaga: { app: 'toko', nama: 'Penjaga', mulai: 0, sewa: 1, harga: [rb(50), rb(120), rb(300), rb(800), rb(2000)], gaji: [rb(10), rb(25), rb(55), rb(110), rb(220)], sebut: ['Hansip Udin', 'Satpam Bowo', 'Jawara Jampang', 'Pegulat Togar', 'Komandan Baja'], efek: l => `Tangkap yang kabur ${[35, 50, 68, 85, 100][l - 1]}%, usir pengganggu ${USIR[l - 1] * 100}%` },
  borongan: { app: 'skill', nama: 'Racik borongan', mulai: 1, harga: [0, rb(120), rb(500), rb(1800), rb(7000)] },
  cepat: { app: 'skill', nama: 'Tangan cepat', mulai: 1, harga: [0, rb(50), rb(180), rb(600), rb(1800)], efek: l => `${l > 1 ? `Aduk dan cuci ${(l - 1) * 35}% lebih cepat` : 'Kecepatan biasa'}${POTONG_X[l - 1] > 1 ? `, sekali potong ${POTONG_X[l - 1]} irisan` : ''}` },
  ramah: { app: 'skill', nama: 'Ramah', mulai: 1, harga: [0, rb(50), rb(180), rb(600), rb(1800)], efek: l => l > 1 ? `Pembeli ${(l - 1) * 15}% lebih sabar, tip +${(l - 1) * 25}%` : 'Kesabaran dan tip biasa' },
  tawar: { app: 'skill', nama: 'Jago tawar', mulai: 1, harga: [0, rb(50), rb(180), rb(600), rb(1800)], efek: l => l > 1 ? `Belanja lebih murah ${(l - 1) * 5}%` : 'Belanja harga biasa' },
  segar: { app: 'skill', nama: 'Jago minuman', mulai: 1, harga: [0, rb(50), rb(180), rb(600), rb(1800)] },
  cuci: { app: 'karyawan', nama: 'Tukang cuci', orang: 'Ujang', mulai: 0, sewa: 1, harga: [rb(50), rb(120), rb(300), rb(900), rb(2400)], gaji: [rb(10), rb(20), rb(40), rb(80), rb(160)], jeda: [8, 5.8, 3.8, 2.2, 1], isi: [2, 3, 4, 6, 10] },
  potong: { app: 'karyawan', nama: 'Tukang potong', orang: 'Neng Rina', mulai: 0, sewa: 1, harga: [rb(50), rb(120), rb(300), rb(900), rb(2400)], gaji: [rb(10), rb(20), rb(40), rb(80), rb(160)], jeda: [8, 5.8, 3.8, 2.2, 1], isi: [1, 1, 2, 3, 5] },
  koki: { app: 'karyawan', nama: 'Koki 1', orang: 'Mas Dedi', mulai: 0, sewa: 1, harga: [rb(100), rb(250), rb(650), rb(1700), rb(4500)], gaji: [rb(20), rb(40), rb(80), rb(160), rb(300)], jeda: [8, 5.8, 3.8, 2.4, 1.4], isi: [1, 1, 1, 1, 1] },
  koki2: { app: 'karyawan', nama: 'Koki 2', orang: 'Mbak Ayu', mulai: 0, sewa: 1, harga: [rb(150), rb(350), rb(850), rb(2200), rb(5500)], gaji: [rb(20), rb(40), rb(80), rb(160), rb(300)], jeda: [8, 5.8, 3.8, 2.4, 1.4], isi: [1, 1, 1, 1, 1] },
  koki3: { app: 'karyawan', nama: 'Koki 3', orang: 'Pak Gatot', mulai: 0, sewa: 1, harga: [rb(250), rb(500), rb(1100), rb(2800), rb(7000)], gaji: [rb(20), rb(40), rb(80), rb(160), rb(300)], jeda: [8, 5.8, 3.8, 2.4, 1.4], isi: [1, 1, 1, 1, 1] },
  minum: { app: 'karyawan', nama: 'Tukang minuman', orang: 'Mbak Lala', mulai: 0, sewa: 1, harga: [rb(60), rb(140), rb(350), rb(1000), rb(2600)], gaji: [rb(10), rb(20), rb(40), rb(80), rb(160)], jeda: [8, 5.8, 3.8, 2.2, 1], isi: [1, 1, 2, 3, 5] },
  kasir: { app: 'karyawan', nama: 'Kasir', orang: 'Mbak Sinta', mulai: 0, sewa: 1, harga: [rb(60), rb(140), rb(350), rb(1000), rb(2600)], gaji: [rb(10), rb(20), rb(40), rb(80), rb(160)], jeda: [3, 2, 1.5, 1, .5], isi: [1, 1, 1, 1, 1] },
  waiter: { app: 'karyawan', nama: 'Waiter 1', orang: 'Mas Bagas', mulai: 0, sewa: 1, harga: [rb(70), rb(160), rb(400), rb(1100), rb(2800)], gaji: [rb(10), rb(20), rb(40), rb(80), rb(160)], jeda: [1, 1, 1, 1, 1], isi: [1, 2, 3, 4, 6] },
  waiter2: { app: 'karyawan', nama: 'Waiter 2', orang: 'Mbak Tika', mulai: 0, sewa: 1, harga: [rb(110), rb(220), rb(550), rb(1400), rb(3500)], gaji: [rb(10), rb(20), rb(40), rb(80), rb(160)], jeda: [1, 1, 1, 1, 1], isi: [1, 2, 3, 4, 6] },
  waiter3: { app: 'karyawan', nama: 'Waiter 3', orang: 'Mas Yoga', mulai: 0, sewa: 1, harga: [rb(180), rb(320), rb(750), rb(1800), rb(4500)], gaji: [rb(10), rb(20), rb(40), rb(80), rb(160)], jeda: [1, 1, 1, 1, 1], isi: [1, 2, 3, 4, 6] },
  ob: { app: 'karyawan', nama: 'OB', orang: 'Mas Joko', mulai: 0, sewa: 1, harga: [rb(50), rb(120), rb(300), rb(900), rb(2400)], gaji: [rb(10), rb(20), rb(40), rb(80), rb(160)], jeda: [1, 1, 1, 1, 1], isi: [2, 3, 5, 8, 14] },
  belanja: { app: 'karyawan', nama: 'Kurir belanja', orang: 'Bang Jali', mulai: 0, sewa: 1, harga: [rb(80), rb(180), rb(450), rb(1200), rb(3200)], gaji: [rb(15), rb(30), rb(60), rb(110), rb(200)], jeda: [18, 13, 8, 4.5, 2.2], isi: [1, 1, 1, 1, 1] }
};
const WAITER_V = [2.2, 2.8, 3.6, 5, 7.5]; // langkah waiter, meter per detik
const GAS_ISI = [14, 30, 70, 160, 400], GAS_HARGA = [rb(18), rb(32), rb(60), rb(110), rb(220)], GAS_MATANG = [5, 4.4, 3.8, 3.2, 2.6], POTONG_X = [1, 1, 2, 2, 3], SEKALI = [1, 1, 2, 4, 6];
// per level: mangkuk sekali racik; per level gerobak: panjang antrean, mangkuk bersih, dan wadah bahan
const TUMPUK_N = [6, 12, 14, 16, 18, 20], TUMPUK_S = [1, 1, 1, .92, .84, .84], PANCI_N = [3, 6, 10, 15, 20], PANCI_S = [1, 1.04, 1.08, 1.12, 1.16], BOR = [1, 2, 5, 10, 20], ANTRE_N = [1, 3, 6, 10, 15, 19], MANGKUK_N = [6, 9, 18, 34, 60, 80], WADAH_N = [15, 35, 65, 120, 200, 320], ORANG_N = [0, 14, 18, 26, 34, 40];
/* kedatangan pembeli per level gerobak: jeda rata-rata (detik), rombongan terbanyak, langkah kaki, dan jeda pesanan online */
const DATANG_T = [18, 11, 7, 4.4, 2.8, 1.8], DATANG_N = [1, 1, 2, 3, 4, 5], DATANG_V = [0, .12, .26, .42, .6, .8], ONLINE_X = [1.7, 1.25, 1, .85, .7, .6];
// bahan premium: resep dibeli dulu di HP, bahannya dijual di lapak Juragan Laut
const PREM = {
  kambing: { nama: 'Kambing', menu: 'kambing', beli: rb(20), jual: rb(10), harga: [rb(75), rb(90), rb(160), rb(300), rb(550)] },
  tuna: { nama: 'Tuna', menu: 'tuna', beli: rb(30), jual: rb(16), harga: [rb(200), rb(200), rb(350), rb(600), rb(1000)] },
  wagyu: { nama: 'Wagyu', menu: 'wagyu', beli: rb(50), jual: rb(28), harga: [rb(500), rb(350), rb(600), rb(1000), rb(1800)] },
  lobster: { nama: 'Lobster', menu: 'lobster', beli: rb(85), jual: rb(45), harga: [rb(1200), rb(700), rb(1200), rb(2000), rb(3500)] },
  kaviar: { nama: 'Kaviar', menu: 'kaviar', beli: rb(150), jual: rb(75), harga: [rb(3000), rb(1500), rb(2500), rb(4000), rb(7000)] }
}, PREMIUM = Object.keys(PREM);
for (const k of PREMIUM) NAIK['r_' + k] = { app: 'resep', nama: 'Mie ayam ' + PREM[k].menu, mulai: 0, harga: PREM[k].harga, resep: k, efek: l => `Tambahan harga ${(PREM[k].jual * (1 + .2 * (l - 1)) / 1000).toLocaleString('id-ID')} ribu per mangkuk` };
// ormas: makin tinggi level makin banyak orang, makin mahal, makin beringas
const ORMAS = [
  { nama: 'Karang Gabut', jatah: rb(15), w: '#5a2438', w2: '#2a1a28', topi: 'topi', n: 2, tinggi: 1.12, buka: 'Permisi, Bang. Uang keamanan bulan ini.', tolak: 'Oh, gitu ya, Bang?', ancam: 'Kalau ditolak, mereka nongkrong dan pembeli jadi gelisah.' },
  { nama: 'Laskar Kopi Pahit', jatah: rb(30), w: '#4a3420', w2: '#d8a24a', topi: 'topi', n: 2, tinggi: 1.15, buka: 'Bang, setoran buat ngopi anak-anak.', tolak: 'Wah, pelit amat, Bang.', ancam: 'Kalau ditolak, pembeli gelisah lebih cepat.' },
  { nama: 'Barisan Sandal Jepit', jatah: rb(60), w: '#1f4a44', w2: '#e2503c', topi: 'peci', n: 3, tinggi: 1.16, buka: 'Ini wilayah kami, Bang. Ada iurannya.', tolak: 'Mangkuknya bagus ya. Sayang kalau pecah.', ancam: 'Kalau ditolak, dua mangkukmu pecah.' },
  { nama: 'Gerombolan Kumis Baja', jatah: rb(150), w: '#26262e', w2: '#c9301f', topi: 'peci', n: 3, tinggi: 1.2, buka: 'Bang! Jatah minggu ini mana?', tolak: 'Angkut bahannya!', ancam: 'Kalau ditolak, mangkuk pecah dan bahan diangkut.' },
  { nama: 'Pasukan Macan Ompong', jatah: rb(400), w: '#c98a1e', w2: '#1d1a20', topi: 'topi', n: 4, tinggi: 1.24, buka: 'Siapa yang izinin jualan di sini, hah?', tolak: 'Laci uangnya sekalian!', ancam: 'Kalau ditolak, mangkuk pecah, bahan diangkut, dan laci uang dikuras.' }
];
const gayaOrmas = l => { const O = ORMAS[l - 1], K = ['#a5704a', '#96623f', '#b07a52', '#8c5a3a']; return Array.from({ length: O.n }, (_, i) => ({ baju: O.w, pola: { [O.w]: [l === 5 ? 1 : 3, O.w2] }, celana: l === 2 ? '#3a3f34' : '#22222c', lengan: 'pendek', sepatu: '#1d1a20', sol: '#1d1a20', rambut: '#1d1618', rambutGaya: i % 2 ? 'peci' : O.topi, topi: i % 2 ? '#1d1a20' : O.w2, kulit: K[i], gemuk: 1, kumis: l > 3 || i < 2 ? 1 : 0, tinggi: O.tinggi + (i ? -.05 - i * .01 : .04) })); };
const GAYA_JAGA = [
  { baju: '#4f7a3f', celana: '#3f5a34', rambut: '#231a1c', rambutGaya: 'topi', topi: '#3f6a34', kulit: KULIT[2], sepatu: '#23232b', tinggi: 1.02 },
  { baju: '#f3f1ea', kerah: '#26324e', celana: '#26324e', rambut: '#231a1c', rambutGaya: 'topi', topi: '#26324e', kulit: KULIT[1], sepatu: '#1d1a20', kumis: 1, tinggi: 1.08 },
  { baju: '#23222a', dalam: '#e2503c', celana: '#23222a', lengan: 'panjang', rambut: '#1d1618', rambutGaya: 'peci', topi: '#c9301f', kulit: KULIT[2], sepatu: '#3a2a24', kumis: 1, tinggi: 1.12 },
  { baju: '#c9402c', celana: '#2a2f3a', rambut: '#1d1618', rambutGaya: 'poni', kulit: '#b07a52', sepatu: '#23232b', gemuk: 1, tinggi: 1.2 },
  { baju: '#1d1e26', dalam: '#f4f1e8', kerah: '#e0b23a', celana: '#1d1e26', lengan: 'panjang', rambut: '#c9ccd2', rambutGaya: 'poni', kulit: '#a5704a', sepatu: '#111', gemuk: 1, kumis: 1, tinggi: 1.26 }];
const GAYA_KERJA = {
  kasir: { baju: '#fbf3e2', celana: '#2f3442', celemek: '#c9402c', rambut: '#2a1c1e', rambutGaya: 'panjang', cewek: 1, bawah: 'rok', kulit: KULIT[1] },
  minum: { baju: '#7fd0e0', celana: '#33485a', celemek: '#fff6e6', rambut: '#4a2f2a', rambutGaya: 'panjang', cewek: 1, bawah: 'rok', kulit: KULIT[0] },
  cuci: { baju: '#e9b23a', celana: '#3f4a63', celemek: '#4f8f86', rambut: '#231a1c', rambutGaya: 'topi', topi: '#1f58a8', kulit: KULIT[1] },
  potong: { baju: '#d98aa0', celana: '#5a4a6a', celemek: '#f4ead2', rambut: '#f0d9c0', rambutGaya: 'hijab', cewek: 1, lengan: 'panjang', bawah: 'rok', rokPanjang: 1, kulit: KULIT[0] },
  koki: { baju: '#fbf8f0', celana: '#33384a', celemek: '#c9402c', rambut: '#231a1c', rambutGaya: 'peci', topi: '#fbf8f0', lengan: 'panjang', kulit: KULIT[1] },
  koki2: { baju: '#fbf8f0', celana: '#33384a', celemek: '#2f86d8', rambut: '#3a2226', rambutGaya: 'kuncir', cewek: 1, lengan: 'panjang', kulit: KULIT[0] },
  koki3: { baju: '#fbf8f0', celana: '#33384a', celemek: '#4aa86a', rambut: '#c9ccd2', rambutGaya: 'peci', topi: '#fbf8f0', lengan: 'panjang', gemuk: 1, kumis: 1, kulit: KULIT[2], tinggi: 1.05 },
  waiter: { baju: '#fbfbf6', dalam: '#c9402c', kerah: '#23252d', celana: '#23252d', celemek: '#2b2e38', rambut: '#2a1c1e', rambutGaya: 'poni', lengan: 'panjang', kulit: KULIT[1] },
  waiter2: { baju: '#fbfbf6', dalam: '#2f86d8', kerah: '#23252d', celana: '#23252d', celemek: '#2b2e38', rambut: '#4a2f2a', rambutGaya: 'kuncir', cewek: 1, lengan: 'panjang', kulit: KULIT[0] },
  waiter3: { baju: '#fbfbf6', dalam: '#4aa86a', kerah: '#23252d', celana: '#23252d', celemek: '#2b2e38', rambut: '#1f171a', rambutGaya: 'peci', topi: '#23252d', lengan: 'panjang', kulit: KULIT[2], tinggi: 1.04 },
  ob: { baju: '#4f7fa8', dalam: '#f0ead8', kerah: '#2f567a', celana: '#2f3a4a', rambut: '#231a1c', rambutGaya: 'topi', topi: '#2f567a', kulit: KULIT[2] },
  belanja: { baju: '#5f8f52', celana: '#3a3f4e', rambut: '#2a1c1e', rambutGaya: 'caping', kulit: KULIT[2], tas: '#c9793a' }
};
const GAYA_KURIR = { baju: '#2f9a52', dalam: '#262a33', kerah: '#262a33', celana: '#2f3442', rambut: '#1f1a1c', rambutGaya: 'poni', lengan: 'panjang', kulit: KULIT[2], sepatu: '#2a2c33', tas: '#2f9a52' };

/* ---------- bentuk bahan premium, satu porsi di sekitar titik asal ---------- */
const BPREM = {
  kambing(g, x, y, z, s, R) { for (const k of [-1, 1]) { const a = k * .35, c = x + k * .026 * s; g.add(new T.SphereGeometry(.03 * s, 12, 9), k > 0 ? '#8a4322' : '#a0552b', mat(c, y + .02 * s, z + .012 * s, 0, a, 0, 1, .75, 1.35)); g.add(new T.SphereGeometry(.024 * s, 10, 7), '#c47a3e', mat(c + .004, y + .03 * s, z + .02 * s, 0, a, 0, .8, .5, 1)); g.tulang([c, y + .02 * s, z - .02 * s], [c + k * .02 * s, y + .035 * s, z - .085 * s], .0065 * s, '#f6ead6'); g.bola(.0105 * s, '#fbf3e4', c + k * .02 * s, y + .036 * s, z - .088 * s); } },
  tuna(g, x, y, z, s) { for (let i = 0; i < 3; i++) { const a = (i - 1) * .22, c = x + (i - 1) * .034 * s; g.box(.03 * s, .022 * s, .082 * s, '#d8425a', c, y + .018 * s + i * .003, z, .12, a, .28); g.box(.031 * s, .004 * s, .083 * s, '#7a4a36', c, y + .03 * s + i * .003, z, .12, a, .28); for (const q of [-.022, .004, .028]) g.box(.0315 * s, .015 * s, .004 * s, '#f0909c', c, y + .017 * s + i * .003, z + q * s, .12, a, .28); } },
  wagyu(g, x, y, z, s) { for (let i = 0; i < 4; i++) { const a = i * 1.45 + .3, c = x + Math.cos(a) * .026 * s, d = z + Math.sin(a) * .026 * s; g.add(new T.CylinderGeometry(.031 * s, .034 * s, .012 * s, 14), '#b8323a', mat(c, y + .014 * s + i * .009 * s, d, .28, a, .2, 1.25, 1, .85)); for (let k = 0; k < 4; k++) g.box(.044 * s, .003 * s, .0045 * s, '#ffe6de', c, y + .0205 * s + i * .009 * s, d - .017 * s + k * .012 * s, .28, a + k * .25, .2); } },
  lobster(g, x, y, z, s) { const W = '#e2371f', W2 = '#f2653a'; for (let i = 0; i < 6; i++) { const u = i / 5, a = -.9 + u * 1.5, r = (.027 - u * .011) * s; g.add(new T.SphereGeometry(r, 12, 9), i % 2 ? W : W2, mat(x + Math.sin(a) * .05 * s, y + r * .85, z + (u - .4) * .11 * s, 0, a * .5, 0, 1.15, .95, .8)); } for (const k of [-1, 0, 1]) g.add(new T.SphereGeometry(.016 * s, 9, 6), W, mat(x + Math.sin(.6) * .05 * s + k * .016 * s, y + .012 * s, z + .084 * s, 0, k * .5, 0, .8, .3, 1.5)); for (const k of [-1, 1]) { const cx = x - .042 * s + k * .042 * s, cz = z - .085 * s; g.tulang([x - .035 * s, y + .02 * s, z - .045 * s], [cx, y + .026 * s, cz + .012 * s], .007 * s, W); g.add(new T.SphereGeometry(.02 * s, 11, 8), W, mat(cx, y + .026 * s, cz, 0, k * .25, 0, .75, .6, 1.35)); g.add(new T.SphereGeometry(.011 * s, 9, 6), W2, mat(cx - k * .013 * s, y + .026 * s, cz - .014 * s, 0, k * .5, 0, .6, .6, 1.6)); g.tulang([x - .037 * s + k * .008 * s, y + .03 * s, z - .05 * s], [x - .037 * s + k * .03 * s, y + .085 * s, z - .1 * s], .0022 * s, '#f08a5a'); g.bola(.0048 * s, '#1d1418', x - .036 * s + k * .011 * s, y + .04 * s, z - .05 * s); } },
  kaviar(g, x, y, z, s, R) { g.cyl(.045 * s, .04 * s, .009 * s, '#f0c65a', x, y + .006 * s, z, 0, 0, 0, 20); g.cyl(.04 * s, .04 * s, .004 * s, '#fff6dc', x, y + .011 * s, z, 0, 0, 0, 18); for (let i = 0; i < 46; i++) { const a = i * 2.4, d = Math.sqrt(i / 46) * .034 * s; g.add(new T.SphereGeometry(.0072 * s, 6, 5), i % 5 ? '#1c1d2b' : '#3a3f5a', mat(x + Math.cos(a) * d, y + .017 * s + (1 - i / 46) * .016 * s, z + Math.sin(a) * d)); } g.add(new T.SphereGeometry(.012 * s, 8, 6), '#7cc850', mat(x + .02 * s, y + .034 * s, z, 0, .6, .4, 1.3, .25, .7)); }
};
const isiPrem = (k, sk = 1.15) => { const g = new G(); BPREM[k](g, k === 'lobster' ? .045 : .052, k === 'lobster' ? .112 : .105, .038, k === 'lobster' ? 1.1 : sk, rng(9)); return g.jadi(); };
const tumpukPrem = (g, k, R, w, d, y = 0) => { const s = 1, n = { kambing: [2, 2], tuna: [1, 2], wagyu: [2, 2], lobster: [1, 1], kaviar: [2, 2] }[k]; for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) BPREM[k](g, (n[0] > 1 ? (i - .5) * w : 0) + (k === 'lobster' ? .01 : 0), y, (n[1] > 1 ? (j - .5) * d : .01), k === 'lobster' ? 1.05 : k === 'tuna' ? 1.05 : .95, R); };

/* ---------- tabung gas di belakang gerobak ---------- */
function tabungGas() {
  const o = new T.Group(), L = [null]; const isi = (g, x, z, r, h, w) => { g.cyl(r, r, h * .62, w, x, h * .42, z, 0, 0, 0, 22); g.add(new T.SphereGeometry(r, 22, 10, 0, TAU, 0, Math.PI / 2), w, mat(x, h * .73, z, 0, 0, 0, 1, .55, 1)); g.add(new T.SphereGeometry(r, 22, 10, 0, TAU, Math.PI / 2, Math.PI / 2), w, mat(x, h * .11, z, 0, 0, 0, 1, .35, 1)); g.cyl(r * .72, r * .72, .04, '#5a6066', x, .02, z, 0, 0, 0, 18); g.add(new T.TorusGeometry(r * .5, .012, 6, 18), w, mat(x, h * .73 + r * .55 + .06, z, Math.PI / 2)); for (const a of [0, 2.1, 4.2]) g.tulang([x + Math.cos(a) * r * .5, h * .73 + r * .3, z + Math.sin(a) * r * .5], [x + Math.cos(a) * r * .5, h * .73 + r * .55 + .06, z + Math.sin(a) * r * .5], .01, w); g.cyl(.022, .026, .07, '#d9b13a', x, h * .73 + r * .55 + .02, z, 0, 0, 0, 10); g.tulang([x, h * .73 + r * .55 + .04, z], [x - .1, .72, z - .16], .009, '#e2712c'); };
  for (const f of [g => isi(g, 0, 0, .13, .36, '#6fc24a'), g => isi(g, 0, 0, .14, .46, '#e87aa8'), g => isi(g, 0, 0, .16, .58, '#3f7fd0'), g => { isi(g, -.12, 0, .15, .58, '#e08a2c'); isi(g, .2, .03, .15, .58, '#e08a2c'); }, g => { isi(g, -.14, 0, .17, 1.0, '#d8dee2'); isi(g, .23, .03, .17, 1.0, '#e2503c'); }]) { const g = new G(); f(g); const q = benda(g); q.visible = false; o.add(q); L.push(q); }
  o.position.set(1.2, 0, .74); return { o, set(l) { L.forEach((q, i) => { if (q) q.visible = i === l; }); } };
}
