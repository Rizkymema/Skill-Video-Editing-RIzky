const KONFIG = {
  judul: 'Uangmu Bukan Kurang, Tapi Bocor',
  rasio: '9:16', fps: 30,
  akun: '',                                    // diisi nama akun pengguna; kosong = profil HP tanpa nama
  pembuka: { jenis: 'hp', sampai: 'L03' },     // L01–L02 tampil di layar HP 3D, lalu kamera menyelam ke layar
  dunia: [
    ['L03', 'biru'],
    ['L04', 'terang', 'kilat'],
    ['L06', 'neon', 'iris'],
    ['L07', 'bara', 'glitch'],
    ['L09', 'terang', 'kilat'],
    ['L10', 'neon', 'iris'],
    ['L11', 'biru', 'kilat']
  ],
  efek: [
    { kata: 'L03.w1', jenis: 'tetes' },        // kopi → menetes
    { kata: 'L05.w4', jenis: 'uang' },         // lima ratus ribu → uang berjatuhan
    { kata: 'L06.w2', jenis: 'naik' },         // enam juta → panah naik
    { kata: 'L06.w2', jenis: 'guncang' },
    { kata: 'L08.w6', jenis: 'retak' },        // wajar → retak
    { kata: 'L10.w5', jenis: 'pecah' },        // keluar → pecah berhamburan
    { kata: 'L11.w4', jenis: 'cincin' }        // rekeningmu → cincin hologram
  ],
  penutup: null,                               // { teks: 'Nama Akun', sub: 'ikuti untuk tips berikutnya', lama: 2.2 }
  musik: { sintesis: 'pulsa', bpm: 104, kunci: 110, vol: 0.35 },
  thumbnail: { t: 'L06.w2+0.4' }
};
