$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$version = '0.1.2'

# Enable TLS 1.2 (and 1.3 where supported) on Windows PowerShell 5.1.
$tls = [Net.SecurityProtocolType]::Tls12
if ([Enum]::GetNames([Net.SecurityProtocolType]) -contains 'Tls13') {
  $tls = $tls -bor [Net.SecurityProtocolType]::Tls13
}
[Net.ServicePointManager]::SecurityProtocol = $tls

# Check Windows x64 without relying on RuntimeInformation (not loaded in PS 5.1).
$arch = if ($env:PROCESSOR_ARCHITEW6432) { $env:PROCESSOR_ARCHITEW6432 } else { $env:PROCESSOR_ARCHITECTURE }
if (-not [Environment]::Is64BitOperatingSystem -or $arch -ne 'AMD64') {
  throw 'This preview requires Windows x64.'
}

function Test-MotePython {
  param([string]$Exe, [string[]]$PrefixArgs)
  $cmd = Get-Command $Exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
  if (-not $cmd) { return $false }
  # Skip the Microsoft Store App Execution Alias stub.
  if ($cmd.Source -like '*\Microsoft\WindowsApps\*') { return $false }
  try {
    & $cmd.Source @PrefixArgs -c 'import sys; raise SystemExit(0 if sys.version_info >= (3, 8) else 1)' *> $null
    return ($LASTEXITCODE -eq 0)
  } catch {
    return $false
  }
}

$hasPython = (Test-MotePython 'py' @('-3')) -or (Test-MotePython 'python' @()) -or (Test-MotePython 'python3' @())
if (-not $hasPython) {
  throw 'Install Python 3.8 or newer first (from https://www.python.org/downloads/ with "Add python.exe to PATH" or the py launcher enabled).'
}

if (-not $env:LOCALAPPDATA) { throw 'LOCALAPPDATA environment variable is not set.' }
$root = Join-Path $env:LOCALAPPDATA 'mote-code'
$dest = Join-Path $root $version
$bin = Join-Path $root 'bin'
$entry = Join-Path $bin 'mote.cmd'
if (Test-Path -LiteralPath $dest) {
  throw "Mote Code $version already exists at '$dest'; refusing to overwrite."
}

$asset = "mote-code-$version-windows-x86_64.zip"
$base = "https://github.com/OkemoVail/web/releases/download/mote-code-$version"
New-Item -ItemType Directory -Path $root -Force | Out-Null
# Stage inside LOCALAPPDATA\mote-code so Move-Item never crosses volumes.
$work = Join-Path $root ('.install-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $work | Out-Null
try {
  $zip = Join-Path $work $asset
  Write-Host "Downloading Mote Code $version..."
  Invoke-WebRequest -UseBasicParsing -Uri "$base/$asset" -OutFile $zip
  $checksumFile = Join-Path $work "$asset.sha256"
  Invoke-WebRequest -UseBasicParsing -Uri "$base/$asset.sha256" -OutFile $checksumFile
  $checksum = (Get-Content -LiteralPath $checksumFile -Raw).Trim().Split()[0].ToLowerInvariant()
  if ($checksum -notmatch '^[a-f0-9]{64}$' -or (Get-FileHash -Algorithm SHA256 -LiteralPath $zip).Hash.ToLowerInvariant() -ne $checksum) {
    throw 'Checksum mismatch; nothing installed.'
  }

  Add-Type -AssemblyName System.IO.Compression.FileSystem
  $archive = [IO.Compression.ZipFile]::OpenRead($zip)
  try {
    foreach ($item in $archive.Entries) {
      $parts = $item.FullName.Replace('\', '/').Split('/')
      if ($parts[0] -ne 'mote-code' -or $parts -contains '..' -or $item.FullName.Contains(':')) {
        throw 'Unsafe archive path.'
      }
    }
  } finally {
    $archive.Dispose()
  }

  $unpack = Join-Path $work 'unpack'
  [IO.Compression.ZipFile]::ExtractToDirectory($zip, $unpack)
  Move-Item -LiteralPath (Join-Path $unpack 'mote-code') -Destination $dest
  New-Item -ItemType Directory -Path $bin -Force | Out-Null
  $launcher = "@echo off`r`ncall `"$dest\bin\mote.cmd`" %*`r`nexit /b %errorlevel%`r`n"
  [IO.File]::WriteAllText($entry, $launcher, [Text.Encoding]::ASCII)

  # Add %LOCALAPPDATA%\mote-code\bin to user PATH (idempotent) and current session.
  $pathAdded = $false
  $userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
  $userParts = if ($userPath) { $userPath.Split(';') | Where-Object { $_ -ne '' } } else { @() }
  $normBin = $bin.TrimEnd('\')
  $inUserPath = $false
  foreach ($part in $userParts) {
    if ($part.TrimEnd('\') -ieq $normBin) { $inUserPath = $true; break }
  }
  if (-not $inUserPath) {
    $newUserPath = if ($userPath) { "$userPath;$bin" } else { $bin }
    [Environment]::SetEnvironmentVariable('Path', $newUserPath, 'User')
    $pathAdded = $true
  }
  $sessionParts = if ($env:Path) { $env:Path.Split(';') | Where-Object { $_ -ne '' } } else { @() }
  $inSessionPath = $false
  foreach ($part in $sessionParts) {
    if ($part.TrimEnd('\') -ieq $normBin) { $inSessionPath = $true; break }
  }
  if (-not $inSessionPath) {
    $env:Path = if ($env:Path) { "$bin;$env:Path" } else { $bin }
  }

  Write-Host "Mote Code $version installed to '$dest'. No credentials saved."
  if ($pathAdded) {
    Write-Host "Added '$bin' to your user PATH (open a new terminal if 'mote' is not found in other windows)."
  }
  Write-Host "Run now: mote"
} finally {
  # Delete only this installer-created random temporary directory.
  if (Test-Path -LiteralPath $work) {
    Remove-Item -LiteralPath $work -Recurse -Force -ErrorAction SilentlyContinue
  }
}
