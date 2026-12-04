"""Gambar uji prosedural (tanpa Flow, tanpa internet) untuk menguji fitur mesin: langit, bulan, bumi, roket, siluet orang, ruang lab.
Pakai: python -X utf8 scripts/gambar_uji.py <folder gambar>   (dipakai assets/contoh/berkas-rahasia; bukan untuk video tayang)
"""
import math, random, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

KE = Path(sys.argv[1]); KE.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7); random.seed(7)


def derau(w, h, skala, oktaf=4):
    out = np.zeros((h, w))
    for o in range(oktaf):
        s = max(2, int(skala / 2 ** o))
        kecil = rng.random((h // s + 2, w // s + 2))
        im = Image.fromarray((kecil * 255).astype(np.uint8)).resize((w + s * 2, h + s * 2), Image.BICUBIC)
        out += np.asarray(im, dtype=float)[:h, :w] / 255 / 2 ** o
    return out / out.max()


def langit(w=1080, h=1920):
    y = np.linspace(0, 1, h)[:, None]
    g = np.zeros((h, w, 3)); g[..., 0] = 6 + 12 * y; g[..., 1] = 9 + 18 * y; g[..., 2] = 18 + 38 * y
    im = Image.fromarray(g.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(im)
    for _ in range(900):
        x, yy, r = random.random() * w, random.random() * h * .8, random.random() ** 6 * 2.6 + .4
        v = int(140 + random.random() * 115); d.ellipse([x - r, yy - r, x + r, yy + r], fill=(v, v, min(255, v + 10)))
    gun = [(0, h)] + [(x, h * .78 - 90 * math.sin(x / 210) - 60 * math.sin(x / 77 + 1) - random.random() * 8) for x in range(0, w + 20, 20)] + [(w, h)]
    d.polygon(gun, fill=(10, 14, 24))
    return im.filter(ImageFilter.GaussianBlur(.6))


def bola(n, warna, tekstur_skala, kawah=0, atmosfer=None):
    w = n; yy, xx = np.mgrid[0:w, 0:w]; r = (w / 2 - 6); dx, dy = (xx - w / 2) / r, (yy - w / 2) / r; d2 = dx * dx + dy * dy
    tex = derau(w, w, tekstur_skala)
    rgb = np.stack([np.full((w, w), c, float) for c in warna[0]], -1) * (1 - tex[..., None]) + np.stack([np.full((w, w), c, float) for c in warna[1]], -1) * tex[..., None]
    im = Image.fromarray(rgb.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(im)
    for _ in range(kawah):
        cx, cy, rr = random.random() * w, random.random() * w, (random.random() ** 2 * .09 + .012) * w
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=tuple(int(v * .62) for v in warna[0]))
        d.arc([cx - rr, cy - rr, cx + rr, cy + rr], 200, 20, fill=(235, 235, 230), width=max(1, int(rr * .12)))
    im = im.filter(ImageFilter.GaussianBlur(1.2)); a = np.asarray(im, float)
    nz = np.sqrt(np.clip(1 - d2, 0, 1)); terang = .25 + .75 * np.clip(nz * .8 + (-dx * .35 - dy * .3), 0, 1.2)
    a = a * terang[..., None]
    if atmosfer: a = a * .85 + np.array(atmosfer)[None, None, :] * (1 - nz[..., None]) ** 3 * .9
    alfa = np.clip((1 - np.sqrt(d2)) * r / 2.5, 0, 1) * 255
    return Image.fromarray(np.dstack([a.clip(0, 255), alfa]).astype(np.uint8), 'RGBA')


def roket(w=320, h=1100):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im); cx = w / 2
    d.polygon([(cx - 70, 300), (cx + 70, 300), (cx + 70, 930), (cx - 70, 930)], fill=(196, 200, 204))
    d.polygon([(cx - 70, 300), (cx, 40), (cx + 70, 300)], fill=(205, 40, 34))
    for y in (420, 620, 800): d.rectangle([cx - 70, y, cx + 70, y + 26], fill=(60, 64, 70))
    d.polygon([(cx - 70, 760), (cx - 150, 1040), (cx - 70, 960)], fill=(150, 30, 26)); d.polygon([(cx + 70, 760), (cx + 150, 1040), (cx + 70, 960)], fill=(150, 30, 26))
    d.polygon([(cx - 50, 930), (cx + 50, 930), (cx + 36, 1000), (cx - 36, 1000)], fill=(70, 70, 76))
    a = np.asarray(im, float); xx = np.arange(w)[None, :]; sh = .55 + .6 * np.clip(1 - abs(xx - cx + 25) / 95, 0, 1)
    a[..., :3] *= sh[..., None]; return Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')


def orang(w=1080, h=760):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for i, (x, s) in enumerate([(120, 1.15), (360, .95), (650, 1.05), (930, 1.2)]):
        hy = h - 520 * s; c = (14 + i * 3, 16 + i * 3, 22 + i * 3, 255)
        d.ellipse([x - 62 * s, hy - 70 * s, x + 62 * s, hy + 70 * s], fill=c)
        d.rounded_rectangle([x - 150 * s, hy + 60 * s, x + 150 * s, h + 40], radius=int(90 * s), fill=c)
    return im.filter(ImageFilter.GaussianBlur(1.5))


def lab(w=1080, h=1920):
    y = np.linspace(0, 1, h)[:, None]; g = np.zeros((h, w, 3)) + (34 - 20 * y)[..., None]
    im = Image.fromarray(g.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(im)
    for i in range(4): d.rectangle([60 + i * 250, 330, 250 + i * 250, 640], outline=(70, 70, 70), width=6)
    d.ellipse([170, 360, 400, 590], fill=(120, 120, 118))
    d.polygon([(-200, h), (w + 200, h), (w - 60, 1180), (60, 1180)], fill=(48, 46, 44))
    for x, yy in ((250, 1500), (700, 1430)): d.rectangle([x, yy, x + 220, yy + 150], fill=(150, 146, 138))
    d.polygon([(w / 2 - 120, 80), (w / 2 + 120, 80), (w / 2 + 60, 0), (w / 2 - 60, 0)], fill=(30, 30, 30)); d.ellipse([w / 2 - 70, 60, w / 2 + 70, 110], fill=(240, 236, 220))
    t = derau(w, h, 64)[..., None] * 18; a = np.asarray(im, float) + t - 9
    return Image.fromarray(a.clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1))


langit().save(KE / 'langit.jpg', quality=92)
bola(900, ((92, 92, 96), (205, 203, 198)), 90, kawah=46).save(KE / 'bulan.png')
bola(1400, ((20, 60, 140), (60, 120, 80)), 160, atmosfer=(120, 180, 255)).save(KE / 'bumi.png')
roket().save(KE / 'roket.png'); orang().save(KE / 'orang.png'); lab().save(KE / 'lab.jpg', quality=92)
print('ok', sorted(p.name for p in KE.iterdir()))
