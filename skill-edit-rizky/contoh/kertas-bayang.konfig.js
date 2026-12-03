// Contoh Kolase 1.7 + tema kertas-bayang (1 Des 2026): teknik tutorial AE BeTheCut Studio (meja kertas) dalam 9 dtk.
// Gambar uji: python scripts/gambar_uji.py _kerja/gambar. Rakit: jalankan.py rakit contoh/kertas-bayang.konfig.js film.html --naskah contoh/kertas-bayang.naskah.txt --kata contoh/kertas-bayang.kata.json --narasi <narasi.mp3> --gambar _kerja/gambar
const KONFIG = {
  judul: 'Uji Kolase 1.7', rasio: '9:16', tema: 'kertas-bayang', durasiTarget: [8, 30], data: false,
  sinematik: true,
  getar: { kuat: [[0, 2.5], ['L02.w4', 2.5], ['L02.w4+0.05', 12], ['L02.w4+0.35', 2.5]], laju: 9 }
};
const KERTAS = (o) => Object.assign({ benda: { jenis: 'kartu', gambar: 'bulan', keterangan: 'arsip 1958', lebar: 560 }, x: 540, y: 1000, z: 1.1, bayangan: true,
  poros: [.5, 0], goyang: { sudut: 2.5, periode: 3.2 }, rig: { jenis: 'lipat', sudut: 'kananBawah', lebar: .3, angkat: 50 } }, o);
const ADEGAN = [
  { id: 'meja', mulai: 0,
    kamera: [ [[0, { maju: .3 }], [1.4, { maju: 0 }, 'ae:5,100']], [[.8, { maju: 0 }], ['L02', { maju: .1 }, 'lanjut']] ],
    efek: [ { jenis: 'bayangan', pola: 'jendela', kuat: .5, sudut: -20 } ],
    lapis: [
      { coret: 'garis', warna: 'rgba(60,60,60,.45)', x: 540, y: 820, lebar: 1300, tinggi: 40, putar: 28, tebal: 14, t: .1, lama: .8, z: .6 },
      { coret: 'garis', warna: 'rgba(60,60,60,.45)', x: 540, y: 900, lebar: 1300, tinggi: 40, putar: -24, tebal: 14, t: .3, lama: .8, z: .6 },
      KERTAS({ id: 'kertas' }),
      { gambar: 'roket', x: 170, y: 1600, tinggi: 380, z: 1.8, putar: -30, bayangan: true },
      { teks: 'Kenapa edit orang lain terasa _sinematik?_', gaya: 'judul', ukuran: 70, lebar: 860, y: 380, z: 1.5, anim: 'angkat', t: .1, tiap: .12 }
    ] },
  { id: 'plugin', mulai: 'L02', masuk: 'sentak', arahMasuk: 'kanan',
    efek: [ { jenis: 'bayangan', pola: 'jendela', kuat: .5, sudut: -20 }, { jenis: 'partikel', gaya: 'uang', jumlah: 26, t: .1 }, { jenis: 'negatif', t: 'L02.w4' } ],
    kamera: [ [[0, { maju: .15 }], [1.2, { maju: 0 }, 'ae:5,100']] ],
    lapis: [
      { teks: 'Bukan soal', gaya: 'judul', ukuran: 72, y: 760, z: 1.4, anim: 'angkat', t: .05 },
      { teks: '_plugin mahal._', gaya: 'judul', ukuran: 96, y: 880, z: 1.4, anim: 'angkat', t: 'L02.w3-0.1' }
    ] },
  { id: 'laptop', mulai: 'L03', masuk: 'tarik',
    efek: [ { jenis: 'bayangan', pola: 'daun', kuat: .45, sudut: 10 } ],
    kamera: [ [[0, { y: -60 }], ['L04', { y: 40 }, 'ae:40,60']] ],
    lapis: [
      { teks: '4K', gaya: 'padat', ukuran: 720, y: 820, z: .8, gradien: ['#9a9a9a', '#e6e4df'], alfa: .9, masuk: { gaya: 'naik' }, t: 0 },
      { gambar: 'bumi', x: 540, y: 980, lebar: 560, z: 1.2, bayangan: true, masuk: { gaya: 'terbang', dari: 'bawah' }, t: .1 },
      { teks: 'Bukan soal _laptop tercepat._', gaya: 'judul', ukuran: 66, lebar: 900, y: 360, z: 1.5, anim: 'angkat', t: .2 }
    ] },
  { id: 'detail', mulai: 'L04', masuk: 'fokus',
    efek: [ { jenis: 'bayangan', pola: 'tirai', kuat: .4, sudut: -12 }, { jenis: 'kilau', t: 'L04.w5', titik: [540, 1000], lama: .8, kuat: .6 } ],
    kamera: [ [[0, { maju: 0 }], ['L04.akhir+0.3', { maju: .18 }, 'ae:60,30']] ],
    lapis: [
      KERTAS({ id: 'kertas', x: 540, y: 1000, z: 1.1, rig: { jenis: 'lipat', sudut: 'kiriBawah', lebar: .34, angkat: 60, laju: 5 } }),
      { teks: 'Tapi tahu _detail kecil_', gaya: 'judul', ukuran: 74, y: 380, z: 1.5, anim: 'angkat', t: .05 },
      { teks: 'yang bikin editmu *menonjol*', gaya: 'judul', ukuran: 54, y: 480, z: 1.5, anim: 'angkat', t: 'L04.w5' }
    ] }
];
