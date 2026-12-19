using System;
using System.IO;
using System.Threading;
using System.Threading.Tasks;
using System.Drawing;
using System.Windows.Forms;
using System.Runtime.InteropServices;
using System.Diagnostics;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: System.Reflection.AssemblyTitle("Lineform")]
[assembly: System.Reflection.AssemblyProduct("Lineform")]
[assembly: System.Reflection.AssemblyVersion("2.0.1.0")]

sealed class Lineform : Form {
    const string Host = "lineform.invalid";
    const string StartPage = "https://lineform.invalid/index.html";
    const string Title = "Lineform — Drawing Fundamentals";
    readonly WebView2 view = new WebView2();
    readonly string root = AppDomain.CurrentDomain.BaseDirectory;
    readonly string storage;
    readonly bool check;
    int deniedRequests;

    [STAThread]
    static int Main(string[] args) {
        bool check = args.Length == 1 && args[0] == "--self-test";
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        bool first;
        using (var mutex = new Mutex(true, check ? @"Local\Lineform.PCTest" : @"Local\Lineform.Drawing", out first)) {
            if (!first) {
                if (!check) {
                    var w = FindWindow(null,Title);
                    if (w != IntPtr.Zero) { if (IsIconic(w)) ShowWindow(w,9); SetForegroundWindow(w); }
                }
                return 0;
            }
            Application.Run(new Lineform(check));
        }
        return Environment.ExitCode;
    }
    [DllImport("user32.dll",CharSet=CharSet.Unicode)] static extern IntPtr FindWindow(string c,string t);
    [DllImport("user32.dll")] static extern bool IsIconic(IntPtr w);
    [DllImport("user32.dll")] static extern bool ShowWindow(IntPtr w,int n);
    [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr w);

    Lineform(bool test) {
        check = test;
        storage = check ? Path.Combine(Path.GetTempPath(),"LineformTest",Guid.NewGuid().ToString("N")) :
            Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"Lineform","Data");
        Text = check ? "Lineform local verification" : Title;
        Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        StartPosition = FormStartPosition.CenterScreen;
        Size = new Size(1350,930);
        MinimumSize = new Size(720,540);
        if (!check) WindowState = FormWindowState.Maximized;
        else { Opacity = 0; ShowInTaskbar = false; }
        BackColor = Color.FromArgb(250,249,246);
        view.Dock = DockStyle.Fill;
        view.DefaultBackgroundColor = BackColor;
        Controls.Add(view);
        Shown += Initialize;
    }
    void Fail(string message) {
        if (check) File.WriteAllText(Path.Combine(root,"check.txt"),"FAIL\n"+message);
        else MessageBox.Show(this,message,"Lineform",MessageBoxButtons.OK,MessageBoxIcon.Warning);
        Environment.ExitCode=1;
        Close();
    }
    async void Initialize(object sender,EventArgs args) {
        try {
            var course = Path.Combine(root,"Course");
            if (!File.Exists(Path.Combine(course,"index.html"))) throw new IOException("The Course folder must be beside Lineform.exe.");
            var options = new CoreWebView2EnvironmentOptions();
            options.AllowSingleSignOnUsingOSPrimaryAccount = false;
            var env = await CoreWebView2Environment.CreateAsync(null,storage,options);
            await view.EnsureCoreWebView2Async(env);
            var core = view.CoreWebView2;
            core.Settings.AreDefaultContextMenusEnabled=false;
            core.Settings.IsStatusBarEnabled=false;
            core.Settings.IsPasswordAutosaveEnabled=false;
            core.Settings.IsGeneralAutofillEnabled=false;
            core.Settings.IsSwipeNavigationEnabled=false;
            core.Settings.IsWebMessageEnabled=false;
            core.Settings.AreHostObjectsAllowed=false;
            core.SetVirtualHostNameToFolderMapping(Host,course,CoreWebView2HostResourceAccessKind.Deny);
            core.NavigationStarting += (s,e) => { if (e.Uri != StartPage) e.Cancel=true; };
            core.NewWindowRequested += (s,e) => { e.Handled=true; };
            core.PermissionRequested += (s,e) => { e.State=CoreWebView2PermissionState.Deny; };
            core.AddWebResourceRequestedFilter("*",CoreWebView2WebResourceContext.All);
            core.WebResourceRequested += (s,e) => {
                Uri uri;
                if (!Uri.TryCreate(e.Request.Uri,UriKind.Absolute,out uri) ||
                    !(uri.Scheme=="data" || uri.Scheme=="blob" ||
                    (uri.Scheme=="https" && uri.Host==Host && uri.IsDefaultPort))) {
                    deniedRequests++;
                    e.Response = env.CreateWebResourceResponse(null,403,"Offline","Content-Type: text/plain");
                }
            };
            core.DownloadStarting += SaveFile;
            core.NavigationCompleted += async (s,e) => {
                if (!e.IsSuccess) { Fail("The local course could not load. "+e.WebErrorStatus);return; }
                if (check) await Verify(core);
            };
            core.Navigate(StartPage);
            view.Focus();
        } catch (Exception ex) { Fail(ex.Message); }
    }
    async void SaveFile(object sender,CoreWebView2DownloadStartingEventArgs args) {
        var deferral = args.GetDeferral();
        try {
            args.Handled=true;
            await Task.Yield();
            string name=Path.GetFileName(args.ResultFilePath);
            string ext=Path.GetExtension(name).ToLowerInvariant();
            if (ext!=".json" && ext!=".png"){args.Cancel=true;return;}
            using(var box=new SaveFileDialog()) {
                box.Title=ext==".png"?"Save your drawing":"Back up Lineform";
                box.DefaultExt=ext.Substring(1);
                box.FileName=name;
                box.Filter=ext==".png"?"PNG image|*.png":"Lineform backup|*.json";
                box.InitialDirectory=Environment.GetFolderPath(ext==".png"?Environment.SpecialFolder.MyPictures:Environment.SpecialFolder.MyDocuments);
                box.RestoreDirectory=true;
                if (box.ShowDialog(this)==DialogResult.OK) args.ResultFilePath=box.FileName;
                else args.Cancel=true;
            }
        } catch(Exception ex){args.Cancel=true;MessageBox.Show(this,ex.Message,"Lineform");}
        finally {deferral.Complete();}
    }
    int phase;
    async Task Verify(CoreWebView2 core) {
        try {
            string status="";
            for(int i=0;i<95;i++) {
                status=await core.ExecuteScriptAsync("Boolean(document.querySelector('.heroArt')?.naturalWidth && document.fonts.status==='loaded' && document.querySelectorAll('.cards .card').length===6 && !unsafe && db && rows.length===60)");
                if(status=="true")break;
                await Task.Delay(100);
            }
            if (status!="true")throw new Exception("Course did not render, storage or assets missing.");
            if(phase==0){
                string pen=await core.ExecuteScriptAsync(@"(()=>{
                    document.querySelector('[data-act=resume]').click();
                    const pad=document.getElementById('pad'), r=pad.getBoundingClientRect();
                    const point=(type,x,p)=>pad.dispatchEvent(new PointerEvent(type,{pointerType:'pen',pointerId:7,button:0,buttons:1,pressure:p,clientX:r.left+r.width*x/1600,clientY:r.top+r.height*168/1000,bubbles:true}));
                    $('viewport').setPointerCapture=()=>{};
                    point('pointerdown',255,.2);point('pointermove',630,.54);point('pointerup',1000,.54);
                    return hasMarks() && StudioTools.marks(studio.strokes).length===1 && studio.id==='B01' && document.querySelectorAll('#demo svg').length>=1
                })()");
                if(pen!="true")throw new Exception("Drawing input failed. "+pen);
                await Task.Delay(200);
                phase=1;core.Reload();return;
            }
            string restored=await core.ExecuteScriptAsync(@"(()=>{
                document.querySelector('[data-act=resume]').click();
                const ok=hasMarks() && StudioTools.marks(studio.strokes).length===1;
                document.querySelector('[data-act=undo]').click();
                return ok && !hasMarks() && studio.strokes.length===0 && !state.sessions.length;
            })()");
            if(restored!="true")throw new Exception("Persistence or undo check failed.");
            string result=await core.ExecuteScriptAsync(@"(()=>{
               try {
                const go=a=>{const b=Array.from(document.querySelectorAll('[data-act]')).find(el=>el.dataset.act===a);if(!b||b.disabled)throw Error('Missing action '+a);b.click()};
                const ensure=(v,t)=>{if(!v)throw Error(t)};
                go('go:path');go('section:6');go('start:W6');
                ensure(studio.id==='W6'&&document.querySelector('#demo svg'),'beginner jump');
                go('tasks');go('task:2');ensure(studio.level===2,'challenge');
                go('go:path');go('course:intermediate');ensure(rows.length===46,'intermediate count');
                go('section:4');go('start:I30');ensure(studio.step===0&&app.querySelector('.beginSteps'),'finished picture by default');
                go('next');go('next');go('next');ensure(studio.id==='I30'&&studio.step===3&&document.querySelector('#demo svg'),'I30 plate');
                go('go:path');go('go:test');
                ensure(app.querySelectorAll('.testrow').length===4,'intermediate test');
                go('questions:10');
                for(let i=0;i<questions(10).length;i++){go('answer:10-'+i+'-0');if(i+1<questions(10).length)go('question:10-'+(i+1))}
                go('grade:10');
                ensure(sectionStatus(10).conceptOK&&app.querySelectorAll('details.result').length===questions(10).length,'advanced grade');
                go('start:T10');
                ensure(studio.id==='T10'&&document.querySelector('.brief').innerText.includes(testUnit(10)),'intermediate drawing');
                go('go:test');go('course:beginner');go('questions:1');
                const seen=[];
                for(let i=0;i<8;i++){
                 const b=document.querySelectorAll('.answer');ensure(b.length===3,'answer buttons');
                 seen.push(b[0].innerText);go('answer:1-'+i+'-'+(i?0:1));
                 if(i<7)go('question:1-'+(i+1))
                }
                go('grade:1');ensure(sectionStatus(1).correct===7&&document.querySelectorAll('details.result').length===8,'quiz grade');
                go('start:T1');
                const pad=document.getElementById('pad'),r=pad.getBoundingClientRect();
                $('viewport').setPointerCapture=()=>{};
                ['pointerdown','pointermove','pointerup'].forEach((type,i)=>pad.dispatchEvent(new PointerEvent(type,{pointerType:'pen',pointerId:9,button:0,buttons:1,pressure:.6,clientX:r.left+r.width*(.1+i*.35),clientY:r.top+r.height*(.45+(i===1?.15:0)),bubbles:true})));
                go('review');const checks=dlg.querySelectorAll('.practicalCheck');ensure(checks.length===4,'criteria');
                checks[0].click();checks[1].click();checks[2].click();go('gradeDrawing');
                ensure(scoreDraw(lastPractical(1))===3&&document.querySelector('#reviewImage'),'practical score');
                go('go:test');ensure(document.querySelector('.scoreband')&&valid(state),'valid test data');
                go('go:book');ensure(document.querySelector('[data-thumb]'),'saved drawing');
                const act=key=>{
                 const b=Array.from((dlg.open?dlg:app).querySelectorAll('[data-act]')).find(el=>el.dataset.act===key);
                 if(!b||b.disabled)throw Error('Unavailable action '+key);
                 b.click();
                };
                act('go:test');
                for(const level of [0,1]){
                 act('topicquiz:'+level);
                 for(let i=0;i<19;i++){
                  const key=level+'_'+i,code=lib.topics[i].code,q=TOPIC_TEST[code][level];
                  ensure(dlg.open&&dlg.textContent.includes(q.q)&&dlg.querySelectorAll('.subAnswers .answer:enabled').length===3,'subject question '+key);
                  const pick=i<level+1?1:0;
                  act('subpick:'+key+'_'+pick);
                  ensure(dlg.textContent.includes(q.why)&&dlg.querySelectorAll('.subAnswers .answer:disabled').length===3,'subject feedback '+key);
                  ensure(dlg.querySelectorAll('.subAnswers .correct').length===1&&dlg.querySelectorAll('.subAnswers .wrong').length===pick,'subject marking '+key);
                  act('subq:'+level+'_'+(i+1));
                 }
                 ensure(topicStats(level).answered===19&&topicStats(level).right===18-level&&dlg.querySelectorAll('.lesson').length===19,'subject results '+level);
                 act('close');
                }
                ensure(topicStats(0).right===18&&sectionStatus(1).correct===7&&valid(state),'separate quiz scores');
                for(const [track,n,id] of [['beginner',1,'B01'],['intermediate',4,'I30']]){
                 act('go:path');act('course:'+track);act('section:'+n);act('start:'+id);
                 act('read:l'+id);
                 const d=depth[id];
                 ensure(dlg.open&&[d.explain,d.example,d.drill,d.check].every(t=>dlg.textContent.includes(t)),'worked example '+id);
                 act('read:g'+d.pages[0]);
                 ensure(dlg.querySelector('.readBody')&&dlg.textContent.includes(lessonGuides.get(d.pages[0]).title),'teaching guide '+id);
                 act('readback');
                 ensure(dlg.textContent.includes(d.example),'return to example '+id);
                 act('close');
                }
                act('go:path');act('go:library');
                ensure(app.querySelectorAll('.topicCard').length===19&&skills.size===320,'library subjects');
                act('shelf:notes');
                const paper=researchNotes.get(depth.I30.refs[0]);
                act('read:r'+paper.id);
                ensure(dlg.open&&dlg.textContent.includes(paper.title)&&dlg.textContent.includes(paper.apply.slice(0,32))&&dlg.querySelector('.citation'),'research with sources');
                act('close');
                const search=$('studySearch');
                search.value='H03';search.dispatchEvent(new Event('input',{bubbles:true}));
                act('read:sH03');
                ensure(dlg.textContent.includes(skills.get('H03').practice),'skill search');
                ensure(dlg.querySelector('.promptPic img')&&dlg.textContent.includes(PROMPT_PICTURES.sH03.hint),'exact skill example');
                act('read:vsH03_0');ensure(dlg.querySelector('.fullPrompt'),'expand picture');act('readback');
                act('lab:sH03_0');
                ensure(studio?.id==='sH03'&&$('pad')&&app.querySelector('.sourceFigure img'),'skill practice');
                act('trace');ensure($('traceLayer')&&!$('traceLayer').hidden&&!hasMarks(),'tracing ignores strokes');
                act('hidepic');ensure($('traceLayer').hidden&&app.querySelector('.picMain').hidden,'hide tracing');
                act('hidepic');act('trace');
                act('palette');act('swatch:ab3522');
                const canvas=$('pad'),box=canvas.getBoundingClientRect(),countBefore=state.sessions.length;
                ensure(box.width>0&&box.height>0,'study canvas size');
                $('viewport').setPointerCapture=()=>{};
                try{
                 ['pointerdown','pointermove','pointerup'].forEach((type,i)=>canvas.dispatchEvent(new PointerEvent(type,{
                  bubbles:true,pointerType:'pen',pointerId:12,isPrimary:true,button:0,buttons:i===2?0:1,pressure:.3+i*.2,
                  clientX:box.left+box.width*(.2+i*.28),clientY:box.top+box.height*.45
                 })));
                }finally{delete $('viewport').setPointerCapture}
                ensure(hasMarks()&&StudioTools.marks(studio.strokes).length===1&&StudioTools.marks(studio.strokes)[0].col==='#ab3522','colour stroke');
                act('review');
                ensure(dlg.open&&$('preview')&&dlg.querySelectorAll('.evidence').length===1,'study criteria');
                ensure($('withHelp').checked,'trace counts as help');
                $('predict').value='Check the middle red';
                dlg.querySelector('summary').click();dlg.querySelector('.evidence').click();
                $('revision').value='Reduce the value jump';
                if($('withHelp').checked)$('withHelp').click();
                act('saveStudy');
                const savedStudy=state.sessions[countBefore];
                ensure(state.sessions.length===countBefore+1&&savedStudy.id==='sH03'&&studyStatus('sH03')==='Practised'&&savedStudy.study.help,'preserved tracing evidence');
                ensure(savedStudy.study.results[0]&&savedStudy.study.note==='Reduce the value jump'&&savedStudy.study.prediction==='Check the middle red'&&valid(state),'study review data');
                act('view:'+countBefore);
                ensure(dlg.open&&$('saved')&&dlg.textContent.includes(savedStudy.study.note)&&dlg.textContent.includes(savedStudy.study.prediction),'saved study review');
                act('close');
                act('go:path');act('course:intermediate');act('section:4');act('read:mJ5');
                ensure(dlg.textContent.includes(routesByCourse.intermediate[3][1]),'section plan');
                act('lab:pR_1');ensure(studio.level===1&&studio.id==='pR','project variation');
                act('tool:guide');
                const blank=$('pad'),rect=blank.getBoundingClientRect();$('viewport').setPointerCapture=()=>{};
                for(let [type,i] of [['pointerdown',.2],['pointerup',.8]])blank.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerType:'pen',pointerId:48,button:0,buttons:1,pressure:.85,clientX:rect.x+rect.width*i,clientY:rect.y+rect.height/3}));
                ensure(hasMarks(),'guides mark');
                act('hideguides');ensure(!hasMarks()&&$('guides').hidden,'hide guides');
                act('hideguides');ensure(hasMarks(),'show guides');
                act('palette');act('grey');ensure(studio.grey,'greyscale');
                ensure(valid(state),'valid backup with all features');
                route('go:path');route('compass');ensure(dlg.open&&blockOrder.length===80,'skill path');
                route('lane:9');route('close');route('go:test');route('questions:52');
                ensure(app.querySelector('.visualTest'),'visual test');
                route('start:T50');ensure(studio.id==='T50','graduation drawing');
                launch('B02',1);
                act('model');
                studio.strokes=[{tool:'ink',size:8,pts:[[100,200,.5],[500,430,.6],[920,600,.7]]},{tool:'ink',size:6,pts:[[220,100,.4],[700,520,.7]]}];
                redraw();persistDrawing();act('review');
                dlg.querySelectorAll('.verify').forEach(c=>c.click());act('pass');
                ensure(!hasPass('B02',1)&&state.cursor.beginner.level===2,'assisted credit');
                ensure(dlg.querySelector('.advance').dataset.act==='take:B02_2','next exercise after help');
                act('take:B02_2');
                ensure(studio.id==='B02'&&studio.level===2,'challenge navigation');
                ensure(nextPosition(keyOf('B02'),2).id==='B03'&&nextStudy(keyOf('w1'),0).id==='w2','forward progress');
                ensure(valid(state),'progress backup');
                return 'OK'
               }catch(error){return 'error '+error.message+' '+error.stack}
            })()");
            if(result!="\"OK\"")throw new Exception(result);
            string[] scenes={"route('go:library');route('read:sL04')","route('lab:sU01_0');route('trace')","route('start:B01')","route('read:lB01')","route('lab:dB01_0')"};
            string captures=Environment.GetEnvironmentVariable("LINEFORM_CHECK_IMAGES");
            for(int i=0;i<scenes.Length;i++){
                await core.ExecuteScriptAsync(scenes[i]);
                string ok="";
                for(int j=0;j<24;j++){
                    await Task.Delay(125);
                    ok=await core.ExecuteScriptAsync(@"(()=>{
                        const bad=Array.from((dlg.open?dlg:app).querySelectorAll('img')).filter(x=>!(x.closest('#referencePane[hidden]')&&!x.hasAttribute('src'))&&(!x.complete||!x.naturalWidth));
                        if(bad.length)return bad.map(x=>[x.id,x.className,x.alt,x.complete,x.src.slice(0,58)]);
                        return !studio||$('pad').getBoundingClientRect().width>0;
                    })()");
                    if(ok=="true")break;
                }
                if(ok!="true")throw new Exception("Image decode or canvas failed at "+i+" "+ok);
                if(!String.IsNullOrEmpty(captures)&&Directory.Exists(captures))using(var file=File.Create(Path.Combine(captures,"exercise-"+i+".png")))await core.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,file);
            }
            File.WriteAllText(Path.Combine(root,"check.txt"),"PASS. Finished example, frames, inline previews, enlarge and back, trace, hide, saved ink, W6, I30, quizzes, practical, sketchbook, plans, colour and greyscale, IndexedDB on reload, simulated pen, undo, next exercise after help, next lesson and sheet. External requests blocked: "+deniedRequests);
            Close();
        } catch (Exception ex){Fail(ex.ToString());}
    }
}



