---
name: motion-teks-kinetik
description: "Video tipografi kinetik 3D dari SATU file HTML (Three.js tertanam), topik bebas, bersuara narasi: tiap kata muncul sebagai huruf 3D bervolume tepat saat diucapkan, kamera terbang antar-frasa, dunia berganti tiap ±3 detik (biru berdinding teks, terang dengan kotak sorot dan ketik, neon, bara), pembuka HP 3D yang diselami kamera, efek harfiah di kata kunci (jeruji, tetes, pecah, uang jatuh, panah, retak, cincin, hujan, iris), bloom + aberasi + blur gerak + lensa, kartu nama akun. Bisa digabung dengan video sendiri: klip di layar HP, latar, atau layar penuh; transkrip otomatis video bicara sendiri; ekspor latar hijau untuk CapCut. Alur 5 tahap dua klik sampai unggah YouTube; MP4 + HTML dikirim. Pakai setiap kali saya memanggil /motion-teks-kinetik (nama lama /motion-teks-3d, /teks-kinetik-3d), minta teks kinetik, kinetic typography, tipografi 3D, video seperti Slate Academy, gabung teks kinetik dengan video saya, atau membalas proyek ini (gas, lanjut, full, revisi)."
---

# Motion Teks Kinetik (dulu Motion Teks 3D): narasi jadi tipografi 3D dari satu file HTML

Acuan teknik: reel Slate Academy yang sudah dibedah (`D:\automation\Video AI\Video Refrensi\slateacademy\Bedah Slate Academy.md`): empat dunia dalam 15 dtk, potong keras hanya di ketukan, kamera tak pernah diam, satu kata = satu kejadian visual, kata klimaks digambar harfiah, pasca-proses lensa di semua shot, pembuka HP 3D. Yang ditiru **hanya teknik**; logo, nama, profil, dan lagu acuan tidak dipakai. **Audio selalu milik sendiri** (narasi TTS, rekaman/video pengguna, musik disintesis atau berlisensi): lagu orang lain = klaim Content ID di YouTube.

Semua ada di satu file HTML mandiri (`assets/templat.html`, mesin Teks Kinetik 3D 1.0): Three.js r147 + huruf Archivo Black (OFL) tertanam, animasi deterministik `seek(t)`, pemutar, cek kualitas, lembar kontak, thumbnail, dan **ekspor MP4 di browser** (WebCodecs H.264 + AAC/Opus) atau **ekspor hijau**. Bagian suara/audio/penyusun MP4 disalin dari mesin `cerita-kartun` (skill lain tidak diubah). `scripts/jalankan.py` hanya alat bantu Claude.

## Isi folder
| Berkas | Isi |
|---|---|
| `assets/templat.html` | mesin. Per video **hanya blok `konfig` (KONFIG)** yang ditulis; blok `inti` tidak disunting per video |
| `references/naskah.md` | cara menulis naskah tipografi kinetik: hook, kalimat pendek, penanda kata, tempo, efek harfiah, penutup |
| `references/gaya.md` | dunia (tema), ritme pergantian, kamera, gaya kata, efek, pembuka HP, kartu penutup, zona aman |
| `references/mesin.md` | API KONFIG lengkap, klip video, ekspor hijau, `jalankan.py`, angka uji |
| `references/acuan.md` | **video/gambar acuan dari saya** → bedah (`../motion-explainer/scripts/bedah_acuan.py`) → dua dunia acuan otomatis (`../otak-sutradara/scripts/gaya_acuan.py --mesin teks-kinetik`) → tabel ciri acuan ke fitur mesin → bandingkan dengan lembar acuan |
| `references/kemasan.md` | judul, deskripsi, thumbnail, unggah |
| `assets/contoh/uang-bocor.*` | contoh teruji (18 dtk, 9:16): naskah bertanda, konfig 7 dunia + 7 efek, waktu kata Edge TTS |
| `scripts/jalankan.py` | `suara`, `kata`, `transkrip`, `rakit` (+ `--klip`), `cek`, `kontak`, `bingkai`, `thumbnail`, `ekspor` (+ `--hijau`) |

**PC Windows ini**: alias `python` rusak. Selalu `C:\Users\ASUS\AppData\Local\Programs\Python\Python312\python.exe -X utf8 scripts\jalankan.py …` (Playwright memakai Chrome terpasang; klip MP4 H.264 butuh Chrome, bukan Chromium polos). Video tidak butuh ffmpeg sistem; `--klip`/`transkrip` memakai ffmpeg bawaan `imageio_ffmpeg`. Cloud: `python3 scripts/jalankan.py …` (klip otomatis WebM VP9; aturan cloud di `CLAUDE.md`).

## Tim agen (sejak 27 Nov 2026)
Permintaan saya: "di setiap skill kasih agent masing-masing, ada yang bertugas susun video, urusan musik, SFX, dan lain-lain; musik selalu dari Epidemic pilihan utama tapi bisa dari saya juga, tinggal disesuaikan agar rapi". Agen bersama ada di `D:\automation\Video AI\.claude\agents\` (Agent tool, `subagent_type` = nama agen); alat audionya di `_bersama/audio/` (`musik.py`, `sfx.py`). Sesi utama = sutradara: memegang dialog dengan saya, memberi brief lengkap ke tiap agen (skill `motion-teks-kinetik`, folder `_kerja`, durasi + rasio, daftar dunia/kalimat dengan waktunya, keputusan setup: suara, gabung video, pembuka), menggabungkan hasil, dan memutuskan. Agen yang tidak saling bergantung dijalankan **paralel**. Agen tidak memegang alat MCP (konektor ElevenLabs di cloud tetap di sesi utama). Tanpa folder agen (mis. dipasang dari zip claude.ai): kerjakan langkah yang sama sendiri.
| Tahap | Agen | Tugas di motion-teks-kinetik | Serahan |
|---|---|---|---|
| 1–2 | `penulis-naskah` | angka/fakta dicek web, naskah bertanda `naskah.md` (`*aksen*`, `_sorot_`, `^klimaks^`, `~kecil~`; hook ≤ 2 dtk tanpa salam, angka sebagai kata, klimaks 1–3 yang bisa digambar harfiah), daftar babak emosi + kejadian bunyi | `_kerja/naskah.txt` (+ daftar dunia/efek usulan) |
| 2, 3 | `pengisi-suara` | pemandu `jalankan.py suara … --edge --laju=+15%`; final ElevenLabs Brian `jalankan.py suara _kerja/naskah.txt _kerja/audio/eleven` (sesudah klik 2); rekaman saya → `jalankan.py kata`; video bicara saya → `jalankan.py transkrip` | `narasi.mp3` + `kata.json` → `rakit --naskah … --narasi … --kata … [--laju-narasi X]` |
| 2, 4 | `penyusun-video` | KONFIG (`dunia` tiap 2,5–4 dtk, `efek` harfiah, `pembuka`, `klip`), `rakit` (+ `--klip`), `cek` sampai BERES | `_kerja/film.html` |
| 3 | `penata-musik` | **Epidemic per babak (utama)** atau musik saya (dirapikan `musik.py sendiri`), tanpa lagu berhak cipta orang lain; `musik.py latar` | `_kerja/audio/musik_latar.mp3` → `rakit … --musik … --vol-musik <vol> [--musik-sekali]` (+ `KONFIG.redamMusik`, bawaan .3 saat narasi) + kredit; tanpa narasi: `--vol-musik .9 --musik-sekali` (`mesin.md` §5b) |
| 3 | `penata-sfx` | SFX otomatis mesin tetap jalan (sapuan, potong dunia, ketik, hantaman, bunyi tiap efek); berkas hanya untuk bunyi khas dari `D:\Sound\Sound Effect` lalu Epidemic, tanpa dobel | `_kerja/audio/sfx/` → `rakit --sfx …` + `sfx: [{ t: 'L03.w2', berkas: 'boom', vol }]` (`sfxOtomatis: false`/`sfxTransisi: false` bila bunyi otomatis diganti berkas) |
| 2, 4 | `pemeriksa-video` | `cek` (kata terpotong, bawah 24 %, LUFS), `kontak --n <durasi dtk>` (±1 bingkai per detik) + `--t` di setiap potong dunia dan kata klimaks, **semua dilihat**; `musik.py cek _kerja/film.html "<folder skill>/scripts"` | daftar temuan per detik → `penyusun-video` memperbaiki |
Urutan khas: Tahap 1 setup oleh sesi utama → klik 1 → `penulis-naskah` → `pengisi-suara` (pemandu/transkrip) → `penyusun-video` → `pemeriksa-video` (ulang sampai bersih) → pratinjau + klik 2 → Tahap 3 `pengisi-suara` (final) ‖ `penata-musik` ‖ `penata-sfx` (paralel; `musik.py cek` setelah rakit ulang dengan suara final) → `penyusun-video` rakit final → `pemeriksa-video` → ekspor (dan/atau hijau), thumbnail, unggah oleh sesi utama.

## Otak sutradara (bersama semua skill video, sejak 5 Des 2026)
Keputusan kreatif (hook, cerita, ritme, transisi, kamera, bunyi, QC) diambil dari skill saudara **`otak-sutradara`** (`../otak-sutradara/` di `Skill\` repo ini dan di `~/.claude/skills`), tidak disalin ke sini. Aturan dan rumus skill ini tetap menang bila bertentangan.
- **Tahap 1 (topik/konsep)**: `references/pustaka/story/cerita.md` (8 jenis hook, curiosity gap, setup → payoff), `references/pustaka/short-form/short-form.md` (hook 1 & 3 dtk, retensi, loop), `references/pustaka/visual/metafora.md` (konsep abstrak → gambar yang bergerak membuktikan).
- **Tahap 2 (naskah + storyboard)**: `references/pustaka/core/editing.md` (ritme bervariasi), `references/pustaka/motion/transisi.md` (transisi bermotivasi), `references/pustaka/audio/musik.md` + `references/pustaka/audio/sound-design.md` (ketukan, drop, hening, SFX berlapis), `references/pustaka/style/gaya-visual.md` (20 gaya + resep hasil bedah) bila memilih gaya; khusus skill ini: `references/pustaka/type/tipografi-kinetik.md`, `references/pustaka/cinematic/kamera.md`. Musik: `otak-sutradara/scripts/ketukan.py <lagu> --kata <kata.json>` untuk titik potong di ketukan.
- **Sebelum pratinjau dan sebelum ekspor final**: `references/pustaka/polish/qc.md` QC-1 / QC-2 (BLOKIR/PENTING/POLES + audit anti tampilan AI), bersama agen `pemeriksa-video`.
- **Acuan visual dari saya** (video/gambar/tautan): ikuti `references/acuan.md` (bedah + warna otomatis `gaya_acuan.py`).
- **Tidak terpasang** (zip claude.ai, sesi cloud tanpa repo itu): lanjut dengan panduan skill ini saja; bedah acuan cukup dengan melihat gambar/bingkai yang saya kirim.

## 1. Alur (5 tahap, dua klik)
| Tahap | Isi | Saya |
|---|---|---|
| 1 Topik | topik/naskah dari saya atau 4 ide, satu dialog setup | **klik 1** |
| 2 Naskah + build | naskah bertanda, suara pemandu gratis, KONFIG (dunia + efek), cek BERES, lembar kontak, pratinjau, setujui + channel | **klik 2** |
| 3 Suara | narasi final (ElevenLabs / rekaman / video saya) | — |
| 4 Render | rakit final, cek, ekspor MP4 (dan/atau hijau), lihat bingkai, thumbnail | — |
| 5 Paket unggah | judul, deskripsi, unggah lewat `unggah-youtube`; kirim **MP4 final + HTML** | — |

Baris status di awal setiap jawaban: `Tahap 2/5 · Naskah + build — <JUDUL> · topik <kategori> · 9:16 · 30 dtk`.
Balasan singkat: `gas`/`lanjut` = semua Rekomendasi · `full` = semua tahap tanpa berhenti (channel Rekomendasi) · `revisi …` · `render` = langsung Tahap 4.
Pilihan lewat AskUserQuestion (maks. 4 pertanyaan, opsi pertama "(Rekomendasi)"); tanpa alat itu, menu teks bernomor. Bahasa Indonesia santai, singkat.

## Topik (berlaku untuk semua topik)
- Topik bebas. Di Tahap 1 tentukan kategori topik dari `references/topik/README.md` (tulis di kartu ide/brief: `Topik: kesehatan`), lalu baca `references/topik/<kategori>.md`. Topik di luar daftar → `references/topik/umum.md`.
- Aturan file topik (sumber data, batas klaim, nada, pola hook, kategori + tag YouTube) wajib dipakai di naskah, cek, dan paket unggah. Bila bertentangan dengan gaya skill ini: aturan sumber dan keamanan dari topik menang, tampilan tetap ikut skill ini.
- Folder `references/topik/` adalah salinan dari `_bersama/topik/` di repo (dibuat `_skills/sinkron_topik.ps1`); jangan diubah di sini.

## 2. Tahap 1 — Topik (klik 1)
1. **Tanpa topik**: tawarkan 4 ide (judul kerja + hook satu kalimat + kata klimaks yang bisa digambar harfiah). **Dengan topik/naskah**: langsung setup. Angka/fakta dicek cepat lewat web.
2. **Dialog setup** (satu dialog): **Durasi & rasio** (`9:16 · 20–35 dtk (Rekomendasi)` · `9:16 · 45–60 dtk` · `9:16 · 10–15 dtk (intro/promo)` · `16:9`) · **Suara** (`ElevenLabs suara tetap channel (Rekomendasi)` · `Edge TTS gratis (Ardi)` · `Rekaman suara saya` · `Video saya sendiri (bicara ke kamera)`) · **Gabung video** (`Tanpa video (Rekomendasi)` · `Klip saya di layar HP pembuka` · `Klip saya jadi latar / layar penuh` · `Ekspor hijau untuk saya tumpuk di CapCut`) · **Gaya & pembuka** (`4 dunia berganti + HP 3D (Rekomendasi)` · `4 dunia berganti, langsung teks` · `Satu suasana saja (gelap/terang/neon/bara)` · `Ikuti video/gambar acuan saya`). Jangan tanya yang sudah saya sebut.
   **Acuan** (sejak 5 Des 2026): bila saya mengirim/menyebut video, gambar, atau tautan sebagai acuan tampilan, jalankan `references/acuan.md` §1 sebelum naskah; dunia acuan menang atas dunia bawaan.
3. **Folder proyek**: `D:\automation\Skill-Video-Editing-Rizky\Hasil Video\motion-teks-kinetik\<tanggal> <Judul>\_kerja\` (cloud: `Hasil Video/motion-teks-kinetik/<tanggal> <Judul>/` di akar repo; `Hasil Video/` tidak di-commit). Isi `_kerja\`: `naskah.txt`, `konfig.js`, `audio\`, `klip\` (video saya), `film.html`, `kontak.jpg`, `pratinjau.mp4`, `ekspor\`, `thumbnail\`.
4. **Masuk di tengah** ("lanjut <judul>"): tanpa `naskah.txt` → Tahap 2; ada `film.html` tanpa persetujuan → pratinjau + dialog Tahap 2; disetujui tanpa `ekspor\` → Tahap 3/4; ada MP4 final → Tahap 5.

## 3. Tahap 2 — Naskah + build + cek (klik 2)
Baca `references/naskah.md`, `gaya.md`, `mesin.md`; contoh lengkap `assets/contoh/uang-bocor.*`.
1. **Naskah** (`naskah.md`): satu baris = satu kalimat pendek (`L01 | …`), hook ≤ 2 dtk tanpa salam, ±160–190 kata/menit, angka ditulis sebagai kata yang diucapkan. Tandai kata: `*aksen*` (warna aksen, lebih besar), `_sorot_` (kotak hitam), `^klimaks^` (raksasa + efek), `~kecil~`. Tiap 2–4 kalimat minimal satu kata bertanda; klimaks 1–3 per video.
2. **Suara pemandu (gratis)**: `jalankan.py suara _kerja/naskah.txt _kerja/audio/edge --edge --laju=+15%` → `narasi.mp3` + `kata.json` + tempo.
   **Video bicara saya sendiri**: `jalankan.py transkrip _kerja/klip/<video> _kerja/audio/klip` → `narasi.mp3` + `kata.json` + `naskah.txt` (dari Whisper). Tambahkan penanda di naskah itu tanpa mengubah kata.
3. **KONFIG** (`mesin.md`): `dunia` berganti tiap 2,5–4 dtk dengan potong `kilat`/`iris`/`glitch` di awal kalimat yang paling bertenaga; `efek` di kata klimaks (makna harfiah: penjara → `jeruji`, bocor → `tetes`, uang → `uang`, naik → `naik`, hancur → `pecah`, retak → `retak`); `pembuka: { jenis: 'hp', sampai: 'L03' }`; `klip` bila ada video saya; `penutup` hanya bila saya sudah memberi nama akun (`akun` kosong sampai itu).
4. **Build**: `jalankan.py rakit _kerja/konfig.js _kerja/film.html --naskah _kerja/naskah.txt --narasi _kerja/audio/edge/narasi.mp3 --kata _kerja/audio/edge/kata.json [--laju-narasi 1.2] [--klip utama=_kerja/klip/<video>]`. Narasi dari video yang sama dengan klip: tambah `--rapatkan 0 --mulai 0` dan `ikutNarasi: true` di klip supaya bibir tetap sejajar.
5. **Cek (wajib, ulangi sampai BERES)**: `jalankan.py cek _kerja/film.html`. Salah: kata yang sedang diucapkan terpotong tepi atau masuk area keterangan aplikasi (bawah 24%), LUFS di luar −14 ±1, klip hilang, galat mesin, durasi di luar target. Saran dibaca: dunia > 6 dtk, kata kecil, kolom tombol kanan, tanpa kata bertanda/efek.
6. **Lembar kontak dilihat sendiri**: `jalankan.py kontak _kerja/film.html _kerja/kontak.jpg --n 30` plus `--t` di setiap potong dunia dan kata klimaks. Nilai jujur: kata terbaca dalam satu bingkai, tidak ada kamera menembus huruf, frasa lama tidak menumpuk frasa baru, efek tidak menutupi kata, HP pembuka tidak tertutup kartu. Perbaiki (naskah/penanda/`maksKata`/`pecah`/`dunia`), rakit, cek lagi.
7. **Pratinjau**: `jalankan.py ekspor _kerja/film.html _kerja/pratinjau.mp4`, kirim **pratinjau.mp4 + film.html**.
8. Di chat: baris status, naskah bertanda, daftar dunia + efek (waktu), angka cek (durasi, kata/menit, LUFS), perkiraan kredit ElevenLabs (`suara … --perkiraan`), rencana musik (Epidemic per babak, atau musik saya).
9. **Dialog persetujuan** (satu dialog): (1) **Setujui & render (Rekomendasi)** · **Revisi naskah** · **Revisi dunia/efek** · **Ganti suara/durasi**; (2) **Unggah ke channel mana?**: satu opsi per channel di `_youtube/config.json` (`default_channel` Rekomendasi; di cloud yang ada di `posting_accounts` Balasin) + `Jangan unggah, simpan MP4 saja`. Ini satu-satunya izin untuk kredit ElevenLabs dan unggah.

## 4. Tahap 3 — Suara final
- **ElevenLabs di PC**: `jalankan.py suara _kerja/naskah.txt _kerja/audio/eleven` (Brian `eleven_v3`, `language_code: id`, waktu per huruf → `kata.json`). Tempo di bawah 150 kata/menit → `--laju-narasi` (WSOLA di HTML, nada tetap; wajar 1,1–1,3).
- **Rekaman saya** (audio, dengan naskah): `jalankan.py kata _kerja/naskah.txt <rekaman> _kerja/audio/rekaman/kata.json`.
- **Video saya**: suara dari `transkrip` (Tahap 2) sudah final; tanpa `--laju-narasi`.
- **Cloud**: konektor ElevenLabs atau rekaman saya; tanpa `kata.json` mesin membagi waktu kata dari jeda hening (kurang presisi, cek kontak lebih teliti).
- **Musik: Epidemic pilihan utama, musik saya juga boleh** (agen `penata-musik`, `_bersama/audio/musik.py`): bila saya mengirim musik atau menyebut "musik saya"/suasana di `D:\Sound\Backsound`, pakai itu dan rapikan dengan `musik.py sendiri` (pas babak, loop crossfade, fade, LUFS sama); lagu berhak cipta orang lain tetap tidak dipakai di video yang diunggah (Content ID). Epidemic diunduh sesudah klik 2 (langganan saya; tanya dulu bila belum disetujui). Video > ±40 dtk dengan suasana berganti: satu lagu tanpa vokal per babak, dirakit `musik.py latar`, lalu `rakit … --musik _kerja/audio/musik_latar.mp3 --vol-musik <vol>` dan `musik.py cek` sampai BERES. Musik sintesis `KONFIG.musik` (`pulsa`, `tegang`, `ceria`, `pad`, `jenaka`) hanya cadangan (tanpa internet/langganan, atau saya minta).
- SFX otomatis (sapuan antar-frasa, potong dunia, ketik di dunia terang, hantaman klimaks, bunyi tiap efek) + berkas `--sfx` (agen `penata-sfx`: `D:\Sound\Sound Effect` dulu, lalu Epidemic).

## 5. Tahap 4 — Render
1. `cek` sampai BERES lagi, `kontak` dilihat ulang.
2. `jalankan.py ekspor _kerja/film.html "_kerja/ekspor/<Judul>.mp4"` di latar: 1080×1920 30 fps H.264, AAC (Chrome Windows) atau Opus (cloud), ≤ ±46 MB. Uji 17 Nov 2026 di PC ini: 18 dtk video ±62 dtk, klip 11 dtk + video tertanam ±40 dtk.
   **Ekspor hijau** (bila diminta): `… ekspor … --hijau` → latar #00FF00 polos, tanpa bloom/vinyet/grain/klip latar. Di CapCut: taruh di atas video → Hapus latar → Chroma key → hijau.
3. Lihat 4–6 bingkai dari MP4-nya (ffmpeg `imageio_ffmpeg` hanya untuk memeriksa).
4. **Thumbnail (wajib, tanpa bertanya)**: bingkai bersih dari `jalankan.py thumbnail` (`KONFIG.thumbnail.t`, bawaan = sesudah kata klimaks pertama) → `<folder video>/_kerja/thumbnail/bingkai/` (2–3 bingkai), lalu `_thumbnail/otomatis.py "<folder video>" --teks "…" --judul "…" --gaya teks-kinetik-3d --subjek-desk "…" --latar-desk "…"` → `thumbnail.png` 16:9 + `thumbnail_short.png` 9:16 + `prompt-thumbnail.md` (`references/kemasan.md §3`, `_thumbnail/PANDUAN.md` §0).

## 6. Tahap 5 — Paket unggah
`references/kemasan.md`: 3 judul (terkuat dipakai otomatis, tanpa bertanya), deskripsi pendek tanpa alat pembuat, 2–3 hashtag, komentar sematan. Simpan berkas akhir di `D:\automation\Skill-Video-Editing-Rizky\Hasil Video\motion-teks-kinetik\<tanggal> <Judul>\` (MP4 + thumbnail + `youtube.json` + `info YouTube.md` + `<Judul>.html`); unggah hanya bila dipilih, lewat `unggah-youtube` (skill itu menyalin berkas ke foldernya sendiri di `Video AI\Hasil Video`). Kategori bawaan `27` (Pendidikan) untuk edukasi/fakta, `24` untuk hiburan/motivasi.
**Kiriman file**: **MP4 final + file HTML** (+ MP4 hijau bila diminta). Laporan satu pesan: link/jadwal, judul + 2 cadangan, thumbnail 16:9 + 9:16 (dilihat sendiri) + prompt A dari `prompt-thumbnail.md`, deskripsi, komentar sematan, angka cek.
Menu penutup: **Video berikutnya (Rekomendasi)** · **Revisi** · **Versi hijau untuk CapCut**.

## 7. Standar wajib (ringkas)
- Setiap kata tampil ≤ 2 bingkai dari suaranya (otomatis dari `kata.json`); tanpa kata.json waktu kata hasil perkiraan → sebut di laporan.
- Dunia berganti tiap 2,5–4 dtk, potong keras hanya di awal kalimat; di dalam satu dunia kamera terbang antar-frasa.
- Kamera selalu bergerak, kata aktif di 35–50% tinggi layar, tidak masuk bawah 24% (9:16).
- Minimal satu kata bertanda per 2–4 kalimat; efek harfiah di klimaks; tiap efek maksimal satu kali per kata.
- Audio milik sendiri, −14 LUFS; tanpa lagu berhak cipta orang lain.
- Deterministik, offline, tanpa CDN/Google Fonts; ekspor dari browser.

## 8. Jangan
- Jangan memakai logo, nama, profil, atau lagu Slate Academy (atau kanal lain); yang ditiru hanya teknik.
- Jangan menyunting skill lain. Fitur mesin baru ditulis di `assets/templat.html` skill ini, lalu `assets/contoh/uang-bocor` dirakit + `cek` BERES + `kontak` dilihat + diekspor sekali, dan dicatat di `references/mesin.md`.
- Jangan mengisi nama akun di layar sebelum saya memberikannya.
- Jangan memuat apa pun dari internet di dalam HTML.
- Jangan mengirim lebih dari MP4 final + HTML (+ hijau bila diminta) setelah video jadi.
