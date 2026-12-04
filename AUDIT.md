# Audit + upgrade skill video editing (27 Nov 2026)

Permintaan: audit semua skill di repo ini, pertahankan yang bagus, upgrade yang sederhana/umum/tumpang tindih, tambahkan yang kurang, sampai menjadi *personal video-editing intelligence system*. Lanjutan: unduh beberapa video @earn.edits, bedah, dan jadikan gaya-gaya yang bisa dipakai untuk berbagai topik.

## 1. Hasil audit per bagian
| Bagian lama | Kelompok | Alasan | Tindakan |
|---|---|---|---|
| `assets/templat.html` (mesin Kolase 1.4) | **Bagus → pertahankan** | deterministik, offline, cek kualitas bawaan, ekspor MP4 di browser, perpindahan bermomentum, rig, jangkar, kustom | tidak diubah; celah yang ditemukan pustaka dicatat di §5 |
| `scripts/` (jalankan, flow_kolase, ambil_media, bedah_acuan, potong_latar, riwayat) | **Bagus → pertahankan** | alur produksi lengkap dan teruji | tidak diubah; `bedah_acuan.py` dipakai ulang oleh `Skill/otak-sutradara/scripts/ambil_acuan.py` |
| `references/mesin.md` | Bagus, **kurang lengkap** | fitur yang sudah ada belum tercatat: `volume`/`volumeSfx`/`volumeSuara`, opsi SFX berkas `ulang`/`masuk`/`dari`, kamera & easing berupa fungsi, peredaman musik 30% saat narasi | dilengkapi (diverifikasi di `templat.html`) |
| `references/gaya.md` §4 (tata bahasa perpindahan), §4a (lapisan hidup) | **Bagus → pertahankan** | hasil bedah nyata dengan bukti per detik | dirujuk dari `Skill/otak-sutradara/references/pustaka/motion/transisi.md` sebagai implementasi mesin |
| `references/gaya.md` §0.1 tabel tema ↔ `references/tema.md` | **Tumpang tindih → gabung** | dua tabel tema dengan kolom berbeda | digabung ke `tema.md` (+ kolom transisi tanda tangan & musik + peta resep → tema); `gaya.md` §0.1 jadi penunjuk + urutan menang acuan > resep/gaya > tema |
| `references/gaya.md` §0.3 kartu identitas visual (6 baris) | **Terlalu sederhana → upgrade** | tidak memuat emosi, sistem huruf, bahasa gerak, metafora, bunyi, musik, yang sengaja tidak dipakai | menjadi bagian **Brief Sutradara** (`Skill/otak-sutradara/assets/templat/brief.md`) |
| `references/gaya.md` §6 checklist kontak | Bagus, **kurang** | hanya teknis-visual; tidak menilai cerita, audio, anti tampilan AI | ditambah butir 14 → QC-1 `Skill/otak-sutradara/references/pustaka/polish/qc.md` |
| `references/flow.md` §6 "catatan lama" | **Outdated / tumpang tindih** | menggandakan `klip.md` | dipadatkan jadi penunjuk |
| `references/riset.md` §3 | **Outdated** | merujuk `visual-animasi-2d/scripts/ambil_footage.py` (skill lain, nama lama) | diganti `scripts/ambil_media.py` skill ini |
| `SKILL.md` paragraf Kolase 1.2/1.3/1.4 | **Tumpang tindih** | riwayat panjang di kepala skill, isinya sudah ada di references | dipadatkan jadi satu ringkasan fitur per versi + penunjuk |
| `SKILL.md` alur Tahap 1–4 | Bagus, **terlalu teknis** | alur produksi kuat, tetapi keputusan kreatif (hook, struktur, metafora, transisi bermotivasi, bunyi, musik, QC) belum punya pedoman | disambungkan ke pustaka: dialog **Gaya**, Brief Sutradara, storyboard + fungsi + metafora + motivasi transisi, QC-1/QC-2, `ketukan.py` |
| `references/klip.md`, `data-media.md`, `acuan.md`, `kemasan.md` | **Bagus → pertahankan** | spesifik dan teruji | tidak diubah |
| `assets/contoh/*`, `aset/*` | **Bagus → pertahankan** | contoh teruji + aset konsisten | tidak diubah; `assets/contoh/prompt-ai` dipakai untuk menguji preset resep |
| Pengetahuan editing umum (pacing, J/L-cut, prinsip animasi, tipografi, sound design, musik, gaya, QC) | **Kurang → tambah** | belum ada sama sekali di repo | skill baru `otak-sutradara` (§2) |
| Skill video lain di PC (motion-graphic, motion-teks-kinetik, motion-edit-video, infografis-2d, kartun-3d, film-ai, …) | Di luar repo → **tidak disunting** | aturan repo: jangan menyunting skill lain | boleh memakai pustaka `~/.claude/skills/otak-sutradara/references/pustaka/` (brief + storyboard sama) |
| Tren/efek tanpa fungsi (glow, partikel, transisi heboh) | **Tidak diprioritaskan** | bertentangan dengan Hukum Sutradara | dibatasi di `polish/qc.md` §6 (anggaran efek) |

## 2. Struktur baru
```
Skill/motion-explainer/      mesin produksi (tangan)  — Tahap 1–5, mesin Kolase, unggah YouTube
Skill/otak-sutradara/        otak                      — /otak-sutradara
  SKILL.md             mode A rencana penuh · B konsultasi · C QC · D bedah acuan → resep gaya
  references/pustaka/00-peta.md   Hukum Sutradara, peta 11 kategori, cari cepat, 15 langkah, kontrak format
  references/pustaka/core/        editing.md
  references/pustaka/story/       cerita.md
  references/pustaka/short-form/  short-form.md
  references/pustaka/visual/      metafora.md · komposisi.md
  references/pustaka/type/        tipografi-kinetik.md
  references/pustaka/motion/      prinsip-animasi.md · transisi.md · kolase-editorial.md · ui-digital.md
  references/pustaka/cinematic/   kamera.md
  references/pustaka/audio/       sound-design.md · musik.md
  references/pustaka/style/       gaya-visual.md (20 gaya) · campur-gaya.md · warna-tekstur.md · bahasa-earnedits.md · resep/ (8 resep)
  references/pustaka/ai/          alur-ai.md
  references/pustaka/polish/      qc.md
  assets/templat/             brief.md · storyboard.md · resep-gaya.md
  scripts/             ketukan.py · ambil_acuan.py
```
Setiap teknik ditulis **kapan → kenapa → cara (angka patokan) → hindari → di mesin Kolase → di editor lain**; tiap modul ditutup *Cek cepat*, *Celah mesin*, dan *Teknik modern*.

## 3. Cakupan permintaan (nomor = poin permintaan)
| # | Permintaan | Di mana |
|---|---|---|
| 1 | audit | dokumen ini §1 |
| 2 | editing fundamentals (17 teknik) | `core/editing.md` §1–17 + peta tempo 45 dtk + J/L-cut untuk editing berbasis narasi |
| 3 | storytelling (15 teknik) | `story/cerita.md` (+ 8 jenis hook, cerita mikro 15/30/45/60 dtk, contoh "Waktu terus berjalan") |
| 4 | kinetic typography (16) | `type/tipografi-kinetik.md` |
| 5 | cinematic motion / kamera (15) | `cinematic/kamera.md` |
| 6 | bahasa visual earn.edits (5 kelompok) | `style/bahasa-earnedits.md` + `style/warna-tekstur.md` + `style/resep/` |
| 7 | kolase / editorial (13) | `motion/kolase-editorial.md` |
| 8 | UI / digital (15) | `motion/ui-digital.md` |
| 9 | metafora visual | `visual/metafora.md` (metode 5 langkah + bank 50 konsep + metafora berlapis + saringan klise) |
| 10 | sound design (15) | `audio/sound-design.md` |
| 11 | music sync | `audio/musik.md` + **`scripts/ketukan.py`** (baru, teruji) |
| 12 | transisi lanjutan (13) | `motion/transisi.md` (motivasi dulu) |
| 13 | mikro-animasi & polish | `motion/prinsip-animasi.md` §5 |
| 14 | prinsip animasi + tangga easing | `motion/prinsip-animasi.md` §3–4 |
| 15 | color grading per suasana | `style/warna-tekstur.md` §1 |
| 16 | 20 gaya visual (10 atribut) | `style/gaya-visual.md` (+ Pilih cepat + peta ke tema mesin) |
| 17 | campur gaya | `style/campur-gaya.md` (aturan dominan ≥ 70%, matriks, 8 campuran jadi) |
| 18 | alur AI | `ai/alur-ai.md` |
| 19 | short-form | `short-form/short-form.md` (+ 8 struktur alternatif) |
| 20 | QC | `polish/qc.md` (BLOKIR/PENTING/POLES, QC-1/QC-2) |
| 21 | jangan terlihat AI | `polish/qc.md` §6 (tanda, batas, anggaran efek, uji hapus) + Hukum Sutradara |
| 22 | struktur 11 kategori | §2 di atas, `references/pustaka/00-peta.md` |
| 23 | prioritas | Hukum Sutradara (`00-peta.md` §1), menang atas aturan lain |
| lanjutan | unduh + bedah reel → gaya | 9 reel dibedah (8 @earn.edits + 1 @t1mline), **8 resep** di `style/resep/`, alur berulang: mode D + `scripts/ambil_acuan.py` |

## 4. Bedah reel @earn.edits (27 Nov 2026)
- Diunduh tanpa login/cookie (yt-dlp) ke `D:\automation\Video AI\Video Refrensi\earn.edits\reel-2026-11-27\` (video + lembar bedah, **tidak masuk repo**). Ringkasan: `ringkasan-acuan.md` di folder itu.
- 7 resep: Sinema Kasus, Legenda Gelap, Piksel Kertas, Panggung Emas, Arsip Pop, Kaca Gradien (2 reel), Panggung Korporat. Nama orisinal; yang dipelajari hanya prinsip.
- Tambahan atas permintaan pengguna: reel @t1mline `DgGzUj-Sgik` (59,5 dtk, 16:9, 34 potongan, 1,7 dtk/bidikan, 21% di ketukan) → resep **Diorama Kreator**, dibedah lewat `ambil_acuan.py` ke `D:\automation\Video AI\Video Refrensi\t1mline\reel-2026-11-27\`.
- Temuan terukur: video **bercerita** dipotong ikut kalimat (hanya 0–25% potongan di ketukan, rata bidikan 3–4,3 dtk tetapi selalu ada perubahan di dalam bidikan tiap 0,5–1 dtk); **promosi/pengumuman** lebih cepat (1,5–2,1 dtk) dan boleh lebih ikut ketukan (hingga 56%). Masuk ke `audio/musik.md`, `polish/qc.md` §6, dan `resep/README.md`.

## 5. Celah mesin (usulan pengembangan `templat.html`, berurutan menurut manfaat)
Belum dikerjakan (mesin sengaja tidak diubah di upgrade ini). Tiap fitur baru: tambah ke `templat.html`, rakit `assets/contoh/n250` + `assets/contoh/ai-mikir`, `cek` BERES, catat di `mesin.md`.
| Prioritas | Fitur | Untuk | Akali sementara |
|---|---|---|---|
| 1 | Rujukan ketukan di waktu (`'B16'`, `KONFIG.ketukan` dari `ketukan.py`) | sinkron musik tanpa hitung manual | tempel `const KETUKAN` + `KETUKAN.drop[0] - mulai` |
| 1 | Cek anti tampilan AI di `cek` (efek per adegan, transisi heboh berturut-turut, % potongan di ketukan, unsur bergerak sekaligus) | QC otomatis | hitung manual dengan `polish/qc.md` §6 |
| 1 | `jedaSengaja`: izinkan jeda narasi > 0,6 dtk yang ditandai | "tahan napas" sebelum payoff | jeda ≤ 0,6 dtk + gerak melambat |
| 2 | Teks: tracking beranimasi, mask reveal, per huruf (`anim: 'topeng'`, `'lacak'`) | tipografi sinematik/editorial | benda `kustom` + `c.letterSpacing`, `panel` + `gerak` |
| 2 | Grade: aberasi warna (`ca`), bloom/halation, kedip film, goresan, pita VHS | resep Sinema Kasus, gaya Retro/Analog | `glitch` singkat, `garis`, `cahaya` |
| 2 | Perpindahan `sobek` (kertas robek) | kolase, Arsip Pop | `tutup` + PNG tepi sobek |
| 2 | `klip.laju` keyframe (speed ramp sejati) | velocity edit di klip | kamera keyframe inExpo → outQuart |
| 3 | Huruf piksel, teks gradien emas/krom, teks neon | Piksel Kertas, Panggung Emas, Cyberpunk | Anton + bayang keras, `kilap` |
| 3 | Benda UI: kursor, daftar gulir/feed, grafik garis/donat, widget dashboard | `motion/ui-digital.md` | sketsa `kustom` di modul itu |
| 3 | Backdrop blur (kaca buram) | Kaca Gradien, Futuristic UI | kotak putih 75% + bayangan |
| 3 | Transisi liquid/displacement, morph bentuk, topeng dari alfa potongan (`bingkai.bentuk: 'gambar'`) | transisi bermotivasi bentuk | `cocok` dua gambar, `iris`, klip Flow |
| 3 | Parallax dari peta kedalaman satu foto, fokus kedalaman otomatis (`KONFIG.fokus`) | 2,5D dari satu gambar | potong lapisan di Flow (pelat + potongan) |
| 4 | `KONFIG.patah` (on twos global), kamera `'lompat'` (jump cut), cek loop (bingkai akhir vs awal), peta retensi per 3 dtk | Piksel Kertas, short-form | easing tangga, keyframe bertangga |
| ✓ | Tema baru dari resep | **selesai 27 Nov 2026**: 8 tema bawaan `sinema-kasus` … `diorama-kreator` di `TEMA` + `GRADE_DASAR` | — |
| ✓ | Elemen hidup + rigging lapisan + sambungan dari benda (Kolase 1.5) | **selesai 27 Nov 2026** (bedah reel `Del7Vohuw9D`): `elemen` di dalam satu gambar, gerak sekunder (`putaran`/`goyang`/`denyut`/`ombak`/`arus`/`kedip`), `poros` `[u, v]`, `condong`, `induk`, perpindahan `lubang`/`portal`/`sapu`/`lepas`, efek `kerucut`/`jendela`, `scripts/elemen.py`, `references/gerak-elemen.md`. Sebagian menutup baris "morph bentuk" dan "2,5D dari satu gambar" di atas (lubang/portal dari benda; satu foto dihidupkan per bagian) | — |
| ✓ | Teknik After Effects dari tutorial Vane Motion (Kolase 1.6) | **selesai 1 Des 2026**: kamera `maju` + berlapis, kurva `'ae:..'`/`'lanjut'`, `fokus` (menutup sebagian "fokus kedalaman" di atas), `samakan` (potong cocok, menutup sebagian "morph bentuk"), `jalur`, rig `lengkung`, teks `ungkap` (menutup sebagian "mask reveal per huruf"), efek `hantam`, grade `mekar`/`kedip`/`tepiKabur`/`nada`/`angkat` (menutup bloom + kedip film; aberasi/VHS belum), `kaburPotong`, tema `berkas-rahasia`; padanan AE `Skill/motion-explainer/references/after-effects.md` + `scripts/ae/RizkyKolase.jsx` | — |
| ✓ | Teknik tutorial AE BeTheCut Studio (Kolase 1.7) | **selesai 1 Des 2026**: efek `bayangan`, rig `lipat`, kata `_skrip_`, `anim: 'angkat'`, teks `gradien` (menutup "teks gradien" prioritas 3), partikel `uang`/`kertas`, `getar`, efek `negatif`, tema `kertas-bayang` | — |

Rincian per modul ada di bagian *Celah mesin* masing-masing.

## 6. Teknik modern yang ditambahkan (ringkas)
| Teknik | Manfaat | Modul |
|---|---|---|
| Hook visual tanpa suara (silent-first) | banyak penonton menggulir tanpa suara; hook harus terbaca dari gambar | `story/cerita.md`, `short-form.md` |
| Loop kalimat (kalimat akhir mengalir ke L01) | nilai tonton ulang | `short-form.md` §7 |
| Re-hook tiap 8–12 dtk | menahan retensi di tengah | `short-form.md` |
| Teks di belakang subjek | kedalaman 3 lapis, terlihat "didesain" | `type/`, `visual/komposisi.md`, resep Panggung Emas |
| Gambar di dalam kalimat | contoh konkret tepat di kata | resep Kaca Gradien, `type/` |
| Metafora harfiah surealis | hook kuat dari ungkapan sehari-hari | `visual/metafora.md` |
| Warna selektif sebagai makna (kuasa, fokus) | mata langsung ke inti tanpa panah | resep Arsip Pop, Panggung Korporat |
| Layar di dalam adegan membawa data | data terasa nyata, kamera bisa menyelam | resep Sinema Kasus, `motion/ui-digital.md` |
| Lingkungan sama, isi berubah (musim/waktu) | membuktikan perubahan tanpa teks | resep Legenda Gelap, `motion/transisi.md` |
| Siluet peta panas (thermal) | misteri + gaya tanpa wajah | resep Panggung Emas |
| Morph bingkai awal/akhir AI, parallax peta kedalaman, relight AI | transisi & 2,5D dari gambar diam | `ai/alur-ai.md`, `cinematic/kamera.md` |
| Edit dipimpin bunyi, speed ramp di ketukan, stem musik per babak | energi tanpa menambah potongan | `audio/` |
| Kurva easing tanda tangan per seri, gerak hold-then-snap | identitas gerak | `motion/prinsip-animasi.md` |
| Halation + grain per seri | finishing film yang konsisten | `style/warna-tekstur.md` |

## 7. Verifikasi
- `ketukan.py`: trek sintetis 120 BPM (hening 15–16 dtk, drop 16 dtk) → BPM 119,8, ketukan & awal birama tepat ±1 bingkai, drop 15,97, "tahan" 15,00; musik nyata `D:\Sound\Backsound\Cinematic Epic\` → 129,5 BPM, drop 31,6 dtk; 8 reel → persen potongan di ketukan (§4).
- `ambil_acuan.py`: diuji pada 1 URL reel (unduh tanpa cookie berhasil) + 7 berkas lokal → bedah + ketukan + `ringkasan-acuan.md`.
- Preset resep **Sinema Kasus** ditempel ke `assets/contoh/prompt-ai` → `rakit` OK, tidak ada galat konfig, `kontak` dilihat (judul Inter tipis, grade biru dingin). `cek` memberi 2 SALAH: caption pil menutupi kartu (→ caption di preset resep dijadikan opsional + peringatan) dan durasi di luar `durasiTarget` karena contoh dirakit tanpa audio narasi (bukan karena preset). Preset **Diorama Kreator** juga diuji (preset + latar tiga "ruang warna" + sorot): tidak ada galat, latar tampil benar; temuan: efek `sorot` ikut menggelapkan teks di luar lingkarannya (dicatat di resep). Preset 6 resep lain belum diuji di mesin.
- Tautan relatif antar-modul diperiksa otomatis: semua ada (satu pengecualian disengaja: templat resep relatif ke folder `resep/`).
- Belum: video baru end-to-end dengan resep (butuh topik + narasi), uji `pasang.ps1` di PC lain.

## 8. Skill mana yang ada di repo ini (3 Des 2026, keadaan akhir)
Permintaan pengguna: kumpulkan skill di repo ini dan rapikan, **kecuali** skill berkarakter; setelah itu pengguna meminta `mekanisme-3d`, `ide-anti-tiru`, dan `unggah-youtube` tetap di folder utama `D:\automation\Video AI`.

| Skill | Sumber utama sekarang | Asal / catatan |
|---|---|---|
| `otak-sutradara`, `motion-explainer` | repo ini | sejak 27 Nov 2026 |
| `motion-ui-produk` | repo ini | dari `Video AI\Skill` (belum pernah di-commit di sana); 53 berkas, mesin 15 modul |
| `motion-teks-kinetik` | repo ini | dari `Video AI\Skill` (3 perubahan belum di-commit ikut terbawa); 23 berkas, Three.js |
| `motion-edit-video` | repo ini | hanya ada di `~/.claude/skills`, tidak pernah ada di repo mana pun; 27 berkas |
| `penulis-sosmed` | repo ini | hanya ada di `~/.claude/skills`; 6 berkas (hanya nama bisnis publik JOHAN GARAGE dan johangarage.com) |
| skill berkarakter: `kartun-3d`, `cerita-kartun`, `kartun-bisu`, `animasi-komik`, `film-ai`, `infografis-2d`, `video-apa-jadinya`, `motion-graphic` | `Video AI\Skill` | dikecualikan atas permintaan pengguna |
| `mekanisme-3d`, `ide-anti-tiru`, `unggah-youtube` | `Video AI\Skill` | sempat dipindah lalu dikembalikan atas permintaan pengguna; SHA1 identik dengan cadangan asli dan `git status` di `Video AI` bersih untuk ketiganya |

Dilakukan: cadangan penuh (`~/.claude/skills-cadangan/2026-12-03-pindah-motion/` dan `...-pindah-sisa/`), salin + verifikasi SHA1 per berkas, hapus `motion-ui-produk`, `motion-teks-kinetik` dari `Video AI\Skill` (supaya `pasang_skill.ps1` di sana tidak menimpa versi baru), catatan pindah di `Video AI\README.md` + `CLAUDE.md`, `pasang.ps1` memasang keenam skill repo ini. Tidak ada berkas audio/video/gambar/kunci/`kit` CapCut di skill yang dipindah (repo ini publik; kunci ElevenLabs tetap di `Video AI\_elevenlabs\`).
Penghapusan `motion-ui-produk`/`motion-teks-kinetik` di `Video AI` belum di-commit di repo itu (`motion-teks-kinetik` terlacak di sana; `motion-ui-produk` tidak pernah terlacak).

**Belum diubah (sengaja)**: isi dan perilaku skill yang dipindah (jalur hasil `Video AI\Hasil Video\<skill>`, SFX lewat agen `penata-sfx`, sampul lewat `_thumbnail`); standar baru motion-explainer (pustaka `sfx/` + bunyi muncul cocok, sampul Flow, folder `Hasil Video` repo) belum diterapkan ke mereka; infrastruktur bersama di `Video AI` (agen, `_bersama`, `_thumbnail`, `_youtube` beserta token dan Task Scheduler, `_elevenlabs`) tidak dipindah; zip web `Skill video\_skill-web\` untuk skill yang pindah tidak lagi dibuat otomatis oleh `buat_zip_web.ps1`; folder `references\topik\` di skill yang pindah (salinan `Video AI\_bersama\topik`) tidak lagi disinkronkan otomatis.

## 9. Penggantian nama + folder `Skill\` (3 Des 2026)
Permintaan pengguna: nama skill dirapikan sesuai visual masing-masing dengan awalan `motion-`, dan semua skill disimpan di `D:\automation\Skill-Video-Editing-Rizky\Skill`.
| Nama lama | Nama baru | Alasan |
|---|---|---|
| `skill-edit-rizky` | `motion-explainer` | visualnya kolase foto berlapis 2,5D |
| `sutradara-edit` | `otak-sutradara` | otak perencanaan semua video motion (bukan satu visual) |
| `motion-ui-produk` | `motion-ui-produk` (tetap) | sudah berawalan motion dan sesuai visualnya |
| `teks-kinetik-3d` | `motion-teks-kinetik` | tipografi kinetik 3D |
| `video-edit-motion` | `motion-edit-video` | awalan motion di depan, objeknya video mentah |
| `penulis-sosmed` | `penulis-sosmed` (tetap) | bukan skill video/motion, hanya dipindah ke `Skill\` |
Dilakukan: `git mv` ke `Skill\<nama baru>` (riwayat git ikut), `name:` di frontmatter + judul + semua rujukan nama di dokumen/kode skill, README, `sfx/README.md`, dan AUDIT ini diganti; nama lama ditambahkan ke deskripsi tiap skill supaya menyebut nama lama tetap memanggil skill yang benar; jalur relatif terhadap akar repo diperbaiki (`pustaka_sfx.py` mencari `sfx/` dua tingkat di atas skill, `riwayat.py` mencari `Hasil Video` ke atas); `pasang.ps1` memasang dari `Skill\` dan memindahkan salinan bernama lama di `~/.claude/skills` ke cadangan.
Sengaja **tidak** diganti: nama folder kosong sisa di `Video AI\Hasil Video\` (`Teks Kinetik 3D\Umum`, `Motion Desain\Umum`, `Edit Rizky\Umum`; isinya sudah dipindah ke `Hasil Video\<nama skill>\` repo ini, lihat bagian 11), kunci gaya mesin `_thumbnail` (`--gaya teks-kinetik-3d`, `--gaya motion-ui-produk`), dan nama berkas `RizkyKolase.jsx`. Teks sejarah di bagian 1–8 di atas memakai nama baru karena diganti otomatis; baca tabel ini untuk padanannya.

## 10. Skill yang sama digabung (3 Des 2026)
Permintaan pengguna: "kalau ada yang sama satukan saja jadi satu skill". Semua skill di `Skill\` dibandingkan isi dan mesinnya:
| Pasangan | Keputusan | Alasan |
|---|---|---|
| `motion-ui-produk` + `motion-edit-video` | **digabung** jadi `motion-ui-produk` | keduanya bergaya prompt-motion.com dan sama-sama menyunting video mentah (transkrip per kata, potong jeda/ehm, hook di depan, caption kinetik per kata, grafis di kata pemicu, musik ber-ducking, −14 LUFS, 9:16/16:9/1:1); `motion-ui-produk` sudah punya mode "edit aset" yang meniru fungsi itu |
| `motion-teks-kinetik` vs `motion-ui-produk` | tetap terpisah | mesin dan hasil beda: Three.js 3D, narasi menggerakkan huruf 3D per kata, dunia berganti tiap ±3 dtk (dibanding Canvas 2D bersih untuk UI/grafik) |
| `otak-sutradara` vs `motion-explainer` | tetap terpisah | otak perencanaan (pustaka, QC, bedah acuan, tidak merender) dan tangan produksi (mesin kolase); `motion-explainer` memakai pustakanya |
| `penulis-sosmed` | tetap | bukan skill video |
Cara menggabung (tanpa kehilangan fungsi): mesin edit video lama dipindah **utuh** ke `Skill/motion-ui-produk/edit/` (`PANDUAN.md` = SKILL.md lama tanpa frontmatter, `scripts/`, `assets/` mesin kanvas + huruf, `references/` = `gaya-edit.md` + `data-edit.md`); `git mv` jadi riwayat git ikut. Alasan tidak membuang mesin lama: mesin utama `motion-ui-produk` menanam klip ke dalam HTML (teruji pada klip 16,7 dtk), sedangkan mesin edit lama merender dari bingkai di disk lewat ffmpeg dengan suara asli (teruji 33,7 dtk, tidak dibatasi ukuran HTML), jadi paling cocok untuk video mentah yang panjang. `SKILL.md` `motion-ui-produk` kini punya **tiga mode** (dari nol · edit video mentah via `edit/` · edit aset lain/klip pendek via mesin utama), deskripsinya memuat pemicu dan nama lama (`/motion-edit-video`, `/video-edit-motion`), dan `references/edit-aset.md` menunjuk ke `edit/`.
`pasang.ps1`: `motion-edit-video` dihapus dari daftar dan masuk daftar nama lama (salinan terpasang dipindah ke cadangan). Bagian 9 di atas menyebut `motion-edit-video` sebagai skill; sejak bagian ini ia bagian dari `motion-ui-produk`.
**Pekerjaan lanjutan yang belum dilakukan**: skrip pelacak ketukan ada tiga versi (`otak-sutradara/scripts/ketukan.py`, `motion-ui-produk/scripts/jalankan.py ketukan`, `motion-ui-produk/scripts/edit/ketukan.py`); belum disatukan supaya tidak mengubah perilaku mesin yang sudah teruji.
**Temuan saat menguji gabungan**: di `motion-ui-produk/scripts/edit/potong.py` segmen yang sengaja diurutkan terbalik (kalimat terkuat dipindah ke depan sebagai hook, fitur yang didokumentasikan) ikut tergabung ke potongan sebelumnya dan **hilang dari hasil** (video uji: `segmen` [9,5–14] lalu [0–7] hanya menghasilkan 3,30 dtk dari seharusnya 7,50 dtk). Penyebabnya syarat penggabungan potongan bersambung hanya memeriksa `p.a <= sebelumnya.b + 0,02`; diperbaiki satu baris menjadi `sebelumnya.a <= p.a <= sebelumnya.b + 0,02`. Urutan kronologis dan segmen bersambung diuji ulang dan hasilnya sama seperti sebelum perbaikan. Kode ini bawaan skill lama, bukan akibat penggabungan.

## 11. Hasil video per skill di repo ini (3 Des 2026)
Permintaan pengguna: hasil video skill yang sudah dipindahkan disimpan di `D:\automation\Skill-Video-Editing-Rizky\Hasil Video`, sesuai nama skill masing-masing yang sudah dirapikan.
| Skill | Folder hasil baru | Catatan |
|---|---|---|
| `motion-explainer` | `Hasil Video\motion-explainer\<tanggal> <Judul>\` | 21 folder hasil lama (18 Nov–1 Des 2026) dipindah masuk, jumlah berkas dicek sama; `riwayat.json` pindah dari `_seri\edit-rizky\` ke `motion-explainer\riwayat.json` (19 entri, semua jalur folder dicek ada; berkas lama dicadangkan di `~/.claude/skills-cadangan/2026-12-03-hasil/`); `riwayat.py` membaca letak lama bila berkas baru belum ada |
| `motion-ui-produk` | `Hasil Video\motion-ui-produk\<tanggal> <Judul>\` | proyek edit video mentah: `scripts/edit/mulai.py` kini membuat `Hasil Video\motion-ui-produk\<tanggal> <nama>\` (dulu `Prompt Motion\Proyek\EDIT-<nama>\`); video mentah tetap diambil dari `Prompt Motion\Video Mentah\` |
| `motion-teks-kinetik` | `Hasil Video\motion-teks-kinetik\<tanggal> <Judul>\` | |
| `otak-sutradara`, `penulis-sosmed` | (tidak membuat video) | |
Diubah: `SKILL.md` dan `references/kemasan.md` ketiga skill, `references/edit/PANDUAN.md` + `references/edit/data-edit.md`, `riwayat.py`, `mulai.py`, README. Tingkat `Umum\` (seri) dihilangkan; seri, bila ada, boleh jadi subfolder di dalam folder skill.
Hasil lama `motion-ui-produk` dan `motion-teks-kinetik` ikut dipindah setelah pengguna menegaskan ("ini juga motion-ui-produk dan motion-teks-kinetik kan saya sudah bilang tadi"): 6 folder video (`motion-ui-produk`: BalasinAI Inbox Omnichannel, Balesin Ads Landing Page, Jorgtech Landing Page, NALAR Kenali Keputusanmu; `motion-teks-kinetik`: Opening Jorg Tech, Good Life Lirik) + 2 folder `_contoh`, tingkat `Umum\` dihilangkan; jumlah dan ukuran berkas dicek sama. Tidak ada yang punya `youtube.json` (tidak ada unggahan tertunda yang terganggu) dan tidak ada proses yang memakainya saat dipindah. Folder kosong `Motion Desain\Umum` dan `Teks Kinetik 3D\Umum` di `Video AI\Hasil Video` dibiarkan (dipakai `unggah-youtube` untuk salinan unggahan).
Akibat yang perlu diketahui: (1) aplikasi `_studio` di `Video AI` membaca folder `Hasil Video` miliknya, jadi video baru ketiga skill tidak tampil di sana; (2) `unggah-youtube` tetap menyalin berkas yang akan diunggah ke foldernya sendiri di `Video AI\Hasil Video`, jadi video yang diunggah punya satu salinan di sana.
