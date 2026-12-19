#requires -Version 7.0
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$Kit,
    [string]$KeyDirectory = (Join-Path $env:LOCALAPPDATA 'LineformSigning'),
    [string]$Output = (Join-Path $PSScriptRoot '..\output\Lineform-smoke.apk')
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 3.0
function Invoke-SmokeBuildTool {
    param([string]$Command, [string[]]$Arguments)
    & $Command @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$(Split-Path $Command -Leaf) failed ($LASTEXITCODE)" }
}
$jdk = (Get-ChildItem -LiteralPath (Join-Path $Kit 'java') -Directory -Filter 'jdk-17*' | Select-Object -First 1).FullName
$tools = Join-Path $Kit 'tools35\android-15'
$jar = Join-Path $Kit 'api35\android-35\android.jar'
$key = Join-Path $KeyDirectory 'lineform.p12'
$secret = Join-Path $KeyDirectory 'lineform.dpapi'
$java = Join-Path $jdk 'bin\java.exe'
$signer = Join-Path $tools 'lib\apksigner.jar'
$aapt = Join-Path $tools 'aapt2.exe'
$align = Join-Path $tools 'zipalign.exe'
$Output = [IO.Path]::GetFullPath($Output, $PWD.ProviderPath)
if ([IO.Path]::GetFileName($Output) -ne 'Lineform-smoke.apk') { throw 'Expected Lineform-smoke.apk' }
[void][IO.Directory]::CreateDirectory((Split-Path $Output -Parent))
$tempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$name = 'Lineform-smoke-' + [Guid]::NewGuid().ToString('N')
$scratch = [IO.Directory]::CreateDirectory((Join-Path $tempRoot $name)).FullName
try {
    $classes = [IO.Directory]::CreateDirectory((Join-Path $scratch 'classes')).FullName
    $dex = [IO.Directory]::CreateDirectory((Join-Path $scratch 'dex')).FullName
    $base = Join-Path $scratch 'base.apk'
    $aligned = Join-Path $scratch 'aligned.apk'
    Invoke-SmokeBuildTool $aapt @('link','-o',$base,'--manifest',(Join-Path $PSScriptRoot 'AndroidManifest.xml'),
        '--version-code','1','--version-name','1.0','-I',$jar)
    Invoke-SmokeBuildTool (Join-Path $jdk 'bin\javac.exe') @('-encoding','UTF-8','--release','8','-classpath',$jar,
        '-g:lines','-d',$classes,(Join-Path $PSScriptRoot 'Smoke.java'))
    $files = @(Get-ChildItem -LiteralPath $classes -Filter '*.class' -Recurse -File | ForEach-Object { $_.FullName })
    Invoke-SmokeBuildTool $java (@('-cp',(Join-Path $tools 'lib\d8.jar'),'com.android.tools.r8.D8',
        '--release','--min-api','30','--lib',$jar,'--output',$dex) + $files)
    $apk = [IO.Compression.ZipFile]::Open($base,[IO.Compression.ZipArchiveMode]::Update)
    try {
        [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($apk,
            (Join-Path $dex 'classes.dex'),'classes.dex',[IO.Compression.CompressionLevel]::NoCompression)
    } finally { $apk.Dispose() }
    Invoke-SmokeBuildTool $align @('-f','4',$base,$aligned)
    $pass = ConvertTo-SecureString (Get-Content -LiteralPath $secret -Raw).Trim()
    $credential = [PSCredential]::new('lineform', $pass)
    try {
        $env:LINEFORM_SMOKE_PASS = $credential.GetNetworkCredential().Password
        Invoke-SmokeBuildTool $java @('-jar',$signer,'sign','--ks',$key,'--ks-key-alias','lineform',
            '--ks-pass','env:LINEFORM_SMOKE_PASS','--key-pass','env:LINEFORM_SMOKE_PASS',
            '--v1-signing-enabled','false','--v2-signing-enabled','true','--v3-signing-enabled','true',
            '--v4-signing-enabled','false','--out',$Output,$aligned)
    } finally { $env:LINEFORM_SMOKE_PASS = $null }
    Invoke-SmokeBuildTool $java @('-jar',$signer,'verify','--print-certs',$Output)
    Invoke-SmokeBuildTool $align @('-c','4',$Output)
    $badging = @(Invoke-SmokeBuildTool $aapt @('dump','badging',$Output))
    if (($badging -match '^uses-permission|^launchable-activity') -or
        !($badging -match "^package: name='studio.lineform.drawing.smoke'")) { throw 'Unexpected manifest' }
    Get-FileHash -LiteralPath $Output -Algorithm SHA256 | Format-List
} finally {
    $resolved = (Resolve-Path -LiteralPath $scratch -ErrorAction SilentlyContinue).ProviderPath
    if ($resolved -and $resolved -eq [IO.Path]::GetFullPath((Join-Path $tempRoot $name)) -and
        $name -match '^Lineform-smoke-[0-9a-f]{32}$') {
        Remove-Item -LiteralPath $resolved -Recurse -Force
    }
}
