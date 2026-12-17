param(
    [string]$TargetDir = ".agent/skills/gosharry-section-builder",
    [string]$RepoUrl = $(if ($env:GOSHARRY_SKILL_REPO) { $env:GOSHARRY_SKILL_REPO } else { "https://github.com/Muhammed-Elhanouney/skill-shary.git" })
)

$ErrorActionPreference = "Stop"
$TmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("gosharry-skill-" + [Guid]::NewGuid().ToString())

try {
    Write-Host "Fetching latest gosharry-section-builder..."
    git clone --depth 1 --quiet $RepoUrl $TmpDir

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

    if ($TargetDir -like ".agent/*" -or $TargetDir -like ".agent\*") {
        if (-not (Test-Path "active-designe")) {
            New-Item -ItemType Directory -Force -Path "active-designe" | Out-Null
            New-Item -ItemType File -Force -Path "active-designe/.gitkeep" | Out-Null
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
    }

    Write-Host "Done! Skill installed/updated at: $TargetDir"
}
finally {
    if (Test-Path $TmpDir) {
        Remove-Item -Recurse -Force $TmpDir
    }
}
