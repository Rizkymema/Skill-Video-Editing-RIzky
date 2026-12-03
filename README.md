# Skill Video Editing Rizky

Kumpulan skill Rizky **selain yang berkarakter, `mekanisme-3d`, `ide-anti-tiru`, dan `unggah-youtube`** (enam skill, satu repo; sejak 3 Des 2026 dipindah dari repo `Video AI`). Lima skill video tanpa tokoh: `sutradara-edit` (otak) dan `skill-edit-rizky` (tangan) bekerja berpasangan; tiga skill motion lain berdiri sendiri tetapi boleh memakai pustaka `sutradara-edit`. Satu skill pendukung (`sosmed-agent`) ada di tabel paling bawah.

| Skill | Peran | Panggil |
|---|---|---|
| `motion-desain/` | **motion design bersih ala studio** dari satu file HTML (gaya prompt-motion.com): teks kinetik, UI produk (kursor, chat, toggle), layar HP, grafik yang menggambar diri, bentuk/partikel, kode diketik; adegan per ketukan musik. Dua mode: dari nol, atau edit aset (video mentah, foto, logo). Mesin 15 modul, 40 jenis elemen, 7 resep gaya | `/motion-desain` |
| `teks-kinetik-3d/` | **tipografi kinetik 3D** (Three.js): tiap kata jadi huruf 3D saat diucapkan, kamera terbang antar-frasa, dunia berganti tiap ±3 dtk, efek harfiah di kata kunci; bisa digabung dengan video sendiri | `/teks-kinetik-3d` |
| `video-edit-motion/` | **edit video mentah** jadi motion graphics: potong jeda/ehm otomatis dari transkrip, hook di depan, caption kinetik per kata, zoom, B-roll, musik dengan ducking, −14 LUFS | `/video-edit-motion` |
| `sosmed-agent/` | **pendukung**: satu ide jadi naskah inti + versi Instagram, TikTok, YouTube (hook, caption, rencana konten, audit akun); hanya menulis, tidak pernah mengirim | `/sosmed-agent` |
| `sutradara-edit/` | **otak**: konsep, hook, storytelling, storyboard, gaya visual (20 gaya + 8 resep hasil bedah reel), campur gaya, metafora visual, kamera, motion, tipografi kinetik, transisi bermotivasi, sound design, sinkron musik, short-form, polish, QC anti tampilan AI; juga membedah video acuan jadi resep gaya baru | `/sutradara-edit` |
| `skill-edit-rizky/` | **tangan**: video edukasi/explainer 9:16 (30–60 dtk) dari satu file HTML (mesin Kolase 1.7: elemen hidup di dalam satu gambar + rigging lapisan + sambungan dari benda + teknik After Effects: kamera null bertumpuk, kurva Influence/Continuous, dolly, potong cocok, kedalaman bidang, jalur, hantam, finishing; bayangan jendela, sudut kertas bergetar, kata skrip, getar + invert), 10 tema dasar + **10 gaya bawaan dari reel/tutorial acuan** (satu kata: `tema: 'berkas-rahasia'` dst.) atau ikut acuan visual, gambar Flow + media berlisensi, ekspor MP4 di browser, unggah YouTube | `/skill-edit-rizky` (nama lama `/kolase-retro`) |

`skill-edit-rizky` memakai pustaka `sutradara-edit` di Tahap 1–4 (brief, storyboard, QC-1/QC-2). Skill video lain di PC ini juga boleh memakai pustakanya (`~/.claude/skills/sutradara-edit/pustaka/`).

## Isi
- `sutradara-edit/pustaka/` — 11 kategori: CORE, STORY, SHORT-FORM, VISUAL, TYPE, MOTION, CINEMATIC, AUDIO, STYLE, AI, POLISH. Mulai dari `pustaka/00-peta.md`.
- `sutradara-edit/pustaka/style/resep/` — 10 resep gaya (Sinema Kasus, Legenda Gelap, Piksel Kertas, Panggung Emas, Arsip Pop, Kaca Gradien, Panggung Korporat, Diorama Kreator, Berkas Rahasia, Kertas Bayang).
- `sutradara-edit/templat/` — brief sutradara, storyboard, resep gaya.
- `sutradara-edit/scripts/ketukan.py` — BPM, ketukan, birama, energi, drop, hening, saran potong bervariasi, persen potongan acuan di ketukan.
- `sutradara-edit/scripts/ambil_acuan.py` — unduh video acuan publik tanpa login + bedah + ketukan → ringkasan.
- `skill-edit-rizky/assets/templat.html` — mesin Kolase 1.7; `references/` panduan mesin (teknik After Effects ↔ mesin: `references/after-effects.md`); `contoh/` konfig siap rakit (tanpa audio).
- `skill-edit-rizky/ae/RizkyKolase.jsx` — panel After Effects (ScriptUI) untuk teknik yang sama; dipakai bila nanti menyunting di AE (belum diuji di AE).
- `aset/` — gambar siap pakai (tokoh 3D Raka + ikon 3D).
- `Hasil Video/` — **semua hasil video skill-edit-rizky** (sejak 28 Nov 2026; MP4, HTML, sampul, info YouTube, `_kerja`); ada di `.gitignore`, tidak pernah di-commit.
- `sfx/` — **pustaka SFX utama** (71 SFX Epidemic per kategori, dipakai otomatis oleh `rakit`); yang di-commit hanya `README.md` + `katalog.json` (audio di `.gitignore`). Tambah SFX: `skill-edit-rizky/scripts/pustaka_sfx.py tambah`.
- `AUDIT.md` — hasil audit skill (dipertahankan / diupgrade / digabung / ditambah) + celah mesin.

Video, audio, musik, logo pihak lain, dan video acuan yang dibedah **tidak disimpan di repo ini** (acuan ada di `D:\automation\Video AI\Video Refrensi\`).

## Pasang di PC
```powershell
git clone https://github.com/Rizkymema/Skill-Video-Editing-RIzky.git
cd Skill-Video-Editing-RIzky
powershell -ExecutionPolicy Bypass -File .\pasang.ps1
```
`pasang.ps1` menyalin keenam skill (`skill-edit-rizky` + `aset\` + `sfx\`, `sutradara-edit`, `motion-desain`, `teks-kinetik-3d`, `video-edit-motion`, `sosmed-agent`) ke `%USERPROFILE%\.claude\skills\`, dengan cadangan versi lama di `.claude\skills-cadangan\`. Satu atau beberapa skill: `pasang.ps1 motion-desain teks-kinetik-3d`.

## Skill yang tidak ada di sini
Skill **berkarakter**: `kartun-3d`, `cerita-kartun`, `kartun-bisu`, `animasi-komik`, `film-ai`, `infografis-2d` + pintasan `video-apa-jadinya`, `motion-graphic`; serta **`mekanisme-3d`** (3D tanpa tokoh), **`ide-anti-tiru`** (pencari ide + bible visual seri), dan **`unggah-youtube`** (serah terima ke YouTube, dipakai semua skill video), ketiganya tetap di folder utama atas permintaan pengguna 3 Des 2026. Sumbernya di repo `D:\automation\Video AI` (`.claude\skills\`, dipasang `_skills\pasang_skill.ps1`). Skill di repo ini memanggil `unggah-youtube` dengan nama skill, jadi skill itu harus terpasang dari `Video AI`.

## Ketergantungan di luar repo ini
Skill di sini memakai jalur mutlak ke infrastruktur bersama di `D:\automation\Video AI\`: agen (`.claude\agents\`: penulis-naskah, penyusun-video, pengisi-suara, penata-musik, penata-sfx, pemeriksa-video), `_bersama\audio\` (musik/SFX), `_thumbnail\`, `_youtube\` (uploader), `_elevenlabs\api_key.txt` (kunci **tidak** ada di repo), dan hasilnya di `Video AI\Hasil Video\<nama skill>\`. Folder `topik\` di tiap skill adalah salinan `Video AI\_bersama\topik\` (tidak lagi disinkronkan otomatis sejak pindah; salin ulang bila isi bersamanya berubah). Pustaka SFX (`sfx/`), sampul Flow, dan folder `Hasil Video` repo ini baru dipakai oleh `skill-edit-rizky`.

Kebutuhan: Python 3.12 + Playwright (Chrome terpasang), Pillow, numpy; ffmpeg (atau `imageio_ffmpeg`) untuk klip, audio, dan `ketukan.py`; `yt-dlp` untuk `ambil_acuan.py`; Google Flow (flow-mcp) untuk gambar baru (opsional).

## Ubah skill
Sunting di repo ini, commit + push, lalu jalankan `pasang.ps1` lagi. Jangan menyunting salinan di `~/.claude/skills` langsung.
