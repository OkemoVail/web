$ErrorActionPreference = 'Stop'
$version = '0.1.1'
if ([System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture -ne 'X64') {
  throw 'This preview requires Windows x64.'
}
if (Get-Command py -ErrorAction SilentlyContinue) {
  & py -3 -c 'import sys; assert sys.version_info >= (3, 8)'
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
  & python -c 'import sys; assert sys.version_info >= (3, 8)'
} else { throw 'Install Python 3 first (with the Python launcher or python on PATH).' }
if ($LASTEXITCODE -ne 0) { throw 'A working Python 3.8 or newer is required.' }
$dest = Join-Path $env:LOCALAPPDATA "mote-code\$version"
$bin = Join-Path $env:LOCALAPPDATA 'mote-code\bin'
$entry = Join-Path $bin 'mote.cmd'
if ((Test-Path -LiteralPath $dest) -or (Test-Path -LiteralPath $entry)) { throw 'Mote already exists; refusing to overwrite.' }
$asset = "mote-code-$version-windows-x86_64.zip"
$base = "https://github.com/OkemoVail/web/releases/download/mote-code-$version"
$work = Join-Path ([IO.Path]::GetTempPath()) ([Guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path $work | Out-Null
try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $zip = Join-Path $work $asset
  Invoke-WebRequest -UseBasicParsing "$base/$asset" -OutFile $zip
  $checksumFile = Join-Path $work "$asset.sha256"
  Invoke-WebRequest -UseBasicParsing "$base/$asset.sha256" -OutFile $checksumFile
  $checksum = (Get-Content -LiteralPath $checksumFile -Raw).Split()[0]
  if ($checksum -notmatch '^[a-f0-9]{64}$' -or (Get-FileHash -Algorithm SHA256 $zip).Hash.ToLower() -ne $checksum) { throw 'Checksum mismatch; nothing installed.' }
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  $archive = [IO.Compression.ZipFile]::OpenRead($zip)
  try {
    foreach ($item in $archive.Entries) {
      $parts = $item.FullName.Replace('\', '/').Split('/')
      if ($parts[0] -ne 'mote-code' -or $parts -contains '..' -or $item.FullName.Contains(':')) { throw 'Unsafe archive path.' }
    }
  } finally { $archive.Dispose() }
  $unpack = Join-Path $work 'unpack'
  Expand-Archive -LiteralPath $zip -DestinationPath $unpack
  New-Item -ItemType Directory -Path (Split-Path $dest) -Force | Out-Null
  Move-Item -LiteralPath (Join-Path $unpack 'mote-code') -Destination $dest
  New-Item -ItemType Directory -Path $bin -Force | Out-Null
  "@echo off`r`ncall `"$dest\bin\mote.cmd`" %*`r`nexit /b %errorlevel%`r`n" | Set-Content -LiteralPath $entry -Encoding ASCII
  Write-Host "Mote Code $version installed. No credentials saved."
  Write-Host "Run now: & '$entry'"
  Write-Host "To use 'mote' anywhere, add '$bin' to your user PATH."
} finally {
  # Delete only this installer-created random temporary directory.
  Remove-Item -LiteralPath $work -Recurse -Force
}
