$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$pidFile = Join-Path $root ".preview-server.pid"

if (-not (Test-Path -LiteralPath $pidFile)) {
  Write-Output "Preview server is not running."
  exit 0
}

$pidValue = Get-Content -LiteralPath $pidFile | Select-Object -First 1

$parsedPid = 0

if ([int]::TryParse($pidValue, [ref]$parsedPid)) {
  try {
    Stop-Process -Id $parsedPid -Force -ErrorAction Stop
    Write-Output "Stopped preview server PID $parsedPid."
  }
  catch {
    Write-Output "PID file found, but the process is already gone."
  }
}

if (Test-Path -LiteralPath $pidFile) {
  Remove-Item -LiteralPath $pidFile -Force
}
