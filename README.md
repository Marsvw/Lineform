# Lineform

An offline drawing studio and two open courses for beginners and intermediate artists. Work through 106 lessons, workouts and further studies, or explore 320 supporting skills. Progress stays on each device. Use Settings → Back up and Restore → Merge to transfer work.

## Download version 2.0.1

- [Windows](https://github.com/Marsvw/Lineform/releases/download/v2.0.1/Lineform-Windows.zip) · Extract the folder and open Lineform.exe.
- [Android and Wacom](https://github.com/Marsvw/Lineform/releases/download/v2.0.1/Lineform.apk) · Install over the previous version to keep local progress.
- [Offline website](https://github.com/Marsvw/Lineform/releases/download/v2.0.1/Lineform.html) · Download the HTML file and open it locally.
- [Complete export](https://github.com/Marsvw/Lineform/releases/download/v2.0.1/Lineform-course-export.zip) · Includes the course, apps, PDFs, tracker and practice sheets.

## Development

The current web app is in **Lineform/dist**. Open index.html locally. The root-level curriculum scripts and earlier course files are historical inputs. The current packaging scripts use Lineform/dist.

Build Windows with PowerShell 7 using windows/build.ps1. See [Android build instructions](android/README.md) for the tablet app. Keep private signing files outside the checkout.

For a full export, put the signed installer in android/output/Lineform.apk and Lineform/dist/Lineform.apk, build Windows, then run these commands from the repository root.

    node package-lineform.cjs
    python package-lineform.py

Run tests/progression.py with Python, Playwright and Microsoft Edge. The upgrade-loop test additionally requires a local 2.0.0 baseline in tmp/pre-v201/installed/Course and an installed Windows build.

The bundled fonts and icons have their own licence files in Lineform/dist. Keep supplied reference materials private.
