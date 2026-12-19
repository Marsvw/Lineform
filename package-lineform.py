from pathlib import Path
import zipfile,hashlib,base64,re
root=Path("Lineform/dist")
apk=Path("android/output/Lineform.apk")
assert apk.read_bytes()==(root/"Lineform.apk").read_bytes()
text=Path("Lineform.html").read_text(encoding="utf8")
for name in ("Lineform.apk","crane.webp","chapters.webp","intermediate.webp","mark.svg","icon-192.png","dm-sans.woff2","fraunces.woff2"):
    assert base64.b64encode((root/name).read_bytes()).decode("ascii") in text, name
entry=(root/"index.html").read_text(encoding="utf8")
scripts=re.findall(r'<script\b[^>]*\bsrc=["\'](?:\./)?([^"\']+)["\']',entry,re.I)
styles=re.findall(r'<link\b[^>]*\brel=["\']stylesheet["\']',entry,re.I)
css=re.findall(r'<link\b[^>]*\brel=["\']stylesheet["\'][^>]*\bhref=["\'](?:\./)?([^"\']+)["\']',entry,re.I)
assert scripts and len(set(scripts))==len(scripts)==text.count("<script>")==text.count("</script>")
assert scripts.index("intermediate-test.js")<scripts.index("route.js")<scripts.index("exam.js")<scripts.index("graduation.js")<scripts.index("app.js")
assert {"tools.js","i-models.js","variations.js","companions.js","evidence.js","progression.js"}<=set(scripts)
project=Path("Lineform-project.txt").read_text(encoding="utf8")
for level,questions,drawings in (("BEGINNER",60,6),("INTERMEDIATE",46,4)):
    for section in ("ASSESSMENT","DRAWING TASKS","PORTFOLIO","VISUAL DIAGNOSIS","SUBJECT CHECKS"):
        assert level+" "+section in project,(level,section)
    assert f"{questions} section questions and {drawings} section drawings" in project
assert sorted(map(int,re.findall(r"^T(\d+)    ",project,re.M)))==list(range(1,51)),"Missing or repeated practical"
assert len(re.findall(r"^Lesson [BWIJ]\d+    ",project,re.M))==106
assert len(re.findall(r"^Skill [A-Z]\d\d    ",project,re.M))==320
assert project.count("Skill path    ")==10 and project.count("Pass 3   New challenge")==106
assert styles and len(styles)==len(css)==text.count("<style>")
assert text.index('id="app"')<text.index("<script>")
assert not re.search(r'<script\b[^>]*\bsrc=|<link\b[^>]*\brel=["\'](?:stylesheet|manifest)["\']',text,re.I)
release=Path("windows/release")
desktop_course=release/"Course"
assert (release/"Lineform.exe").is_file()
assert re.findall(r'<script\b[^>]*\bsrc=["\'](?:\./)?([^"\']+)["\']',(desktop_course/"index.html").read_text(encoding="utf8"),re.I)==scripts
with zipfile.ZipFile(apk) as android:
    for name in [*scripts,*css,"index.html"]:
        data=(root/name).read_bytes()
        assert data==android.read("assets/"+name),"Rebuild Android with "+name
        # The Windows build adds its content policy and removes the APK download button.
        if name not in ("app.js","index.html"):
            assert data==(desktop_course/name).read_bytes(),"Rebuild Windows with "+name

# Select only the supplied practice files and references. Do not bundle the separate puzzle folder.
companions=Path("Course companions")
magma=companions/"Magma"
materials=[companions/"Drawing-fundamentals.pdf",companions/"Drawing-skills.xlsx",
           magma/"START-HERE.txt",magma/"Two-point-perspective.psd"]
for name in ("Drawing-course","Drawing-in-order","Drawing-science","Practice-sheets","Still-life","Two-point-perspective"):
    materials.append(companions/"Reference"/(name+".pdf"))
for stem in ("01-strokes","02-silhouette","03-ellipses","04-one-point","05-two-point","06-values","07-gesture","08-composition"):
    materials.extend([magma/"PSD"/(stem+".psd"),magma/"PNG"/(stem+"-sheet.png"),magma/"PNG"/(stem+"-answer.png")])
for f in materials:
    assert f.is_file() and f.stat().st_size>0,f
guide="""First drawing

Select Beginner and open Confident lines. Tap the example to enlarge it, or choose Show me the steps. Connect one pair of dots in a single stroke. After your five strokes, review where each line started and ended. All lessons remain open, so you can choose a different exercise at any time.

Your course

Beginner has 50 core lessons, eight workouts and two further studies. Intermediate has 30 core lessons, five workouts and 11 further studies. Each section links construction lessons to a skill path. The ten paths cover 320 skills in 80 groups.

Next exercise opens a different task. Next lesson moves to a new lesson. Choose Repeat to redo a task. Using an example counts as supported practice and still lets you move forward. The library remembers your next study separately.

Open a lesson to practise with guidance, work independently or try a different subject. Each task has an example and its own checks. A worked application gives you another drawing problem. Where available, Trace on canvas places a temporary guide behind your strokes.

On the drawing surface, choose a pen colour, change brush size or opacity, work in layers and preview values in greyscale. Pen only ignores finger input on the canvas. Turn it off when drawing with a mouse. Pen pressure requires a compatible stylus.

Evidence of progress

Three ticks record completion. To show independence, meet the checks without help on a fresh page. Apply the skill to a different subject for the challenge. To check retention, repeat either unaided task with another change at least seven days after succeeding at both. In a workout or project, identify where you used the skill. The line exercise measures stroke placement and directness. You judge the artistic criteria.

Tests

Beginner has 60 section questions and six section drawings. Intermediate has 46 section questions and four section drawings. Each level also has 19 subject checks, a ten-question visual test with a second question set, and ten portfolio areas with two drawing briefs each.

Aim for 80% on a section or visual quiz. For a drawing, aim to meet three of four checks, including both required checks, with enough visible work and no extra help. Use any subject or reference the task requests. To recheck a portfolio area, meet the target on a different subject at least seven days later. Results never lock the course.

The Library includes 60 illustrated studies, eight practice sheets, six stage projects, 19 topic projects, a glossary, teaching guides and research notes. Compare both drawings of each project and record a change you can point to. External websites require a connection.

Your work

Each installation has its own drawings and progress. There is no automatic sync. Open Settings and choose Back up to save a JSON file. On the other device choose Restore, select the file and choose Merge with this device. Merge keeps local settings and moves conflicting incoming drafts into your sketchbook. Replace with backup removes that installation’s current records. Save a backup from each device first. Save PNG exports a picture for feedback.
"""
desktop_intro="""LINEFORM    /    WINDOWS DESKTOP EDITION

Extract the entire folder before opening Lineform.exe. Keep the Course folder and DLL files beside it. This edition runs offline on Windows x64 with WebView2 and needs no account. Your drawings are stored locally under %LOCALAPPDATA%\\Lineform\\Data.

"""+guide
intro="""LINEFORM    /    DRAWING FUNDAMENTALS

Extract the archive first. Choose the version that fits your device.

1. On Windows, open Windows/Lineform.exe. Keep the Course folder and DLLs together.
2. For the local browser edition, open Lineform.html. Back up before moving the file, clearing browser data or switching browsers.
3. For the Wacom MovinkPad 14, use the included Android installer Lineform.apk. The installed app includes the course offline.

"""+guide+"""
Reference material

Lineform-project.txt is the searchable text edition. It includes both courses, their skill paths, task-specific checks, applications, projects, quizzes, answer keys, portfolio briefs, teaching guides and research summaries. Use the interactive edition for the drawings.

Course companions contains the original Drawing-fundamentals.pdf and separate Drawing-skills.xlsx tracker. Reference holds six PDFs. Magma/START-HERE.txt explains the supplied layered PSD files and PNG sheets. These materials are optional. Use the app or the text edition for the current order and checks.

The source folder is for rebuilding the app. It excludes private signing keys.
"""

def add_desktop(z,prefix):
    for f in sorted(release.rglob("*")):
        if not f.is_file() or f.name.lower() in {"check.txt","readme.txt"}:
            continue
        z.write(f,prefix+"/"+f.relative_to(release).as_posix())
    z.writestr(prefix+"/Readme.txt",desktop_intro)

def check_desktop(z,prefix):
    for name in ["Lineform.exe","WebView2Loader.dll","Microsoft.Web.WebView2.Core.dll","Microsoft.Web.WebView2.WinForms.dll","Course/index.html",*["Course/"+s for s in scripts]]:
        assert z.getinfo(prefix+"/"+name).file_size>0,name
    assert z.read(prefix+"/Readme.txt").decode("utf8")==desktop_intro

with zipfile.ZipFile("Lineform-Windows.zip","w",zipfile.ZIP_DEFLATED,compresslevel=8) as z:
    add_desktop(z,"Lineform")
with zipfile.ZipFile("Lineform-Windows.zip") as z:
    assert z.testzip() is None
    check_desktop(z,"Lineform")
with zipfile.ZipFile("Lineform-course-export.zip","w",zipfile.ZIP_DEFLATED,compresslevel=8) as z:
    z.writestr("Start here.txt",intro)
    for f in ("Lineform.html","Lineform-project.txt"):z.write(f)
    z.write(apk,"Lineform.apk")
    for f in materials:z.write(f,f.as_posix())
    add_desktop(z,"Windows")
    for f in Path("windows").glob("*"):
        if f.is_file() and f.name in ('Lineform.cs','build.ps1','Lineform.ico','app.manifest'):z.write(f,'source/'+f.as_posix())
    z.writestr("source/windows/Readme.txt",desktop_intro)
    for f in root.glob("*"):
        if f.is_file() and f.suffix!=".apk":z.write(f,"source/"+f.as_posix())
    for name in ("package-lineform.cjs","package-lineform.py"):z.write(name,"source/"+name)
    for f in [Path("android")/k for k in ("build.ps1","README.md","AndroidManifest.xml")]+[f for d in ("res","src") for f in (Path("android")/d).rglob("*") if f.is_file()]:
        z.write(f,"source/"+f.as_posix())
    z.writestr("source/Build notes.txt","Run windows/build.ps1 in PowerShell 7 on Windows x64 to build the PC app. To recreate the portable HTML and project text, copy the signed Lineform.apk from the top of this archive into Lineform/dist. Run node package-lineform.cjs from this source folder. To rebuild the ZIP after those steps, copy the same APK to android/output/Lineform.apk and copy the Course companions folder here. Run python package-lineform.py. To change the Android build, see android/README.md. A new signing key cannot install over a version signed by the original key. Back up your progress first.")
with zipfile.ZipFile("Lineform-course-export.zip") as z:
    assert z.testzip() is None
    check_desktop(z,"Windows")
    assert len(z.namelist())==len(set(z.namelist()))
    assert set(f.as_posix() for f in materials)=={name for name in z.namelist() if name.startswith("Course companions/")}
    assert all("source/"+(root/name).as_posix() in z.namelist() for name in scripts)
    print(len(z.namelist()),"files checked, export bytes",Path("Lineform-course-export.zip").stat().st_size)
    print('APK SHA256',hashlib.sha256(z.read("Lineform.apk")).hexdigest())




