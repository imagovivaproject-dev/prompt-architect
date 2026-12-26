# Prompt Architect v3.2 — Windows PowerShell Installer
$ErrorActionPreference = "Stop"

$DestDir = Join-Path $env:USERPROFILE ".gemini\config\plugins\prompt-architect"
$LicenseFile = Join-Path $env:USERPROFILE ".gemini\prompt-architect\license.json"
$RepoUrl = "https://github.com/imagovivaproject-dev/prompt-architect.git"

$ScriptDir = if ($PSScriptRoot) { $PSScriptRoot } else { "" }
$TempClone = ""

if ($ScriptDir -and (Test-Path (Join-Path $ScriptDir "plugin.json"))) {
    $SrcDir = $ScriptDir
} else {
    $TempClone = Join-Path ([System.IO.Path]::GetTempPath()) ("prompt-architect-" + [Guid]::NewGuid().ToString("N"))
    Write-Host "Downloading Prompt Architect..." -ForegroundColor Cyan
    git clone --depth 1 $RepoUrl $TempClone
    $SrcDir = $TempClone
}

New-Item -ItemType Directory -Force -Path $DestDir | Out-Null
Get-ChildItem -Path $SrcDir -Force | Where-Object {
    $_.Name -notin @(".git", ".DS_Store", "install.sh", "install.ps1", "landing")
} | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination $DestDir -Recurse -Force
}

if ($TempClone -and (Test-Path $TempClone)) {
    Remove-Item -Path $TempClone -Recurse -Force
}

if (-not (Test-Path $LicenseFile)) {
    Write-Host ""
    Write-Host "Get your Free Beta Key at: https://postits.imagoviva.dev" -ForegroundColor Yellow
    $BetaKey = Read-Host "Enter your Imagoviva Beta Key (IMV-..., or press Enter to activate later in UI)"
    if ($BetaKey) {
        New-Item -ItemType Directory -Force -Path (Split-Path $LicenseFile) | Out-Null
        @{ key = $BetaKey; activatedAt = (Get-Date).ToUniversalTime().ToString("o") } | ConvertTo-Json | Set-Content -Path $LicenseFile -Encoding UTF8
        Write-Host "✅ Beta Key saved to $LicenseFile" -ForegroundColor Green
    }
}

Write-Host "✅ Installed Prompt Architect v3.2 to: $DestDir" -ForegroundColor Green
Write-Host "Restart Antigravity and open Prompt Architect from the right side pane '+' menu." -ForegroundColor Cyan
