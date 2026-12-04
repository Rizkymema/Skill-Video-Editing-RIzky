"""Terjemahkan hasil bedah video/gambar acuan (ringkasan.json dari bedah_acuan.py / ambil_acuan.py) jadi potongan konfig
siap tempel untuk mesin skill video. Sejak 5 Des 2026 (permintaan pengguna: "bisa saya kasih referensi dan langsung dapat
menyesuaikan"). Yang diterjemahkan otomatis hanya angka (warna per peran, terang/gelap, ritme); huruf, bentuk kartu, gerak,
dan efek tetap dibaca Claude dari lembar bingkai (references/acuan.md skill tujuan).

Pakai:
  python -X utf8 gaya_acuan.py <ringkasan.json> --mesin ui-produk|teks-kinetik|explainer [--keluar gaya-acuan.konfig.js]
Keluaran: potongan JS `Object.assign(KONFIG, {...})` (tempel di AKHIR konfig.js) + ringkasan peran warna di layar.
"""
import argparse, colorsys, json, sys
from pathlib import Path


def rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def hexs(c):
    return '#%02x%02x%02x' % tuple(max(0, min(255, round(v * 255))) for v in c)


def lum(h):
    r, g, b = rgb(h); return .2126 * r + .7152 * g + .0722 * b


def sat(h):
    return colorsys.rgb_to_hls(*rgb(h))[2]


def campur(a, b, k):
    ra, rb = rgb(a), rgb(b); return hexs(tuple(x + (y - x) * k for x, y in zip(ra, rb)))


def terang_aksen(h):
    """warna acuan -> aksen yang terbaca: rona sama, kecerahan HLS 0,45-0,62, jenuh minimal 0,55"""
    hh, l, s = colorsys.rgb_to_hls(*rgb(h))
    return hexs(colorsys.hls_to_rgb(hh, max(.45, min(.62, l)), max(.55, s)))


def peran(ring):
    """palet acuan -> peran warna: latar, latar2, teks, redup, kartu, garis, aksen, aksen2"""
    g = ring.get('gabungan') or {}
    pal = [p for p in g.get('palet', []) if p.get('hex')]
    st = g.get('statistik', {})
    if not pal: sys.exit('ringkasan.json tidak berisi palet (jalankan bedah_acuan.py dulu)')
    terang = st.get('kecerahan', .5) >= .5
    urut_l = sorted(pal, key=lambda p: lum(p['hex']))
    gelap_, terang_ = urut_l[0]['hex'], urut_l[-1]['hex']
    # latar = warna dominan di sisi terang/gelap; teks = ujung sebaliknya
    sisi = [p for p in pal if (lum(p['hex']) >= .6 if terang else lum(p['hex']) <= .35)] or [urut_l[-1] if terang else urut_l[0]]
    latar = max(sisi, key=lambda p: p['porsi'])['hex']
    teks = gelap_ if terang else terang_
    if abs(lum(latar) - lum(teks)) < .6:    # kontras kurang untuk teks: paksa hampir hitam/putih
        teks = '#111214' if terang else '#f4f4f2'
    # aksen = warna paling jenuh di acuan (biru tua/merah gelap tetap dipakai, kecerahannya diangkat supaya terbaca)
    berwarna = sorted([p for p in pal if p['hex'] not in (latar, teks) and sat(p['hex']) > .22 and .02 < lum(p['hex']) < .95],
                      key=lambda p: sat(p['hex']) * (.6 + p['porsi']), reverse=True)
    aksen = terang_aksen(berwarna[0]['hex']) if berwarna else ('#2f6bff' if terang else '#ff5a1f')
    aksen2 = terang_aksen(berwarna[1]['hex']) if len(berwarna) > 1 else campur(aksen, teks, .35)
    return {
        'terang': terang, 'latar': latar, 'latar2': campur(latar, teks, .06), 'teks': teks, 'redup': campur(teks, latar, .45),
        'kartu': campur(latar, '#ffffff' if terang else teks, .55 if terang else .07), 'garis': campur(latar, teks, .14),
        'aksen': aksen, 'aksen2': aksen2, 'saturasi': st.get('saturasi'), 'kontras': st.get('kontras'),
        'bidikan': next((v.get('rata_bidikan_dtk') for v in ring.get('video', []) if v.get('rata_bidikan_dtk')), None),
        'palet': [p['hex'] for p in pal],
    }


def ui_produk(w):
    gaya = 'terang' if w['terang'] else ('asam' if (w['saturasi'] or 0) > .45 else 'gelap')
    return {'gaya': gaya, 'warna': {k: w[k] for k in ('latar', 'latar2', 'teks', 'redup', 'garis', 'kartu', 'aksen', 'aksen2')}}


def teks_kinetik(w):
    """dua dunia: 'acuan' (terang/gelap seperti acuan) + 'acuan2' (kebalikannya, aksen sama) supaya dunia tetap berganti"""
    def dunia(terang, latar, teks):
        return {'dasar': 'terang' if terang else ('neon' if (w['saturasi'] or 0) > .35 else 'biru'),
                'latar': latar, 'latar2': campur(latar, teks, .06), 'teks': teks,
                'aksen': w['aksen'], 'klimaks': w['aksen2'], 'sorot': w['aksen'],
                'teksSorot': '#ffffff' if lum(w['aksen']) < .45 else '#0b0b0d',
                'warna': [teks, w['aksen'], w['aksen2']], 'bloom': .25 if terang else .7}
    pal = sorted(w['palet'], key=lum)
    if w['terang']:   # kebalikan = gelap: warna tergelap acuan bila cukup gelap
        latar2 = pal[0] if lum(pal[0]) < .12 else '#0b0b0d'; teks2 = '#f4f4f2'
    else:             # kebalikan = terang: warna terterang acuan bila cukup terang, sedikit abu supaya tidak silau
        latar2 = campur(pal[-1], '#8a8a8e', .1) if lum(pal[-1]) > .7 else '#e6e6e8'; teks2 = '#141518'
    out = {'tema': {'acuan': dunia(w['terang'], w['latar'], w['teks']), 'acuan2': dunia(not w['terang'], latar2, teks2)},
           'urutDunia': ['acuan', 'acuan2']}
    if w['bidikan']: out['gantiDunia'] = round(max(2.5, min(4.5, w['bidikan'] * 1.2)), 1)
    return out


# baris sesudah Object.assign: dunia yang sudah ditulis di konfig dipetakan ke dunia acuan
# (dunia 'terang' -> dunia acuan yang terang, sisanya -> dunia acuan yang gelap)
def sesudah(mesin, w):
    if mesin != 'teks-kinetik': return ''
    t, g = ("'acuan'", "'acuan2'") if w['terang'] else ("'acuan2'", "'acuan'")
    return f"if (KONFIG.dunia) KONFIG.dunia = KONFIG.dunia.map(([r, tema, ...s]) => [r, tema === 'terang' ? {t} : {g}, ...s]);\n"


def explainer(w):
    return {'palet': {'kuning': w['aksen'], 'merah': w['aksen2']},
            'grade': {'saturasi': .9 if (w['saturasi'] or 0) < .15 else 1, 'vinyet': .35, 'grain': .25}}


MESIN = {'ui-produk': ui_produk, 'teks-kinetik': teks_kinetik, 'explainer': explainer}

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('ringkasan'); ap.add_argument('--mesin', required=True, choices=MESIN)
    ap.add_argument('--keluar'); a = ap.parse_args()
    ring = json.loads(Path(a.ringkasan).read_text(encoding='utf-8'))
    w = peran(ring); isi = MESIN[a.mesin](w)
    js = (f"// gaya dari acuan ({Path(a.ringkasan).resolve().parent.parent.name}/acuan/ringkasan.json, gaya_acuan.py --mesin {a.mesin}).\n"
          f"// Palet acuan: {' '.join(w['palet'])}. Huruf, bentuk kartu, gerak, dan efek: lihat lembar bingkai + references/acuan.md.\n"
          f"Object.assign(KONFIG, {json.dumps(isi, ensure_ascii=False, indent=2)});\n") + sesudah(a.mesin, w)
    if a.keluar: Path(a.keluar).write_text(js, encoding='utf-8'); print('ok', a.keluar)
    print(('terang' if w['terang'] else 'gelap'), '· latar', w['latar'], '· teks', w['teks'], '· aksen', w['aksen'], w['aksen2'],
          '· bidikan ±%s dtk' % w['bidikan'] if w['bidikan'] else '')
    if not a.keluar: print(js)
