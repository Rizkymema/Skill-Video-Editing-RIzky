# Mesin Teks Kinetik 3D 1.0 — API

Satu file `assets/templat.html`. Per video hanya blok `<script id="konfig">` berisi `const KONFIG = {…}` yang ditulis (lewat `jalankan.py rakit konfig.js …`). Blok `data-suara` dan `data-klip` diisi skrip rakit. Blok `inti` = mesin.

## 1. Dari kata ke adegan (otomatis)
1. **Kata**: dari narasi (`--naskah` + `--narasi` + `--kata`) atau `KONFIG.teks: [{mulai, akhir, teks}]` (tanpa suara; waktu kata dibagi menurut panjang huruf). Penanda di naskah: `*aksen*`, `_sorot_`, `^klimaks^`, `~kecil~` (boleh beberapa kata: `*lima ratus ribu.*`). Kata sambung (`yang di ke dan itu ini dari untuk …`) otomatis `kecil`.
2. **Frasa**: kata dipecah di awal baris naskah, tanda baca akhir (`. ! ? ; :` dan `,` bila ≥ 2 kata), jeda > 0,45 dtk, `maksKata` (bawaan 4 di 9:16, 6 di 16:9), sebelum/sesudah kata klimaks, dan di rujukan `KONFIG.pecah: ['L05.w3']`.
3. **Adegan** = frasa (`F01`, `F02` …) + `hp` (pembuka) + `penutup`. Frasa dalam satu dunia berderet di ruang 3D (samping/bawah/atas, sedikit maju); kamera terbang ke frasa berikutnya 0,32 dtk sebelum kata pertamanya (`terbang`, pandangan menyentak = whip + blur gerak). Pergantian dunia = potong (`kilat`, `iris`, `glitch`, `potong`).
4. **Kata**: huruf 3D = 10 lapis bidang bertekstur (badan huruf) + muka; masuk per kata (`pop`, `jatuh`, `putar`, `naik`, `geser`, `ketik`) dipilih acak deterministik dari tema, klimaks selalu `pop` + tendang kamera. Kata yang sedang diucapkan berdenyut kecil. Frasa lama meredup ke 20% lalu 10%.

## 2. KONFIG
```js
const KONFIG = {
  judul: 'Judul video', rasio: '9:16' | '16:9', fps: 30,
  akun: '',                       // nama akun (layar HP + penutup); kosong sampai pengguna memberi
  pembuka: { jenis: 'hp', sampai: 'L03', minimal: 2.2, klip: 'nama', mulaiKlip: 0, akun, keterangan: 'baru saja', warnaHP: '#c3c7cf', aksen: '#4f7bff', ukuranTeks: 64 },
  dunia: [['L01', 'biru'], ['L04', 'terang', 'kilat'], ['L07', 'neon', 'iris'], …],   // [rujukan, tema, transisi]
  // tanpa `dunia`: otomatis ganti tiap gantiDunia (3,2 dtk) dengan urutan urutDunia ['biru','terang','neon','bara']
  efek: [{ kata: 'L05.w4', jenis: 'uang' }, { t: 9.6, jenis: 'kilat' }, …],
  klip: [{ sumber: 'nama', dari: 'L03', sampai: 'L06.akhir' | 'akhir', mode: 'latar' | 'penuh', gelap: .5, mulai: 0, laju: 1, ikutNarasi: false }],
  penutup: { teks: 'Nama Akun', sub: 'tagline', lama: 2.2 } | null,
  musik: { sintesis: 'pulsa' | 'tegang' | 'ceria' | 'pad' | 'jenaka', bpm: 104, kunci: 110, vol: .35 } | [segmen…],
  sfx: [{ t: 'L03.w2', jenis: 'boom', vol: .8 }],   // tambahan; SFX otomatis tetap jalan (sfxOtomatis: false untuk mematikan)
  thumbnail: { t: 'L06.w2+0.4' },
  // penyetelan (opsional)
  maksKata: 4, pecah: ['L05.w3'], huruf: 'asli' | 'kecil' | 'besar', ukuranKata: .95, lapis: 10, tebal: .22,
  ikutKata: .55,      // 0 = kamera ke tengah frasa, 1 = kamera mengikuti kata aktif
  posisiKata: -.14,   // geser titik fokus (negatif = kata lebih tinggi di layar)
  blurGerak: .6, fov: 50, ekor: .5, durasi, durasiTarget: [20, 35], lufs: -14, maksDunia: 6,
  masukKata: 'pop',   // paksa satu gaya masuk untuk semua kata
  tema: { merah: { dasar: 'neon', warna: ['#ff2e3e', '#ffffff'] } },  // tema baru/ubah tema
  temaHP: {…}, temaPenutup: {…}, warnaHijau: '#00ff00', lajuNarasi, rapatkan: .4 | false
};
```
**Rujukan waktu**: angka (detik) atau `'L03'` (awal baris), `'L03.akhir'`, `'L03.w2'` (kata ke-2 baris itu), `'F04'` (awal frasa), ditambah `'+0.2'`/`'-0.1'`.

## 3. Tema dunia
| Tema | Latar | Kata | Pasca | Masuk |
|---|---|---|---|---|
| `biru` | kobalt → biru tua + **dinding teks garis tepi** (kata terpanjang frasa, berulang, bergeser) | putih, badan biru muda, aksen biru es | bloom sedang | putar, jatuh, pop |
| `terang` | putih → abu (vinyet abu) | abu gelap, badan abu terang; aksen **ungu**; sorot = kotak hitam teks putih | tanpa bloom, aberasi | **ketik** (kursor + bunyi ketik), jatuh, geser |
| `neon` | hitam | warna per baris kuning/biru/putih/merah, aksen merah | bloom kuat | pop, putar, naik |
| `bara` | merah tua → hitam + **bara api melayang** | krem, aksen jingga, klimaks merah | bloom | jatuh, pop, naik |
Ubah/tambah lewat `KONFIG.tema` (kunci: `latar, latar2, teks, sisi, aksen, klimaks, sorot, teksSorot, warna[], bloom, ambang, ab, vinyet, warnaVinyet, lensa, grain, masuk[], dinding, bara`).

## 4. Efek (`KONFIG.efek`)
`kata` (rujukan → efek ditempel di kata itu, mulai di awal kata) atau `t`. Opsi umum: `lama`, `warna`, `kuat`, `vol`, `sfx` (nama SFX atau `false`).
| Jenis | Isi | SFX |
|---|---|---|
| `jeruji` | jeruji besi logam jatuh memantul di depan kata | boom |
| `tetes` | cairan menetes dari bawah huruf (warna kata) | pop |
| `pecah` | kata terbelah 7 potong dan berhamburan + glitch | glitch |
| `uang` | 26 lembar uang "Rp" berjatuhan berputar | kaching |
| `naik` / `turun` | panah hijau naik / merah turun tumbuh di belakang kata | benar / salah |
| `retak` | retakan memotong huruf | impact |
| `cincin` | 3 cincin hologram melebar (aditif, bercahaya) | ding |
| `hujan` | garis hujan jatuh selama `lama` | – |
| `guncang` | kamera berguncang `lama` dtk | impact |
| `kilat` | kilatan putih 0,18 dtk | kamera |
| `iris` | lensa oval menyempit di sekitar kata lalu membuka (`kuat`, `lama`) | whoosh |

## 5. Pembuka HP + penutup
- `pembuka: { jenis: 'hp', sampai }`: frasa yang mulai sebelum `sampai` tampil diketik di layar HP 3D (logam, modul tiga kamera, pulau kamera). HP berputar ±1 putaran mendekat (1,15 dtk), tiga kartu UI (suka/komen/bagikan, angka naik) terangkat keluar di samping HP, lalu kamera **menyelam ke layar** dan memotong ke frasa pertama dengan kilatan. Minimal `minimal` (2,2) dtk: frasa berikutnya ikut ke layar HP bila perlu. Media di layar = `klip` (video saya) atau sampul gradasi + tombol putar. Nama akun hanya bila `akun` diisi.
- `penutup: { teks, sub, lama }` (atau `akun` terisi): ubin inisial + cincin hologram + nama 3D bercahaya + tagline berspasi, kamera mendorong pelan. Tanpa `teks` dan `akun` → tidak ada penutup.

## 5b. Logo berlapis 3D (opening/penutup brand, sejak 17 Nov 2026)
Untuk opening perusahaan/channel: logo gambar dipecah jadi bagian yang dianimasikan sendiri-sendiri, masing-masing bidang berlapis (badan biru gelap, muka putih). Logo ditanam lewat `rakit … --gambar nama=logo.jpg`; logo putih di latar hitam (`kunci: 'terang'`) atau hitam di latar putih (`kunci: 'gelap'`) dibuat transparan otomatis dari kecerahan piksel.
```js
penutup: {
  logo: 'jorg', mulai: 12.98, sampai: 21.4,          // detik (atau rujukan); frasa terakhir dipotong di `mulai`
  pusat: [529, 480], ukuran: 8, kunci: 'terang', tebal: .42, lapis: 16, warna: '#cdd5e3', warnaSisi, isi: .66,
  bagian: [                                           // kotak/lubang = piksel gambar [x0, y0, x1, y1]
    { nama: 'bingkai', kotak: [262,141,797,676], lubang: [328,208,730,610], masuk: 'putar', t: 13.0, lama: 1.17 },
    { nama: 'kiri', kotak: [352,260,529,547], masuk: 'geser', dari: [-5,.4,2], t: 13.65, sampai: 14.69 },
    { nama: 'tulisan', kotak: [100,732,958,820], masuk: 'usap', t: 14.85, lama: .55 }
  ],
  dampak: 14.69,            // kilat + bloom + cincin hologram + tendang kamera + guncang
  sub: 'AI · WEB & APP', subT: 15.75, kilau: [16.6, 17.9], pudar: [20.55, 21.4]   // tagline, pita kilau, pudar ke hitam
}
```
`masuk` bagian: `putar` (tergambar memutar, cocok untuk bingkai), `usap` (kiri → kanan), `tengah`, `geser` (meluncur dari `dari`, menghantam di `sampai`), `jatuh`, `pop`. Ukur kotak tiap bagian dari gambar (bounding box piksel putih) sebelum menulis KONFIG. `temaPenutup` mengatur latar/bloom/partikel adegan logo.

**Tanpa narasi (musik + SFX saja)**: tulis kata di `KONFIG.suara = { baris: [...], kata: [[mulai, akhir, 'KATA'], …] }` dengan waktu = ketukan musik (deteksi onset/BPM dari berkas musik), lalu `rakit … --musik musik.mp3 --vol-musik .9 --musik-sekali --sfx <folder SFX>` dan `sfxOtomatis: false, sfxTransisi: false` + `sfx: [{ t, berkas: 'boom', vol }]`. Musik berkas tidak diredam bila tidak ada suara bicara. `efek` boleh punya `mulai` sendiri (mis. kata pecah 0,25 dtk sebelum potongan berikutnya). Tema boleh `bara: true, warnaBara: '#5b9bff'` untuk partikel berwarna.

## 5c. Video lirik (musik berkas + lirik pengguna, sejak 19 Nov 2026)
Musik = audio dari video/berkas pengguna (ambil hanya suaranya dengan ffmpeg: `-ss 0 -t <dtk> -ac 2 -af afade… -c:a libmp3lame`; buang suara/logo platform di ujung klip TikTok). Tanpa narasi; kata diisi dari `KONFIG.suara` dengan waktu absolut, dibuat skrip kecil per proyek (`buat_konfig.py`: tabel `(mulai, kata bertanda)` per baris → `suara.baris` [id, teks, **mulai dan durasi eksplisit**] + `suara.kata` [mulai, akhir, kata], `suara.mulai: 0`; `durasi` dan `ekor` diisi sendiri supaya baris tidak diperpanjang otomatis). Cara mendapat waktu kata dari lagu:
1. `jalankan.py kata naskah.txt musik.wav kata.json --bahasa en --petunjuk` (Whisper lokal dengan lirik sebagai petunjuk; `--bahasa` bawaan `id`).
2. Whisper sering meleset di kata cepat dan kata sesudah jeda: **perlambat audio** (ffmpeg `atempo` 0,5–0,7, potong per bagian) lalu kalikan waktunya dengan faktornya; cocokkan dengan jeda vokal, onset pita 500–3000 Hz, dan spektrogram (PIL). Jumlah kata yang dinyanyikan bisa beda dari lirik tertulis (lirik situs sering menggandakan baris): sesuaikan teks dengan yang terdengar.
3. Hentakan bass (kilat/guncang/cincin) ditaruh di kata kunci yang jatuh di onset bass.

Pengaturan baru: `pudar: [mulai, selesai]` (pudar ke hitam di akhir), `tahanFrasa` (bawaan .2: kamera baru berangkat sesudah kata TERAKHIR frasa sebelumnya tampil sekian detik, supaya kata cepat tidak terlewat), `pecah: [waktu, …]` memaksa frasa baru di kata itu, `dunia` cukup dipasang di awal baris (tema yang sama berurutan tidak memicu perpindahan).
Contoh: `D:\automation\Skill-Video-Editing-Rizky\Hasil Video\motion-teks-kinetik\2026-11-19 Good Life Lirik\_kerja\` (72 kata, 11 dunia dari 6 tema buatan sendiri, 10 efek, SFX Epidemic hemat, cek BERES, −14,0 LUFS). Lagu berhak cipta: untuk pemakaian pribadi; diunggah ke platform akan kena Content ID.

## 5d. Gaya kata bertema: huruf campuran yang menyesuaikan latar (sejak 19 Nov 2026, acuan tipografi kinetik campuran huruf + stiker)
Tema boleh punya `gaya: { biasa, kecil, aksen, sorot, klimaks }` (peran = penanda naskah; tiap peran ditulis lengkap, tidak mewarisi `biasa`; kata sambung otomatis `kecil`). Tema tanpa `gaya` tetap memakai huruf tebal lama. Tiap peran:
`font` (`kondensasi` Anton · `serif` Georgia miring tebal (huruf sistem, tidak ditanam) · `skrip` Caveat · `tebal` Archivo Black · `kecil` Archivo Black berspasi), `miring` (condong kanan, mis. .14), `isi` (warna atau gradien `['#a','#b']` atas→bawah), `halftone` (warna titik di separuh bawah huruf), `glow` (cahaya neon), `tepi` + `tepiLebar`, `sisi` (warna badan huruf), `ukuran` (pengali; huruf kondensasi ±1,2), `spasi` (renggang huruf), `datar` (tanpa ketebalan), `huruf: 'asli'` (huruf besar-kecil asli, cocok untuk skrip), `label: { warna, putar, halftone, pad, tinggi }` (stiker di belakang teks + bayangan), `hias: { jenis: 'bawah' | 'lingkar' | 'panah', warna, tebal, dx, dy, skala }` (coretan tangan). Tema juga `titik: 'rgba(...)'` (butiran halus di latar).
`KONFIG.kataGaya: [{ t: <waktu mulai kata>, …peran }]` menimpa gaya satu kata (mis. `hias` di kata kunci, kata "bad" jadi merah menyala). `KONFIG.potongDi: [waktu…]`: frasa yang kata pertamanya di waktu itu masuk dengan potongan keras dan tampil diam di tempat (untuk kata klimaks yang terlalu rapat dengan kata sebelumnya).
Pedoman memilih huruf menurut latar: latar gelap/neon → kondensasi putih + skrip bercahaya; latar terang (krem, lime) → kondensasi gelap + serif miring berwarna + garis bawah/lingkaran merah; latar warna jenuh (biru, merah, ungu) → kondensasi putih + serif/skrip kuning; kata puncak → gradien + halftone, stiker untuk penutup. Hanya musik: **`tanpaSfx: true`** (mematikan SEMUA efek suara, termasuk bunyi bawaan tiap efek visual: cincin = ding, kilat = rana, guncang = hantaman, pecah = glitch; `sfxOtomatis: false` saja tidak mematikannya), `rakit` tanpa `--sfx`. Cek: korelasi audio MP4 dengan musik aslinya + energi sisa merata (±−20 dB, hanya sisa kompresi) tanpa lonjakan.
Contoh: `D:\automation\Skill-Video-Editing-Rizky\Hasil Video\motion-teks-kinetik\2026-11-19 Good Life Lirik\_kerja\buat_konfig.py` (9 tema bergaya).

## 6. Gabung dengan video sendiri
- **Tanam klip**: `rakit … --klip nama=berkas.mp4` (boleh berulang). Video dikecilkan ke ≤ 1080 px, 30 fps, tanpa suara (PC: H.264; cloud/`--webm`: VP9) lalu ditanam base64 di HTML (±0,6 MB/dtk 1080p). Di browser dibuka sebagai `VideoTexture`; saat ekspor/cek tiap bingkai menunggu `seeked` (`siapkanBingkai(t)`), jadi sinkron bingkai demi bingkai.
- **Mode**: `pembuka.klip` (layar HP) · `klip: [{ mode: 'latar', gelap: .5 }]` (latar redup di belakang kata) · `mode: 'penuh', gelap: .12` (video jelas, dinding teks disembunyikan, kata di depannya). Kata gelap (`terang`) sulit dibaca di atas video: pakai `neon`/`biru`/`bara` saat klip tampil.
- **Video bicara sendiri**: `transkrip <video> <folder>` → `narasi.mp3`, `kata.json`, `naskah.txt`; rakit dengan `--naskah … --narasi …/narasi.mp3 --kata …/kata.json --klip utama=<video> --rapatkan 0 --mulai 0` dan `klip: [{ sumber: 'utama', dari: 0, mode: 'penuh', ikutNarasi: true }]` (waktu video = waktu narasi, bibir sinkron).
- **Ekspor hijau**: `ekspor … --hijau` atau tombol "Ekspor hijau": latar `warnaHijau` polos, tanpa bloom/vinyet/grain/aberasi/kilat/iris/klip latar/dinding/bara; HP, kartu, efek, dan kata tetap. Audio narasi ikut (boleh dimatikan di CapCut).
- Tombol "Muat" di pemutar: berkas video jadi klip `muat` (otomatis `penuh` bila belum ada `klip`), berkas audio jadi narasi/musik.

## 7. Pasca-proses (per bingkai)
Adegan dirender ke target MSAA 4×, lalu: bloom (ambang + kabur 2× di ¼ resolusi), satu lintasan akhir = distorsi lensa (barrel), blur gerak 9 sampel searah gerak kamera layar (dari kamera bingkai sebelumnya; 0 di potong keras), aberasi kromatik radial, vinyet berwarna, iris oval, kilat putih, glitch pita, grain. Hasil WebGL disalin ke kanvas 2D `#kanvas` (dipakai ekspor/cek).

## 8. Cek (`hasilCek()`, `jalankan.py cek`)
Salah: kata aktif terpotong tepi (> 10% di luar layar, kecuali saat kamera terbang), kata aktif masuk bawah 24% (9:16), LUFS ≠ −14 ±1, durasi di luar `durasiTarget`, klip di KONFIG tidak ada, galat mesin. Saran: kata dekat tepi atas, kolom tombol kanan (x > 90%, y > 50%), kata < 55 px, > 0,6 dtk tanpa kata, dunia > `maksDunia`, narasi mulai > 0,3 dtk (0,6 dengan HP), jeda > 0,8 dtk, tanpa SFX, tanpa kata bertanda, tanpa efek. Ringkasan `rumus`: kata, frasa, daftar dunia, kata/menit.

## 9. jalankan.py
`suara` (Edge/ElevenLabs + kata.json) · `kata` (rekaman + naskah → kata.json, Whisper lokal) · `transkrip` (video/rekaman tanpa naskah) · `rakit` · `cek` · `kontak` · `bingkai` · `thumbnail` · `ekspor [--hijau]`. Semua perintah browser membuka HTML dengan `?render` lewat Playwright (Chrome terpasang di PC).

## 10. Uji (17 Nov 2026, PC laptop AMD Vega 8)
- `assets/contoh/uang-bocor` (Edge Ardi +15%, `--laju-narasi 1.2`): 55 kata, 18 frasa, 7 dunia, 7 efek, 17,9 dtk, 191 kata/menit; cek BERES; ekspor 1080×1920 30 fps H.264 + AAC 16 MB dalam ±62 dtk; −14,0 LUFS (diukur ffmpeg ebur128).
- Klip uji 12 dtk (testsrc) di layar HP + latar + penuh + penutup: tertanam 7,8 MB, ekspor hijau 11 dtk ±40 dtk.
- Opening JORG TECH (17 Nov 2026, 16:9, 21,4 dtk, tanpa narasi, musik Epidemic edit 20 dtk + 4 SFX, logo berlapis 4 bagian): cek BERES, ekspor 1920×1080 19,2 MB ±63 dtk, −14,0 LUFS. Pelajaran: pita kilau di atas logo putih harus dihitung di koordinat gambar (satu sapuan untuk semua bagian) dan logo sedikit diredupkan (`warna`), kalau tidak kilaunya tak terlihat; kata yang baru masuk (0,3 dtk pertama) tidak dihitung "terpotong tepi".
- Pelajaran: frasa berikutnya jangan ditaruh di belakang frasa lama (kamera menembus huruf) → `ARAH` hanya ke samping/atas/bawah dengan z ≥ 0; pandangan kamera saat terbang memakai `inQuart` supaya frasa lama tetap terlihat sampai sentakan; `THREE.Texture(video)` di r147 dialokasikan 0×0 (layar hitam) → pakai `VideoTexture`.

**Encoder & klip (2 Des 2026)**: encoder H.264 dipilih **perangkat lunak** (`prefer-software`) karena encoder perangkat keras Chrome membuat tab crash di PC ini (AMD Vega 8); `KONFIG.encoderPerangkatKeras: true` mencoba perangkat keras dulu. `jalankan.py` menyalakan Chrome dengan `--disable-accelerated-video-decode --disable-background-media-suspend --disable-renderer-backgrounding` (dekoder perangkat keras tidak menghasilkan bingkai klip sesudah dicari). Sama dengan `motion-ui-produk`.
