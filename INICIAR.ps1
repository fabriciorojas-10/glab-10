param([ValidateSet('Gestor','API','Clasico')][string]$Modo='Gestor')
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if ($Modo -eq 'API') {
    $python = Join-Path $PSScriptRoot '.venv/Scripts/python.exe'
    if (-not (Test-Path -LiteralPath $python)) {
        & py -3.13 -m venv .venv
        if ($LASTEXITCODE -ne 0) { throw 'Se necesita Python 3.13 para iniciar Django.' }
    }
    & $python -c 'import importlib.util, sys; sys.exit(not all(importlib.util.find_spec(x) for x in ("django", "corsheaders")))'
    if ($LASTEXITCODE -ne 0) {
        & $python -m pip install -r backend/requirements.txt
        if ($LASTEXITCODE -ne 0) { throw 'Falló la instalación de Python.' }
    }
    Write-Host 'API Django: http://127.0.0.1:8010/api/producto/'
    & $python backend/manage.py runserver 127.0.0.1:8010 --noreload
    exit $LASTEXITCODE
}

$proyecto = if ($Modo -eq 'Clasico') { 'fase-clasica' } else { 'gestor' }
Set-Location (Join-Path $PSScriptRoot $proyecto)
if (-not (Test-Path -LiteralPath 'node_modules/.package-lock.json')) {
    & npm.cmd ci --no-audit --no-fund
    if ($LASTEXITCODE -ne 0) { throw 'Falló la instalación de npm.' }
}
if ($Modo -eq 'Clasico') {
    $env:BROWSER = 'none'
    $env:HOST = '127.0.0.1'
    $env:PORT = '3010'
    Write-Host 'React clásico: http://localhost:3010/'
    & npm.cmd start
} else {
    Write-Host 'Gestión de productos: http://127.0.0.1:5180/'
    & npm.cmd run dev
}
exit $LASTEXITCODE
