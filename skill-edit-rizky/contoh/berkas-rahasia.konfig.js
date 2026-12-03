// Contoh Kolase 1.6 + tema berkas-rahasia (1 Des 2026): semua teknik dari tutorial AE "Destroying the Moon" (Vane Motion) dalam 14 dtk.
// Gambar uji: python scripts/gambar_uji.py _kerja/gambar (langit, bulan, bumi, roket, orang, lab). Untuk video nyata ganti dengan foto NASA/Commons (ambil_media.py) atau Flow.
// Rakit: jalankan.py rakit contoh/berkas-rahasia.konfig.js film.html --naskah contoh/berkas-rahasia.naskah.txt --kata contoh/berkas-rahasia.kata.json --narasi <narasi.mp3> --gambar _kerja/gambar
const KONFIG = {
  judul: 'Uji Kolase 1.6', rasio: '9:16', tema: 'berkas-rahasia', durasiTarget: [12, 30],
  kaburPotong: true,                         // AE Blur Transition di semua potongan
  sumber: [{ fakta: 'Project A119: rencana rahasia AU AS 1958 meledakkan bom nuklir di Bulan, kilatan terlihat dari Bumi', url: 'https://en.wikipedia.org/wiki/Project_A119' }]
};
const ADEGAN = [
  { id: 'judul', mulai: 0,
    // kamera berlapis = dua null AE: (1) putar Z 40° → 0 sambil mundur dari dekat, kurva melesat lalu melambat; (2) mulai bingkai 25, dorong pelan
    kamera: [ [[0, { putar: 40, maju: .5 }], [1.55, { putar: 0, maju: 0 }, 'ae:5,100']],
              [[.83, { maju: 0 }], [3, { maju: .16 }, 'ae:60,30']] ],
    lapis: [
      { gambar: 'langit', z: .2 },
      { gambar: 'bulan', id: 'bulan', x: 540, y: 940, lebar: 620, z: 1, putaran: 2 },
      { teks: '*MENGHANCURKAN*', gaya: 'padat', ukuran: 118, y: 560, z: 1.5, t: .12, masuk: { gaya: 'geser', dari: 'kiri' }, kilap: { tetap: true } },
      { teks: 'BULAN', gaya: 'padat', ukuran: 168, y: 752, z: 1.5, t: .2, masuk: { gaya: 'geser', dari: 'kanan' }, kilap: { tetap: true, posisi: .55 } }
    ],
    efek: [ { jenis: 'hantam', t: 1.25, warna: '#e3271d' }, { jenis: 'kilau', t: 1.25, titik: [540, 940], lama: .8, kuat: .7, sinar: 14 } ] },

  { id: 'roket', mulai: 'L02', masuk: 'samakan', samakan: 'bulan',     // potong cocok: bulan judul = bulan di langit
    kamera: [[0, { y: -240, maju: .22 }], [2.4, { y: 0, maju: 0 }, 'ae:5,100']],
    fokus: { lapis: 'roket', kuat: 12, redup: .22 },
    lapis: [
      { gambar: 'langit', z: .2 },
      { gambar: 'bulan', id: 'bulan', x: 800, y: 330, lebar: 190, z: .3 },
      { gambar: 'roket', id: 'roket', x: 520, y: 1150, tinggi: 960, z: .9 },
      { gambar: 'orang', x: 540, y: 1650, lebar: 1200, z: 2.1, jangkar: false, t: .45, masuk: { gaya: 'geser', dari: 'bawah' } }
    ] },

  { id: 'tahun', mulai: 'L03', masuk: 'sentak', arahMasuk: 'bawah', latar: { pola: 'polos', warna: '#0c1118' },
    kamera: [[0, { y: 90, zoom: 1.06 }], ['L03.w6', { y: -30, zoom: 1.13 }, 'lanjut']],
    fokus: [[0, { z: .5, kuat: 16 }], ['L03.w2', { z: 1.4, kuat: 16 }, 'inOutCubic']],   // tarik fokus: bulan → label
    lapis: [
      { gambar: 'bulan', x: 400, y: 800, lebar: 860, z: .5, hitamPutih: true },
      { gambar: 'roket', x: 870, y: 930, tinggi: 820, z: .7, hitamPutih: true, alfa: .8 },
      { teks: '1958', gaya: 'stiker', anim: 'ungkap', t: 'L03.w2-0.18', y: 1180, z: 1.4, kilap: { t: 'L03.w2+0.55' } }
    ] },

  { id: 'koran', mulai: 'L03.w6', masuk: 'kilat', warnaMasuk: '#e3271d',
    kamera: [[0, { maju: .28, x: 50 }], ['L04.w3', { maju: .06, x: 0 }, 'ae:5,100']],
    fokus: { lapis: 'koran', kuat: 11, redup: .32 },
    lapis: [
      { gambar: 'lab', z: .3, hitamPutih: true },
      { benda: { jenis: 'koran', nama: 'HARIAN SEMESTA', tanggal: '1958', judul: 'AS Pernah Mengkaji Rencana Meledakkan Bulan', sub: 'Proyek A119', foto: 'bulan', lebar: 760 },
        id: 'koran', z: 1.3, bayangan: true,
        jalur: { titik: [[1320, 1560], [860, 1080], [540, 900]], t: 0, lama: 1.25, ease: 'ae:5,90' },
        rig: { jenis: 'lengkung', sudut: [[0, 130], [1.3, 34, 'outCubic']], y: [[0, -40], [1.3, 6, 'outCubic']], x: { amp: 5, periode: 2.4 }, z: [[0, -16], [1.3, 3, 'outCubic']] } },
      { coret: 'garis', warna: 'putih', campur: 'difference', x: 540, y: 1235, lebar: 560, z: 1.3, t: 'L04', induk: 'koran' },
      { gambar: 'orang', x: 540, y: 1720, lebar: 1250, z: 2, jangkar: false, hitamPutih: true }
    ],
    efek: [ { jenis: 'kerucut', titik: [540, 70], sudut: 22, panjang: 1.05, kuat: .5, ayun: true, kedip: .35 }, { jenis: 'sorot', titik: [540, 900], r: 560, kuat: .5 } ] },

  { id: 'angkasa', mulai: 'L04.w2', masuk: 'sentak', arahMasuk: 'kanan', latar: { pola: 'polos', warna: '#04060a' },
    kamera: [ [[0, { x: -150, zoom: 1.12 }], [1.1, { x: 0, zoom: 1.05 }, 'ae:5,100']],
              [['L05', { maju: 0 }], ['L05.akhir+0.4', { maju: .22 }, 'ae:60,40']] ],
    lapis: [
      { gambar: 'langit', x: 540, y: 1250, lebar: 1300, z: .15 },
      { gambar: 'bumi', x: 130, y: 1760, lebar: 1150, z: 1.3, putaran: 1.5 },
      { gambar: 'roket', tinggi: 170, z: .9, akhir: 'L05.w2',
        jalur: { titik: [[90, 1480], [330, 1010], [640, 660], [800, 540]], t: 'L04.w3-0.1', akhir: 'L05.w2', ease: 'ae:35,55', arah: 90 } },
      { gambar: 'bulan', x: 820, y: 520, lebar: 250, z: .6 }
    ],
    efek: [ { jenis: 'hantam', t: 'L05.w2', kuat: .8 }, { jenis: 'kilau', t: 'L05.w2', titik: [820, 520], lama: 2.2, kuat: 1.2, sinar: 22 } ] }
];
