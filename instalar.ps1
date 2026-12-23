# Instala a skill para o seu usuario. Uso: powershell -ExecutionPolicy Bypass -File instalar.ps1
$ErrorActionPreference = 'Stop'
$origem = Join-Path $PSScriptRoot 'skills\video-manifesto'
$base = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $env:USERPROFILE '.claude' }
$destino = Join-Path $base 'skills\video-manifesto'
if (Test-Path -LiteralPath $destino) {
  $copia = "$base\video-manifesto-anterior-" + (Get-Date -Format 'yyyyMMdd-HHmmss')
  Move-Item -LiteralPath $destino -Destination $copia
  Write-Host "Versao anterior guardada em $copia"
}
New-Item -ItemType Directory -Force -Path (Split-Path $destino) | Out-Null
Copy-Item -LiteralPath $origem -Destination $destino -Recurse
Write-Host "Skill instalada em $destino"
if (Get-Command node -ErrorAction SilentlyContinue) { & node (Join-Path $destino 'motor\manifesto.mjs') verificar }
else { Write-Host 'Falta o Node 22 ou mais novo: winget install OpenJS.NodeJS.LTS' }
Write-Host 'Abra o Claude Code e peca: "crie um video manifesto para a minha marca".'
