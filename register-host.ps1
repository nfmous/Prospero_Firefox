param([Parameter(Mandatory)][ValidateScript({ Test-Path -LiteralPath $_ -PathType Leaf })][string]$ProsperoPath)
$ErrorActionPreference = 'Stop'
$hostName = 'app.prospero.trade_links'
$folder = Join-Path $env:LOCALAPPDATA 'Prospero\NativeMessaging'
New-Item -ItemType Directory -Force -Path $folder | Out-Null
$manifestPath = Join-Path $folder "$hostName-Firefox.json"
$manifest = @{ name=$hostName; description='Prospero trade link receiver'; path=(Resolve-Path -LiteralPath $ProsperoPath).Path; type='stdio'; allowed_extensions=@('trade-links@prospero.app') }
$manifest | ConvertTo-Json -Depth 3 | Set-Content -LiteralPath $manifestPath -Encoding utf8
$key = "HKCU:\Software\Mozilla\NativeMessagingHosts\$hostName"
New-Item -Path $key -Force | Out-Null
Set-Item -Path $key -Value $manifestPath
Write-Host 'Registered Prospero for Firefox'
