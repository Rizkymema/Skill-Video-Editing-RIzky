# Skill Video Editing Rizky

Kumpulan skill Rizky **selain yang berkarakter, `mekanisme-3d`, `ide-anti-tiru`, dan `unggah-youtube`** (lima skill, satu repo; sejak 3 Des 2026 dipindah dari repo `Video AI`; skill yang fungsinya sama sudah digabung jadi satu). Semua skill ada di folder **`Skill/`**, dan skill video bernama depan **`motion-`** sesuai visualnya.

## Susunan repo
```
Skill/                    semua skill (sumber utama)
  motion-explainer/          kolase foto berlapis 2,5D (dulu skill-edit-rizky)
  otak-sutradara/       otak perencanaan semua video (dulu sutradara-edit)
  motion-ui-produk/          motion design bersih ala studio + edit video mentah (jalur edit: references|scripts|assets/edit/, dulu video-edit-motion)
  motion-teks-kinetik/         tipografi kinetik 3D (dulu teks-kinetik-3d)
  penulis-sosmed/           pendukung: konten sosial media (bukan skill video)
aset/                     gambar siap pakai (dipasang bersama motion-explainer)
sfx/                      pustaka SFX utama (dipasang bersama motion-explainer)
Hasil Video/              hasil video, satu subfolder per skill (tidak di-commit):
  motion-explainer/            <tanggal> <Judul>/ (MP4, HTML, sampul, info YouTube, _kerja) + riwayat.json
  motion-ui-produk/            <tanggal> <Judul>/ dan proyek edit video mentah (<tanggal> <nama>/)
  motion-teks-kinetik/           <tanggal> <Judul>/
pasang.ps1  README.md  AUDIT.md
```

Isi setiap skill (sejak 5 Des 2026, permintaan pengguna: "rapihkan format isi dari skill … agar formatnya seperti ini"; cara pakai tidak berubah):
```
nama-skill/
├── SKILL.md        ← wajib: instruksi utama
├── scripts/        ← kode yang dijalankan (render, validasi, konversi); jalur edit motion-ui-produk di scripts/edit/, panel AE di scripts/ae/
├── references/     ← panduan yang dibaca saat perlu; references/topik/ (salinan topik bersama), references/edit/, references/pustaka/
└── assets/         ← templat, mesin, huruf, gambar, contoh teruji (assets/contoh/), assets/edit/, assets/templat/, assets/templates/
```
Di salinan terpasang, `aset/` dan `sfx/` repo ini ikut masuk `motion-explainer/assets/aset/` dan `motion-explainer/assets/sfx/`.

## Skill
| Skill | Visual / peran | Panggil | Nama lama |
|---|---|---|---|
| `Skill/motion-explainer/` | **kolase foto berlapis** video edukasi/explainer 9:16 (30–60 dtk) dari satu file HTML (mesin Kolase 1.7: elemen hidup di dalam satu gambar + rigging lapisan + sambungan dari benda + teknik After Effects: kamera null bertumpuk, kurva Influence/Continuous, dolly, potong cocok, kedalaman bidang, jalur, hantam, finishing; bayangan jendela, sudut kertas bergetar, kata skrip, getar + invert), 10 tema dasar + **10 gaya bawaan dari reel/tutorial acuan** (satu kata: `tema: 'berkas-rahasia'` dst.) atau ikut acuan visual, gambar Flow + media berlisensi, ekspor MP4 di browser, unggah YouTube | `/motion-explainer` | `/skill-edit-rizky`, `/kolase-retro` |
| `Skill/otak-sutradara/` | **otak** (bukan satu visual): konsep, hook, storytelling, storyboard, gaya visual (20 gaya + 10 resep hasil bedah reel), campur gaya, metafora visual, kamera, motion, tipografi kinetik, transisi bermotivasi, sound design, sinkron musik, short-form, polish, QC anti tampilan AI; juga membedah video acuan jadi resep gaya baru | `/otak-sutradara` | `/sutradara-edit` |
| `Skill/motion-ui-produk/` | **motion design bersih ala studio** dari satu file HTML (gaya prompt-motion.com): teks kinetik, UI produk (kursor, chat, toggle), layar HP, grafik yang menggambar diri, bentuk/partikel, kode diketik; adegan per ketukan musik. Dua mode: dari nol, atau edit aset (video mentah, foto, logo). Mesin 15 modul, 40 jenis elemen, 7 resep gaya. **Mode edit video mentah** (`references/edit/`, `scripts/edit/`, `assets/edit/`; digabung 3 Des 2026 dari skill `video-edit-motion` karena tujuannya sama): potong jeda/ehm otomatis dari transkrip per kata, hook di depan, caption kinetik per kata, zoom, B-roll, musik ber-ducking, −14 LUFS, render dari bingkai di disk dengan suara asli, MP4 9:16/16:9/1:1 | `/motion-ui-produk` | `/video-edit-motion`, `/motion-edit-video` (kini mode edit di skill ini) |
| `Skill/motion-teks-kinetik/` | **tipografi kinetik 3D** (Three.js): tiap kata jadi huruf 3D saat diucapkan, kamera terbang antar-frasa, dunia berganti tiap ±3 dtk, efek harfiah di kata kunci; bisa digabung dengan video sendiri | `/motion-teks-kinetik` | `/teks-kinetik-3d` |
| `Skill/penulis-sosmed/` | **pendukung** (bukan skill video, jadi tanpa awalan motion): satu ide jadi naskah inti + versi Instagram, TikTok, YouTube (hook, caption, rencana konten, audit akun); hanya menulis, tidak pernah mengirim | `/penulis-sosmed` | (tetap) |

`motion-explainer` memakai pustaka `otak-sutradara` di Tahap 1–4 (brief, storyboard, QC-1/QC-2). Skill video lain di PC ini juga boleh memakai pustakanya (`~/.claude/skills/otak-sutradara/references/pustaka/`). Nama lama masih tercantum di deskripsi tiap skill, jadi menyebut nama lama dalam percakapan tetap memanggil skill yang benar.

## Isi
- `Skill/otak-sutradara/references/pustaka/` — 11 kategori: CORE, STORY, SHORT-FORM, VISUAL, TYPE, MOTION, CINEMATIC, AUDIO, STYLE, AI, POLISH. Mulai dari `references/pustaka/00-peta.md`.
- `Skill/otak-sutradara/references/pustaka/style/resep/` — 10 resep gaya (Sinema Kasus, Legenda Gelap, Piksel Kertas, Panggung Emas, Arsip Pop, Kaca Gradien, Panggung Korporat, Diorama Kreator, Berkas Rahasia, Kertas Bayang).
- `Skill/otak-sutradara/assets/templat/` — brief sutradara, storyboard, resep gaya.
- `Skill/otak-sutradara/scripts/ketukan.py` — BPM, ketukan, birama, energi, drop, hening, saran potong bervariasi, persen potongan acuan di ketukan.
- `Skill/otak-sutradara/scripts/ambil_acuan.py` — unduh video acuan publik tanpa login + bedah + ketukan → ringkasan.
- `Skill/motion-explainer/assets/templat.html` — mesin Kolase 1.7; `references/` panduan mesin (teknik After Effects ↔ mesin: `references/after-effects.md`); `assets/contoh/` konfig siap rakit (tanpa audio).
- `Skill/motion-explainer/scripts/ae/RizkyKolase.jsx` — panel After Effects (ScriptUI) untuk teknik yang sama; dipakai bila nanti menyunting di AE (belum diuji di AE).
- `aset/` — gambar siap pakai (tokoh 3D Raka + ikon 3D).
- `Hasil Video/<nama skill>/` — **hasil video per skill** (sejak 3 Des 2026): `motion-explainer/` (hasil 18 Nov–1 Des 2026 + `riwayat.json` ikut dipindah), `motion-ui-produk/`, `motion-teks-kinetik/`; tiap video `<tanggal> <Judul>/` berisi MP4, HTML, sampul, info YouTube, dan `_kerja/`. Ada di `.gitignore`, tidak pernah di-commit. Hasil lama `motion-ui-produk` dan `motion-teks-kinetik` (17 Nov–3 Des 2026, dulu di `Video AI\Hasil Video\<folder visual>\Umum\`) juga sudah dipindah ke sini.
- `sfx/` — **pustaka SFX utama** (71 SFX Epidemic per kategori, dipakai otomatis oleh `rakit`); yang di-commit hanya `README.md` + `katalog.json` (audio di `.gitignore`). Tambah SFX: `Skill/motion-explainer/scripts/pustaka_sfx.py tambah`.
- `AUDIT.md` — hasil audit skill (dipertahankan / diupgrade / digabung / ditambah) + celah mesin + catatan pemindahan dan penggantian nama.

Video, audio, musik, logo pihak lain, dan video acuan yang dibedah **tidak disimpan di repo ini** (acuan ada di `D:\automation\Video AI\Video Refrensi\`).

## Pasang di PC
```powershell
git clone https://github.com/Rizkymema/Skill-Video-Editing-RIzky.git
cd Skill-Video-Editing-RIzky
powershell -ExecutionPolicy Bypass -File .\pasang.ps1
```
`pasang.ps1` menyalin kelima skill dari `Skill\` (`motion-explainer` + `aset\` + `sfx\` ke `assets\` skill itu, `otak-sutradara`, `motion-ui-produk`, `motion-teks-kinetik`, `penulis-sosmed`) ke `%USERPROFILE%\.claude\skills\`, dengan cadangan versi lama di `.claude\skills-cadangan\`. Satu atau beberapa skill: `pasang.ps1 motion-ui-produk motion-teks-kinetik`. Salinan bernama lama (`skill-edit-rizky`, `sutradara-edit`, `teks-kinetik-3d`, `video-edit-motion`, `motion-edit-video`, `kolase-retro`) otomatis dipindah ke cadangan supaya tidak terpanggil dobel.

## Skill yang tidak ada di sini
Skill **berkarakter**: `kartun-3d`, `cerita-kartun`, `kartun-bisu`, `animasi-komik`, `film-ai`, `infografis-2d` + pintasan `video-apa-jadinya`, `motion-graphic`; serta **`mekanisme-3d`** (3D tanpa tokoh), **`ide-anti-tiru`** (pencari ide + bible visual seri), dan **`unggah-youtube`** (serah terima ke YouTube, dipakai semua skill video), ketiganya tetap di folder utama atas permintaan pengguna 3 Des 2026. Sumbernya di repo `D:\automation\Video AI` (`Skill\`, dipasang `_skills\pasang_skill.ps1`). Skill di repo ini memanggil `unggah-youtube` dengan nama skill, jadi skill itu harus terpasang dari `Video AI`.

## Ketergantungan di luar repo ini
Skill di sini memakai jalur mutlak ke infrastruktur bersama di `D:\automation\Video AI\`: agen (`.claude\agents\`: penulis-naskah, penyusun-video, pengisi-suara, penata-musik, penata-sfx, pemeriksa-video), `_bersama\audio\` (musik/SFX), `_thumbnail\` (kunci gaya `--gaya teks-kinetik-3d` dan `--gaya motion-ui-produk` tetap memakai nama lama mesin itu), `_youtube\` (uploader), `_elevenlabs\api_key.txt` (kunci **tidak** ada di repo), dan hasil semua skill di `Hasil Video\<nama skill>\` repo ini (unggah lewat `unggah-youtube` menyalin berkas ke foldernya sendiri di `Video AI\Hasil Video`). Folder `references\topik\` di tiap skill adalah salinan `Video AI\_bersama\topik\` (tidak lagi disinkronkan otomatis sejak pindah; salin ulang bila isi bersamanya berubah). Pustaka SFX (`sfx/`) dan sampul Flow baru dipakai oleh `motion-explainer`; folder `Hasil Video` repo ini dipakai `motion-explainer`, `motion-ui-produk`, dan `motion-teks-kinetik`.

Kebutuhan: Python 3.12 + Playwright (Chrome terpasang), Pillow, numpy; ffmpeg (atau `imageio_ffmpeg`) untuk klip, audio, dan `ketukan.py`; `yt-dlp` untuk `ambil_acuan.py`; Google Flow (flow-mcp) untuk gambar baru (opsional).

## Ubah skill
Sunting di `Skill/<nama>/` repo ini, commit + push, lalu jalankan `pasang.ps1` lagi. Jangan menyunting salinan di `~/.claude/skills` langsung.
