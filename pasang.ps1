# Pasang semua skill repo ini ke %USERPROFILE%\.claude\skills (dengan cadangan).
#   powershell -ExecutionPolicy Bypass -File pasang.ps1                  (semua skill)
#   powershell -ExecutionPolicy Bypass -File pasang.ps1 motion-desain    (satu atau beberapa skill)
# Repo ini = SUMBER UTAMA skill-skill di bawah. Ubah di sini lalu pasang; jangan menyunting salinan di ~/.claude/skills.
# Sejak 3 Des 2026 semua skill KECUALI yang berkarakter pindah ke sini dari D:\automation\Video AI\.claude\skills:
# motion-desain, teks-kinetik-3d, video-edit-motion, sosmed-agent.
# Skill berkarakter, mekanisme-3d, ide-anti-tiru, dan unggah-youtube (permintaan pengguna: tetap di folder utama Video AI)
# dipasang oleh _skills\pasang_skill.ps1 di repo Video AI.
param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Skill)
$ErrorActionPreference = 'Stop'
$akar = Split-Path -Parent $MyInvocation.MyCommand.Path
$skills = Join-Path $env:USERPROFILE '.claude\skills'
$cadangan = Join-Path $env:USERPROFILE ('.claude\skills-cadangan\' + (Get-Date -Format 'yyyy-MM-dd HHmmss'))
$semua = @('skill-edit-rizky', 'sutradara-edit', 'motion-desain', 'teks-kinetik-3d', 'video-edit-motion', 'sosmed-agent')
$pasang = @(if ($Skill) { $Skill } else { $semua })   # @() supaya satu skill tetap array (kalau tidak, + 'kolase-retro' menyambung string)
foreach ($nama in $pasang) { if ($semua -notcontains $nama) { throw "bukan skill repo ini: $nama (pilihan: $($semua -join ', '))" } }

New-Item -ItemType Directory -Force $skills | Out-Null
# skill lama dicadangkan dulu; kolase-retro = nama lama skill-edit-rizky, ikut dipensiunkan bila masih ada
foreach ($nama in (@($pasang) + @('kolase-retro'))) {
    $lama = Join-Path $skills $nama
    if (Test-Path $lama) {
        New-Item -ItemType Directory -Force $cadangan | Out-Null
        Move-Item $lama (Join-Path $cadangan $nama)
        Write-Output "cadangan: $nama -> $cadangan"
    }
}
foreach ($nama in $pasang) {
    $tujuan = Join-Path $skills $nama
    Copy-Item -Recurse (Join-Path $akar $nama) $tujuan
    if ($nama -eq 'skill-edit-rizky') {
        Copy-Item -Recurse (Join-Path $akar 'aset') (Join-Path $tujuan 'aset')
        if (Test-Path (Join-Path $akar 'sfx')) { Copy-Item -Recurse (Join-Path $akar 'sfx') (Join-Path $tujuan 'sfx') }   # pustaka SFX (audio tidak di git)
    }
    Get-ChildItem -Recurse $tujuan -Include '__pycache__' -Directory | Remove-Item -Recurse -Force
    Write-Output "terpasang: $tujuan"
}
