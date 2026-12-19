package studio.lineform.drawing.smoke;

import android.app.Activity;
import android.app.Application;
import android.app.Instrumentation;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.os.Binder;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.DisplayMetrics;
import android.util.Log;
import android.view.InputDevice;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebView;

import org.json.JSONArray;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.FutureTask;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;

/** Real packaged activity and WebView, kept offscreen. Nothing targets the system input queue. */
public final class Smoke extends Instrumentation {
    private static final String TARGET = "studio.lineform.drawing";
    private static final String HOME = "document.querySelector('.hero [data-act=resume]')";
    private static final String EMPTY = "!state.sessions.length&&!Object.keys(state.drafts).length";
    private static final String READY = "studio&&studio.id==='B01'&&studio.level===0&&$('pad')"
            + "&&document.querySelector('#demo svg')&&getComputedStyle($('pad')).touchAction==='none'";
    private static final String STROKE = "studio&&StudioTools.marks(studio.strokes).length===1&&studio.pointer==null"
            + "&&StudioTools.marks(studio.strokes)[0].pts.length>=2&&hasMarks()";
    private Activity activity;
    private WebView web;
    private String phase = "setup";
    private final StringBuilder log = new StringBuilder();
    private boolean isolated;

    @Override public void onCreate(Bundle args) {
        super.onCreate(args);
        // Dedicated WebView profile for automated checks. The production browser store is never accessed.
        WebView.setDataDirectorySuffix("LineformSmokeV2");
        start();
    }

    @Override public void onStart() {
        int code = Activity.RESULT_CANCELED;
        try {
            test();
            code = Activity.RESULT_OK;
        } catch (Throwable t) {
            log.append("FAIL at ").append(phase).append('\n').append(Log.getStackTraceString(t));
        } finally {
            try {
                if (isolated) restore();
                if (activity != null) main(() -> callActivityOnDestroy(activity));
            } catch (Throwable t) {
                code = Activity.RESULT_CANCELED;
                log.append("Cleanup failed: ").append(Log.getStackTraceString(t));
            }
        }
        Bundle result = new Bundle();
        result.putString("stream", "\n" + log + (code == Activity.RESULT_OK ? "PASS\n" : ""));
        finish(code, result);
    }

    private interface Task { void run() throws Exception; }
    private void main(Task action) throws Exception {
        FutureTask<Void> task = new FutureTask<>(() -> { action.run(); return null; });
        new android.os.Handler(android.os.Looper.getMainLooper()).post(task);
        task.get(12, TimeUnit.SECONDS);
    }

    private void create() throws Exception {
        Context target = getTargetContext();
        if (!TARGET.equals(target.getPackageName())) throw new AssertionError("Wrong target");
        String name = TARGET + ".MainActivity";
        Intent intent = new Intent().setClassName(TARGET, name);
        ActivityInfo info = target.getPackageManager().getActivityInfo(intent.getComponent(), 0);
        Class<?> type = target.getClassLoader().loadClass(name);
        // No task, display surface, system key events, application switch, or wake request.
        activity = newActivity(type, target, new Binder(), (Application) target.getApplicationContext(),
                intent, info, "Lineform", null, null, null);
        activity.setTheme(info.getThemeResource());
        callActivityOnCreate(activity, null);
        View root = activity.findViewById(android.R.id.content);
        DisplayMetrics display = target.getResources().getDisplayMetrics();
        int w = display.widthPixels, h = display.heightPixels;
        root.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY),
                View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY));
        root.layout(0, 0, w, h);
        web = findWeb(root);
        if (web == null) throw new AssertionError("Missing WebView");
        log.append("MainActivity onCreate, offscreen ").append(w).append('x').append(h).append('\n');
    }

    private static WebView findWeb(View v) {
        if (v instanceof WebView) return (WebView)v;
        if (v instanceof ViewGroup) {
            ViewGroup parent = (ViewGroup)v;
            for (int i=0; i<parent.getChildCount(); i++) {
                WebView found = findWeb(parent.getChildAt(i));
                if (found != null) return found;
            }
        }
        return null;
    }

    private String js(String expr) throws Exception {
        AtomicReference<String> value = new AtomicReference<>();
        CountDownLatch ready = new CountDownLatch(1);
        main(() -> web.evaluateJavascript("(()=>{try{return (" + expr
                + ")}catch(e){return 'error:'+e.name+':'+e.message}})()", s -> {
            value.set(s); ready.countDown();
        }));
        if (!ready.await(8, TimeUnit.SECONDS)) throw new AssertionError("WebView response timeout");
        return value.get();
    }

    private void check(String expr) throws Exception {
        String value = js("!!(" + expr + ")");
        if (!"true".equals(value)) throw new AssertionError(phase + " returned " + value);
    }

    private boolean until(String expr, long ms) throws Exception {
        long deadline = SystemClock.uptimeMillis() + ms;
        do {
            if ("true".equals(js("!!(" + expr + ")"))) return true;
            SystemClock.sleep(90);
        } while (SystemClock.uptimeMillis() < deadline);
        return false;
    }

    private void waitFor(String expr) throws Exception {
        if (!until(expr, 10000)) throw new AssertionError("Timed out: " + js(expr));
    }

    // Only read metadata when at most one record exists. Never export the contents.
    private void verifyStorage(boolean before) throws Exception {
        check("(()=>{window.__read='waiting';let t=db.transaction('book','readonly').objectStore('book');"
                + "let n=t.count();n.onsuccess=()=>{if(n.result>1){window.__read='busy';return}"
                + "let r=t.get(1);r.onsuccess=()=>{const m=r.result;"
                + "if(n.result&&(!m||m.count||m.sessions?.length||Object.keys(m.drafts||{}).length))"
                + "{window.__read='busy';return}let raw=JSON.stringify(m);"
                + (before ? "window.__before=raw;" : "")
                + "window.__read=raw===window.__before?'empty':'changed'}};return true})()");
        waitFor("window.__read!=='waiting'");
        check("window.__read==='empty'");
    }

    private void restore() throws Exception {
        check("(()=>{if(!window.__isolation)return false;const p=window.__isolation;"
                + "state=p.state;save=p.save;delete window.__isolation;"
                + "return " + EMPTY + "})()");
        isolated = false;
    }

    @SuppressWarnings("deprecation")
    private void test() throws Exception {
        main(this::create);
        phase = "offline assets";
        waitFor("document.readyState==='complete'&&" + HOME);
        check("location.origin==='https://appassets.androidplatform.net'&&window.InkAndroid"
                + "&&document.querySelector('.heroArt').naturalWidth>0&&rows.length===60"
                + "&&app.querySelectorAll('.cards .card').length===6");
        log.append("Packaged assets loaded, 6 sections and 60 lessons/workouts\n");
        phase = "preflight (refuse drafts or progress)";
        check("!unsafe&&db&&!studio&&!dlg.open&&" + EMPTY);
        verifyStorage(true);
        log.append("Isolated test profile empty\n");
        // Clone the empty session and stub persistence before any gesture. The real DB
        // receives no write requests, even if the process dies halfway through.
        check("(()=>{window.__isolation={state,save};state=JSON.parse(JSON.stringify(state));"
                + "save=()=>{};return state!==window.__isolation.state&&save!==window.__isolation.save})()");
        isolated = true;
        phase = "open lesson";
        js(HOME + ".click()");
        check(READY);
        log.append("B01 guided lesson, diagram and ink canvas loaded\n");
        phase = "pen input";
        js("(()=>{window.__pen=[];$('pad').addEventListener('pointerdown',e=>"
                + "window.__pen.push([e.isTrusted,e.pointerType,e.pressure]));return true})()");
        JSONArray rect = new JSONArray(js("(()=>{const r=$('pad').getBoundingClientRect();"
                + "return [r.left/innerWidth,r.top/innerHeight,r.width/innerWidth,r.height/innerHeight]})()"));
        if (!(rect.getDouble(2)>0 && rect.getDouble(3)>0)) throw new AssertionError("Empty canvas");
        try {
            long start = SystemClock.uptimeMillis();
            for (int i=0; i<=10; i++) {
                final int step = i;
                main(() -> stylus(rect, start, step));
                SystemClock.sleep(19);
            }
        } catch (Exception e) { log.append("Detached input unavailable: ").append(e).append('\n'); }
        if (until(STROKE, 1600)) {
            log.append("WebView.dispatchTouchEvent stroke, event ").append(js("window.__pen")).append('\n');
        } else {
            check("studio.strokes.length===0&&studio.pointer==null");
            // Unattached Chromium surfaces can drop compositor events. Dispatch DOM
            // PointerEvents locally in that case. There is no OS pointer to capture.
            log.append("Native offscreen dispatch unavailable, testing DOM PointerEvents\n");
            check("(()=>{const p=$('pad'),r=p.getBoundingClientRect();$('viewport').setPointerCapture=()=>{};"
                    + "try{for(let i=0;i<=10;i++){let type=!i?'pointerdown':i===10?'pointerup':'pointermove';"
                    + "p.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,pointerId:7,"
                    + "pointerType:'pen',isPrimary:true,button:0,buttons:i===10?0:1,pressure:.2+.06*i,"
                    + "clientX:r.left+r.width*(.2+.05*i),clientY:r.top+r.height*.5}))}}"
                    + "finally{delete $('viewport').setPointerCapture}return true})()");
            check(STROKE);
        }
        log.append("Visible ink, [points, min pressure, max pressure] ")
                .append(js("(()=>{let a=StudioTools.marks(studio.strokes)[0].pts.map(p=>p[2]);return [a.length,Math.min(...a),Math.max(...a)]})()"))
                .append('\n');
        phase = "undo";
        js("app.querySelector('[data-act=undo]').click()");
        check("!studio.strokes.length&&studio.redo.length===1&&!hasMarks()&&" + EMPTY);
        log.append("Undo removed stroke and draft\n");
        phase = "Back from dialog";
        js("app.querySelector('[data-act=criteria]').click()");
        check("dlg.open");
        main(() -> activity.onBackPressed());
        waitFor("!dlg.open&&studio?.id==='B01'");
        phase = "Back from lesson";
        main(() -> activity.onBackPressed());
        waitFor("!studio&&" + HOME);
        log.append("Activity Back closed dialog, then returned to course\n");
        phase = "unrestricted course switching";
        check("(()=>{route('section:6');route('start:W6');if(studio?.id!=='W6')return false;"
              +"route('tasks');route('task:2');if(studio?.level!==2)return false;"
              +"route('go:path');route('course:intermediate');route('section:4');route('start:I30');"
              +"return rows.length===46&&studio.id==='I30'&&document.querySelector('#demo svg')})()");
        phase = "assessment";
        check("(()=>{route('go:path');route('go:test');if(app.querySelectorAll('.testrow').length!==4)return false;"
              +"route('questions:10');for(let i=0;i<questions(10).length;i++)route('answer:10-'+i+'-0');"
              +"route('grade:10');if(!sectionStatus(10).conceptOK)return false;"
              +"route('start:T10');if(studio.id!=='T10')return false;route('go:test');route('course:beginner');route('questions:1');"
              +"for(let i=0;i<8;i++)route('answer:1-'+i+'-'+(i?0:1));route('grade:1');"
              +"if(sectionStatus(1).correct!==7||document.querySelectorAll('.result').length!==8)return false;"
              +"route('start:T6');return studio?.id==='T6'&&!!$('pad')})()");
        log.append("Jump to W6, change pass, I30 demonstration, 7/8 quiz graded, T6 practical page opened\n");
        phase = "visual diagnosis and graduation";
        check("(()=>{route('go:test');route('questions:51');if(!app.querySelector('.visualTest'))return false;"
              +"route('start:T11');if(studio.id!=='T11')return false;route('go:path');route('compass');"
              +"return dlg.open&&blockOrder.length===80&&valid(state)})()");
        js("route('close')");
        phase = "final progress";
        check(EMPTY);
        phase = "beginner and intermediate subject checks";
        checkStudy("act('go:test');"
                + "for(const level of [0,1]){"
                + " act('topicquiz:'+level);"
                + " for(let i=0;i<19;i++){"
                + "  const key=level+'_'+i,code=lib.topics[i].code,q=TOPIC_TEST[code][level];"
                + "  ensure(dlg.open&&dlg.textContent.includes(q.q)&&dlg.querySelectorAll('.subAnswers .answer:enabled').length===3,'subject question '+key);"
                + "  const pick=i<level+1?1:0;"
                + "  act('subpick:'+key+'_'+pick);"
                + "  ensure(dlg.textContent.includes(q.why)&&dlg.querySelectorAll('.subAnswers .answer:disabled').length===3,'subject feedback '+key);"
                + "  ensure(dlg.querySelectorAll('.subAnswers .correct').length===1&&dlg.querySelectorAll('.subAnswers .wrong').length===pick,'subject marking '+key);"
                + "  act('subq:'+level+'_'+(i+1));"
                + " }"
                + " ensure(topicStats(level).answered===19&&topicStats(level).right===18-level&&dlg.querySelectorAll('.lesson').length===19,'subject results '+level);"
                + " act('close');"
                + "}"
                + "ensure(topicStats(0).right===18&&sectionStatus(1).correct===7&&valid(state),'separate quiz scores');");
        log.append("Both 19-subject checks graded independently, including review feedback\n");
        phase = "teaching notes, research and library search";
        checkStudy("for(const [track,n,id] of [['beginner',1,'B01'],['intermediate',4,'I30']]){"
                + " act('go:path');act('course:'+track);act('section:'+n);act('start:'+id);"
                + " act('read:l'+id);"
                + " const d=depth[id];"
                + " ensure(dlg.open&&[d.explain,d.example,d.drill,d.check].every(t=>dlg.textContent.includes(t)),'worked example '+id);"
                + " act('read:g'+d.pages[0]);"
                + " ensure(dlg.querySelector('.readBody')&&dlg.textContent.includes(lessonGuides.get(d.pages[0]).title),'teaching guide '+id);"
                + " act('readback');"
                + " ensure(dlg.textContent.includes(d.example),'return to example '+id);"
                + " act('close');"
                + "}"
                + "act('go:path');act('go:library');"
                + "ensure(app.querySelectorAll('.topicCard').length===19&&skills.size===320,'library subjects');"
                + "act('shelf:notes');"
                + "const paper=researchNotes.get(depth.I30.refs[0]);"
                + "act('read:r'+paper.id);"
                + "ensure(dlg.open&&dlg.textContent.includes(paper.title)&&dlg.textContent.includes(paper.apply.slice(0,32))&&dlg.querySelector('.citation'),'research with sources');"
                + "act('close');"
                + "const search=$('studySearch');"
                + "search.value='H03';search.dispatchEvent(new Event('input',{bubbles:true}));"
                + "act('read:sH03');"
                + "ensure(dlg.textContent.includes(skills.get('H03').practice),'skill search');"
                + "ensure(dlg.querySelector('.promptPic img')&&dlg.textContent.includes(PROMPT_PICTURES.sH03.hint),'exact example');"
                + "act('read:vsH03_0');ensure(dlg.querySelector('.fullPrompt'),'large example');act('readback');"
                + "act('lab:sH03_0');"
                + "ensure(studio?.id==='sH03'&&$('pad')&&app.querySelector('.sourceFigure img'),'skill practice');");
        log.append("B01 and I30 worked examples, guides, research sources and H03 skill loaded\n");
        phase = "picture references and tracing";
        waitFor("app.querySelector('.promptPic img').naturalWidth>0");
        checkStudy("act('trace');ensure(studio.tracing&&!hasMarks(),'guide alone is not ink');");
        waitFor("$('traceLayer').naturalWidth>0");
        checkStudy("act('hidepic');ensure($('traceLayer').hidden&&app.querySelector('.picMain').hidden,'hide reference');act('hidepic');act('trace');");
        log.append("Exact drawing example decoded. Enlarging, returning, tracing and hiding passed\n");
        phase = "library colour drawing and self-review";
        checkStudy("act('palette');act('swatch:ab3522');"
                + "const canvas=$('pad'),box=canvas.getBoundingClientRect(),countBefore=state.sessions.length;"
                + "ensure(box.width>0&&box.height>0,'study canvas size');"
                + "$('viewport').setPointerCapture=()=>{};"
                + "try{"
                + " ['pointerdown','pointermove','pointerup'].forEach((type,i)=>canvas.dispatchEvent(new PointerEvent(type,{"
                + "  bubbles:true,pointerType:'pen',pointerId:12,isPrimary:true,button:0,buttons:i===2?0:1,pressure:.3+i*.2,"
                + "  clientX:box.left+box.width*(.2+i*.28),clientY:box.top+box.height*.45"
                + " })));"
                + "}finally{delete $('viewport').setPointerCapture}"
                + "ensure(hasMarks()&&StudioTools.marks(studio.strokes).length===1&&StudioTools.marks(studio.strokes)[0].col==='#ab3522','colour stroke');"
                + "act('review');"
                + "ensure(dlg.open&&$('preview')&&dlg.querySelectorAll('.evidence').length===1,'study criteria');"
                + "ensure($('withHelp').checked,'tracing counted as help');"
                + "$('predict').value='Check the middle red';"
                + "dlg.querySelector('summary').click();dlg.querySelector('.evidence').click();"
                + "$('revision').value='Reduce the value jump';"
                + "if($('withHelp').checked)$('withHelp').click();"
                + "act('saveStudy');"
                + "const savedStudy=state.sessions[countBefore];"
                + "ensure(state.sessions.length===countBefore+1&&savedStudy.id==='sH03'&&studyStatus('sH03')==='Practised'&&savedStudy.study.help,'assisted study retains its help flag');"
                + "ensure(savedStudy.study.results[0]&&savedStudy.study.note==='Reduce the value jump'&&savedStudy.study.prediction==='Check the middle red'&&valid(state),'study review data');"
                + "act('view:'+countBefore);"
                + "ensure(dlg.open&&$('saved')&&dlg.textContent.includes(savedStudy.study.note)&&dlg.textContent.includes(savedStudy.study.prediction),'saved study review');"
                + "act('close');");
        log.append("Coloured pen stroke saved with prediction, evidence and revision in isolated memory\n");
        phase = "exercise progression after help";
        checkStudy("launch('B02',1);"
                + "act('model');"
                + "studio.strokes=[{tool:'ink',size:8,pts:[[100,200,.5],[500,430,.6],[920,600,.7]]},{tool:'ink',size:6,pts:[[220,100,.4],[700,520,.7]]}];"
                + "redraw();persistDrawing();act('review');"
                + "dlg.querySelectorAll('.verify').forEach(c=>c.click());act('pass');"
                + "ensure(!hasPass('B02',1)&&state.cursor.beginner.level===2,'assisted credit');"
                + "ensure(dlg.querySelector('.advance').dataset.act==='take:B02_2','next exercise after help');"
                + "act('take:B02_2');"
                + "ensure(studio.id==='B02'&&studio.level===2,'challenge navigation');"
                + "ensure(nextPosition(keyOf('B02'),2).id==='B03'&&nextStudy(keyOf('w1'),0).id==='w2','forward progress');"
                + "ensure(valid(state),'progress backup');");
        log.append("Supported practice advances without an independent pass\n");
        phase = "all lesson reference types";
        for(String id:new String[]{"sU01","sL04","dB01","dI30","z1","pR"}){
            js("route('lab:"+id+"_0')");
            waitFor("app.querySelector('.promptPic img')?.naturalWidth>0 && $('pad').getBoundingClientRect().width>0");
        }
        log.append("Decoded first drawing, ladder, both course applications and both project types\n");
        restore();
        verifyStorage(false);
        log.append("Isolated test profile unchanged\n");
    }

    private void checkStudy(String script) throws Exception {
        check("(()=>{"
                + "const ensure=(v,t)=>{if(!v)throw Error(t)};"
                + "const act=key=>{"
                + " const b=Array.from((dlg.open?dlg:app).querySelectorAll('[data-act]')).find(el=>el.dataset.act===key);"
                + " if(!b||b.disabled)throw Error('Unavailable action '+key);"
                + " b.click();"
                + "};"
                + script + "return true})()");
    }

    private void stylus(JSONArray r, long start, int i) throws Exception {
        MotionEvent.PointerProperties pen = new MotionEvent.PointerProperties();
        pen.id = 0;
        pen.toolType = MotionEvent.TOOL_TYPE_STYLUS;
        MotionEvent.PointerCoords p = new MotionEvent.PointerCoords();
        p.x = (float)((r.getDouble(0)+r.getDouble(2)*(.2+.05*i))*web.getWidth());
        p.y = (float)((r.getDouble(1)+r.getDouble(3)*.5)*web.getHeight());
        p.pressure = i==10 ? 0 : .2f+.06f*i;
        p.size = .01f;
        int action = i==0 ? MotionEvent.ACTION_DOWN : i==10 ? MotionEvent.ACTION_UP : MotionEvent.ACTION_MOVE;
        MotionEvent e = MotionEvent.obtain(start, SystemClock.uptimeMillis(), action, 1,
                new MotionEvent.PointerProperties[]{pen}, new MotionEvent.PointerCoords[]{p},
                0, 0, 1f, 1f, 0, 0, InputDevice.SOURCE_STYLUS, 0);
        try { web.dispatchTouchEvent(e); } finally { e.recycle(); }
    }
}





