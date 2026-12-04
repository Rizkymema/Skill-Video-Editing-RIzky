# Acuan visual dari pengguna: gaya ikut acuan, topik tetap bebas

Sejak 5 Des 2026 (permintaan pengguna: "bisa saya kasih referensi dan langsung dapat menyesuaikan"). Pengguna boleh mengirim **video, gambar, tangkapan layar, atau tautan reel** sebagai acuan tampilan. Yang diikuti hanya **gaya**: warna dunia, huruf, efek, kamera, ritme ganti dunia, bunyi. **Naskah dan topik tetap dari pengguna**; logo, nama, kalimat, footage, dan musik acuan tidak disalin.

Acuan **menang atas** empat dunia bawaan (`biru`, `terang`, `neon`, `bara`; `references/gaya.md`). Tanpa acuan, dunia bawaan dipakai seperti biasa.

## 1. Bedah (wajib, sebelum menulis konfig)
Skrip bedah ada di skill saudara (sama-sama di `Skill\` repo dan di `~/.claude/skills`):
1. Tautan publik: `python -X utf8 ../otak-sutradara/scripts/ambil_acuan.py <url> --ke <_kerja>/acuan-unduh` (tanpa login/cookie; yang menolak → minta pengguna mengunduh MP4-nya).
   Berkas lokal/gambar: `python -X utf8 -I ../motion-explainer/scripts/bedah_acuan.py <_kerja> <video/gambar ...>` → `_kerja/acuan/` (`lembar-*.jpg`, `potongan-*.jpg`, `ringkasan.json`, `gaya-acuan.md`).
2. **Terjemahkan angka otomatis**: `python -X utf8 ../otak-sutradara/scripts/gaya_acuan.py _kerja/acuan/ringkasan.json --mesin teks-kinetik --keluar _kerja/gaya-acuan.konfig.js` → dua dunia baru di `KONFIG.tema`:
   - `acuan` = terang/gelap seperti acuan (latar dominan, teks kontras, aksen = warna paling jenuh acuan yang diangkat supaya terbaca, `klimaks` = aksen kedua);
   - `acuan2` = kebalikannya dengan aksen sama (supaya dunia tetap berganti, seperti acuan yang berselang gelap/terang);
   - `urutDunia: ['acuan', 'acuan2']`, `gantiDunia` = ±1,2 × rata bidikan acuan (2,5–4,5 dtk);
   - bila konfig sudah punya `dunia: [...]`, baris tambahan memetakan `terang` → dunia acuan yang terang dan sisanya → yang gelap (waktu dan potongannya tetap).
   Tempel **di akhir** `konfig.js`.
3. **Lihat semua lembar sendiri** (Read gambar) dan isi bagian » di `gaya-acuan.md`: angka hanya memberi warna; huruf, efek, dan kamera dibaca dari mata (tabel §2).
4. Tulis ringkasan 6–8 baris "Gaya acuan" di chat.

## 2. Ciri acuan → fitur mesin (`references/mesin.md`)
| Ciri di acuan | Fitur mesin |
|---|---|
| palet, terang/gelap, aksen | `gaya_acuan.py` (otomatis) → `KONFIG.tema.acuan/acuan2`; koreksi tangan bila perlu (kunci tema: `latar, latar2, teks, sisi, aksen, klimaks, sorot, teksSorot, warna[], bloom, ambang, ab, vinyet, warnaVinyet, lensa, grain, masuk[], dinding, bara`) |
| lebih dari dua suasana (mis. biru → abu → hitam-merah) | tambah tema ketiga di `KONFIG.tema` (`dasar` + warna) dan tulis `dunia: [['L03','acuan'], ['L06','acuan2','kilat'], …]` |
| huruf kondensasi / serif miring / skrip / stiker / halftone / neon | `tema.<nama>.gaya: { biasa, kecil, aksen, sorot, klimaks }` (§5d mesin: `font`, `miring`, `isi` gradien, `halftone`, `glow`, `tepi`, `label`, `hias`) |
| huruf besar semua / asli | `KONFIG.huruf: 'besar' \| 'asli'` |
| huruf 3D tebal vs tipis datar | `KONFIG.tebal`, `lapis`; `datar: true` per peran gaya |
| dinding teks garis tepi di latar | `dinding` di tema (bawaan dunia `biru`) |
| cahaya kuat / aberasi / blur gerak / vinyet / butiran | `bloom`, `ab`, `vinyet`, `grain`, `lensa` di tema |
| kata dipotong keras vs kamera terbang | `potongDi: ['L05.w2', …]`; perpindahan dunia `kilat`/`iris`/`glitch` |
| efek harfiah (jeruji, tetes, pecah, retak, cincin) | `efek: [{ kata: 'Lxx.wN', jenis }]` — hanya di kata yang maknanya cocok |
| pembuka HP / logo 3D | `pembuka: { jenis: 'hp' }`; logo hanya milik pengguna |
| bunyi (whoosh, hantaman, ding) | bunyi otomatis + Epidemic senada (bukan audio acuan); `tanpaSfx` bila acuan hanya musik |

## 3. Membangun dan membandingkan
1. `rakit` → `cek` BERES → `kontak` → bandingkan **berdampingan** dengan `acuan/lembar-*.jpg`. Perbaiki sampai sekilas terasa satu keluarga, baru pratinjau.
2. Pesan Tahap 2 menyebut: yang diikuti, yang sengaja tidak ditiru, dan yang belum bisa sama (dengan alasan).

Diuji 5 Des 2026: reel Slate Academy (`Video Refrensi\slateacademy\`) pada contoh `uang-bocor` → dunia hitam + aksen biru/ungu berselang dunia abu terang, `gantiDunia` 2,5, cek BERES.

## 4. Jangan
- Jangan menyalin logo/watermark/nama/kalimat/footage/musik acuan.
- Jangan mengorbankan keterbacaan (teks kontras, zona aman, kata ≤ 12 huruf) demi kemiripan.
- Acuan satu video tidak otomatis berlaku untuk video berikutnya; tanya "pakai gaya acuan yang sama?".
