#requires -Version 7.0
[CmdletBinding()]
param(
    [string]$Kit,
    [string]$JavaHome = $env:JAVA_HOME,
    [string]$SdkHome = $env:ANDROID_HOME,
    [string]$BuildTools,
    [string]$AndroidJar,
    [string]$Site = (Join-Path $PSScriptRoot '..\Lineform\dist'),
    [string]$Output = (Join-Path $PSScriptRoot 'output\Lineform.apk'),
    [string]$KeyDirectory = (Join-Path $env:LOCALAPPDATA 'LineformSigning'),
    [ValidateRange(1,2100000000)][int]$VersionCode = 6,
    [string]$VersionName = '2.0.1'
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 3.0
function Invoke-LineformTool {
    param([string]$Command, [string[]]$Arguments)
    & $Command @Arguments
    if ($LASTEXITCODE -ne 0) {
        throw "$(Split-Path $Command -Leaf) exited with $LASTEXITCODE."
    }
}
if ($Kit) {
    $JavaHome = (Get-ChildItem -LiteralPath (Join-Path $Kit 'java') -Directory |
        Where-Object { $_.Name -like 'jdk-17*' } | Select-Object -First 1).FullName
    $BuildTools = Join-Path $Kit 'tools35\android-15'
    $AndroidJar = Join-Path $Kit 'api35\android-35\android.jar'
} else {
    if (!$SdkHome) { $SdkHome = $env:ANDROID_SDK_ROOT }
    if (!$BuildTools) { $BuildTools = Join-Path $SdkHome 'build-tools\35.0.0' }
    if (!$AndroidJar) { $AndroidJar = Join-Path $SdkHome 'platforms\android-35\android.jar' }
}
$Java = Join-Path $JavaHome 'bin\java.exe'
$Javac = Join-Path $JavaHome 'bin\javac.exe'
$Keytool = Join-Path $JavaHome 'bin\keytool.exe'
$Aapt = Join-Path $BuildTools 'aapt2.exe'
$Align = Join-Path $BuildTools 'zipalign.exe'
$D8 = Join-Path $BuildTools 'lib\d8.jar'
$Signer = Join-Path $BuildTools 'lib\apksigner.jar'
$Site = (Resolve-Path -LiteralPath $Site).ProviderPath
$Icon = Join-Path $Site 'icon-512.png'
$Entry = Join-Path $Site 'index.html'
foreach ($file in @($Java, $Javac, $Keytool, $AndroidJar, $Aapt, $Align, $D8, $Signer, $Entry, $Icon)) {
    if (!(Test-Path -LiteralPath $file -PathType Leaf)) { throw "Missing build input $file" }
}
$Output = [IO.Path]::GetFullPath($Output, $PWD.ProviderPath)
$KeyDirectory = [IO.Path]::GetFullPath($KeyDirectory, $PWD.ProviderPath)
$Keystore = Join-Path $KeyDirectory 'lineform.p12'
$Secret = Join-Path $KeyDirectory 'lineform.dpapi'
$aliasName = 'lineform'
$SignVariable = 'LINEFORM_KEYSTORE_PASSWORD'
[void][IO.Directory]::CreateDirectory((Split-Path $Output -Parent))
[void][IO.Directory]::CreateDirectory($KeyDirectory)
$tempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$tempName = 'Lineform-build-' + [Guid]::NewGuid().ToString('N')
$tempFolder = [IO.Directory]::CreateDirectory((Join-Path $tempRoot $tempName)).FullName
try {
    $Resources = Join-Path $tempFolder 'res'
    $Brand = Join-Path $Resources 'drawable-nodpi'
    $Classes = Join-Path $tempFolder 'classes'
    $Dex = Join-Path $tempFolder 'dex'
    $Assets = Join-Path $tempFolder 'assets'
    $Pack = Join-Path $tempFolder 'compiled.zip'
    $Basename = Join-Path $tempFolder 'resources.apk'
    $Aligned = Join-Path $tempFolder 'aligned.apk'
    $Product = Join-Path $tempFolder 'Lineform.apk'
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'res') -Destination $Resources -Recurse
    foreach ($folder in @($Brand, $Classes, $Dex, $Assets)) {
        [void][IO.Directory]::CreateDirectory($folder)
    }
    Copy-Item -LiteralPath $Icon -Destination (Join-Path $Brand 'brand.png')
    # Never include a previous APK, signing material, build scripts or server configs.
    foreach ($asset in (Get-ChildItem -LiteralPath $Site -Recurse -File)) {
        if ($asset.Extension -notin @('.html','.js','.mjs','.css','.txt','.json','.svg','.png',
                '.woff2','.woff','.ttf','.otf','.webmanifest','.webp','.avif','.ico','.jpg','.jpeg',
                '.wasm','.mp3','.wav','.ogg','.m4a','.mp4','.webm')) { continue }
        $relative = [IO.Path]::GetRelativePath($Site,$asset.FullName)
        if ($relative -match '(^|[\\/])\.') { continue }
        $path = Join-Path $Assets $relative
        [void][IO.Directory]::CreateDirectory((Split-Path $path -Parent))
        Copy-Item -LiteralPath $asset.FullName -Destination $path
    }
    $html = Get-Content -LiteralPath (Join-Path $Assets 'index.html') -Raw
    foreach ($match in [regex]::Matches($html, '(?i)<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*["'']([^"'']+)["'']')) {
        $url = ($match.Groups[1].Value -split '[?#]', 2)[0]
        if ($url -match '^[A-Za-z]+:|^//|\.\.') { throw "Not an offline resource: $url" }
        if (!(Test-Path -LiteralPath (Join-Path $Assets $url.TrimStart('/')) -PathType Leaf)) {
            throw "Required resource missing from the offline build: $url"
        }
    }
    Invoke-LineformTool $Aapt @('compile','--dir',$Resources,'-o',$Pack)
    Invoke-LineformTool $Aapt @('link','-o',$Basename,'--manifest',(Join-Path $PSScriptRoot 'AndroidManifest.xml'),
        '--version-code',"$VersionCode",'--version-name',$VersionName,
        '-I',$AndroidJar,'-A',$Assets,$Pack)
    $source = Join-Path $PSScriptRoot 'src\studio\lineform\drawing\MainActivity.java'
    Invoke-LineformTool $Javac @('-encoding','UTF-8','--release','8','-classpath',$AndroidJar,
        '-g:none','-d',$Classes,$source)
    $classFiles = @(Get-ChildItem -LiteralPath $Classes -Filter '*.class' -Recurse -File | ForEach-Object { $_.FullName })
    Invoke-LineformTool $Java (@('-cp',$D8,'com.android.tools.r8.D8','--release','--min-api','30',
        '--lib',$AndroidJar,'--output',$Dex) + $classFiles)
    $apk = [IO.Compression.ZipFile]::Open($Basename,[IO.Compression.ZipArchiveMode]::Update)
    try {
        [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($apk,
            (Join-Path $Dex 'classes.dex'), 'classes.dex',[IO.Compression.CompressionLevel]::NoCompression)
    } finally { $apk.Dispose() }
    Invoke-LineformTool $Align @('-f','4',$Basename,$Aligned)

    # Keep updates installable over the original. Reuse only this project's private key.
    if ((Test-Path -LiteralPath $Keystore) -and !(Test-Path -LiteralPath $Secret)) {
        throw 'The Lineform key exists but the password file is missing. Restore the matching file first.'
    }
    if (!(Test-Path -LiteralPath $Secret)) {
        $bytes = [Security.Cryptography.RandomNumberGenerator]::GetBytes(36)
        $pass = ConvertTo-SecureString ([Convert]::ToBase64String($bytes)) -AsPlainText -Force
        ConvertFrom-SecureString $pass | Set-Content -LiteralPath $Secret -Encoding ascii
    }
    $securePass = ConvertTo-SecureString (Get-Content -LiteralPath $Secret -Raw).Trim()
    $credential = [PSCredential]::new($aliasName, $securePass)
    try {
        [Environment]::SetEnvironmentVariable($SignVariable,$credential.GetNetworkCredential().Password,'Process')
        if (!(Test-Path -LiteralPath $Keystore)) {
            Invoke-LineformTool $Keytool @('-genkeypair','-alias',$aliasName,'-keyalg','RSA','-keysize','3072',
                '-sigalg','SHA256withRSA','-validity','10000','-dname','CN=Lineform Local Release',
                '-storetype','PKCS12','-keystore',$Keystore,'-storepass:env',$SignVariable,
                '-keypass:env',$SignVariable,'-noprompt')
        }
        Invoke-LineformTool $Java @('-jar',$Signer,'sign','--ks',$Keystore,'--ks-key-alias',$aliasName,
            '--ks-pass',"env:$SignVariable",'--key-pass',"env:$SignVariable",
            '--v1-signing-enabled','false','--v2-signing-enabled','true','--v3-signing-enabled','true',
            '--v4-signing-enabled','false','--out',$Product,$Aligned)
    } finally {
        [Environment]::SetEnvironmentVariable($SignVariable,$null,'Process')
    }
    Invoke-LineformTool $Java @('-jar',$Signer,'verify','--verbose','--print-certs',$Product)
    Invoke-LineformTool $Align @('-c','4',$Product)
    $badging = @(Invoke-LineformTool $Aapt @('dump','badging',$Product))
    $badging | Where-Object { $_ -match '^(package:|minSdkVersion:|targetSdkVersion:|application-label:|launchable-activity:)' }
    if ($badging -match '^uses-permission') { throw 'Unexpected Android permission.' }
    if (!($badging -match "launchable-activity: name='studio.lineform.drawing.MainActivity'")) {
        throw 'No launcher activity.'
    }
    $readback = [IO.Compression.ZipFile]::OpenRead($Product)
    try {
        if (!$readback.GetEntry('classes.dex')) { throw 'Missing classes.dex' }
        $files = @(Get-ChildItem -LiteralPath $Assets -Recurse -File)
        foreach ($f in $files) {
            $relative = [IO.Path]::GetRelativePath($Assets,$f.FullName)
            $entryName = 'assets/' + $relative.Replace('\','/')
            $fileEntry = $readback.GetEntry($entryName)
            if (!$fileEntry) { throw "Asset was not packed: $relative" }
            $stream = $fileEntry.Open()
            try { $packed = (Get-FileHash -InputStream $stream -Algorithm SHA256).Hash }
            finally { $stream.Dispose() }
            if ($packed -ne (Get-FileHash -LiteralPath (Join-Path $Site $relative) -Algorithm SHA256).Hash) {
                throw "Asset changed during build: $relative"
            }
        }
        Write-Output "Verified $($files.Count) bundled assets."
    } finally { $readback.Dispose() }
    Copy-Item -LiteralPath $Product -Destination $Output -Force
    Get-FileHash -LiteralPath $Output -Algorithm SHA256 | Format-List
} finally {
    $resolved = (Resolve-Path -LiteralPath $tempFolder -ErrorAction SilentlyContinue).ProviderPath
    if ($resolved -and ($resolved -eq [IO.Path]::GetFullPath((Join-Path $tempRoot $tempName))) -and
        ($tempName -match '^Lineform-build-[0-9a-f]{32}$')) {
        Remove-Item -LiteralPath $resolved -Recurse -Force
    }
}

