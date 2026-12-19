"""Replay v2.0's unsupported loop in an isolated Edge profile and open it using the installed app files."""
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='msedge',headless=True)
 page=b.new_page()
 page.set_default_timeout(5100)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)[:120]))
 previous=Path('tmp/pre-v201/installed/Course')
 installed=Path(os.environ['LOCALAPPDATA'])/'Programs/Lineform/Course'
 root=previous
 def serve(route):
  file=root/Path(urlsplit(route.request.url).path).name
  if file.is_file():route.fulfill(path=file)
  else:route.abort()
 def run(cmd):return page.evaluate('()=>{'+cmd+'}')
 def reload():
  page.evaluate("()=>new Promise(res=>{const t=db.transaction('book');t.objectStore('book').get(1);t.oncomplete=()=>res(true)})")
  page.reload()
  page.wait_for_selector('.hero')
 page.route("**/*",serve)
 page.goto('https://lineform.invalid/index.html')
 page.wait_for_selector('.hero')
 run("""const ink=[{tool:'ink',size:9,pts:[[250,125,.5],[570,420,.75],[300,550,.6]]},{tool:'ink',size:8,pts:[[350,230,.8],[380,400,.7]]}];
 for(let k of [0,1]){
  launch('B02',k);if(k)route('model');
  studio.strokes=ink;redraw();persistDrawing();route('review');
  dlg.querySelectorAll('.verify').forEach(x=>x.click());route('pass');close();
 }""")
 reload()
 page.locator('.hero [data-act="resume"]').click()
 print('Original action',run('return [studio.id,studio.level,stage(studio.id)]'))
 assert run("return studio.id==='B02'&&studio.level===1&&stage(studio.id)===1")
 root=installed
 reload()
 page.locator('.hero [data-act="resume"]').click()
 print('Updated action',run('return [studio.id,studio.level,stage(studio.id),valid(state),state.sessions.length]'))
 assert run("return studio.id==='B02'&&studio.level===2&&stage(studio.id)===1&&valid(state)&&state.sessions.length===2")
 reload()
 page.locator('.hero [data-act="resume"]').click()
 assert run("return studio.id==='B02'&&studio.level===2")
 # Never skip a drawing that's still in progress even if it has an older assisted attempt.
 run("""state.cursor.beginner={id:'B02',level:1};state.drafts['B02-1']=state.sessions[1].strokes;save()""")
 reload()
 page.locator('.hero [data-act="resume"]').click()
 assert run("return studio.id==='B02'&&studio.level===1&&hasMarks()")
 assert not errors,errors
 print("In-progress draft protected. No page errors.")
 b.close()
