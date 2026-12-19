# Lineform on Android

The signed installer is `output/Lineform.apk`. It runs on Android 11 and later. It bundles the website, fonts and drawing lessons so it can start without a connection or account. Install updates over the existing app to retain its data.

## Take your drawings with you

The app and the website each have their own local storage. Export a backup before changing devices, clearing storage or uninstalling. Save it outside the app and keep a copy. Restore the backup in the other edition, then choose Merge to keep drawings from both devices. An exported PNG is an image only.

## Rebuild on Windows

Use PowerShell 7, JDK 17 and Android SDK Platform 35 with Build Tools 35.0.0. From the drawing course folder, with `JAVA_HOME` and `ANDROID_HOME` set, run

```powershell
& .\android\build.ps1
```

The alternative `-Kit` option accepts a local tool directory containing `java\jdk-17*\bin`, `tools35\android-15` and `api35\android-35\android.jar`. To publish a subsequent version use a higher version code, for example `-VersionCode 7 -VersionName 2.0.2`.

The build reads `Lineform\dist`, checks the startup scripts and styles, compiles the Android host, signs and verifies the APK, then compares the packaged files with the website. All build tools run locally.

### Signing

The first build creates a dedicated RSA signing identity at `%LOCALAPPDATA%\LineformSigning`. Keep the signing files private. The password is protected by Windows for the current user. Back up the signing identity securely before resetting or migrating Windows. To update an installed copy, sign the new APK with the same key.

### Runtime

The host uses the installed Android System WebView and the reserved local origin `https://appassets.androidplatform.net/`. It requests no Android permissions. Android's document picker handles file imports and explicit PNG or JSON saves. The website calls `window.InkAndroid.saveFile(filename, dataURL)` to request the picker. A true return value means Android has accepted the request for a picker. Wait for the saved message before closing the app.

For a device check, start offline, draw a pressure-varying line, rotate the tablet, save and restore a backup, and confirm that the work survives closing and reopening Lineform.
