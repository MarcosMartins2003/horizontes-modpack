# Copia para a pasta do Horizontes no Technic o que nao vai no zip publico:
#  - local\   : mods/shaders/texturas com licenca restrita (sempre sincroniza; remove versoes antigas)
#  - padroes\ : configuracoes iniciais (so copia se o arquivo ainda nao existir, para nao apagar ajustes do jogador)
param([string]$Destino = "$env:APPDATA\.technic\modpacks\horizontes")
$ErrorActionPreference = 'Stop'
$base = $PSScriptRoot
$lista = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $base 'pack\restritos.json') | ConvertFrom-Json
$registro = Join-Path $Destino '.restritos-instalados.json'
New-Item -ItemType Directory -Force -Path $Destino | Out-Null

$novos = @{}; foreach ($i in $lista) { $novos["$($i.dir)/$($i.file)"] = $true }
if (Test-Path -LiteralPath $registro) {
    foreach ($antigo in (Get-Content -Raw -LiteralPath $registro | ConvertFrom-Json)) {
        if (-not $novos.ContainsKey($antigo)) {
            $p = Join-Path $Destino $antigo
            if (Test-Path -LiteralPath $p) { Remove-Item -LiteralPath $p; Write-Host "removido: $antigo" }
        }
    }
}
$ok = 0
foreach ($i in $lista) {
    $pasta = Join-Path $Destino $i.dir
    New-Item -ItemType Directory -Force -Path $pasta | Out-Null
    $alvo = Join-Path $pasta $i.file
    $origem = Join-Path $base "local\$($i.dir)\$($i.file)"
    if (-not ((Test-Path -LiteralPath $alvo) -and ((Get-FileHash -LiteralPath $alvo -Algorithm SHA512).Hash.ToLower() -eq $i.sha512))) {
        Copy-Item -LiteralPath $origem -Destination $alvo -Force
    }
    if ((Get-FileHash -LiteralPath $alvo -Algorithm SHA512).Hash.ToLower() -eq $i.sha512) { $ok++ } else { throw "hash diferente: $($i.file)" }
}
ConvertTo-Json @($lista | ForEach-Object { "$($_.dir)/$($_.file)" }) | Set-Content -Encoding UTF8 -LiteralPath $registro

$padroes = Join-Path $base 'padroes'
$novosPadroes = 0
Get-ChildItem -LiteralPath $padroes -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($padroes.Length + 1)
    $alvo = Join-Path $Destino $rel
    if (-not (Test-Path -LiteralPath $alvo)) {
        New-Item -ItemType Directory -Force -Path (Split-Path $alvo) | Out-Null
        Copy-Item -LiteralPath $_.FullName -Destination $alvo; $novosPadroes++
    }
}
Write-Host "restritos conferidos: $ok de $(@($lista).Count) | configuracoes novas copiadas: $novosPadroes"
