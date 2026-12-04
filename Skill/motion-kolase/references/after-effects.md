# Teknik After Effects ↔ mesin Kolase (Claude)

Sumber: tutorial Vane Motion **"How to Animate VIRAL Reels in After Effects"** (YouTube `h3qSbrtT1aU`, 26 Nov 2026, 1 j 45 m). Tutorial itu membangun ulang satu reel bergaya @earn.edits tentang rencana meledakkan Bulan. Bahan bedah (tidak masuk repo): `D:\automation\Video AI\Video Refrensi\vane-motion\2026-12-01\` (`transkrip.md` per bab, `reel\` lembar bingkai reel, `ui\` tangkapan panel AE berisi angka).

**Prinsip pakai** (1 Des 2026, pengguna belum memasang After Effects): semua teknik di bawah **sudah ada di mesin Kolase 1.6**, jadi cukup Claude (`/motion-kolase`). Kolom AE dipakai bila nanti menyunting di After Effects: urutan langkah + angka sama, dan `scripts/ae/RizkyKolase.jsx` memasangnya dengan satu klik. Resep gaya lengkapnya: `motion-sutradara/pustaka/style/resep/berkas-rahasia.md` (tema `berkas-rahasia`).

## 1. Susunan proyek (cara kerja tutorial)
| Langkah AE | Padanan di skill ini |
|---|---|
| Import PSD **as Composition** (semua lapisan seukuran kanvas) atau **Retain Layer Sizes** (lapisan seukuran isinya; titik jangkar beda, animasi sama) | `aset.json` + `flow_kolase.py`: pelat latar + potongan PNG transparan (`references/flow.md`) |
| Folder rapi: Assets, Comps, Photoshop files, Solids | `_kerja/` (gambar, audio, konfig, ekspor) |
| Satu komposisi per adegan (1080×1920, 30 fps, ±3–10 dtk) + satu komposisi **Montage** 30 dtk berisi semua adegan + audio narasi sebagai pemandu waktu | satu `ADEGAN[]` per adegan, waktu dari rujukan narasi (`'L03.w2'`) |
| Lapisan dijadikan 3D lalu disebar di sumbu Z: latar Z 1000–4000 (diperbesar sampai penuh), tokoh Z 1000–2000, judul Z 400, depan Z 0 | `z` per lapisan: latar `.2–.3`, tokoh `.9–1`, judul `1.4–1.6`, depan `2–2.4` |
| **CC RepeTile** (Expand ke 4 arah, Tiling *Unfold*) mengisi tepi kosong saat kamera bergerak | mesin otomatis memperbesar pelat penuh (`lebih`, penutup tepi) |
| Motion Blur di semua lapisan bergerak (tidak perlu untuk null/latar) | blur gerak otomatis (`blurGerak: false` mematikan) |

## 2. Teknik per bab (nilai AE dari tutorial → kunci mesin)
| Teknik | After Effects (angka tutorial) | Mesin Kolase 1.6 |
|---|---|---|
| **Kamera + null** | Camera 50 mm, satu node; Null 3D jadi induk kamera; gerak 1: Position + Z Rotation, 0:00 putar 40° → 1:16 putar 0° dan Z −2500; Easy Ease lalu bentuk kurva di Graph Editor | `kamera: [[0, { putar: 40, maju: .5 }], [1.55, { putar: 0, maju: 0 }, 'ae:5,100']]` |
| **Rantai null** (gerakan bertumpuk) | duplikat null, hapus keyframe, gerak baru mulai bingkai 25, null saling di-parent; tiap null satu gerakan (mundur, turun memperlihatkan tokoh, kembali ke tengah, geser kanan) | `kamera: [ trek1, trek2, … ]` (x/y/putar/maju dijumlah, zoom dikali) |
| **Graph Editor / Influence** | Influence 100% + 9–10% (melesat lalu melambat), 70% + 45%, 95% + 45%, 80% + 60% | kurva `'ae:<keluar>,<masuk>'`, mis. `'ae:5,100'`, `'ae:70,45'`, `'ae:95,45'` |
| **Keyframe Continuous** | dobel klik keyframe → *Continuous*, kecepatan masuk/keluar dinaikkan sedikit: kamera sangat pelan tapi tidak pernah berhenti; Pen di titik lintasan null → lengkung halus | `'lanjut'` di keyframe ruas yang tidak boleh berhenti |
| **Potong cepat bermomentum** | gerak terakhir adegan A dipercepat kuat ke kanan (X 1145); adegan B mulai dengan kecepatan tinggi lalu melambat | `masuk: 'sentak', arahMasuk: 'kanan'` (atau `dorong`/`tarik`/`putar`) |
| **Match cut** | bulan dipusatkan; guide di sekeliling bulan di bingkai terakhir adegan A (viewer dikunci, buka viewer kedua), lapisan bulan adegan B digeser/diskalakan sampai pas, potong keras di 2:15 | `masuk: 'samakan', samakan: 'bulan'` (penjajaran otomatis + kabur 2 bingkai) |
| **Animasi tokoh** (PSD) | Pan Behind: titik jangkar di leher; Rotation 5° → −5° (0:20) → 5° (1:10), Influence 70%, `loopOut()`; lengan: jangkar di bahu, −10° → 10° (1:00) → −10° (2:00) | `poros: [u, v]` + `goyang: { sudut: 5, periode: 2.3 }`; tokoh satu gambar: `elemen` dengan `poros` di bahu (`references/gerak-elemen.md`) |
| **Koran berputar** | pre-compose, Rotation 120° → −110° (5:10), keyframe tengah 2:20 Continuous | `gerak: [[0, { putar: 120 }], [2.67, { putar: 5 }, 'lanjut'], [5.33, { putar: -110 }, 'lanjut']]` |
| **Trim Paths** | garis Pen putih, Stroke tebal, Trim Paths End 0 → 100 Easy Ease, **blend Difference** (warna di bawahnya terbalik); duplikat garis kedua | `{ coret: 'garis', warna: 'putih', campur: 'difference', t, lama }` |
| **Cahaya lampu** | Shape kerucut mengikuti lampu (anak lapisan lampu), mask persegi Feather 500, Opacity 35%, mode Add; Rotation 10° → −10° → 10° (2:20), Influence 40%, `loopOut()`; kedip mulai 2:05; Glow radius 200 + Fast Box Blur 5 | efek `{ jenis: 'kerucut', titik, sudut: 22, kuat: .5, ayun: true, kedip: .35 }` + `mekar` di grade |
| **Teks "1950s" membuka** | komposisi 1000×500; Shape Rectangle 900×300 berpojok bulat, Size 0 → penuh (1:15) dengan gagang ditarik ke kiri; teks Alpha Matte ke kotak; Animator Opacity 0 + Position turun + Blur 30, Range Selector Offset −100 → 100, Advanced: Shape *Ramp Up*, Ease High 20%, Ease Low 100%; CC Light Sweep; Drop Shadow | `{ teks: '1958', gaya: 'stiker', anim: 'ungkap', kilap: { t } }` |
| **Judul 3D** | komposisi teks 3000×3000; dua baris (warna beda), CC Light Sweep di Adjustment Layer (volume + kilau, bisa diduplikat arah lain); Position masuk dari luar layar (Shift) bingkai 5 → 20, Motion Blur; komposisi teks jadi lapisan 3D Z 400 | dua lapisan `teks` `gaya: 'padat'`, `masuk: { gaya: 'geser', dari: 'kiri'/'kanan' }`, `kilap: { tetap: true }`, `z: 1.5` |
| **Kedalaman bidang** | Camera Settings › Depth of Field on, Aperture/Blur Level 150, fokus pada koran (garis merah muda = bidang fokus) | adegan `fokus: { lapis: 'koran', kuat: 11 }` |
| **Koran terbang (CC Cylinder)** | Position 3:00 kanan luar → 5:20 tengah → 8:15 kiri luar, keyframe tengah Continuous; CC Cylinder Radius 130, Rotation X/Y/Z dikeyframe (tertiup angin), Shading Ambient 85; CC Light Sweep | `jalur: { titik: [[1320, 1560], [860, 1080], [540, 900]], lama: 1.25 }` + `rig: { jenis: 'lengkung', sudut, x, y, z }` + `kilap` |
| **Tint tahan** | Adjustment Tint abu muda, Amount 0 → 100% dengan *Toggle Hold Keyframe* (langsung hitam-putih tanpa transisi) | `hitamPutih: true` di adegan kilas balik / efek `warna` |
| **Latar meredup** | Tritone (Midtones), Blend With Original 100% → 0% (3:00 → 5:20): latar perlahan gelap, mata ke lapisan depan | `fokus: { …, redup: .3 }` (bisa keyframe) atau efek `gelap` |
| **CC Spotlight** | Cone Angle 400, Edge Softness 50, Intensity 50 | efek `{ jenis: 'sorot', titik, r: 560, kuat: .5 }` |
| **Hantaman (Impact)** | Adjustment: Motion Tile (Tile Center Y 1000 → 940 (3 bingkai) → 970 → 960 (1:25), Mirror Edges, Output 110), Turbulent Displace (Amount 30–35 → 0, Size 400, Evolution 1 putaran), Directional Blur (55 → 0 di 1:18); Influence 50% & 1–2%; solid jingga **Soft Light** 5 bingkai Opacity 100 → 0 (bisa merah) | efek `{ jenis: 'hantam', t, warna: '#ff7a1a' }` |
| **Sinar cahaya ledakan** | komposisi bulan 3000×3000 (sinar tak terpotong), CC Light Rays Radius 20, Intensity 0 (2:15) → 500 (4:00) → 200 (6:00), F9 | efek `{ jenis: 'kilau', titik, lama: 2.2, kuat: 1.2, sinar: 22 }` |
| **Jalur + Auto-Orient** | roket Scale 15%, Position dari luar bingkai ke dekat bulan, Pen pada titik → lengkung; Layer › Transform › Auto-Orient › *Orient Along Path*, Y Rotation −90°; keyframe linear lalu Bezier; lapisan dipotong saat hilang di balik bulan | `jalur: { titik, t, akhir, arah: 90 }` + `akhir` + urutan lapis |
| **Lensa** (adegan 3) | efek lensa Field of View 250 | perpindahan `putar`/`dorong` (lensa melengkung belum ada; lihat §5) |

## 3. Finishing (bab 21–29) → grade
| AE | Nilai tutorial | Mesin (`grade` / `KONFIG`) |
|---|---|---|
| Lumetri Basic | Exposure 0,2 · Contrast 10 · Highlights 50 · Shadows 20 · Whites 5 · Blacks 2 | `kontras`, `angkat` (tema `berkas-rahasia` sudah mengisinya) |
| Lumetri Hue/Sat Curves | pipet warna kulit → titik tengah dinaikkan (kontras warna lebih baik, jangan sampai jingga); pipet biru → dinaikkan | `saturasi` + `tint` |
| Lumetri Creative / Magic Bullet Duotone | suhu diturunkan sedikit, bayangan diberi biru tipis | `nada: { gelap: '#1d3a5f', kuat: .26 }` |
| Curves | gelap dinaikkan sedikit | `angkat: .05` |
| Glow / Deep Glow | Glow Radius 200–300, Threshold 90%; Deep Glow 0,01 | `mekar: { kuat: .3, radius: 220, ambang: .74 }` |
| CC Light Rays di Adjustment | dua titik sumber, Intensity 70 | efek `berkas` / `kilau` |
| Tekstur | dua gambar tekstur: satu **Overlay**, satu **Soft Light**; bintang: Levels digeser + Screen | `grain`, `debu`, `halftone` |
| Tepi kabur | Adjustment Gaussian Blur 20 + mask elips **Subtract** Feather 300 | `tepiKabur: .9` |
| Distorsi lensa | Optics Compensation FOV 10, *Reverse Lens Distortion* | — (celah, §5) |
| Kedip | Brightness & Contrast, Brightness = ekspresi `wiggle(5,5)` | `kedip: 1` |
| Blur Transition | Adjustment Gaussian Blur: 0 (−3 bingkai) → 50 (titik potong) → 0 (+3 bingkai), Easy Ease, ditempel di semua potongan | `KONFIG.kaburPotong: true` |
| Drop Shadow teks | Distance dinaikkan, Softness diatur | gaya teks `bayang: true` |

## 4. Ekspresi AE yang dipakai
- `loopOut()` — ayunan kepala/lengan/lampu berulang (di mesin: `goyang`, `ayun`, osilasi rig).
- `wiggle(5,5)` — kedip kecerahan (di mesin: `grade.kedip`).

## 5. Skrip `scripts/ae/RizkyKolase.jsx` (untuk nanti, bila After Effects sudah terpasang)
Panel satu klik yang memasang teknik di atas di komposisi aktif (sejak 1.7 juga grup **Meja kertas**: lipat sudut bergetar, getar slider, invert 1 bingkai): **Rig kamera + null**, **Tambah null bertumpuk**, **Sebar Z** (lapisan terpilih, skala dikompensasi), **Kurva AE** (Influence keluar/masuk ke keyframe terpilih), **Continuous**, **Hantam**, **Blur transisi** (di semua titik potong), **Finishing** (Lumetri + Glow + tepi kabur + lensa + kedip + grain), **Pil ungkap** (komposisi teks tahun), **Kertas terbang** (CC Cylinder + posisi), **Orient Along Path**, **Ayun loop**, **Kerucut lampu**.
- Pasang: salin `RizkyKolase.jsx` ke `C:\Program Files\Adobe\Adobe After Effects <versi>\Support Files\Scripts\ScriptUI Panels\`, buka ulang AE, lalu **Window › RizkyKolase.jsx** (panel menempel). Tanpa menyalin: **File › Scripts › Run Script File…**.
- **Belum diuji di After Effects** (AE belum ada di PC ini, 1 Des 2026; sintaksnya hanya dicek dengan Node). Nama properti efek ditulis dalam bahasa Inggris (AE versi Inggris); tiap langkah dibungkus try/catch dan yang gagal dilaporkan di akhir, jadi skrip tidak berhenti di tengah. Saat pertama dipakai: jalankan di proyek kosong dulu, laporkan pesan galatnya untuk diperbaiki.

## 6. Tutorial kedua: BeTheCut Studio (meja kertas, 1 Des 2026)
Sumber: "Master this VIRAL REEL EDITING IN AFTER EFFECTS" (YouTube `-QYURtZEliw`, 27 m, kredit asli Aryan.vizuals). Bahan: `D:\automation\Video AI\Video Refrensi\bethecut\2026-12-01\` (`transkrip.md`, `reel\`). Resep: `motion-sutradara/pustaka/style/resep/kertas-bayang.md` (tema `kertas-bayang`).
| Teknik | After Effects (tutorial) | Mesin Kolase 1.7 |
|---|---|---|
| Kertas kisi | gambar grid diperbesar + efek **Invert** (garis jadi gelap di kertas terang), mask persegi berfeather + Opacity turun | `latar: { pola: 'grid', warna, warnaGaris, jarak }` (tema `kertas-bayang` sudah memakainya) |
| Bayangan jendela | gambar bayangan jendela/daun di atas semua lapisan, mode **Multiply** | efek `{ jenis: 'bayangan', pola: 'jendela'|'tirai'|'daun' }` |
| Video di dalam foto | bingkai foto + video Opacity turun + mask persegi, tekstur kertas Multiply di atasnya | benda `kartu` (gambar/klip) + `campur: 'multiply'` untuk tekstur |
| Sudut kertas bergetar | pre-compose kertas, **CC Page Turn** (Classic UI), Fold Position = `wiggle(2,8)` (lebih cepat `wiggle(5,8)`) | `rig: { jenis: 'lipat', sudut, lebar, angkat, laju }` |
| Kertas tersemat berayun | titik jangkar di pin, Rotation dikeyframe kiri-kanan lalu disalin | `poros: [.5, 0]` + `goyang: { sudut, periode }` |
| Garis menyilang | Pen tanpa fill, stroke abu, **Trim Paths** End 0 → 100, Opacity turun, di belakang kertas | `coret: 'garis'` (warna abu transparan, `putar`, `z` rendah) |
| Kamera | Camera + Null "cam movement", Position maju 1 dtk, F9 | `kamera` + `maju`, kurva `'ae:..'` |
| Adegan jatuh | Position turun dengan F9 lalu kurva "pelan di awal, cepat di akhir" + Opacity 0 | `keluar: { gaya: 'jatuh' }` / perpindahan `jatuh`, kurva `'ae:100,10'` |
| Teks naik | preset **Text Fade Up** per kata | `anim: 'angkat'` |
| Kata skrip | huruf tebal abu + satu kata skrip biru ("look *Plain*") | penanda `_kata_` |
| Overlay uang | video uang berjatuhan di atas adegan | partikel `gaya: 'uang'` (atau `'kertas'`) |
| Gambar PNG tersemat | 3D layer + CC Page Turn + `wiggle(5,8)` | `rig: { jenis: 'lipat', laju: 5 }` |
| Huruf raksasa | teks besar, **Layer Styles › Gradient Overlay** (radial, merah → putih), 3D, naik dari bawah | teks `gradien` + `masuk: 'naik'` |
| Getar | Adjustment Layer: **Transform** Position = ekspresi terhubung **Slider Control**; Slider 2 sepanjang video, 10 di hentakan | `KONFIG.getar: { kuat: [[t, 2.5], …, [t, 12], …] }` |
| Invert sekejap | Adjustment Layer **Invert**, dipotong 1 bingkai di tengah hentakan | efek `{ jenis: 'negatif', t }` |
| Finishing | Noise 5, Looks (filter), Gaussian Blur dengan mask terbalik + feather (tepi kabur) | `sinematik: true` / `grain` / `tepiKabur` |

## 7. Celah (belum ada di mesin)
- Distorsi lensa sungguhan (Optics Compensation) — butuh jaring bingkai penuh; diakali `tepiKabur` + `vinyet`.
- Ekspor konfig → proyek After Effects (komposisi per adegan, kamera, lapisan 3D, keyframe) — bisa dibuat bila pengguna mulai memakai AE.
