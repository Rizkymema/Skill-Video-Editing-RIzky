# Gaya visual

Bedah acuan: `D:\automation\Video AI\Video Refrensi\slateacademy\Bedah Slate Academy.md` (bingkai di `bedah\`).

## 1. Ritme
- **Satu kata = satu kejadian**: kata muncul tepat saat diucapkan (≤ 2 bingkai), tidak pernah lebih dulu.
- **Dunia berganti tiap 2,5–4 dtk**, potong keras hanya di awal kalimat (`kilat`, `iris`, `glitch`, `potong`; gilir supaya tidak berulang). Di dalam satu dunia: kamera terbang antar-frasa (whip).
- **Kamera tak pernah diam**: dolly masuk pelan sepanjang frasa, orbit kecil, roll (dutch) kecil, napas derau, tendang di klimaks. Transisi terbang 0,32 dtk dengan blur gerak.

## 2. Tata letak 9:16
- Kata aktif di 35–50% tinggi layar (`posisiKata`), lebar baris ≤ ±80% layar.
- Bawah 24% tertutup keterangan aplikasi, kolom kanan (x > 87%) di bawah 50% tertutup tombol: kata aktif tidak boleh masuk (cek).
- Baris dalam satu frasa digeser kiri/kanan sedikit (tidak rata tengah kaku), seperti tipografi acuan.

## 3. Hierarki kata
Biasa 1× · kecil 0,6× · aksen 1,3× berwarna · sorot kotak · klimaks 1,85× bervolume tebal. Satu frasa idealnya punya satu kata yang menonjol. Kata sambung otomatis kecil supaya kata isi terasa besar.

## 4. Dunia (lihat `mesin.md` §3)
- `biru`: konteks/pembuka, dinding teks garis tepi memberi tekstur.
- `terang`: bukti dan data, kesan bersih "editorial", efek ketik + kotak sorot.
- `neon`: klimaks dan kalimat emosional, warna per baris.
- `bara`: bahaya, masalah, peringatan.
Tema baru lewat `KONFIG.tema` bila channel punya palet sendiri (tulis di bible channel).

## 5. Pembuka HP
HP 3D berputar → kartu UI terangkat → kalimat pertama diketik di layar → kamera menyelam ke layar → kilatan → dunia pertama. Cocok untuk hook yang "terdengar seperti postingan". Bila pengguna punya video, taruh di layar HP (`pembuka.klip`). Tanpa nama akun: profil tampil sebagai garis abu (kerangka).

## 6. Gabung video
- Video bicara ke kamera → `mode: 'penuh'` + kata `neon`/`biru` di depannya, atau ekspor hijau lalu tumpuk di CapCut.
- B-roll/produk → `mode: 'latar'`, `gelap` .45–.6, kata di depan.
- Video promosi singkat → `pembuka.klip` di layar HP.

## 7. Kesalahan yang sudah ketemu (jangan diulang)
- Frasa diletakkan di belakang frasa lama → kamera menembus huruf (sudah dicegah di mesin; jangan ubah `ARAH` ke z negatif).
- Frasa lama terlalu terang → bertumpuk dengan frasa baru (mesin meredupkan ke 20% / 10%).
- Kartu UI HP menutupi teks di layar → kartu di samping HP.
- Panah efek menutupi kata → panah di belakang kata.
- Kata sangat panjang (> 12 huruf) jadi kecil: pecah kalimat atau pakai `maksKata` lebih kecil.
