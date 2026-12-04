/*  RizkyKolase.jsx — panel After Effects untuk teknik motion-explainer (Kolase 1.6, 1 Des 2026)
    Sumber teknik + angka: tutorial Vane Motion "How to Animate VIRAL Reels in After Effects" (YouTube h3qSbrtT1aU).
    Padanan tiap tombol di mesin HTML Claude: motion-explainer/references/after-effects.md

    Pasang : salin ke  ...\Adobe After Effects <versi>\Support Files\Scripts\ScriptUI Panels\  lalu Window > RizkyKolase.jsx
             atau File > Scripts > Run Script File...
    Status : BELUM DIUJI di After Effects (AE belum terpasang saat dibuat). Nama properti efek = AE bahasa Inggris.
             Setiap langkah dibungkus try/catch; yang gagal dicatat dan ditampilkan di akhir.
    ExtendScript = ES3: tanpa let/const, arrow function, forEach, JSON.
*/
(function (thisObj) {
    var NAMA = 'Rizky Kolase 1.6';
    var CATATAN = [];

    function catat(s) { CATATAN.push(s); }
    function laporkan(judul) {
        if (CATATAN.length) alert(judul + '\n\nBagian yang gagal (laporkan ke Claude untuk diperbaiki):\n- ' + CATATAN.join('\n- '), NAMA);
        CATATAN = [];
    }
    function coba(label, f) { try { return f(); } catch (e) { catat(label + ': ' + e.toString()); return null; } }
    function kompAktif() {
        var k = app.project ? app.project.activeItem : null;
        if (!(k instanceof CompItem)) { alert('Buka (aktifkan) sebuah komposisi dulu.', NAMA); return null; }
        return k;
    }
    function bingkai(k, n) { return n * k.frameDuration; }
    function efek(lapis, matchName, nama) {
        var fx = lapis.property('ADBE Effect Parade').addProperty(matchName);
        if (nama) coba('ganti nama ' + nama, function () { fx.name = nama; });
        return fx;
    }
    function setel(fx, namaProp, nilai) { coba(fx.name + ' > ' + namaProp, function () { fx.property(namaProp).setValue(nilai); }); }
    function kunci(fx, namaProp, daftar) { // daftar = [[waktu, nilai], ...]
        coba(fx.name + ' > ' + namaProp + ' (keyframe)', function () {
            var p = fx.property(namaProp);
            for (var i = 0; i < daftar.length; i++) p.setValueAtTime(daftar[i][0], daftar[i][1]);
        });
    }
    function dimensi(p) {
        if (p.propertyValueType === PropertyValueType.ThreeD) return 3;
        if (p.propertyValueType === PropertyValueType.TwoD) return 2;
        return 1; // spasial (TwoD_SPATIAL/ThreeD_SPATIAL) dan satu dimensi memakai satu ease
    }
    function pengaruh(p, ki, keluar, masuk) { // Influence AE (%) dengan kecepatan 0 (Easy Ease)
        var n = dimensi(p), a = [], b = [];
        for (var i = 0; i < n; i++) { a.push(new KeyframeEase(0, Math.max(.1, Math.min(100, masuk)))); b.push(new KeyframeEase(0, Math.max(.1, Math.min(100, keluar)))); }
        p.setTemporalEaseAtKey(ki, a, b);
    }
    function easyEaseSemua(p, keluar, masuk) {
        for (var i = 1; i <= p.numKeys; i++) coba('ease ' + p.name, function () { pengaruh(p, i, keluar, masuk); });
    }
    function lapisanTerpilih(k) { var s = k.selectedLayers; if (!s || !s.length) { alert('Pilih lapisan dulu.', NAMA); return null; } return s; }
    function zoom50mm(k) { return k.width * 50 / 36; } // lensa 50 mm, film 36 mm horizontal

    /* ---------- 1. Kamera 50 mm + null (tutorial bab "Creating and Animating a 3D Camera") ---------- */
    function rigKamera() {
        var k = kompAktif(); if (!k) return;
        app.beginUndoGroup('Rig kamera');
        var z = zoom50mm(k), cam = k.layers.addCamera('Kamera 50mm', [k.width / 2, k.height / 2]);
        coba('posisi kamera', function () { cam.property('ADBE Transform Group').property('ADBE Position').setValue([k.width / 2, k.height / 2, -z]); });
        coba('zoom kamera', function () { cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(z); });
        coba('kamera tanpa point of interest', function () { cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT; });
        var nul = k.layers.addNull(); nul.name = 'Null Kamera 1'; nul.threeDLayer = true;
        coba('posisi null', function () { nul.property('ADBE Transform Group').property('ADBE Position').setValue([k.width / 2, k.height / 2, 0]); });
        cam.parent = nul;
        app.endUndoGroup();
        laporkan('Rig kamera');
    }
    /* null baru menjadi induk null teratas: satu null = satu gerakan, waktunya boleh bertumpuk */
    function tambahNull() {
        var k = kompAktif(); if (!k) return;
        var atas = null, n = 0;
        for (var i = 1; i <= k.numLayers; i++) { var L = k.layer(i); if (L.nullLayer && L.name.indexOf('Null Kamera') === 0) { n++; if (!L.parent || L.parent.name.indexOf('Null Kamera') !== 0) atas = L; } }
        if (!atas) { alert('Belum ada rig kamera. Tekan "Rig kamera" dulu.', NAMA); return; }
        app.beginUndoGroup('Tambah null kamera');
        var baru = k.layers.addNull(); baru.name = 'Null Kamera ' + (n + 1); baru.threeDLayer = true;
        coba('posisi null', function () { baru.property('ADBE Transform Group').property('ADBE Position').setValue([k.width / 2, k.height / 2, 0]); });
        atas.parent = baru;
        app.endUndoGroup();
        laporkan('Tambah null');
    }
    /* lapisan terpilih jadi 3D dan disebar di Z (urutan pilih = dari depan ke belakang); skala dikompensasi supaya ukuran tampak tetap */
    function sebarZ(langkah) {
        var k = kompAktif(); if (!k) return; var s = lapisanTerpilih(k); if (!s) return;
        app.beginUndoGroup('Sebar Z');
        var z0 = zoom50mm(k);
        for (var i = 0; i < s.length; i++) {
            (function (L, idx) {
                coba(L.name, function () {
                    L.threeDLayer = true;
                    var tg = L.property('ADBE Transform Group'), pos = tg.property('ADBE Position').value, Z = idx * langkah, f = (z0 + Z) / z0, sk = tg.property('ADBE Scale').value;
                    tg.property('ADBE Position').setValue([pos[0], pos[1], Z]);
                    tg.property('ADBE Scale').setValue([sk[0] * f, sk[1] * f, (sk.length > 2 ? sk[2] : 100) * f]);
                });
            })(s[i], i);
        }
        app.endUndoGroup();
        laporkan('Sebar Z');
    }

    /* ---------- 2. Kurva: Influence + Continuous ---------- */
    function kurvaAE(keluar, masuk) {
        var k = kompAktif(); if (!k) return;
        var props = k.selectedProperties, n = 0;
        app.beginUndoGroup('Kurva AE ' + keluar + '/' + masuk);
        for (var i = 0; i < props.length; i++) {
            var p = props[i]; if (!(p instanceof Property) || !p.numKeys) continue;
            var sel = p.selectedKeys;
            for (var j = 0; j < sel.length; j++) { (function (pp, ki) { coba(pp.name + ' key ' + ki, function () { pengaruh(pp, ki, keluar, masuk); n++; }); })(p, sel[j]); }
        }
        app.endUndoGroup();
        if (!n) alert('Pilih keyframe dulu (klik keyframe di timeline).', NAMA);
        laporkan('Kurva AE');
    }
    function continuous() {
        var k = kompAktif(); if (!k) return;
        var props = k.selectedProperties, n = 0;
        app.beginUndoGroup('Continuous');
        for (var i = 0; i < props.length; i++) {
            var p = props[i]; if (!(p instanceof Property) || !p.numKeys) continue;
            var sel = p.selectedKeys;
            for (var j = 0; j < sel.length; j++) { (function (pp, ki) { coba(pp.name + ' continuous', function () { pp.setTemporalContinuousAtKey(ki, true); n++; }); })(p, sel[j]); }
        }
        app.endUndoGroup();
        if (!n) alert('Pilih keyframe tengah dulu.', NAMA);
        laporkan('Continuous');
    }

    /* ---------- 3. Hantam (bab "Impact Effect") ---------- */
    function hantam(warnaHex) {
        var k = kompAktif(); if (!k) return;
        app.beginUndoGroup('Hantam');
        var t = k.time, adj = k.layers.addSolid([1, 1, 1], 'Hantam', k.width, k.height, 1, 2);
        adj.adjustmentLayer = true; adj.startTime = t;
        var cx = k.width / 2, cy = k.height / 2;
        var mt = coba('Motion Tile', function () { return efek(adj, 'ADBE Tile', 'Motion Tile'); });
        if (mt) {
            kunci(mt, 'Tile Center', [[t, [cx, cy + 40]], [t + bingkai(k, 3), [cx, cy - 20]], [t + bingkai(k, 8), [cx, cy + 10]], [t + bingkai(k, 55), [cx, cy]]]);
            setel(mt, 'Output Width', 110); setel(mt, 'Output Height', 110); setel(mt, 'Mirror Edges', 1);
        }
        var td = coba('Turbulent Displace', function () { return efek(adj, 'ADBE Turbulent Displace', 'Turbulent Displace'); });
        if (td) { kunci(td, 'Amount', [[t, 33], [t + bingkai(k, 55), 0]]); kunci(td, 'Size', [[t, 100], [t + bingkai(k, 55), 400]]); kunci(td, 'Evolution', [[t, 0], [t + bingkai(k, 55), 360]]); }
        var db = coba('Directional Blur', function () { return efek(adj, 'ADBE Motion Blur', 'Directional Blur'); });
        if (db) kunci(db, 'Blur Length', [[t, 55], [t + bingkai(k, 48), 0]]);
        coba('ease hantam', function () {
            if (td) { easyEaseSemua(td.property('Amount'), 50, 2); }
            if (db) { easyEaseSemua(db.property('Blur Length'), 50, 2); }
        });
        var r = parseInt(warnaHex.substr(1, 2), 16) / 255, g = parseInt(warnaHex.substr(3, 2), 16) / 255, b = parseInt(warnaHex.substr(5, 2), 16) / 255;
        var so = k.layers.addSolid([r, g, b], 'Kilat Hantam', k.width, k.height, 1, bingkai(k, 5));
        so.startTime = t; coba('Soft Light', function () { so.blendingMode = BlendingMode.SOFT_LIGHT; });
        coba('opacity kilat', function () { var o = so.property('ADBE Transform Group').property('ADBE Opacity'); o.setValueAtTime(t, 100); o.setValueAtTime(t + bingkai(k, 5), 0); });
        adj.outPoint = t + 2;
        app.endUndoGroup();
        laporkan('Hantam');
    }

    /* ---------- 4. Blur transisi di semua titik potong (bab "Blur Transition") ---------- */
    function blurTransisi(kuat) {
        var k = kompAktif(); if (!k) return;
        var titik = [], i;
        for (i = 1; i <= k.numLayers; i++) { var L = k.layer(i); if (L instanceof AVLayer && !L.adjustmentLayer && L.inPoint > bingkai(k, 2) && L.inPoint < k.duration - bingkai(k, 2)) titik.push(L.inPoint); }
        if (!titik.length) { alert('Tidak ada titik potong (in point lapisan) di komposisi ini.', NAMA); return; }
        titik.sort(function (a, b) { return a - b; });
        app.beginUndoGroup('Blur transisi');
        var adj = k.layers.addSolid([1, 1, 1], 'Blur Transisi', k.width, k.height, 1, k.duration); adj.adjustmentLayer = true;
        var gb = efek(adj, 'ADBE Gaussian Blur 2', 'Gaussian Blur');
        coba('Repeat Edge Pixels', function () { gb.property('Repeat Edge Pixels').setValue(1); });
        var p = gb.property('Blurriness'), akhir = -1;
        for (i = 0; i < titik.length; i++) {
            if (titik[i] - akhir < bingkai(k, 4)) continue; akhir = titik[i];
            (function (tc) { coba('kunci blur ' + tc.toFixed(2), function () { p.setValueAtTime(tc - bingkai(k, 3), 0); p.setValueAtTime(tc, kuat); p.setValueAtTime(tc + bingkai(k, 3), 0); }); })(titik[i]);
        }
        easyEaseSemua(p, 33, 33);
        app.endUndoGroup();
        laporkan('Blur transisi (' + titik.length + ' titik)');
    }

    /* ---------- 5. Finishing (bab 21–29, tanpa plugin luar) ---------- */
    function finishing() {
        var k = kompAktif(); if (!k) return;
        app.beginUndoGroup('Finishing');
        var warna = k.layers.addSolid([1, 1, 1], 'Koreksi Warna', k.width, k.height, 1, k.duration); warna.adjustmentLayer = true;
        var lu = coba('Lumetri', function () { return efek(warna, 'ADBE Lumetri', 'Lumetri Color'); });
        if (lu) { setel(lu, 'Exposure', .2); setel(lu, 'Contrast', 10); setel(lu, 'Highlights', 50); setel(lu, 'Shadows', 20); setel(lu, 'Whites', 5); setel(lu, 'Blacks', 2); setel(lu, 'Temperature', -6); }
        var gl = coba('Glow', function () { return efek(warna, 'ADBE Glo2', 'Glow'); });
        if (gl) { setel(gl, 'Glow Threshold', 90); setel(gl, 'Glow Radius', 200); setel(gl, 'Glow Intensity', .6); }
        var tepi = k.layers.addSolid([1, 1, 1], 'Tepi Kabur', k.width, k.height, 1, k.duration); tepi.adjustmentLayer = true;
        var gb = coba('Gaussian tepi', function () { return efek(tepi, 'ADBE Gaussian Blur 2', 'Gaussian Blur'); });
        if (gb) { setel(gb, 'Blurriness', 20); setel(gb, 'Repeat Edge Pixels', 1); }
        coba('mask elips Subtract', function () {
            var m = tepi.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'), sh = new Shape(), w = k.width, h = k.height, c = .5523;
            sh.vertices = [[w / 2, 0], [w, h / 2], [w / 2, h], [0, h / 2]];
            sh.inTangents = [[-w / 2 * c, 0], [0, -h / 2 * c], [w / 2 * c, 0], [0, h / 2 * c]];
            sh.outTangents = [[w / 2 * c, 0], [0, h / 2 * c], [-w / 2 * c, 0], [0, -h / 2 * c]];
            sh.closed = true;
            m.property('ADBE Mask Shape').setValue(sh); m.maskMode = MaskMode.SUBTRACT;
            m.property('ADBE Mask Feather').setValue([300, 300]);
        });
        var lensa = k.layers.addSolid([1, 1, 1], 'Lensa + Kedip', k.width, k.height, 1, k.duration); lensa.adjustmentLayer = true;
        var oc = coba('Optics Compensation', function () { return efek(lensa, 'ADBE Optics Compensation', 'Optics Compensation'); });
        if (oc) { setel(oc, 'Field Of View (FOV)', 10); setel(oc, 'Reverse Lens Distortion', 1); }
        var bc = coba('Brightness & Contrast', function () { return efek(lensa, 'ADBE Brightness & Contrast 2', 'Brightness & Contrast'); });
        if (bc) coba('ekspresi kedip', function () { bc.property('Brightness').expression = 'wiggle(5,5)'; });
        var nz = coba('Noise', function () { return efek(lensa, 'ADBE Noise', 'Noise'); });
        if (nz) setel(nz, 'Amount of Noise', 3);
        app.endUndoGroup();
        laporkan('Finishing (Lumetri, Glow, tepi kabur, lensa, kedip, grain). Tekstur Overlay/Soft Light: tambahkan gambar tekstur sendiri.');
    }

    /* ---------- 6. Pil tahun membuka (bab "Text Reveal Animation") ---------- */
    function pilUngkap(teks, warnaHex) {
        var k = kompAktif(); if (!k) return;
        app.beginUndoGroup('Pil ungkap');
        var r = parseInt(warnaHex.substr(1, 2), 16) / 255, g = parseInt(warnaHex.substr(3, 2), 16) / 255, b = parseInt(warnaHex.substr(5, 2), 16) / 255;
        var pc = app.project.items.addComp('Pil ' + teks, 1000, 500, 1, 5, k.frameRate), t0 = 0, t1 = .5;
        var bentuk = pc.layers.addShape(); bentuk.name = 'Kotak';
        coba('kotak', function () {
            var isi = bentuk.property('ADBE Root Vectors Group'), grp = isi.addProperty('ADBE Vector Group'), v = grp.property('ADBE Vectors Group');
            var rect = v.addProperty('ADBE Vector Shape - Rect'), fill = v.addProperty('ADBE Vector Graphic - Fill');
            fill.property('ADBE Vector Fill Color').setValue([r, g, b]);
            rect.property('ADBE Vector Rect Roundness').setValue(60);
            var uk = rect.property('ADBE Vector Rect Size'), ps = rect.property('ADBE Vector Rect Position');
            uk.setValueAtTime(t0, [0, 300]); uk.setValueAtTime(t1, [900, 300]);      // melebar dari kiri:
            ps.setValueAtTime(t0, [-450, 0]); ps.setValueAtTime(t1, [0, 0]);          // pusat ikut bergeser
            easyEaseSemua(uk, 6, 88); easyEaseSemua(ps, 6, 88);
        });
        var tl = pc.layers.addText(teks); tl.name = 'Teks';
        coba('gaya teks', function () {
            var td = tl.property('ADBE Text Properties').property('ADBE Text Document'), d = td.value;
            d.fontSize = 220; d.fillColor = [1, 1, 1]; d.applyFill = true; d.justification = ParagraphJustification.CENTER_JUSTIFY;
            coba('font', function () { d.font = 'Inter-ExtraBold'; });
            td.setValue(d);
        });
        coba('animator huruf', function () {
            var an = tl.property('ADBE Text Properties').property('ADBE Text Animators').addProperty('ADBE Text Animator'), pr = an.property('ADBE Text Animator Properties');
            pr.addProperty('ADBE Text Opacity').setValue(0);
            pr.addProperty('ADBE Text Position 3D').setValue([0, 140, 0]);
            pr.addProperty('ADBE Text Blur').setValue([30, 30]);
            var sl = an.property('ADBE Text Selectors').addProperty('ADBE Text Selector'), off = sl.property('ADBE Text Percent Offset');
            off.setValueAtTime(t1 * .45, -100); off.setValueAtTime(t1 * .45 + .6, 100);
            var adv = sl.property('ADBE Text Range Advanced');
            coba('Ramp Up', function () { adv.property('ADBE Text Range Shape').setValue(2); });
            coba('Ease High 20', function () { adv.property('ADBE Text Levels Max Ease').setValue(20); });
            coba('Ease Low 100', function () { adv.property('ADBE Text Levels Min Ease').setValue(100); });
        });
        coba('alpha matte ke kotak', function () {
            if (tl.setTrackMatte) tl.setTrackMatte(bentuk, TrackMatteType.ALPHA);
            else { bentuk.moveBefore(tl); tl.trackMatteType = TrackMatteType.ALPHA; }
        });
        var sw = coba('CC Light Sweep', function () { return efek(tl, 'CC Light Sweep', 'CC Light Sweep'); });
        if (sw) kunci(sw, 'Center', [[.7, [-200, 250]], [1.5, [1200, 250]]]);
        var lap = k.layers.add(pc); lap.startTime = k.time;
        app.endUndoGroup();
        laporkan('Pil "' + teks + '"');
    }

    /* ---------- 7. Kertas terbang (bab "Paper Animation with CC Cylinder") ---------- */
    function kertasTerbang() {
        var k = kompAktif(); if (!k) return; var s = lapisanTerpilih(k); if (!s) return;
        app.beginUndoGroup('Kertas terbang');
        var L = s[0], t = k.time, pos = L.property('ADBE Transform Group').property('ADBE Position'), p0 = pos.value;
        coba('posisi', function () {
            var tengah = [k.width / 2, k.height / 2].concat(p0.length > 2 ? [p0[2]] : []), kanan = [k.width * 1.5, k.height * .8].concat(p0.length > 2 ? [p0[2]] : []), kiri = [-k.width * .6, k.height * .4].concat(p0.length > 2 ? [p0[2]] : []);
            pos.setValueAtTime(t, kanan); pos.setValueAtTime(t + 2.67, tengah); pos.setValueAtTime(t + 5.5, kiri);
            pos.setTemporalContinuousAtKey(2, true);
            easyEaseSemua(pos, 33, 33);
        });
        var cy = coba('CC Cylinder', function () { return efek(L, 'CC Cylinder', 'CC Cylinder'); });
        if (cy) {
            setel(cy, 'Radius (%)', 130); setel(cy, 'Ambient', 85);
            kunci(cy, 'Rotation X', [[t, 35], [t + 2.67, 5]]); kunci(cy, 'Rotation Y', [[t, 50], [t + 2.67, 8]]); kunci(cy, 'Rotation Z', [[t, 30], [t + 2.67, -4]]);
        }
        coba('motion blur', function () { L.motionBlur = true; k.motionBlur = true; });
        app.endUndoGroup();
        laporkan('Kertas terbang');
    }

    /* ---------- 8. Jalur + orientasi, ayun loop, kerucut lampu ---------- */
    function orientJalur() {
        var k = kompAktif(); if (!k) return; var s = lapisanTerpilih(k); if (!s) return;
        app.beginUndoGroup('Orient Along Path');
        for (var i = 0; i < s.length; i++) (function (L) { coba(L.name, function () { L.autoOrient = AutoOrientType.ALONG_PATH; L.motionBlur = true; }); })(s[i]);
        k.motionBlur = true;
        app.endUndoGroup();
        laporkan('Orient Along Path (putar dasar −90° bila gambar menghadap atas; lengkungkan jalur dengan Pen di titik keyframe)');
    }
    function ayunLoop(sudut, periode) {
        var k = kompAktif(); if (!k) return; var s = lapisanTerpilih(k); if (!s) return;
        app.beginUndoGroup('Ayun loop');
        for (var i = 0; i < s.length; i++) (function (L) {
            coba(L.name, function () {
                var r = L.threeDLayer ? L.property('ADBE Transform Group').property('ADBE Rotate Z') : L.property('ADBE Transform Group').property('ADBE Rotate Z');
                var t = k.time; r.setValueAtTime(t, sudut); r.setValueAtTime(t + periode / 2, -sudut); r.setValueAtTime(t + periode, sudut);
                easyEaseSemua(r, 70, 70); r.expression = 'loopOut()';
            });
        })(s[i]);
        app.endUndoGroup();
        laporkan('Ayun loop ±' + sudut + '° (geser titik jangkar ke sendi dengan Pan Behind)');
    }
    function kerucutLampu() {
        var k = kompAktif(); if (!k) return;
        app.beginUndoGroup('Kerucut lampu');
        var sl = k.layers.addShape(); sl.name = 'Cahaya Lampu';
        coba('bentuk kerucut', function () {
            var v = sl.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group').property('ADBE Vectors Group');
            var pth = v.addProperty('ADBE Vector Shape - Group'), sh = new Shape(), w = k.width, h = k.height;
            sh.vertices = [[-40, 0], [40, 0], [w * .45, h * .9], [-w * .45, h * .9]]; sh.closed = true;
            pth.property('ADBE Vector Shape').setValue(sh);
            v.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([1, .96, .88]);
        });
        coba('posisi + jangkar', function () { var tg = sl.property('ADBE Transform Group'); tg.property('ADBE Anchor Point').setValue([0, 0]); tg.property('ADBE Position').setValue([k.width / 2, 60]); });
        coba('mask feather 500', function () {
            var m = sl.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'), sh = new Shape();
            sh.vertices = [[k.width * .1, 0], [k.width * .9, 0], [k.width * .9, k.height * .95], [k.width * .1, k.height * .95]]; sh.closed = true;
            m.property('ADBE Mask Shape').setValue(sh); m.property('ADBE Mask Feather').setValue([500, 500]);
        });
        coba('opacity 35 + Add', function () { sl.property('ADBE Transform Group').property('ADBE Opacity').setValue(35); sl.blendingMode = BlendingMode.ADD; });
        coba('ayun ±10', function () {
            var r = sl.property('ADBE Transform Group').property('ADBE Rotate Z'), t = k.time;
            r.setValueAtTime(t, 10); r.setValueAtTime(t + 1.33, -10); r.setValueAtTime(t + 2.67, 10); easyEaseSemua(r, 40, 40); r.expression = 'loopOut()';
        });
        var gl = coba('Glow', function () { return efek(sl, 'ADBE Glo2', 'Glow'); }); if (gl) setel(gl, 'Glow Radius', 200);
        var fb = coba('Fast Box Blur', function () { return efek(sl, 'ADBE Box Blur2', 'Fast Box Blur'); }); if (fb) setel(fb, 'Blur Radius', 5);
        app.endUndoGroup();
        laporkan('Kerucut lampu (jadikan anak lapisan lampu dengan pick whip)');
    }

    /* ---------- 9. Tutorial BeTheCut (1.7): sudut kertas bergetar, getar slider, invert 1 bingkai ---------- */
    function lipatSudut(laju) {
        var k = kompAktif(); if (!k) return; var s = lapisanTerpilih(k); if (!s) return;
        app.beginUndoGroup('Lipat sudut');
        for (var i = 0; i < s.length; i++) (function (L) {
            var pt = coba('CC Page Turn ' + L.name, function () { return efek(L, 'CC Page Turn', 'CC Page Turn'); });
            if (pt) {
                coba('Classic UI', function () { pt.property('Controls').setValue(2); });
                coba('Fold Position + wiggle', function () {
                    var lb = L.sourceRectAtTime(k.time, false), fp = pt.property('Fold Position');
                    fp.setValue([lb.left + lb.width * .82, lb.top + lb.height * .85]);
                    fp.expression = 'wiggle(' + laju + ',8)';
                });
            }
        })(s[i]);
        app.endUndoGroup();
        laporkan('Lipat sudut (CC Page Turn + wiggle(' + laju + ',8)); geser Fold Position bila sudutnya kurang pas');
    }
    function getarSlider() {
        var k = kompAktif(); if (!k) return;
        app.beginUndoGroup('Getar slider');
        var adj = k.layers.addSolid([1, 1, 1], 'Getar', k.width, k.height, 1, k.duration); adj.adjustmentLayer = true;
        var sl = coba('Slider Control', function () { return efek(adj, 'ADBE Slider Control', 'Getar'); });
        var tf = coba('Transform', function () { return efek(adj, 'ADBE Geometry2', 'Transform'); });
        if (sl) coba('nilai slider', function () { var p = sl.property('Slider'); p.setValueAtTime(0, 2); p.setValueAtTime(k.time, 2); p.setValueAtTime(k.time + bingkai(k, 2), 10); p.setValueAtTime(k.time + bingkai(k, 10), 2); });
        if (tf) coba('ekspresi posisi', function () { tf.property('Position').expression = 'var g = effect("Getar")("Slider"); wiggle(9, g);'; });
        app.endUndoGroup();
        laporkan('Getar (Slider 2 sepanjang video, 10 di waktu sekarang; geser keyframe Slider ke hentakan lain)');
    }
    function invertSekejap() {
        var k = kompAktif(); if (!k) return;
        app.beginUndoGroup('Invert sekejap');
        var adj = k.layers.addSolid([1, 1, 1], 'Invert', k.width, k.height, 1, bingkai(k, 1)); adj.adjustmentLayer = true; adj.startTime = k.time;
        coba('Invert', function () { efek(adj, 'ADBE Invert', 'Invert'); });
        app.endUndoGroup();
        laporkan('Invert 1 bingkai');
    }

    /* ---------- panel ---------- */
    function bangun(obj) {
        var w = (obj instanceof Panel) ? obj : new Window('palette', NAMA, undefined, { resizeable: true });
        w.orientation = 'column'; w.alignChildren = ['fill', 'top']; w.spacing = 6; w.margins = 10;
        function grup(judul) { var p = w.add('panel', undefined, judul); p.orientation = 'column'; p.alignChildren = ['fill', 'top']; p.spacing = 4; p.margins = [8, 14, 8, 8]; return p; }
        function tombol(p, label, f, tip) { var b = p.add('button', undefined, label); if (tip) b.helpTip = tip; b.onClick = function () { try { f(); } catch (e) { alert(e.toString(), NAMA); } }; return b; }
        function baris(p) { var g = p.add('group'); g.orientation = 'row'; g.alignChildren = ['fill', 'center']; return g; }

        var gk = grup('Kamera (rantai null)');
        tombol(gk, 'Rig kamera 50 mm + null', rigKamera, 'Kamera 50 mm + Null 3D induknya');
        tombol(gk, 'Tambah null (gerak bertumpuk)', tambahNull, 'Null baru jadi induk null teratas; satu null = satu gerakan');
        var bz = baris(gk); bz.add('statictext', undefined, 'Langkah Z'); var ez = bz.add('edittext', undefined, '800'); ez.characters = 5;
        tombol(gk, 'Sebar Z lapisan terpilih', function () { sebarZ(parseFloat(ez.text) || 800); }, 'Urutan pilih = depan → belakang; skala dikompensasi');

        var gc = grup('Kurva (Graph Editor)');
        var bi = baris(gc); bi.add('statictext', undefined, 'Influence keluar'); var eo = bi.add('edittext', undefined, '5'); eo.characters = 4; bi.add('statictext', undefined, 'masuk'); var ei = bi.add('edittext', undefined, '100'); ei.characters = 4;
        tombol(gc, 'Pasang ke keyframe terpilih', function () { kurvaAE(parseFloat(eo.text), parseFloat(ei.text)); }, '5/100 = melesat lalu mengendap; 70/45; 33/33 = Easy Ease');
        tombol(gc, 'Continuous (kamera tak berhenti)', continuous, 'Untuk keyframe tengah');

        var ge = grup('Efek');
        var bw = baris(ge); bw.add('statictext', undefined, 'Warna kilat'); var ew = bw.add('edittext', undefined, '#ff7a1a'); ew.characters = 8;
        tombol(ge, 'Hantam di waktu sekarang', function () { hantam(ew.text); }, 'Motion Tile + Turbulent Displace + Directional Blur + solid Soft Light 5 bingkai');
        var bb = baris(ge); bb.add('statictext', undefined, 'Blur'); var eb = bb.add('edittext', undefined, '50'); eb.characters = 4;
        tombol(ge, 'Blur transisi di semua potongan', function () { blurTransisi(parseFloat(eb.text) || 50); }, 'Gaussian 0 → 50 → 0, 3 bingkai tiap sisi');
        tombol(ge, 'Finishing (warna, glow, tepi, lensa, kedip)', finishing);
        tombol(ge, 'Kerucut lampu berayun', kerucutLampu);

        var gt = grup('Teks + lapisan');
        var bt = baris(gt); bt.add('statictext', undefined, 'Teks pil'); var et = bt.add('edittext', undefined, '1958'); et.characters = 10; var ec = bt.add('edittext', undefined, '#e3271d'); ec.characters = 8;
        tombol(gt, 'Pil membuka (Ramp Up)', function () { pilUngkap(et.text, ec.text); });
        tombol(gt, 'Kertas terbang (CC Cylinder)', kertasTerbang, 'Lapisan terpilih: kanan → tengah → kiri');
        tombol(gt, 'Orient Along Path', orientJalur);
        var ba = baris(gt); ba.add('statictext', undefined, 'Ayun °'); var ea = ba.add('edittext', undefined, '5'); ea.characters = 4; ba.add('statictext', undefined, 'periode dtk'); var ep = ba.add('edittext', undefined, '2.33'); ep.characters = 5;
        tombol(gt, 'Ayun loop (loopOut)', function () { ayunLoop(parseFloat(ea.text) || 5, parseFloat(ep.text) || 2.33); }, 'Kepala ±5°, lengan ±10°, lampu ±10°');

        var gb = grup('Meja kertas (BeTheCut)');
        tombol(gb, 'Lipat sudut bergetar (wiggle 2,8)', function () { lipatSudut(2); }, 'CC Page Turn + wiggle di Fold Position; lapisan terpilih');
        tombol(gb, 'Lipat sudut cepat (wiggle 5,8)', function () { lipatSudut(5); });
        tombol(gb, 'Getar slider (2 / 10)', getarSlider, 'Transform + Slider Control, hentakan di waktu sekarang');
        tombol(gb, 'Invert 1 bingkai', invertSekejap);

        if (w instanceof Window) { w.center(); w.show(); } else { w.layout.layout(true); w.layout.resize(); w.onResizing = w.onResize = function () { this.layout.resize(); }; }
        return w;
    }
    bangun(thisObj);
})(this);
