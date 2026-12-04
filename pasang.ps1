# Pasang semua skill repo ini (folder Skill\) ke %USERPROFILE%\.claude\skills (dengan cadangan).
#   powershell -ExecutionPolicy Bypass -File pasang.ps1                       (semua skill)
#   powershell -ExecutionPolicy Bypass -File pasang.ps1 motion-ui-produk      (satu atau beberapa skill)
# Repo ini = SUMBER UTAMA skill-skill di bawah. Ubah di sini lalu pasang; jangan menyunting salinan di ~/.claude/skills.
# Sejak 5 Des 2026 nama skill = fungsinya (3 Des 2026: dikumpulkan di Skill\ berawalan "motion-"):
#   motion-explainer (dulu motion-kolase, skill-edit-rizky, kolase-retro) · otak-sutradara (dulu motion-sutradara, sutradara-edit)
#   motion-teks-kinetik (dulu motion-teks-3d, teks-kinetik-3d) · penulis-sosmed (dulu sosmed-agent; bukan skill video)
#   motion-ui-produk (dulu motion-desain; juga memuat jalur edit video mentah: dulu skill video-edit-motion / motion-edit-video)
# Skill berkarakter, mekanisme-3d, ide-anti-tiru, dan unggah-youtube tetap di D:\automation\Video AI (dipasang _skills\pasang_skill.ps1 di sana).
param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Skill)
$ErrorActionPreference = 'Stop'
$akar = Split-Path -Parent $MyInvocation.MyCommand.Path
$sumber = Join-Path $akar 'Skill'
$skills = Join-Path $env:USERPROFILE '.claude\skills'
$cadangan = Join-Path $env:USERPROFILE ('.claude\skills-cadangan\' + (Get-Date -Format 'yyyy-MM-dd HHmmss'))
$semua = @('motion-explainer', 'otak-sutradara', 'motion-ui-produk', 'motion-teks-kinetik', 'penulis-sosmed')
# nama lama dipensiunkan dari ~/.claude/skills supaya tidak terpanggil dobel (nama sebelum 3 Des 2026 dan sebelum 5 Des 2026)
$namaLama = @('skill-edit-rizky', 'sutradara-edit', 'teks-kinetik-3d', 'video-edit-motion', 'motion-edit-video', 'kolase-retro',
              'motion-kolase', 'motion-sutradara', 'motion-desain', 'motion-teks-3d', 'sosmed-agent')
$pasang = @(if ($Skill) { $Skill } else { $semua })   # @() supaya satu skill tetap array
foreach ($nama in $pasang) { if ($semua -notcontains $nama) { throw "bukan skill repo ini: $nama (pilihan: $($semua -join ', '))" } }
foreach ($nama in $pasang) { if (-not (Test-Path (Join-Path $sumber "$nama\SKILL.md"))) { throw "tidak ada di repo: Skill\$nama" } }

New-Item -ItemType Directory -Force $skills | Out-Null
foreach ($nama in (@($pasang) + @($namaLama))) {
    $lama = Join-Path $skills $nama
    if (Test-Path $lama) {
        New-Item -ItemType Directory -Force $cadangan | Out-Null
        Move-Item $lama (Join-Path $cadangan $nama)
        Write-Output "cadangan: $nama -> $cadangan"
    }
}
foreach ($nama in $pasang) {
    $tujuan = Join-Path $skills $nama
    Copy-Item -Recurse (Join-Path $sumber $nama) $tujuan
    if ($nama -eq 'motion-explainer') {
        # sejak 5 Des 2026 aset + pustaka SFX masuk assets\ salinan terpasang (susunan SKILL.md + scripts\ + references\ + assets\)
        Copy-Item -Recurse (Join-Path $akar 'aset') (Join-Path $tujuan 'assets\aset')
        if (Test-Path (Join-Path $akar 'sfx')) { Copy-Item -Recurse (Join-Path $akar 'sfx') (Join-Path $tujuan 'assets\sfx') }   # pustaka SFX (audio tidak di git)
    }
    Get-ChildItem -Recurse $tujuan -Include '__pycache__' -Directory | Remove-Item -Recurse -Force
    Write-Output "terpasang: $tujuan"
}
