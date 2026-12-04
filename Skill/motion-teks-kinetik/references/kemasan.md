# Paket unggah (Tahap 5)

Semua ditulis ke `info YouTube.md` di folder video; `youtube.json` dibuat skill `unggah-youtube`. Isi yang perlu disalin juga ditulis di laporan.

## 1. Judul (tulis 3, terkuat dipakai)
- 4–8 kata, mengulang hook atau membalik anggapan: "Uangmu Bukan Kurang, Tapi Bocor", "Kopi Ini Harganya Enam Juta Setahun".
- Tanpa huruf kapital semua, tanpa umpan klik palsu, tanpa merek.

## 2. Deskripsi (pendek)
1. Satu kalimat inti (boleh kalimat kesimpulan video).
2. Satu pertanyaan ke penonton (pancingan komentar).
3. Satu baris ajakan follow (nama akun bila ada).
4. `Sumber:` maks. 2 baris bila ada angka/klaim bersumber (hitungan sendiri cukup ditulis rumusnya).
5. 2–3 hashtag spesifik + `#shorts` untuk 9:16.

**Jangan ditulis**: alat atau cara video dibuat (HTML, Three.js, kode, AI, Claude, ElevenLabs). `synthetic: false` (grafis teks, bukan konten realistis). Bila video berisi rekaman pengguna, tetap `false`.

## 3. Thumbnail
- **Bingkai bersih** → `_kerja/thumbnail/bingkai/`: `jalankan.py thumbnail _kerja/film.html "<folder video>/_kerja/thumbnail/bingkai/bingkai-1.png"` (bawaan = sesudah kata klimaks pertama; atur `KONFIG.thumbnail.t` untuk 2–3 bingkai neon/biru dengan kata klimaks paling kuat).
- **Subjek (hasil terbaik)**: benda simbol topik dari Flow dengan prompt B → `_kerja/thumbnail/potong/`; atau gambar dari saya.
- **Teks** 2–4 kata, satu kata beraksen. **Tata letak**: fakta/uang → `sorot`, peringatan → `label`.
- **Wajib di setiap video, tanpa bertanya** (aturan semua skill sejak 25 Nov 2026, `_thumbnail/PANDUAN.md` §0 + §5). Hasilnya selalu bergambar: kalau bingkai bersih kurang dari 4, mesin memotret sisanya dari MP4 final.
- Jalankan: `<py> <repo>/_thumbnail/otomatis.py "<folder video>" --teks "<2–5 kata, satu *kata*, beda dari judul>" --judul "<judul terpilih>" --gaya teks-kinetik-3d --subjek-desk "<subjek, bahasa Inggris, tanpa tempat>" --latar-desk "<tempat/suasana, bahasa Inggris>"` → `thumbnail.png` (16:9) + `thumbnail_short.png` (9:16) + `prompt-thumbnail.md` di akar folder video.
- Lihat kedua hasil di ±160 px (teks terbaca, subjek tidak tertutup, tanpa sisa caption). Laporan menyertakan judul terpilih + 2 cadangan dan **prompt A** dari `prompt-thumbnail.md` (siap ditempel ke Gemini/ChatGPT/Flow).

## 4. Lainnya
- **Komentar sematan**: pertanyaan yang memancing jawaban + ajakan follow.
- **Tag** 10–15.
- **Kategori**: `27` (Pendidikan) untuk fakta/edukasi, `24` (Hiburan) untuk motivasi/hiburan, `22` untuk vlog dengan rekaman pengguna.

## 5. Unggah
Semua berkas akhir di folder **`D:\automation\Skill-Video-Editing-Rizky\Hasil Video\motion-teks-kinetik\<tanggal> <Judul>\`** (cloud: `Hasil Video/motion-teks-kinetik/<tanggal> <Judul>/` di akar repo; `Hasil Video/` tidak di-commit; unggah hanya bila dipilih, lewat `unggah-youtube` yang menyalin berkas ke foldernya sendiri di `Video AI\Hasil Video`): `<Judul>.mp4` + `thumbnail.png` + `thumbnail_short.png` + `youtube.json` + `info YouTube.md` + `<Judul>.html` (salinan `film.html`; bila klip tertanam membuat HTML > 40 MB, simpan HTML tanpa klip dan sebutkan di laporan). MP4 hijau (bila ada) disimpan di `_kerja\ekspor\` dan dikirim, tidak diunggah. `_kerja\` dibuang setelah terunggah (kecuali mau revisi). Channel = pilihan di dialog persetujuan Tahap 2. Di cloud ikuti bagian "Sesi cloud" `CLAUDE.md`.
**Kiriman file ke saya**: MP4 final + file HTML (+ MP4 hijau bila diminta). Laporan satu pesan: link/jadwal tayang, judul + 2 cadangan, deskripsi, komentar sematan, angka cek.
