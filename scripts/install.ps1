param(
    [string]$TargetDir = ".agent/skills/gosharry-section-builder",
    [string]$RepoUrl = $(if ($env:GOSHARRY_SKILL_REPO) { $env:GOSHARRY_SKILL_REPO } else { "https://github.com/Muhammed-Elhanouney/skill-shary.git" })
)

$ErrorActionPreference = "Stop"
$TmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("gosharry-skill-" + [Guid]::NewGuid().ToString())

try {
    $IsUpdate = Test-Path $TargetDir
    $OldVersionFile = Join-Path $TargetDir "VERSION"
    $OldVersion = if ($IsUpdate -and (Test-Path $OldVersionFile)) { (Get-Content -Path $OldVersionFile -Raw).Trim() } else { "" }

    Write-Host ""
    Write-Host "  [gosharry-section-builder]" -ForegroundColor Magenta -NoNewline
    if ($IsUpdate) {
        Write-Host " Checking for updates..." -ForegroundColor Yellow
    } else {
        Write-Host " Installing skill..." -ForegroundColor Cyan
    }

    Write-Host "  -> Fetching latest version from GitHub..." -ForegroundColor Yellow
    git clone --depth 1 --quiet $RepoUrl $TmpDir
    $InstalledCommit = (git -C $TmpDir rev-parse --short HEAD 2>$null)

    $VersionFile = Join-Path $TmpDir "VERSION"
    $SkillVersion = if (Test-Path $VersionFile) { (Get-Content -Path $VersionFile -Raw).Trim() } else { "latest" }

    if ($IsUpdate) {
        Write-Host "  [UPDATE] " -ForegroundColor Yellow -NoNewline
        if ($OldVersion -and $OldVersion -ne $SkillVersion) {
            Write-Host "v$OldVersion" -ForegroundColor DarkGray -NoNewline
            Write-Host " -> " -ForegroundColor Yellow -NoNewline
            Write-Host "v$SkillVersion" -ForegroundColor Green
        } else {
            Write-Host "Refreshing v$SkillVersion" -ForegroundColor Cyan
        }
    }

    Write-Host "  -> Copying files to " -ForegroundColor DarkCyan -NoNewline
    Write-Host $TargetDir -ForegroundColor White

    if (Test-Path $TargetDir) {
        Remove-Item -Recurse -Force $TargetDir
    }
    $ParentDir = Split-Path -Parent $TargetDir
    if ($ParentDir -and -not (Test-Path $ParentDir)) {
        New-Item -ItemType Directory -Force -Path $ParentDir | Out-Null
    }
    Copy-Item -Recurse -Force $TmpDir $TargetDir
    $GitFolder = Join-Path $TargetDir ".git"
    if (Test-Path $GitFolder) {
        Remove-Item -Recurse -Force $GitFolder
    }
    if ($InstalledCommit) {
        Set-Content -Path (Join-Path $TargetDir ".installed-commit") -Value $InstalledCommit.Trim()
    }

    if (-not [System.IO.Path]::IsPathRooted($TargetDir)) {
        if (-not (Test-Path "active-designe")) {
            New-Item -ItemType Directory -Force -Path "active-designe" | Out-Null
            New-Item -ItemType File -Force -Path "active-designe/.gitkeep" | Out-Null
            Write-Host "  -> Created " -ForegroundColor DarkCyan -NoNewline
            Write-Host "active-designe/" -ForegroundColor White -NoNewline
            Write-Host " for SVG references" -ForegroundColor DarkGray
        }
        if (-not (Test-Path ".gitignore")) {
            New-Item -ItemType File -Force -Path ".gitignore" | Out-Null
        }
        $GitignoreContent = Get-Content -Path ".gitignore" -Raw -ErrorAction SilentlyContinue
        if (-not $GitignoreContent) {
            $GitignoreContent = ""
        }
        foreach ($pattern in @("active-designe/*.svg", "active-designe/**/*.svg")) {
            if ($GitignoreContent -notmatch "(?m)^$([regex]::Escape($pattern))\s*$") {
                Add-Content -Path ".gitignore" -Value $pattern
                $GitignoreContent += "`n$pattern"
            }
        }

        $RandomPortScript = Join-Path $TargetDir "scripts/enable-random-port.cjs"
        if ((Get-Command node -ErrorAction SilentlyContinue) -and (Test-Path $RandomPortScript)) {
            & node $RandomPortScript
        }
    }

    if ($IsUpdate) {
        Write-Host "  [UPDATED] " -ForegroundColor Green -NoNewline
    } else {
        Write-Host "  [INSTALLED] " -ForegroundColor Green -NoNewline
    }
    Write-Host "v$SkillVersion" -ForegroundColor Green -NoNewline
    if ($InstalledCommit) {
        Write-Host " ($InstalledCommit)" -ForegroundColor DarkGray -NoNewline
    }
    Write-Host " -> $TargetDir" -ForegroundColor Cyan
    Write-Host ""
}
finally {
    if (Test-Path $TmpDir) {
        Remove-Item -Recurse -Force $TmpDir
    }
}
