#requires -Version 7.0
param([string]$Output = (Join-Path $PSScriptRoot 'release'))
$ErrorActionPreference='Stop'
$v='1.0.4402.50'
$kit=Join-Path $env:TEMP "lineform-webview2-$v"
$runtime=Join-Path $kit 'runtime'
if(!(Test-Path "$runtime\lib\net462\Microsoft.Web.WebView2.Core.dll")){
    New-Item -ItemType Directory -Force -Path $kit|Out-Null
    Invoke-WebRequest -Uri "https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/$v/microsoft.web.webview2.$v.nupkg" -OutFile "$kit\webview.zip"
    Expand-Archive -Path "$kit\webview.zip" -DestinationPath $runtime -Force
}
$loader=Join-Path $runtime 'runtimes\win-x64\native\WebView2Loader.dll'
$cert=Get-AuthenticodeSignature $loader
if($cert.Status -ne 'Valid' -or $cert.SignerCertificate.Subject -notmatch 'CN=Microsoft Corporation,'){throw 'Could not verify Microsoft WebView2.'}
$source=Join-Path $PSScriptRoot '..\Lineform\dist'
$course=Join-Path $Output 'Course'
New-Item -ItemType Directory -Path $course -Force|Out-Null
$lib=Join-Path $runtime 'lib\net462'
Copy-Item -LiteralPath "$lib\Microsoft.Web.WebView2.Core.dll","$lib\Microsoft.Web.WebView2.WinForms.dll",$loader -Destination $Output -Force
Copy-Item -LiteralPath "$runtime\LICENSE.txt" -Destination "$Output\WebView2-LICENSE.txt" -Force
Copy-Item -LiteralPath "$runtime\NOTICE.txt" -Destination "$Output\WebView2-NOTICE.txt" -Force
Get-ChildItem -LiteralPath $source -File | Where-Object Name -NotIn @('sw.js','app.webmanifest','Lineform.apk','app.js','index.html') | Copy-Item -Destination $course -Force
$index=(Get-Content "$source\index.html" -Raw).Replace('<link rel="manifest" href="./app.webmanifest">','')
$index=$index.Replace('<meta charset="utf-8">', '<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src ''self''; connect-src ''none''; object-src ''none''; frame-src ''none''; base-uri ''none''; img-src ''self'' data: blob:; style-src ''self'' ''unsafe-inline''; form-action ''none''">')
Set-Content -LiteralPath "$course\index.html" -Encoding utf8NoBOM -Value $index
$code=Get-Content "$source\app.js" -Raw
$code=$code.Replace("+(android?'':B('install','Get app','download','btn tiny outline'))","").Replace('between the website and the Android app','between this PC and your Wacom')
$code=$code -replace "(?m)^if\(!android&&'serviceWorker'.*\r?\n",""
$code=$code -replace "(?m)^window.addEventListener\('beforeinstallprompt'.*\r?\n",""
$code=$code -replace "(?ms)^function downloadApp\(\)\{.*?(?=^function progress\()",""
$code=$code -replace "(?m)^ case '(install|pwa)':.*\r?\n",""
Set-Content -LiteralPath "$course\app.js" -Encoding utf8NoBOM -Value $code
$ico=Join-Path $PSScriptRoot 'Lineform.ico'
if(!(Test-Path -LiteralPath $ico)){
    $png=[IO.File]::ReadAllBytes((Join-Path $source 'icon-192.png'))
    $writer=[IO.BinaryWriter]::new([IO.File]::Create($ico))
    try {
        $writer.Write([byte[]]@(0,0,1,0,1,0,192,192,0,0,1,0,32,0))
        $writer.Write([int]$png.Length);$writer.Write([int]22);$writer.Write($png)
    } finally {$writer.Dispose()}
}
& "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /platform:x64 /optimize+ "/win32manifest:$PSScriptRoot\app.manifest" "/win32icon:$ico" "/out:$Output\Lineform.exe" "/reference:$lib\Microsoft.Web.WebView2.Core.dll" "/reference:$lib\Microsoft.Web.WebView2.WinForms.dll" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll "$PSScriptRoot\Lineform.cs"
if($LASTEXITCODE -ne 0){throw "Build failed"}
Copy-Item "$PSScriptRoot\Readme.txt" $Output -Force
Write-Output "Built $Output\Lineform.exe"
