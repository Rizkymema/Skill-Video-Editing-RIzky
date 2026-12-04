# Resep: Kertas Bayang

> Asal belajar: tutorial After Effects BeTheCut Studio "Master this VIRAL REEL EDITING IN AFTER EFFECTS" (YouTube `-QYURtZEliw`, 27 m, kredit reel asli Aryan.vizuals). Reel yang dibangun ±16 dtk, 9:16: ±7 bidikan (±2,3 dtk), hampir tanpa potong keras (kamera mendorong/menggeser seluruh meja, kertas jatuh keluar), palet abu muda #d9d7d2 + abu tua #2e2e2e + biru skrip #2f7fe0 + satu merah (pin) · lembar: `D:\automation\Video AI\Video Refrensi\bethecut\2026-12-01\reel\` (+ `transkrip.md`)
> Terdekat dengan gaya: Minimalist Editorial + Handcrafted/Organic (`../gaya-visual.md`) · mesin: `motion-explainer` (Kolase 1.7, `tema: 'kertas-bayang'`) · padanan langkah AE: `motion-explainer/references/after-effects.md` §6

Satu kalimat: nasihat/rahasia kecil sebuah keahlian diceritakan di atas meja kertas kisi yang terang, di bawah bayangan jendela siang: kertas dan foto tersemat yang sudutnya terus bergetar, kalimat tebal abu dengan satu kata skrip biru, uang dan benda berjatuhan, huruf raksasa bergradien di belakang subjek, dan getar halus yang menghentak sesaat dengan warna terbalik.

## 1. DNA (10 atribut)
| Atribut | Isi |
|---|---|
| Tipografi | sans tebal (Inter 800) abu tua, kalimat pendek dua baris; **satu kata skrip/tulisan tangan biru** di tiap kalimat ("look _Plain_", "Knowing the _Right_"); huruf raksasa bergradien (radial putih → abu) di belakang benda; teks naik per kata (Fade Up) |
| Warna | kertas abu muda hampir monokrom, bayangan abu, satu biru skrip, satu merah kecil (pin, logo), sesekali warna asli benda (kostum merah) sebagai kejutan |
| Transisi | kamera menggeser seluruh meja (momentum), kertas jatuh keluar bawah (pelan → cepat) sambil memudar, adegan berikut sudah di bawahnya; benda baru naik dari bawah kabur → tajam |
| Tekstur | kisi kertas, bayangan jendela/daun Multiply, tekstur kertas di atas foto, grain 5, tepi kabur |
| Kamera | dorong masuk 1 dtk di awal, geser kanan/kiri antar-bagian, getar halus terus (2) yang menghentak (10) |
| Bahasa animasi | sudut kertas terangkat dan bergetar terus (CC Page Turn + wiggle), kertas tersemat berayun dari pin, garis menyilang tergambar (Trim Paths), uang berjatuhan, potongan puzzle merakit huruf |
| Bunyi | kertas, klik, whoosh lembut, bunyi uang, hantaman kecil saat getar menghentak; musik lo-fi/pad tenang |
| Tempo | ±2,3 dtk per bidikan, kata muncul ikut ucapan; satu hentakan per bagian |
| Komposisi | kertas utama di tengah, klip/pena/foto di pinggir sebagai lapisan depan, teks di sepertiga atas atau tepat di tengah kertas |
| Cocok untuk | tips kreator dan editing, motivasi kerja, "rahasia kecil" sebuah keahlian, belajar, produktivitas, personal branding, perbandingan "orang lain vs kamu" |

## 2. Prinsip yang dipelajari (bukti → prinsip)
- **Ruang dari cahaya, bukan dari gambar** — bayangan jendela Multiply di atas kertas datar langsung memberi waktu (siang) dan ruang. → efek `bayangan`.
- **Benda diam tidak boleh mati** — sudut kertas terus bergetar (wiggle 2,8), foto berayun dari pin. → rig `lipat`, `goyang` berporos atas.
- **Satu kata berganti suara** — huruf tebal netral + satu kata skrip biru membuat kalimat terasa ditulis tangan manusia. → penanda `_kata_`.
- **Getar sebagai napas** — Transform + Slider: getar kecil sepanjang video, menghentak di momen jatuh, plus Invert 1 bingkai. → `getar` + `negatif`.
- **Huruf sebagai latar** — "RTX" raksasa bergradien di belakang kartu grafis memberi konteks tanpa kalimat. → teks `gradien`.

## 3. Tata bahasa adegan
| Beat | Visual khas | Teks | Transisi masuk | Bunyi |
|---|---|---|---|---|
| Hook | meja kisi + bayangan jendela, kertas tersemat di tengah, sudut bergetar, garis menyilang tergambar | pertanyaan 2 baris, kata kunci `_skrip_` | (bingkai 0) kamera dorong masuk | kertas + whoosh |
| Pembalik | kertas jatuh keluar bawah, meja tetap | "Bukan soal _X_" naik per kata | `jatuh` / `sentak` | jatuh + hentakan (getar 10 + negatif) |
| Bukti 1 | uang berjatuhan di atas meja, logo/benda di tengah | kalimat pendek | `sentak` kanan | uang |
| Bukti 2 | huruf raksasa bergradien + benda naik dari bawah | kalimat pendek | `tarik` | dengung |
| Kunci | potongan merakit simbol, bayangan daun | "_detail kecil_" | `fokus` | klik puzzle |
| Penutup | tokoh/benda warna asli muncul dari bawah, judul skrip | "_kamu kagumi_" | naik dari bawah | lembut |

## 4. Preset mesin Kolase
**Tertanam di mesin sejak 1 Des 2026: `tema: 'kertas-bayang'`** + paket sinematik (`sinematik: true`). Contoh teruji: `motion-explainer/assets/contoh/kertas-bayang.konfig.js`.
```js
const KONFIG = { judul: '…', tema: 'kertas-bayang', sinematik: true,
  getar: { kuat: [[0, 2.5], ['L02.w4', 2.5], ['L02.w4+0.05', 12], ['L02.w4+0.35', 2.5]], laju: 9 } };
// cahaya:  efek: [{ jenis: 'bayangan', pola: 'jendela', kuat: .5, sudut: -20 }]   (adegan lain: 'daun', 'tirai')
// kertas:  { benda: { jenis: 'kartu', gambar: '…' }, poros: [.5, 0], goyang: { sudut: 2.5, periode: 3.2 }, rig: { jenis: 'lipat', sudut: 'kananBawah', lebar: .3, angkat: 50 } }
// kalimat: { teks: 'Kenapa edit orang lain terasa _sinematik?_', gaya: 'judul', ukuran: 70, anim: 'angkat', ikut: true }
// hentak:  efek: [{ jenis: 'negatif', t: 'L02.w4' }] + partikel { gaya: 'uang', jumlah: 26 }
// latar:   { teks: '4K', gaya: 'padat', ukuran: 720, gradien: ['#9a9a9a', '#e6e4df'], alfa: .9, z: .8 }
```

## 5. Untuk topik lain
| Topik | Kertas/foto utama | Kata skrip | Hentakan |
|---|---|---|---|
| Tips belajar | catatan kuliah tersemat | _fokus_, _paham_ | buku jatuh |
| Keuangan pribadi | struk belanja | _hemat_ | uang berjatuhan |
| Personal branding | foto profil polaroid | _kamu_ | notifikasi |
| Produktivitas | daftar tugas | _selesai_ | jam alarm |

## 6. Jangan disalin
Aset tutorial (Google Drive), logo merek di reel (BorisFX, RTX), tokoh bertopeng, kalimat asli, preset Looks/Fade Up berbayar, musik. Yang diambil hanya prinsip.
