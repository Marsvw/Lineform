"""From the course folder, run python tests/progression.py [Lineform.html]. Uses an isolated Edge profile."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

target = Path(sys.argv[1] if len(sys.argv)>1 else 'Lineform/dist/index.html').resolve().as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='msedge',headless=True)
    ctx=browser.new_context(viewport={'width':1280,'height':800})
    errors=[]
    def open_page():
        t=ctx.new_page()
        t.set_default_timeout(5000)
        t.on('pageerror',lambda err:errors.append(str(err)[:140]))
        t.goto(target)
        t.wait_for_selector('.hero')
        return t
    Path('tmp').mkdir(exist_ok=True)
    page=open_page()
    def run(js,t=page):return t.evaluate('()=>{'+js+'}')
    def click(key):
        base='dialog' if run("return dlg.open") else '#app'
        page.locator(base+' [data-act="'+key+'"]').first.click()
    def advance(expected):
        btn=page.locator('dialog .advance').first
        assert btn.get_attribute('data-act')=='take:'+expected,(btn.inner_text(),expected)
        btn.click()
        assert run("return studio.id+'_'+studio.level")==expected
    def flush(t=page):
        t.evaluate('async()=>await readBook()')
    def reload():
        flush()
        page.reload()
        page.wait_for_selector('.hero')
    ink="""studio.strokes=studio.id==='B01'?pairs[studio.level].map(([x,y,X,Y],i)=>({tool:'ink',size:8,pts:(studio.level===1&&i<2?[[X,Y,.8],[x,y,.8]]:[[x,y,.8],[X,Y,.8]])})):[{tool:'ink',size:8,pts:[[200,200,.8],[800,380,.7],[300,710,.7]]},{tool:'ink',size:8,pts:[[350,230,.8],[380,400,.5]]}];redraw();persistDrawing();"""
    def review(helped=False):
        if helped:click('model')
        run(ink)
        click('review')
        for c in page.locator('dialog .verify,dialog .evidence').all():c.click()
    def finish(helped=False):
        review(helped)
        click('saveStudy' if run('return studio.study') else 'pass')
    def at(key):assert run("return studio.id+'_'+studio.level")==key,key
    # Exhaustively check order, including workouts, earlier additions and all study categories.
    counts=run("""
    let lessons=0,studies=0;
    const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
    for(const [courseName,c] of Object.entries(courses)){
      setCourse(courseName);
      for(const [idx,x] of c.list.entries()){
        const after=c.list.slice(idx+1).find(y=>!y.extra);
        for(let k=0;k<3;k++){
          const p=nextPosition(x,k);
          assert(k<2?p.id===x.id&&p.level===k+1:(after?p?.id===after.id&&p.level===0:!p),x.id+' order');
          assert(!lessonChoices(x,p).includes('take:'+x.id+'_'+k+'"'),x.id+' repeat');
          lessons++
        }
        if(/[WJ]/.test(x.id[0])){
          const el=document.createElement('section');el.innerHTML=sectionPlan(x.id);
          assert(el.querySelector('.callout button').dataset.act==='start:'+x.id,'plan '+x.id);
          assert(lessonStudy(x.id).includes('read:m'+x.id+'"'),'linked plan '+x.id);
        }
      }
    }
    setCourse('beginner');
    for(const x of extras.values()){
      const n=x.skill?3:x.independent?2:1;
      for(let k=0;k<n;k++){
        const p=nextStudy(x,k),html=studyChoices(x,p);
        assert(!html.includes('take:'+x.id+'_'+k+'"')&&html.includes('advance '),x.id+' repeat');
        assert(!p||validStudyPosition(p),'bad destination '+x.id);
        if(k+1<n)assert(p.id===x.id&&p.level===k+1,'wrong phase '+x.id);
        studies++
      }
    }
    assert(studyOrder.e[0]==='e01'&&studyOrder.e[8]==='e09'&&studyOrder.e[9]==='e10','illustration order');
    return [lessons,studies]""")
    print("Checked all forward destinations",counts,flush=True)
    assert counts==[318,1244]
    click('resume');at('B01_0')
    finish();advance('B01_1')
    finish(True);assert run("return stage('B01')===1&&state.sessions.at(-1).evidence.assisted")
    advance('B01_2');finish(True)
    assert run("return stage('B01')===1&&!evidenceFor('B01').transfer")
    assert page.locator('dialog .advance').first.inner_text().lower().find('next lesson')>=0
    if len(sys.argv)==1:page.screenshot(path='tmp/qa-forward.png')
    reload();click('resume');at('B02_0')
    review()
    page.locator('#revision').fill('Correct the right angle')
    page.locator('dialog summary').first.click()
    page.locator('dialog img.wideFig').first.click()
    click('close');click('review')
    assert run("return $('revision').value==='Correct the right angle'&&dlg.querySelectorAll('.verify:checked').length===3")
    click('pass');advance('B02_1')
    finish();advance('B02_2')
    finish();advance('B03_0')
    assert run("return passed('B02')&&stage('B01')===1")
    review();click('retry');advance('B03_1')
    print("Guided, supported, unaided, challenge, saved notes, review and reload passed",flush=True)
    def take(key):run("close();route('take:"+key+"')")
    for source,dest in [('B07_2','W1_0'),('W1_2','B08_0'),('B22_2','W7_0'),('W7_2','B23_0'),('I01_2','I31_0'),('I03_2','I12_0'),('J4_2','J5_0'),('sU01_0','sU01_1'),('sU01_1','sU01_2'),('sU01_2','sU02_0'),('sV10_2','sV11_0'),('pV_0','pV_1'),('pV_1','pG_0'),('w1_0','w2_0'),('z1_1','z2_0'),('e05_1','e06_0'),('dB01_0','B03_0')]:
        take(source);finish();advance(dest)
    for last in ['W6','J5']:
        take(last+'_2');finish()
        assert run("return !active()&&dlg.querySelector('.advance').dataset.act.startsWith('assess:')")
        page.locator('dialog .advance').first.click()
        assert run("return screen==='test'&&!studio")
    take('w4_0');finish();reload();click('go:library')
    page.locator('#app .advance').first.click();at('w5_0')
    print("Extra studies, worksheets, projects, skills, both courses and end-of-path passed",flush=True)
    # Two stale windows must not silently discard each other's drawings.
    flush()
    other=open_page()
    take('B04_0');finish();flush()
    run("route('course:intermediate')",other)
    other.wait_for_selector('dialog [data-act=joinWindows]')
    assert run("return conflict&&unsafe",other)
    assert run("return readBook().then(b=>b.value.sessions.at(-1).id==='B04')")
    other.locator('dialog [data-act=joinWindows]').click()
    other.wait_for_selector('dialog [data-act=joinWindows]',state='hidden')
    flush(other)
    assert run("return valid(state)&&!unsafe&&state.sessions.at(-1).id==='B04'",other)
    run("launch('I35',0);"+ink+"route('review');dlg.querySelectorAll('.verify').forEach(x=>x.click());route('pass')",other)
    flush(other);other.close();reload()
    assert run("return valid(state)&&state.sessions.slice(-2).map(x=>x.id).join(',')==='B04,I35'")
    assert not errors,errors[:5]
    print('Two-window save protection, merge and persistence passed',flush=True)
    browser.close()
