# Horizontes - baixa do Modrinth os mods, shaders e texturas que nao podem ir dentro do zip.
# Rode depois de instalar ou atualizar o pack no Technic (com o jogo fechado).
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$root = $PSScriptRoot
$lista = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $root 'restritos.json') | ConvertFrom-Json
$registro = Join-Path $root '.restritos-instalados.json'

function Get-Sha512([string]$caminho) { (Get-FileHash -LiteralPath $caminho -Algorithm SHA512).Hash.ToLower() }

# Remove versoes antigas instaladas por este script que sairam da lista.
$novos = @{}
foreach ($i in $lista) { $novos["$($i.dir)/$($i.file)"] = $true }
if (Test-Path -LiteralPath $registro) {
    foreach ($antigo in (Get-Content -Raw -LiteralPath $registro | ConvertFrom-Json)) {
        if (-not $novos.ContainsKey($antigo)) {
            $p = Join-Path $root $antigo
            if (Test-Path -LiteralPath $p) { Remove-Item -LiteralPath $p; Write-Host "removido (versao antiga): $antigo" }
        }
    }
}

$n = 0; $total = @($lista).Count
foreach ($i in $lista) {
    $n++
    $pasta = Join-Path $root $i.dir
    if (-not (Test-Path -LiteralPath $pasta)) { New-Item -ItemType Directory -Force -Path $pasta | Out-Null }
    $destino = Join-Path $pasta $i.file
    if ((Test-Path -LiteralPath $destino) -and ((Get-Sha512 $destino) -eq $i.sha512)) {
        Write-Host "[$n/$total] ok: $($i.title)"; continue
    }
    Write-Host "[$n/$total] baixando: $($i.title)"
    # Nome temporario sem caracteres especiais ([ ] sao curingas no PowerShell).
    $tmp = Join-Path $pasta ("_baixando_" + $n + ".part")
    Invoke-WebRequest -Uri $i.download -OutFile $tmp -UseBasicParsing -UserAgent 'horizontes-installer/1.0'
    if ((Get-Sha512 $tmp) -ne $i.sha512) {
        Remove-Item -LiteralPath $tmp; throw "Arquivo corrompido: $($i.file). Rode de novo."
    }
    Move-Item -Force -LiteralPath $tmp -Destination $destino
}
ConvertTo-Json @($lista | ForEach-Object { "$($_.dir)/$($_.file)" }) | Set-Content -Encoding UTF8 -LiteralPath $registro
Write-Host ""
Write-Host "Pronto! $total arquivos conferidos. Pode abrir o Horizontes no Technic."
