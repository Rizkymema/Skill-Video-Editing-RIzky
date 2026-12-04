# Resep: Berkas Rahasia

> Asal belajar: tutorial After Effects Vane Motion "How to Animate VIRAL Reels in After Effects" (YouTube `h3qSbrtT1aU`, 26 Nov 2026, 1 j 45 m) yang membongkar satu reel bergaya @earn.edits tentang rencana meledakkan Bulan (±18 dtk, 9:16). Angka bedah reel: 5 bidikan dalam 18 dtk (±3,6 dtk/bidikan) tetapi **kamera tidak pernah berhenti** (2–4 gerakan kamera bertumpuk per bidikan), 1 potong cocok, 1 kilat merah, 1 sapuan kabur, 1 hantaman + kilau; palet #010102 #0b0b0c #f8f5f5 + merah #e3271d + jingga lampu menara · lembar: `D:\automation\Video AI\Video Refrensi\vane-motion\2026-12-01\reel\` (+ `transkrip.md`, `ui\` tangkapan nilai AE)
> Terdekat dengan gaya: Cinematic Documentary + Retro Collage (`../gaya-visual.md`) · mesin: `motion-explainer` (Kolase 1.6, `tema: 'berkas-rahasia'`) · padanan langkah AE: `motion-explainer/references/after-effects.md`

Satu kalimat: rencana/proyek rahasia yang ternyata sungguhan diceritakan sebagai film malam yang sinematik: judul miring merah-putih bercahaya, bulan/benda kunci yang dipotong-cocok ke adegan berikutnya, kilas balik hitam-putih di bawah lampu gantung, pil merah tahun yang "membuka", koran yang terbang melengkung, lalu satu hantaman cahaya.

## 1. DNA (10 atribut)
| Atribut | Isi |
|---|---|
| Tipografi | judul **sans padat miring** (Anton italic) dua baris: kata kerja merah, objek putih, kilau diam di permukaan huruf (CC Light Sweep tanpa keyframe = "volume"); label tahun/angka **pil merah sudut bulat** Inter 800 putih yang membuka dari kiri dengan huruf naik dari bawah; koran ditulis mesin (nama fiktif) |
| Warna | malam biru-hitam (#0a0c11) + jingga hangat lampu (menara, lampu meja) + putih bulan; **kilas balik hitam-putih** (ruang rapat 1950-an); satu aksen merah #e3271d untuk judul, pil, kilat. Grading: kontras +, bayangan biru dingin, hitam sedikit diangkat, glow di bagian terang |
| Transisi | **potong cocok** bulan → bulan (posisi & ukuran sama persis); **dorong kabur** ke layar monitor; **kilat merah** ke kilas balik hitam-putih; kamera **melesat ke kanan** lalu adegan baru menyambung dari kecepatan itu; **kabur 3 bingkai di setiap potongan** |
| Tekstur | dua tekstur (Overlay + Soft Light), grain halus, **tepi bingkai kabur** (lensa tua), kedip kecerahan halus (wiggle 5,5), sedikit distorsi lensa |
| Kamera | kamera 3D 50 mm di **rantai null**: tiap null satu gerakan (putar Z 40° → 0 sambil mundur; dorong pelan; turun memperlihatkan tokoh; geser ke kanan yang makin cepat), gerakannya bertumpuk; kurva "melesat lalu melambat panjang" (Influence keluar kecil, masuk 100%); keyframe **Continuous** sehingga kamera tidak pernah berhenti; kedalaman bidang (fokus ke koran, latar kabur) |
| Bahasa animasi | lapisan PSD disebar di sumbu Z (latar 2500–4000, tokoh 1000–2000, judul 400); tokoh berayun kecil di leher/bahu (±5°/±10°, loopOut); lampu gantung berayun ±10° dengan kerucut cahaya Add 35%; koran terbang lewat kamera sambil melengkung (CC Cylinder); roket mengikuti jalur melengkung (Auto-Orient) lalu hilang di balik bulan |
| Bunyi | angin rendah, whoosh di potong cocok, ketukan rendah saat pil muncul, kertas berkibar, dengung lampu, **hantaman gelap + boom** saat roket mengenai bulan, riser tipis sebelum kilau |
| Tempo | narasi rapat (±2,3 kata/dtk), bidikan ±3–4 dtk tetapi tiap 0,5–1 dtk ada perubahan di dalamnya (benda masuk, fokus pindah, kamera berganti arah); satu momen hening 0,3 dtk sebelum kilatan |
| Komposisi | benda kunci (bulan) di tengah atau sepertiga atas; judul di atas benda dengan kedalaman lebih dekat ke kamera; tokoh di tepi bawah sebagai lapisan depan gelap; koran tepat di tengah saat kamera berhenti sejenak |
| Cocok untuk | proyek/rencana rahasia yang benar terjadi (militer, luar angkasa, pemerintah), sejarah Perang Dingin, "ternyata pernah direncanakan", eksperimen ilmiah gila, misi luar angkasa, dokumen yang baru dibuka (deklasifikasi), teori yang ternyata fakta |

## 2. Prinsip yang dipelajari (bukti → prinsip)
- **Kamera bertumpuk, bukan satu keyframe panjang** — bukti 27–29,4 dtk: bulan datang dari dekat lensa sambil kamera berputar 40° lalu tegak, dan dorongan kedua mulai sebelum yang pertama selesai. Dua gerakan pendek yang bertumpuk terasa "dioperasikan manusia"; satu gerakan linear terasa templat. → mesin: `kamera: [trek1, trek2]`.
- **Kurva melesat-lalu-melambat** — bukti Graph Editor tutorial (puncak kecepatan di awal, ekor panjang). Gerak yang sampai cepat lalu "mengendap" lama memberi waktu membaca. → `'ae:5,100'`.
- **Kamera tidak pernah berhenti** — keyframe tengah dibuat Continuous: kamera melambat sangat pelan tetapi tetap bergerak. → `'lanjut'`.
- **Potong cocok dari bentuk** — bukti 29,4→29,5 dtk: bulan di judul dan bulan di langit dijajarkan dengan guide sampai ukuran & posisinya sama, lalu dipotong keras; mata tidak merasakan potongan. → `masuk: 'samakan'`.
- **Label yang membuka** — bukti 32,75–33,5 dtk: kotak merah melebar dari kiri, huruf "1950s" naik dari bawah satu per satu dengan kabur. Tahun terasa "dicetak", bukan ditempel. → `anim: 'ungkap'`.
- **Kedalaman = arah mata** — bukti 36–39 dtk: koran di bidang fokus, ruang rapat di belakangnya kabur dan digelapkan (Tritone), lampu sorot dari atas. → `fokus: { lapis, kuat, redup }` + `kerucut`.
- **Kertas hidup** — bukti 36–37 dtk: koran masuk dari kanan bawah, melengkung seperti tertiup angin, lalu tegak di tengah. → `jalur` + `rig: 'lengkung'`.
- **Satu hantaman = empat lapis** — bukti 41,75–43,75 dtk: sentakan bingkai (pantul 3×), riak, kabur searah, kilat jingga 5 bingkai, lalu sinar cahaya membesar dan mengecil menjadi bulan terang di langit. → efek `hantam` + `kilau`.
- **Finishing adalah separuh "rasa profesional"** — tutorial menghabiskan ±25 menit untuk Lumetri, kurva saturasi kulit/biru, Glow, tekstur, tepi kabur, kedip, distorsi lensa. → grade `berkas-rahasia` (`nada`, `angkat`, `mekar`, `tepiKabur`, `kedip`).

## 3. Tata bahasa adegan
| Beat | Visual khas | Teks | Transisi masuk | Bunyi |
|---|---|---|---|---|
| Hook | benda kunci (bulan/roket/gedung) di langit malam, kamera putar + mundur dari dekat lensa | judul 2 baris miring: kata kerja merah, objek putih, masuk dari kiri & kanan | (bingkai 0) | angin + hantaman pelan |
| Hantaman judul | benda kunci "dihantam" (rudal, retak, kilat) | — | — (efek `hantam` + `kilau`) | boom gelap |
| Dunia nyata | potong cocok ke benda yang sama di adegan berikut (bulan di langit), kamera mundur memperlihatkan roket/menara, tokoh di depan | — | `samakan` | whoosh tipis |
| Bukti tahun | monitor/blueprint dengan benda kunci, fokus pindah ke pil | pil merah tahun `ungkap` | `sentak` / `fokus` | ketuk rendah |
| Kilas balik | ruang rapat hitam-putih, lampu gantung berayun + berkedip, ilmuwan menunjuk peta | — | `kilat` merah | dengung lampu |
| Dokumen | koran terbang melengkung ke tengah, latar kabur + gelap | judul koran (fiktif) + coretan Difference | (lapisan) | kertas berkibar |
| Rencana | angkasa: bumi di bawah, bulan di atas, roket di jalur melengkung | — | `sentak` ke kanan | riser |
| Puncak | roket menghilang di balik bulan → hantaman + sinar | 1–2 kata (opsional) | — | hening 0,3 dtk → boom |
| Penutup / loop | kamera turun ke orang yang menatap langit (siluet), bulan terang | — | `turun` / `dorong` | ekor boom |

## 4. Preset mesin Kolase
**Tertanam di mesin `motion-explainer` sejak 1 Des 2026: cukup `tema: 'berkas-rahasia'`** (grade + finishing, aksen merah, latar biru-hitam, huruf). Contoh lengkap teruji: `motion-explainer/assets/contoh/berkas-rahasia.konfig.js`.
```js
const KONFIG = {
  judul: '…', tema: 'berkas-rahasia', rasio: '9:16',
  kaburPotong: true,                                   // kabur 3 bingkai di semua potongan (AE Blur Transition)
  musik: { sintesis: 'misteri', bpm: 78 },             // atau Epidemic: drone/ambient gelap tanpa vokal
  sumber: [/* wajib */]
};
// hook: kamera berlapis (null AE) + judul miring dua baris di depan benda kunci
//   kamera: [ [[0, { putar: 40, maju: .5 }], [1.55, { putar: 0, maju: 0 }, 'ae:5,100']],
//             [[.83, { maju: 0 }], [3, { maju: .16 }, 'ae:60,30']] ],
//   { teks: '*MENGHANCURKAN*', gaya: 'padat', ukuran: 118, y: 560, z: 1.5, masuk: { gaya: 'geser', dari: 'kiri' }, kilap: { tetap: true } },
//   { teks: 'BULAN', gaya: 'padat', ukuran: 168, y: 752, z: 1.5, masuk: { gaya: 'geser', dari: 'kanan' }, kilap: { tetap: true, posisi: .55 } },
//   efek: [{ jenis: 'hantam', t: 1.25, warna: '#e3271d' }, { jenis: 'kilau', t: 1.25, titik: [540, 940] }]
// potong cocok: adegan berikut { masuk: 'samakan', samakan: 'bulan', kamera: [[0, { y: -240, maju: .22 }], [2.4, { y: 0, maju: 0 }, 'ae:5,100']] }
// pil tahun:    { teks: '1958', gaya: 'stiker', anim: 'ungkap', t: 'L03.w2-0.18', z: 1.4 } + fokus: [[0, { z: .5 }], ['L03.w2', { z: 1.4 }, 'inOutCubic']]
// kilas balik:  masuk: 'kilat', warnaMasuk: '#e3271d'; pelat hitamPutih: true; efek kerucut { ayun: true, kedip: .35 } + sorot
// koran:        { benda: { jenis: 'koran', … }, jalur: { titik: [[1320, 1560], [860, 1080], [540, 900]], lama: 1.25, ease: 'ae:5,90' },
//                 rig: { jenis: 'lengkung', sudut: [[0, 130], [1.3, 34, 'outCubic']], y: [[0, -40], [1.3, 6]], z: [[0, -16], [1.3, 3]] } }
//               + fokus: { lapis: 'koran', kuat: 11, redup: .32 }
// roket:        { gambar: 'roket', jalur: { titik: [...], t, akhir, arah: 90 }, akhir: '<saat menghilang>' } (letakkan SEBELUM bulan di lapis)
// puncak:       efek [{ jenis: 'hantam', t }, { jenis: 'kilau', t, lama: 2.2, kuat: 1.2, sinar: 22 }]
```

## 5. Untuk topik lain
| Topik | Benda kunci (potong cocok) | Kilas balik | Pil | Puncak |
|---|---|---|---|---|
| Proyek Orion (roket bertenaga bom nuklir) | lingkaran ledakan → piring pendorong | hanggar 1958 HP | "1958" | kilat ledakan berantai |
| Operasi Mockingbird / propaganda | lensa kamera → mata | ruang redaksi HP | "1950-an" | cap "RAHASIA" `hantam` |
| Rencana kota bawah tanah / bunker | pintu baja bulat → lubang terowongan | ruang rapat lampu gantung | tahun proyek | pintu dibanting `hantam` |
| Indonesia: proyek pesawat/roket nasional | baling-baling → roda gigi | pabrik HP | tahun peluncuran | lepas landas + `kilau` |
| Eksperimen sains gila (cuaca buatan, sinyal ke luar angkasa) | piringan radar → bulan | laboratorium HP | tahun eksperimen | sinyal `kilau` |

## 6. Jangan disalin
Gambar, footage rudal/bulan hancur, nama dan kalimat reel/tutorial, file proyek Patreon, preset Magic Bullet, font "Arrow", musik. Yang diambil hanya prinsip (kamera bertumpuk, kurva, potong cocok, label membuka, kedalaman, hantaman empat lapis, finishing). Koran selalu fiktif; fakta tetap bersumber.
