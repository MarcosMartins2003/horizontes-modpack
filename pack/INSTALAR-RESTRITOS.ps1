# Horizontes - repoe os arquivos que nao podem ir no zip publico (licenca restrita) e as configuracoes iniciais.
# Roda sozinho a cada "Jogar" pelo wrapper do Technic; tambem pode ser rodado a mao (INSTALAR-RESTRITOS.cmd).
# Copia guardada fora da pasta do pack (o Technic reescreve a pasta de mods quando reinstala):
#   %APPDATA%\.technic\horizontes-restritos
# So baixa do Modrinth o que nao estiver nessa copia.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$root = $PSScriptRoot
$cache = Join-Path $env:APPDATA '.technic\horizontes-restritos'
$lista = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $root 'restritos.json') | ConvertFrom-Json
$registro = Join-Path $root '.restritos-instalados.json'

function Get-Sha512([string]$caminho) { (Get-FileHash -LiteralPath $caminho -Algorithm SHA512).Hash.ToLower() }
function Test-Arquivo([string]$caminho, [string]$sha) { (Test-Path -LiteralPath $caminho) -and ((Get-Sha512 $caminho) -eq $sha) }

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
    $destino = Join-Path (Join-Path $root $i.dir) $i.file
    if (Test-Arquivo $destino $i.sha512) { continue }
    $pastaCache = Join-Path $cache $i.dir
    $guardado = Join-Path $pastaCache $i.file
    if (-not (Test-Arquivo $guardado $i.sha512)) {
        Write-Host "[$n/$total] baixando: $($i.title)"
        New-Item -ItemType Directory -Force -Path $pastaCache | Out-Null
        # Nome temporario sem caracteres especiais ([ ] sao curingas no PowerShell).
        $tmp = Join-Path $pastaCache ("_baixando_" + $n + ".part")
        Invoke-WebRequest -Uri $i.download -OutFile $tmp -UseBasicParsing -UserAgent 'horizontes-installer/1.0'
        if ((Get-Sha512 $tmp) -ne $i.sha512) { Remove-Item -LiteralPath $tmp; throw "Arquivo corrompido: $($i.file). Rode de novo." }
        Move-Item -Force -LiteralPath $tmp -Destination $guardado
    }
    New-Item -ItemType Directory -Force -Path (Join-Path $root $i.dir) | Out-Null
    Copy-Item -Force -LiteralPath $guardado -Destination $destino
    Write-Host "[$n/$total] reposto: $($i.title)"
}
ConvertTo-Json @($lista | ForEach-Object { "$($_.dir)/$($_.file)" }) | Set-Content -Encoding UTF8 -LiteralPath $registro

# Configuracoes iniciais: so copia o que nao existe (nao apaga ajustes do jogador).
$padroes = Join-Path $root 'padroes'
if (Test-Path -LiteralPath $padroes) {
    Get-ChildItem -LiteralPath $padroes -Recurse -File | ForEach-Object {
        $alvo = Join-Path $root $_.FullName.Substring($padroes.Length + 1)
        if (-not (Test-Path -LiteralPath $alvo)) {
            New-Item -ItemType Directory -Force -Path (Split-Path $alvo) | Out-Null
            Copy-Item -LiteralPath $_.FullName -Destination $alvo
            Write-Host "configuracao inicial: $($_.Name)"
        }
    }
}
Write-Host "Pronto: $total arquivos restritos conferidos."
