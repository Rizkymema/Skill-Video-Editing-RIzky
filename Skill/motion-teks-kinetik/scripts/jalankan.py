"""Alat bantu Claude untuk skill motion-teks-kinetik (turunan jalankan.py skill cerita-kartun).

Videonya sendiri tetap SATU file HTML mandiri: dunia 3D (Three.js tertanam), cek kualitas, dan encoder MP4
(WebCodecs) ada di dalam HTML, jadi pengguna cukup membukanya di Chrome/Edge lalu menekan "Ekspor MP4" (atau
"Ekspor hijau" untuk ditumpuk di atas video lain). Skrip ini merakit file itu, membuat narasi (ElevenLabs / Edge TTS),
mengambil waktu kata dari video/rekaman sendiri, dan "menekan tombolnya" di browser tanpa layar (Playwright).

  suara     <naskah.txt> <folder_audio> [--edge] [--suara ID] [--model eleven_v3] [--stabil 0.5] [--perkiraan]
            → narasi.mp3 + kata.json (waktu tiap kata, relatif ke awal berkas) + ringkasan tempo
  kata      <naskah.txt> <rekaman.mp3|wav|m4a|mp4> <kata.json> [--model small] [--bahasa id|en] [--petunjuk]
            → waktu tiap kata dari REKAMAN SENDIRI (Whisper lokal, disejajarkan ke naskah); pakai sebagai --kata di rakit
  transkrip <video_atau_audio> <folder> [--model small] [--bahasa id]
            → TANPA naskah: narasi.mp3 (suara dari video) + kata.json + naskah.txt dari Whisper (untuk video bicara sendiri)
  rakit     <konfig.js> <keluar.html> [--naskah naskah.txt --narasi narasi.mp3 --kata kata.json]
            [--klip nama=video.mp4 ...] [--webm] [--gambar nama=logo.png ...] [--musik musik.mp3 --vol-musik 0.3 --musik-sekali] [--sfx DIR]
            [--rapatkan 0.4] [--laju-narasi 1.2] [--mulai 0.05]
            --klip: video sendiri ditanam (dikecilkan ke ≤1080 px, tanpa suara); dipakai di KONFIG.klip / pembuka.klip
            narasi dari video yang sama: --rapatkan 0 --mulai 0 supaya suara tetap sejajar dengan gambar
  cek       <film.html>                      cek kualitas (JSON), kode keluar 0 = BERES
  kontak    <film.html> <keluar.jpg> [--n 24 | --t 1,2.5,4]
  bingkai   <film.html> <detik> <keluar.png>
  thumbnail <film.html> <keluar.png>
  ekspor    <film.html> <keluar.mp4> [--fps 30] [--hijau]   (--hijau: latar hijau polos untuk chroma key di CapCut)

naskah.txt: satu baris narasi per baris ("L01 | Teks …"); urutannya = urutan di rekaman. Baris berawalan # = catatan.
            Penanda gaya kata (tidak ikut dibaca): *aksen*  _sorot_  ^klimaks^  ~kecil~
--baris DIR: berkas L01.mp3, L02.mp3, … (satu berkas per baris) dipasangkan ke id yang sama di naskah.
--sfx DIR:   semua berkas audio di DIR ditanam sebagai SFX berkas (nama = nama berkas tanpa ekstensi):
             di konfig dipakai sebagai sfx { t, berkas: 'tawa', vol, lama, ulang }.

Di PC Windows ini panggil dengan Python312 (alias "python" rusak):
  C:\\Users\\ASUS\\AppData\\Local\\Programs\\Python\\Python312\\python.exe -X utf8 scripts\\jalankan.py …
"""
import argparse, base64, io, json, mimetypes, os, re, sys, time, urllib.error, urllib.request
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
TEMPLAT = AKAR / 'assets' / 'templat.html'
KUNCI_FILE = Path(r'D:\automation\Video AI\_elevenlabs\api_key.txt')
SUARA_BAWAAN = 'nPczCjzI2devNBz1zQrb'   # Brian (suara bawaan ElevenLabs; teruji bahasa Indonesia dengan eleven_v3)
EDGE_BAWAAN = 'id-ID-ArdiNeural'


def data_uri(berkas):
    p = Path(berkas)
    tipe = mimetypes.guess_type(p.name)[0] or 'audio/mpeg'
    return f'data:{tipe};base64,' + base64.b64encode(p.read_bytes()).decode('ascii')


def baca_naskah(berkas):
    baris, babak = [], None
    for s in [x.strip() for x in Path(berkas).read_text(encoding='utf-8').splitlines()]:
        if not s:
            continue
        if s.startswith('#'):
            m = re.match(r'#\s*babak\s*(\d+)', s, re.I)
            if m:
                babak = int(m.group(1))
            continue
        m = re.match(r'^\s*([A-Za-z]{1,4}\d{1,3})\s*[|:]\s*(.+)$', s)
        b = {'id': m.group(1), 'teks': m.group(2).strip()} if m else {'id': f'L{len(baris) + 1:02d}', 'teks': s}
        if babak is not None:
            b['babak'] = babak
        baris.append(b)
    return baris


def teks_ucap(baris):
    """teks yang dibacakan: tanpa penanda *aksen* _sorot_ ^klimaks^ ~kecil~"""
    return ' '.join(re.sub(r'[*_^~]', '', b['teks']) for b in baris)


# ---------------------------------------------------------------- suara
def huruf_ke_kata(teks, mulai, akhir):
    """waktu per huruf (alignment ElevenLabs) → [[mulai, akhir, kata], ...] dipisah spasi"""
    kata, cur, a, z = [], '', None, None
    for ch, s, e in zip(teks, mulai, akhir):
        if ch.isspace():
            if cur:
                kata.append([round(a, 3), round(z, 3), cur]); cur = ''
            continue
        if not cur:
            a = s
        cur += ch; z = e
    if cur:
        kata.append([round(a, 3), round(z, 3), cur])
    return kata


def ringkas_tempo(kata, label):
    if not kata:
        print(f'{label}: tanpa waktu kata'); return
    jeda = max((kata[i][0] - kata[i - 1][1], kata[i - 1][1]) for i in range(1, len(kata))) if len(kata) > 1 else (0, 0)
    dur = kata[-1][1] - kata[0][0]
    print(f'{label}: {len(kata)} kata, suara {kata[0][0]:.2f}–{kata[-1][1]:.2f} dtk ({dur:.1f} dtk), '
          f'{len(kata) / max(.1, dur / 60):.0f} kata/menit, jeda antar-kata terpanjang {jeda[0]:.2f} dtk di {jeda[1]:.2f} dtk')
    print('  (jeda > 0,4 dtk dirapatkan mesin; durasi video ≈ suara + 0,5 dtk ekor [+ kartu penutup])')
    kpm = len(kata) / max(.1, dur / 60)
    if kpm < 150:
        print(f'  tempo {kpm:.0f} kata/menit cukup lambat untuk tipografi kinetik (ideal 160–190): rakit dengan --laju-narasi {min(1.3, 170 / kpm):.2f}')


def suara_eleven(a, baris, keluar):
    teks = teks_ucap(baris)
    if a.perkiraan:
        print(f'perkiraan kredit ElevenLabs: ±{len(teks)} karakter ({len(baris)} baris, {len(teks.split())} kata)'); return
    kunci = os.environ.get('ELEVENLABS_API_KEY') or (KUNCI_FILE.read_text(encoding='utf-8').strip() if KUNCI_FILE.exists() else '')
    if not kunci:
        sys.exit(f'kunci ElevenLabs tidak ada ({KUNCI_FILE} atau ELEVENLABS_API_KEY)')
    url = f'https://api.elevenlabs.io/v1/text-to-speech/{a.suara or SUARA_BAWAAN}/with-timestamps?output_format=mp3_44100_128'
    badan = {'text': teks, 'model_id': a.model, 'language_code': 'id', 'voice_settings': {'stability': a.stabil, 'similarity_boost': .8}}
    if a.kecepatan:
        badan['voice_settings']['speed'] = a.kecepatan
    req = urllib.request.Request(url, data=json.dumps(badan).encode(), headers={'xi-api-key': kunci, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            d = json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f'ElevenLabs menolak: {e.code} {e.read()[:400]!r}')
    (keluar / 'narasi.mp3').write_bytes(base64.b64decode(d['audio_base64']))
    al = d.get('alignment') or d.get('normalized_alignment') or {}
    kata = huruf_ke_kata(al.get('characters', []), al.get('character_start_times_seconds', []), al.get('character_end_times_seconds', []))
    (keluar / 'kata.json').write_text(json.dumps(kata, ensure_ascii=False), encoding='utf-8')
    print(f'ok {keluar / "narasi.mp3"} · {len(teks)} karakter · model {a.model}')
    ringkas_tempo(kata, 'ElevenLabs')


def suara_edge(a, baris, keluar):
    import asyncio
    import edge_tts
    teks = teks_ucap(baris)

    async def jalan():
        kom = edge_tts.Communicate(teks, a.suara or EDGE_BAWAAN, rate=a.laju, boundary='WordBoundary')
        audio, kata = bytearray(), []
        async for ch in kom.stream():
            if ch['type'] == 'audio':
                audio.extend(ch['data'])
            elif ch['type'] == 'WordBoundary':
                m = ch['offset'] / 1e7
                kata.append([round(m, 3), round(m + ch['duration'] / 1e7, 3), ch['text']])
        return bytes(audio), kata
    audio, kata = asyncio.run(jalan())
    (keluar / 'narasi.mp3').write_bytes(audio)
    # Edge memecah tanda baca/angka berbeda dari naskah: samakan jumlah kata dengan naskah bila bisa
    kata_naskah = teks.split()
    if len(kata) != len(kata_naskah):
        kata = samakan_kata(kata, kata_naskah)
    (keluar / 'kata.json').write_text(json.dumps(kata, ensure_ascii=False), encoding='utf-8')
    print(f'ok {keluar / "narasi.mp3"} · Edge {a.suara or EDGE_BAWAAN} · laju {a.laju}')
    ringkas_tempo(kata, 'Edge TTS')


def samakan_kata(kata, naskah):
    """sejajarkan waktu kata TTS ke kata naskah (huruf saja, rakus): tiap kata naskah dapat rentang kata TTS yang menutupinya"""
    norm = lambda s: re.sub(r'[^0-9a-zà-ÿ]', '', s.lower())
    hasil, j = [], 0
    for k in naskah:
        sasaran, a, z, isi = norm(k), None, None, ''
        while j < len(kata) and (not sasaran or len(isi) < len(sasaran)):
            if a is None:
                a = kata[j][0]
            isi += norm(kata[j][2]); z = kata[j][1]; j += 1
            if not sasaran:
                break
        if a is None:
            a = z = hasil[-1][1] if hasil else 0
        hasil.append([a, z, k])
    return hasil


def suara(a):
    baris = baca_naskah(a.naskah)
    keluar = Path(a.folder); keluar.mkdir(parents=True, exist_ok=True)
    (suara_edge if a.edge else suara_eleven)(a, baris, keluar)


def kata_dari_rekaman(a):
    """Waktu tiap kata dari REKAMAN SENDIRI: faster-whisper (lokal, offline) mentranskrip rekaman, lalu hasilnya disejajarkan
    ke kata naskah (difflib; kata yang tak terdengar/berbeda diinterpolasi). Keluaran = kata.json sama bentuknya dengan TTS."""
    import difflib, subprocess, wave
    import numpy as np
    import imageio_ffmpeg
    from faster_whisper import WhisperModel
    wav = Path(a.keluar).with_suffix('.16k.wav')
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-y', '-loglevel', 'error', '-i', str(a.rekaman), '-ac', '1', '-ar', '16000', str(wav)], check=True)
    with wave.open(str(wav)) as wf:
        audio = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    wav.unlink()
    try:
        model = WhisperModel(a.model, device='cpu', compute_type='int8', local_files_only=True)
    except Exception:
        model = WhisperModel(a.model, device='cpu', compute_type='int8')
    # --petunjuk: teks naskah dipakai sebagai initial_prompt Whisper (sangat membantu untuk lirik lagu / kata asing)
    petunjuk = teks_ucap(baca_naskah(a.naskah)) if a.petunjuk else None
    seg, _ = model.transcribe(audio, language=a.bahasa, word_timestamps=True, vad_filter=False, beam_size=5, initial_prompt=petunjuk)
    hyp = [(w.word.strip(), float(w.start), float(w.end)) for s in seg for w in s.words if w.word.strip()]
    if not hyp:
        sys.exit('Whisper tidak menemukan suara di rekaman itu.')
    naskah = teks_ucap(baca_naskah(a.naskah)).split()
    norm = lambda s: re.sub(r'[^0-9a-zà-ÿ]', '', s.lower())
    refs, hyps = [norm(w) for w in naskah], [norm(h[0]) for h in hyp]
    sm = difflib.SequenceMatcher(None, refs, hyps, autojunk=False)
    waktu = [None] * len(naskah)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            for d in range(i2 - i1):
                waktu[i1 + d] = (hyp[j1 + d][1], hyp[j1 + d][2])
        elif tag == 'replace':
            a0, a1 = hyp[j1][1], hyp[j2 - 1][2]
            bobot = [max(1, len(refs[i])) for i in range(i1, i2)]; tot = sum(bobot); c = a0
            for i, b in zip(range(i1, i2), bobot):
                waktu[i] = (c, c + (a1 - a0) * b / tot); c += (a1 - a0) * b / tot
    cocok = sum(b.size for b in sm.get_matching_blocks())
    # kata naskah yang tak terdengar: isi dengan interpolasi di celah antar-kata terdekat
    n, i = len(naskah), 0
    while i < n:
        if waktu[i] is None:
            j = i
            while j < n and waktu[j] is None:
                j += 1
            t0 = waktu[i - 1][1] if i > 0 else 0.0
            t1 = waktu[j][0] if j < n else hyp[-1][2]
            bobot = [max(1, len(refs[k])) for k in range(i, j)]; tot = sum(bobot); c = t0
            for k, b in zip(range(i, j), bobot):
                waktu[k] = (c, c + max(0.04, (t1 - t0) * b / tot)); c += (t1 - t0) * b / tot
            i = j
        else:
            i += 1
    kata, akhir = [], 0.0
    for w, (s, e) in zip(naskah, waktu):
        s = max(s, akhir); e = max(e, s + 0.04); kata.append([round(s, 3), round(e, 3), w]); akhir = e
    Path(a.keluar).write_text(json.dumps(kata, ensure_ascii=False), encoding='utf-8')
    print(f'ok {a.keluar} · {len(kata)} kata naskah, {len(hyp)} kata terdengar, cocok persis {cocok} ({cocok / max(1, len(naskah)) * 100:.0f}%)')
    ringkas_tempo(kata, 'Rekaman')
    if cocok / max(1, len(naskah)) < .7:
        print('  PERINGATAN: kurang dari 70% kata cocok — rekaman berbeda dari naskah? Waktu kata hasil interpolasi, cek lembar kontak lebih teliti.')


def transkrip(a):
    """Video/rekaman bicara sendiri TANPA naskah: suara → narasi.mp3, Whisper → kata.json + naskah.txt (satu baris per kalimat).
    Penanda gaya (*aksen* dst.) boleh ditambahkan ke naskah.txt sesudahnya selama jumlah kata tidak berubah."""
    import subprocess, wave
    import numpy as np
    import imageio_ffmpeg
    from faster_whisper import WhisperModel
    keluar = Path(a.folder); keluar.mkdir(parents=True, exist_ok=True)
    ff = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run([ff, '-y', '-loglevel', 'error', '-i', str(a.sumber), '-vn', '-ac', '2', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '192k', str(keluar / 'narasi.mp3')], check=True)
    wav = keluar / '_16k.wav'
    subprocess.run([ff, '-y', '-loglevel', 'error', '-i', str(a.sumber), '-vn', '-ac', '1', '-ar', '16000', str(wav)], check=True)
    with wave.open(str(wav)) as wf:
        audio = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    wav.unlink()
    try:
        model = WhisperModel(a.model, device='cpu', compute_type='int8', local_files_only=True)
    except Exception:
        model = WhisperModel(a.model, device='cpu', compute_type='int8')
    seg, _ = model.transcribe(audio, language=a.bahasa, word_timestamps=True, vad_filter=False, beam_size=5)
    kata, baris = [], []
    for s in seg:
        ws = [w for w in s.words if w.word.strip()]
        if not ws:
            continue
        for w in ws:
            kata.append([round(float(w.start), 3), round(float(w.end), 3), w.word.strip()])
        baris.append(' '.join(w.word.strip() for w in ws))
    if not kata:
        sys.exit('Whisper tidak menemukan ucapan di berkas itu.')
    (keluar / 'kata.json').write_text(json.dumps(kata, ensure_ascii=False), encoding='utf-8')
    (keluar / 'naskah.txt').write_text('# transkrip otomatis dari ' + Path(a.sumber).name + ' — boleh tambah penanda *aksen* _sorot_ ^klimaks^, jangan ubah kata\n'
                                       + '\n'.join(f'L{i + 1:02d} | {b}' for i, b in enumerate(baris)) + '\n', encoding='utf-8')
    print(f'ok {keluar} · {len(kata)} kata, {len(baris)} baris (narasi.mp3, kata.json, naskah.txt)')
    ringkas_tempo(kata, 'Transkrip')


def siapkan_klip(nama, sumber, webm, tmp):
    """kecilkan video ke ≤1080 px sisi pendek, 30 fps, tanpa suara → berkas kecil yang ditanam di HTML"""
    import subprocess
    import imageio_ffmpeg
    ff = imageio_ffmpeg.get_ffmpeg_exe()
    tmp.mkdir(parents=True, exist_ok=True)
    skala = "scale='if(gt(iw,ih),-2,min(1080,iw))':'if(gt(iw,ih),min(1080,ih),-2)'"
    if webm:
        out = tmp / f'{nama}.webm'
        cmd = [ff, '-y', '-loglevel', 'error', '-i', str(sumber), '-an', '-vf', skala + ',fps=30', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '34',
               '-deadline', 'realtime', '-cpu-used', '8', '-row-mt', '1', str(out)]
    else:
        out = tmp / f'{nama}.mp4'
        cmd = [ff, '-y', '-loglevel', 'error', '-i', str(sumber), '-an', '-vf', skala + ',fps=30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24',
               '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-g', '15', str(out)]
    subprocess.run(cmd, check=True)
    print(f'  klip {nama}: {out.stat().st_size / 1e6:.1f} MB')
    return out


# ---------------------------------------------------------------- rakit
def rakit(a):
    tpl = TEMPLAT.read_text(encoding='utf-8')
    konfig = Path(a.konfig).read_text(encoding='utf-8')
    if '</script' in konfig.lower():
        sys.exit('konfig tidak boleh berisi </script>')
    awal = tpl.index('\n<script id="konfig">') + len('\n<script id="konfig">')
    akhir = tpl.index('</script>', awal)
    html = tpl[:awal] + '\n' + konfig.strip() + '\n' + tpl[akhir:]
    suara_ = None
    if a.naskah:
        suara_ = {'mulai': a.mulai, 'baris': baca_naskah(a.naskah)}
        if a.narasi:
            suara_['narasi'] = {'src': data_uri(a.narasi), 'mulai': a.mulai}
        if a.kata:
            suara_['kata'] = json.loads(Path(a.kata).read_text(encoding='utf-8'))
            suara_['kataRelatif'] = True
        if a.rapatkan is not None:
            suara_['rapatkan'] = a.rapatkan if a.rapatkan > 0 else False
        if a.laju_narasi:
            suara_['laju'] = a.laju_narasi
        if a.baris:
            d = Path(a.baris)
            for b in suara_['baris']:
                cocok = [f for f in d.iterdir() if f.stem.lower() == b['id'].lower()]
                if cocok:
                    b['src'] = data_uri(cocok[0])
    if a.musik:
        suara_ = suara_ or {}
        suara_['musik'] = {'src': data_uri(a.musik), 'vol': a.vol_musik}
        if a.musik_sekali:
            suara_['musik']['ulang'] = False
    if a.sfx:
        suara_ = suara_ or {}
        suara_['sfxBerkas'] = {f.stem: data_uri(f) for f in sorted(Path(a.sfx).iterdir()) if f.suffix.lower() in ('.mp3', '.wav', '.ogg', '.m4a')}
    if suara_ is not None:
        blok = json.dumps(suara_, ensure_ascii=False).replace('</', '<\\/')
        html = re.sub(r'<script id="data-suara" type="application/json">.*?</script>',
                      lambda _: f'<script id="data-suara" type="application/json">{blok}</script>', html, count=1, flags=re.S)
    if a.gambar:
        gambar = {}
        for g in a.gambar:
            if '=' not in g:
                sys.exit(f'--gambar harus berbentuk nama=berkas (mis. logo=logo.png), bukan "{g}"')
            nama, berkas = g.split('=', 1)
            gambar[nama.strip()] = data_uri(berkas)
        blok = json.dumps(gambar).replace('</', '<\\/')
        html = re.sub(r'<script id="data-gambar" type="application/json">.*?</script>',
                      lambda _: f'<script id="data-gambar" type="application/json">{blok}</script>', html, count=1, flags=re.S)
    if a.klip:
        # cloud (Chromium Linux tanpa H.264) → WebM VP9; PC (Chrome) → MP4 H.264 yang lebih cepat dibuat
        webm = a.webm or sys.platform.startswith('linux')
        tmp = Path(a.keluar).resolve().parent / '_klip'
        klip = {}
        for k in a.klip:
            if '=' not in k:
                sys.exit(f'--klip harus berbentuk nama=berkas (mis. utama=rekaman.mp4), bukan "{k}"')
            nama, berkas = k.split('=', 1)
            klip[nama.strip()] = data_uri(siapkan_klip(nama.strip(), berkas, webm, tmp)).replace('data:application/octet-stream', 'data:video/mp4')
        blok = json.dumps(klip).replace('</', '<\\/')
        html = re.sub(r'<script id="data-klip" type="application/json">.*?</script>',
                      lambda _: f'<script id="data-klip" type="application/json">{blok}</script>', html, count=1, flags=re.S)
    judul = re.search(r"judul:\s*'([^']+)'", konfig)
    if judul:
        html = re.sub(r'<title>.*?</title>', lambda _: f'<title>{judul.group(1)}</title>', html, count=1)
    Path(a.keluar).write_text(html, encoding='utf-8')
    print(f'ok {a.keluar} ({len(html) / 1e6:.1f} MB)')


# ---------------------------------------------------------------- browser tanpa layar
def buka(html, lebar=600, tinggi=1000):
    from playwright.sync_api import sync_playwright
    pw = sync_playwright().start()
    br = None
    for opsi in ({}, {'channel': 'chrome'}, {'channel': 'msedge'}, {'executable_path': '/opt/pw-browsers/chromium'}):
        try:
            br = pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required', '--disable-accelerated-video-decode', '--disable-background-media-suspend', '--disable-renderer-backgrounding'], **opsi)
            break
        except Exception:
            continue
    if br is None:
        sys.exit('Browser tidak ditemukan. Buka file HTML-nya di Chrome/Edge lalu tekan tombol di bawah video.')
    pg = br.new_page(viewport={'width': lebar, 'height': tinggi})
    pg.set_default_timeout(0)
    log = []
    pg.on('console', lambda m: m.type in ('error', 'warning') and log.append(f'[{m.type}] {m.text}'))
    pg.on('pageerror', lambda e: log.append(f'[galat] {e}'))
    pg.goto(Path(html).resolve().as_uri() + '?render')
    try:
        pg.wait_for_function('window.SIAP === true', timeout=120000)
    except Exception:
        print('\n'.join(log) or 'Halaman tidak siap (cek galat JavaScript di blok konfig).')
        raise
    return pw, br, pg, log


def tutup(pw, br, log):
    if log:
        print('\n'.join(log[:20]))
    br.close(); pw.stop()


def ambil_kanvas(pg, t):
    d = pg.evaluate("async t => { await siapkanBingkai(t); seek(t); return document.getElementById('kanvas').toDataURL('image/png') }", t)
    from PIL import Image
    return Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB')


def cek(a):
    pw, br, pg, log = buka(a.html)
    r = pg.evaluate('hasilCek()')
    print(json.dumps(r, ensure_ascii=False, indent=1))
    print('BERES' if r['beres'] else 'BELUM BERES')
    tutup(pw, br, log)
    sys.exit(0 if r['beres'] else 1)


def kontak(a):
    from PIL import Image, ImageDraw
    pw, br, pg, log = buka(a.html)
    dur = pg.evaluate('DURATION')
    waktu = [float(x) for x in a.t.split(',')] if a.t else [dur * (i + .5) / a.n for i in range(a.n)]
    ubin = []
    for t in waktu:
        im = ambil_kanvas(pg, t)
        lb = 300 if im.height > im.width else 480
        im = im.resize((lb, round(im.height * lb / im.width)))
        ImageDraw.Draw(im).text((8, 6), f'{t:.1f}s', fill=(255, 255, 0))
        ubin.append(im)
    w, h = ubin[0].size
    kol = min(6 if h > w else 4, len(ubin)); bar = (len(ubin) + kol - 1) // kol
    L = Image.new('RGB', (w * kol, h * bar), (17, 17, 17))
    for i, im in enumerate(ubin):
        L.paste(im, ((i % kol) * w, (i // kol) * h))
    L.save(a.keluar, quality=86)
    print('ok', a.keluar, f'durasi {dur:.2f} dtk')
    tutup(pw, br, log)


def bingkai(a):
    pw, br, pg, log = buka(a.html)
    ambil_kanvas(pg, float(a.detik)).save(a.keluar)
    print('ok', a.keluar)
    tutup(pw, br, log)


def thumbnail(a):
    pw, br, pg, log = buka(a.html)
    d = pg.evaluate('thumbnail()')
    Path(a.keluar).write_bytes(base64.b64decode(d.split(',')[1]))
    print('ok', a.keluar)
    tutup(pw, br, log)


def ekspor(a):
    pw, br, pg, log = buka(a.html)
    t0 = time.time()
    tipe, isi = pg.evaluate("""async ([fps, hijau]) => {
      const blob = await eksporMP4({ fps: fps || undefined, hijau });
      const buf = new Uint8Array(await blob.arrayBuffer()); let s = '';
      for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
      return [blob.type, btoa(s)];
    }""", [a.fps, a.hijau])
    keluar = Path(a.keluar)
    keluar.parent.mkdir(parents=True, exist_ok=True)
    if 'webm' in tipe:
        keluar = keluar.with_suffix('.webm')
    keluar.write_bytes(base64.b64decode(isi))
    print(f'ok {keluar} ({keluar.stat().st_size / 1e6:.1f} MB, {time.time() - t0:.0f} dtk, {tipe})')
    tutup(pw, br, log)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='perintah', required=True)
    p = sub.add_parser('suara'); p.add_argument('naskah'); p.add_argument('folder')
    p.add_argument('--edge', action='store_true'); p.add_argument('--suara'); p.add_argument('--model', default='eleven_v3')
    p.add_argument('--stabil', type=float, default=0.5); p.add_argument('--kecepatan', type=float)
    p.add_argument('--laju', default='+8%'); p.add_argument('--perkiraan', action='store_true'); p.set_defaults(f=suara)
    p = sub.add_parser('kata'); p.add_argument('naskah'); p.add_argument('rekaman'); p.add_argument('keluar'); p.add_argument('--model', default='small'); p.add_argument('--bahasa', default='id'); p.add_argument('--petunjuk', action='store_true'); p.set_defaults(f=kata_dari_rekaman)
    p = sub.add_parser('transkrip'); p.add_argument('sumber'); p.add_argument('folder'); p.add_argument('--model', default='small'); p.add_argument('--bahasa', default='id'); p.set_defaults(f=transkrip)
    p = sub.add_parser('rakit'); p.add_argument('konfig'); p.add_argument('keluar')
    p.add_argument('--klip', action='append'); p.add_argument('--webm', action='store_true')
    p.add_argument('--gambar', action='append'); p.add_argument('--musik-sekali', action='store_true')
    p.add_argument('--naskah'); p.add_argument('--narasi'); p.add_argument('--kata'); p.add_argument('--baris'); p.add_argument('--mulai', type=float, default=0.05)
    p.add_argument('--rapatkan', type=float); p.add_argument('--laju-narasi', type=float); p.add_argument('--sfx')
    p.add_argument('--musik'); p.add_argument('--vol-musik', type=float, default=0.3); p.set_defaults(f=rakit)
    p = sub.add_parser('cek'); p.add_argument('html'); p.set_defaults(f=cek)
    p = sub.add_parser('kontak'); p.add_argument('html'); p.add_argument('keluar'); p.add_argument('--n', type=int, default=24); p.add_argument('--t'); p.set_defaults(f=kontak)
    p = sub.add_parser('bingkai'); p.add_argument('html'); p.add_argument('detik'); p.add_argument('keluar'); p.set_defaults(f=bingkai)
    p = sub.add_parser('thumbnail'); p.add_argument('html'); p.add_argument('keluar'); p.set_defaults(f=thumbnail)
    p = sub.add_parser('ekspor'); p.add_argument('html'); p.add_argument('keluar'); p.add_argument('--fps', type=int, default=0); p.add_argument('--hijau', action='store_true'); p.set_defaults(f=ekspor)
    a = ap.parse_args()
    a.f(a)


if __name__ == '__main__':
    main()
