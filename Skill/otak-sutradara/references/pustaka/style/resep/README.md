# Resep gaya dari reel acuan

**Di `motion-explainer` kedelapan resep sudah menjadi tema bawaan mesin** (sejak 27 Nov 2026): nama tema = nama berkas resep, mis. `tema: 'arsip-pop'`. Resep baru dari bedah acuan berikutnya ikut ditanam dengan cara yang sama (`TEMA` + `GRADE_DASAR` di `motion-explainer/assets/templat.html`, lalu tabel `motion-explainer/references/tema.md`).

Setiap resep = satu gaya utuh (DNA 10 atribut + tata bahasa adegan + preset mesin Kolase + penerapan ke topik lain + yang tidak boleh disalin). Nama selalu orisinal. Dibuat lewat mode D `../../../SKILL.md` §4 (`scripts/ambil_acuan.py` → lihat lembar → `assets/templat/resep-gaya.md`).

## Daftar
| Resep | Rasa | Pakai untuk | Rasio asal | Tempo (rata bidikan) | Terdekat dengan gaya |
|---|---|---|---|---|---|
| [Sinema Kasus](sinema-kasus.md) | berkas investigasi malam, biru dingin + satu merah, layar di dalam adegan | kriminal siber, skandal, penipuan, kasus viral | 9:16 | 3,1 dtk | Cinematic Documentary + Retro VHS |
| [Legenda Gelap](legenda-gelap.md) | dongeng kelam ala penyidik sejarah, api vs bulan, papan kapur + polaroid bertali | mitos, legenda Nusantara, asal-usul tradisi, sejarah kelam | 9:16 | 4,2 dtk | Psychological/Dark + Collage |
| [Piksel Kertas](piksel-kertas.md) | potongan kertas + huruf 8-bit, metafora benda jelas | produktivitas, karier, kesehatan mental kerja, tips, gaming | 9:16 | 3,0 dtk | Handcrafted/Organic + Experimental |
| [Panggung Emas](panggung-emas.md) | malam penghargaan: serif raksasa di belakang subjek, emas + hijau botol | pengumuman, peringkat, giveaway, prestasi, peluncuran | 4:3 | 1,5 dtk | Luxury Editorial + Social Media Viral |
| [Arsip Pop](arsip-pop.md) | iklan majalah lama ceria: warna selektif, label sobek, halaman warna datar | penemuan aneh, rekor, sejarah produk, kuliner, sains populer | 9:16 | 3,5 dtk | Newspaper/Magazine + Vintage Commercial |
| [Kaca Gradien](kaca-gradien.md) | situs startup premium: kisi putih, benda krom, tombol kaca | aplikasi, AI, fitur produk, fintech, tutorial alat | 16:9 | 1,6–2,1 dtk | Minimalist + Futuristic UI |
| [Panggung Korporat](panggung-korporat.md) | warna = kekuasaan, grafik batang di kertas grafik, panggung pesaing | naik-turun perusahaan, persaingan, ekonomi, karier tokoh | 9:16 | 4,3 dtk | Cinematic Editorial + Corporate Premium |
| [Diorama Kreator](diorama-kreator.md) | dunia mainan voxel + benda di bawah sorot + layar chat + kartu krem berangka; satu benda kunci berpindah adegan | alat AI, proses kreatif, mitos "tombol ajaib", produk digital sendiri, produktivitas | 16:9 | 1,7 dtk | Experimental Motion Graphics + Futuristic UI |
| [Berkas Rahasia](berkas-rahasia.md) | film malam: judul miring merah-putih bercahaya, potong cocok benda kunci, kilas balik hitam-putih di bawah lampu gantung, pil merah tahun yang membuka, koran terbang, hantaman cahaya | proyek/rencana rahasia yang nyata, Perang Dingin, luar angkasa, deklasifikasi, eksperimen gila | 9:16 | 3,6 dtk (kamera 2–4 gerak bertumpuk) | Cinematic Documentary + Retro Collage |
| [Kertas Bayang](kertas-bayang.md) | meja kertas kisi terang di bawah bayangan jendela, foto tersemat yang sudutnya bergetar, judul tebal abu + satu kata skrip biru, uang berjatuhan, getar halus + invert sekejap | tips kreator, motivasi kerja, rahasia kecil sebuah keahlian, belajar, produktivitas | 9:16 | ±2,3 dtk | Minimalist Editorial + Handcrafted/Organic |

Tujuh resep pertama dari @earn.edits; Diorama Kreator dari @t1mline (27 Nov 2026); Berkas Rahasia dari tutorial After Effects Vane Motion yang membongkar satu reel bergaya earn.edits (1 Des 2026; juga melahirkan fitur mesin Kolase 1.6 dan padanan langkah AE di `motion-explainer/references/after-effects.md`). Gaya dasar earn.edits yang lebih lama (kolase arsip retro, koran, perpindahan bermomentum) sudah menjadi bawaan mesin: tema `arsip`/`dosir`/`modern` di `motion-explainer` (`assets/contoh/n250`), dengan prinsip di `../bahasa-earnedits.md`.

## Temuan dari pengukuran 8 reel (27 Nov 2026)
| Reel | Jenis | Rata bidikan | Potongan di ketukan |
|---|---|---|---|
| kasus peretas (VHS) | cerita | 3,1 dtk | 14% |
| Halloween | cerita | 4,2 dtk | 0% |
| Editing Alone | ajakan bercerita | 3,0 dtk | 25% |
| mobil kopi | cerita | 3,5 dtk | 18% |
| ponsel naik-turun | cerita | 4,3 dtk | 10% |
| Frame War | pengumuman | 1,5 dtk | 27% |
| SaaS | promosi | 1,6 dtk | 23% |
| plugin gradien | promosi | 2,1 dtk | 56% |
| @t1mline: skill sutradara (tambahan) | penjelasan + promosi produk sendiri | 1,7 dtk | 21% |

1. **Video bercerita dipotong mengikuti kalimat, bukan ketukan** (0–25% di ketukan). Musik jadi alas suasana; hantaman bunyi ditaruh di kata kunci. Ini sejalan dengan `../../audio/musik.md` dan batas ≤ 60% di `../../polish/qc.md` §6.
2. **Promosi/pengumuman boleh lebih ikut ketukan** (hingga ±56%) dan jauh lebih cepat (1,5–2,1 dtk).
3. **Bidikan panjang tetap terasa cepat** karena di dalam bidikan selalu ada perubahan tiap 0,5–1 dtk (bilah progres, kartu pop, kata baru, batang grafik tumbuh). Panjang bidikan bukan ukuran tempo; kepadatan perubahan yang menentukan.
4. Semua reel cerita memakai **satu warna aksen bermakna** di dunia yang ditekan warnanya (merah tersangka, warna merek = kuasa, benda berwarna di dunia abu).

## Cara memilih
- Tentukan dulu **jenis video** (cerita / penjelasan / promosi / pengumuman), lalu **emosi** (tegang, kelam, hangat-lucu, megah, rapi-premium, berwibawa).
- Satu resep per video. Untuk mencampur dengan salah satu dari 20 gaya: resep menjadi gaya **dominan**, gaya kedua hanya menguasai 1–2 lapisan (`../campur-gaya.md`).
- Seri: resep sama boleh dipakai berulang; ganti "tombol variasi" (§6 tiap resep) supaya tiap episode tidak kembar.
