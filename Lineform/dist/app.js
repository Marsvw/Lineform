'use strict';
const $=id=>document.getElementById(id),app=$('app'),dlg=$('modal'),android=!!window.InkAndroid;
const I=(name,size=19)=>'<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" width="'+size+'" height="'+size+'">'+icons[name]+'</svg>';
const B=(a,t,i='',cls='btn outline',attrs='')=>'<button class="'+cls+'" data-act="'+a+'" '+attrs+'>'+(i?I(i,18):'')+t+'</button>';
const ib=(a,i,title,attrs='')=>B(a,'',i,'iconbtn','title="'+title+'" aria-label="'+title+'" '+attrs);
const colors=['#faeadd','#e6eef5','#fbf1d6','#e7efdf','#eee8f4','#f5e9dc'];
const courses={
 beginner:{name:'Beginner',heading:'Drawing<br>Fundamentals',lesson:'B',work:'W',list:window.LESSONS,
 units:['One-point perspective','Two-point perspective','Reshaping solids','Organic forms','Combining forms','Drawing from imagination'],
 desc:['Use lines and planes to build your first solid objects.','Turn boxes and cylinders while keeping a shared eye level.','Round, taper, bend and carve simple volumes.','Give soft, natural forms movement, weight and direction.','Join and subtract volumes to construct working objects.','Break a subject into forms, then invent a variation.']},
 intermediate:{name:'Intermediate',heading:'Intermediate<br>Drawing',lesson:'I',work:'J',list:window.INTERMEDIATE,
 units:['Intuitive perspective I','Intuitive perspective II','Form manipulation','Organic forms'],
 desc:['Project boxes and cylinders in three points, then estimate a scene by eye.','Turn a subject, vary line weight and push foreshortening.','Study a reference, organise shapes by size and redesign the object.','Make complex living forms feel solid in motion and depth.']}
};
const allLessons=[...window.LESSONS,...window.INTERMEDIATE];
const catalog=new Map([...allLessons,...window.PRACTICALS].map(x=>[x.id,x]));
const keyOf=id=>catalog.get(id),courseOf=id=>/^[IJ]/.test(id)?'intermediate':'beginner';
let course,rows,units,entry,totalLessons;
function setCourse(name){
 course=name==='intermediate'?name:'beginner';entry=courses[course];rows=entry.list;units=entry.units;totalLessons=rows.filter(r=>!r.extra&&r.id.startsWith(entry.lesson)).length;
}
setCourse('beginner');
function tabs(){
 return '<div class="switcher" role="group" aria-label="Choose a course">'+Object.entries(courses).map(([v,c])=>B('course:'+v,c.name,'','','aria-pressed="'+(v===course)+'"')).join('')+'</div>'
}
const phases=['Guided practice','Independent drawing','New challenge'],phaseKey=['practice','independent','transfer'];
let db,state={version:1,sessions:[],drafts:{},opts:{pen:false,pressure:true},exam:{},cursor:{}},screen='path',installEvent,timer,studio=null,unsafe=false;
const records=id=>state.sessions.filter(r=>r.id===id&&r.pass&&!r.replay);
const hasPass=(id,k)=>records(id).some(r=>r.level===k);
const stage=id=>new Set(records(id).map(r=>r.level)).size,passed=id=>stage(id)===3;
const missing=id=>[0,1,2].find(k=>!hasPass(id,k))??0;
const draftKey=(id,level)=>id==='free'||id.startsWith('T')?id:id+'-'+level;
const active=()=>currentLesson();
function normalise(){
 initLearning(state);
 state.opts={pen:!!state.opts.pen,pressure:state.opts.pressure!==false};
 state.track=state.track==='intermediate'?'intermediate':'beginner';
 state.topicAnswers=state.topicAnswers||{};state.exam=state.exam||{};state.cursor=state.cursor||{};
 for(const k of Object.keys(state.drafts)){
  const id=k.replace(/^review-/,'');
  if(!allLessons.includes(keyOf(id)))continue;
  state.drafts[draftKey(id,k===id?missing(id):0)]=state.drafts[k];delete state.drafts[k]
 }
 normaliseExam();setCourse(state.track);repairCursor()
}
function remember(id,level){
 const r=keyOf(id);
 if(r&&allLessons.includes(r)){setCourse(courseOf(id));state.cursor[course]={id,level,forward:true};save()}
}
function menuDiagram(id,step){return courseOf(id)==='intermediate'?intermediateDiagram(id,step):lessonDiagram(id,step)}
const pad=n=>String(n).padStart(2,'0'),meter=(n,m)=>'<div class="meter"><div style="width:'+n/m*100+'%"></div></div>';
const count=(type,sec)=>rows.filter(r=>!r.extra&&r.id.startsWith(type)&&(!sec||r.section===sec)&&passed(r.id)).length;
function toast(s){clearTimeout(timer);$('toast').textContent=s;$('toast').classList.add('show');timer=setTimeout(()=>$('toast').classList.remove('show'),4100)}
// Keep the revision and the update in one transaction. A stale window cannot truncate the sketchbook.
let written=0,bookPage=0,revision=null,conflict=false;
function readBook(){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('book'),book=tx.objectStore('book');
  const read=book.getAll(),stamp=book.get('revision');
  tx.onabort=()=>reject(tx.error);
  tx.oncomplete=()=>{
   const [m,...items]=read.result;
   if(!m){resolve({value:null,revision:null,count:0});return}
   const value=m.sessions?m:{...m,sessions:items.slice(0,m.count)};
   if(!m.sessions&&(!Number.isInteger(m.count)||m.count<0||m.count!==value.sessions.length||value.sessions.some(x=>!x?.id))){
    reject(Error('Missing drawing records'));return
   }
   resolve({value,revision:stamp.result??null,count:m.sessions?0:m.count})
  }
 })
}
function collisionWarning(){
 modal(heading('Changes in another window','Keep both sets of drawings')+txt('Another copy saved newer work. Saving here has paused to protect both copies. Close the other window and combine your drawings, or back up this copy before closing it.')+
 B('joinWindows','Combine drawings and resume','layers','btn primary')+B('backup','Back up this copy','file-down')+B('close','Keep this copy open','','help'))
}
async function joinWindows(){
 try{
  const fresh=await readBook();
  if(!fresh.value||!valid(fresh.value))throw Error();
  const both=mergeState(state,fresh.value);if(!valid(both))throw Error();
  state=both;normalise();revision=fresh.revision;conflict=false;unsafe=false;
  const origin=studio&&{id:studio.id,level:studio.level};
  close();save(true,()=>toast('Both sets of drawings are saved.'));
  if(origin)launch(origin.id,origin.level);else render(screen)
 }catch{toast('Could not combine these copies. Back up this window before closing it.')}
}
function save(reset=false,success){
 if(!db||unsafe){
  if(conflict)collisionWarning();
  else{unsafe=true;toast('Storage unavailable. Back up before closing.')}
  return false
 }
 let tx;
 try{
  tx=db.transaction('book','readwrite');
  const store=tx.objectStore('book'),expected=revision;
  const check=store.get('revision');
  check.onsuccess=()=>{if((check.result??null)!==expected){conflict=true;tx.abort()}};
  tx.onabort=()=>{
   const first=!unsafe;unsafe=true;
   if(conflict){if(first)collisionWarning()}
   else toast('Storage unavailable. Export a backup before closing.')
  };
  tx.oncomplete=()=>success?.();
  if(reset){store.clear();written=0}
  for(let i=written;i<state.sessions.length;i++)store.put(state.sessions[i],i+2);
  written=state.sessions.length;
  store.put({version:1,opts:state.opts,drafts:state.drafts,count:written,learning:state.learning,exam:state.exam,topicAnswers:state.topicAnswers,track:course,cursor:state.cursor,studyCursor:state.studyCursor??null},1);
  revision=Date.now()+'-'+Math.random();store.put(revision,'revision');return true
 }catch{if(tx)try{tx.abort()}catch{}unsafe=true;toast('Please export a backup before closing.');return false}
}
async function load(){
 try{
  db=await new Promise((resolve,reject)=>{let r=indexedDB.open('lineform-studio-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('book');r.onsuccess=()=>resolve(r.result);r.onerror=reject});
  const snapshot=await readBook();
  if(snapshot.value){state=snapshot.value;written=snapshot.count;revision=snapshot.revision}
 }catch{unsafe=true}
 normalise();render()
}
function download(name,url){
 if(android){try{if(!window.InkAndroid.saveFile(name,url))toast('Could not save. Please retry.')}catch{toast('Unable to open the file picker.')}return}
 const a=document.createElement('a');a.download=name;a.href=url;document.body.append(a);a.click();a.remove()
}
async function backup(){
 const file='Lineform-'+new Date().toISOString().slice(0,10)+'.json',bridge=window.InkAndroid;
 const asURL=blob=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)});
 try{
 const data=new Blob(['{"version":1,"sessions":[',...state.sessions.map((s,i)=>(i?',':'')+JSON.stringify(s)),'],"drafts":',JSON.stringify(state.drafts),',"opts":',JSON.stringify(state.opts),',"learning":',JSON.stringify(state.learning),',"exam":',JSON.stringify(state.exam),',"topicAnswers":',JSON.stringify(state.topicAnswers||{}),',"studyCursor":',JSON.stringify(state.studyCursor??null),',"cursor":',JSON.stringify(state.cursor),',"track":',JSON.stringify(course),'}'],{type:'application/json'});
 if(!android){const url=URL.createObjectURL(data);download(file,url);setTimeout(()=>URL.revokeObjectURL(url),60000);return}
 if(!bridge.beginSave(file))throw Error();
 for(let i=0;i<data.size;i+=393216){let url=await asURL(data.slice(i,i+393216));if(!bridge.appendSave(url.split(',')[1]))throw Error()}
 if(!bridge.finishSave())throw Error()
 }catch{if(android)bridge.cancelSave();modal('<h2>Backup unavailable</h2><p>Check for another open file picker or low storage and try again. Your current work is unchanged.</p>')}
}
function valid(data){
 if(!data||!data.drafts||Array.isArray(data.drafts)||typeof data.opts!=='object'||!data.opts||!validStudyPosition(data.studyCursor)||!cleanLearning(data.learning)||data.version!==1||!Array.isArray(data.sessions)||typeof data.drafts!=='object'||!['pen','pressure'].every(k=>typeof data.opts[k]==='boolean'))return false;
 if(data.topicAnswers!==undefined&&(!data.topicAnswers||typeof data.topicAnswers!=='object'||Array.isArray(data.topicAnswers)||!Object.entries(data.topicAnswers).every(([k,v])=>/^[A-Z][01]$/.test(k)&&topics.has(k[0])&&[0,1,2].includes(v))))return false;
 if(data.exam!==undefined&&!examValid(data.exam))return false;
 if(data.cursor!==undefined&&(!data.cursor||typeof data.cursor!=='object'||Array.isArray(data.cursor)))return false;
 if(data.cursor&&!Object.entries(data.cursor).every(([c,p])=>p&&['beginner','intermediate'].includes(c)&&courses[c].list.includes(keyOf(p.id))&&[0,1,2].includes(p.level)&&(p.end===undefined||typeof p.end==='boolean')))return false;
 const seen=new Set();for(let x of data.sessions){
 if(!x||!validEvidence(x.evidence))return false;
 if((x.study&&!extras.has(x.id))||!safeStudy(x)||!(keyOf(x.id)||x.id==='free')||!Number.isFinite(x.at)||![0,1,2].includes(x.level)||typeof x.pass!=='boolean'||typeof x.replay!=='boolean')return false;
 if(x.pass&&!x.replay){const key=x.id+'-'+x.level;if(!allLessons.includes(keyOf(x.id))||seen.has(key))return false;seen.add(key)}
 if(x.id.startsWith('T')&&(!validPractical(x)||!Array.isArray(x.rubric)||x.rubric.length!==4||!x.rubric.every(v=>typeof v==='boolean')))return false;
 }
 const ok=StudioTools.valid;
 return data.sessions.every(s=>ok(s.strokes))&&Object.entries(data.drafts).every(([id,v])=>validDraftKey(id)&&ok(v))
}
function validDraftKey(k){
 if(k==='free')return true;
 const parts=/^([a-zA-Z0-9]+)-([012])$/.exec(k);
 if(!parts)return allLessons.includes(keyOf(k.replace(/^review-/,'')))||(/^T\d+$/.test(k)&&!!keyOf(k));
 const [,id,n]=parts;
 return allLessons.includes(keyOf(id))||validStudyPosition({id,level:Number(n)})
}
function restore(){
 const f=document.createElement('input');f.type='file';f.accept='application/json,.json';f.onchange=async()=>{if(!f.files.length)return;
 try{const d=JSON.parse(await f.files[0].text());if(!valid(d))throw Error();
 return backupOptions(d);
 }catch{modal('<h2>Backup unavailable</h2><p>Select a valid Lineform progress file. Your existing drawings are unchanged.</p>')}};f.click()
}
const nav=(v,name,ic)=>B('go:'+v,name,ic,screen===v?'sel':'',screen===v?'aria-current="page"':'');
function navigation(){return '<header><div class="nav w">'+B('go:path','<img src="./mark.svg" alt="">Lineform','','brand')+'<nav>'+nav('path','Courses','book-open')+nav('library','Library','library')+nav('test','Tests','list-checks')+nav('book','Sketchbook','notebook-pen')+nav('progress','Progress','chart-no-axes-column')+'</nav><div class="navtools">'+(android?'':B('install','Get app','download','btn tiny outline'))+ib('settings','settings','Settings')+'</div></div></header>'}
function art(j,tag='',cls=''){
 const mid=course==='intermediate',tint=colors[j];
 return '<div class="pic '+cls+(mid?' midart':'')+'" style="--tint:'+tint+';--x:'+(mid?j%2*100:j%3*50)+'%;--y:'+Math.floor(j/(mid?2:3))*100+'%"><div class="spot"></div>'+tag+'</div>'
}
function home(){
 const current=active(),total=count(entry.lesson),started=!!state.cursor[course]||state.sessions.some(x=>rows.includes(keyOf(x.id)));
 const btn=current?started?'Continue learning':'Start learning':'Review sections';
 return '<main class="w"><div class="hero"><img class="heroArt" src="./crane.webp" alt="Vermilion origami crane with fine pencil construction lines"><div>'+tabs()+'<h1>'+entry.heading+'</h1><div class="stats"><span>'+I('layers',17)+units.length+' sections</span><i></i><span>'+I('book-open',17)+totalLessons+' lessons</span><i></i><span>'+I('target',17)+rows.filter(x=>x.id.startsWith(entry.work)).length+' workouts</span></div><div class="cta flex">'+B('resume',btn,'play','btn primary')+B('mastery','How mastery works','circle-help','help')+'</div></div></div>'+
 '<div class="between pathhead"><h2>Learning path</h2><div class="flex counter">'+meter(total,totalLessons)+'<span><b>'+total+' / '+totalLessons+'</b> completed</span></div></div><div class="cards '+(course==='intermediate'?'midgrid':'')+'">'+units.map((name,j)=>{
 const num=j+1,now=current?.section===num,n=rows.filter(x=>x.section===num&&!x.extra&&x.id.startsWith(entry.lesson)).length,w=rows.filter(x=>x.section===num&&x.id.startsWith(entry.work)).length,done=count(entry.lesson,num),complete=done===n&&count(entry.work,num)===w;
 let tag='<span class="sect">Section '+pad(num)+'</span><span class="pin '+(now?'now':complete?'ok':'')+'">'+I(complete?'check':now?'play':'chevron-right',16)+'</span>';
 return B('section:'+num,art(j,tag)+'<div class="bottom"><h3>'+name+'</h3><div class="sub">'+n+' lessons <span>·</span> '+w+' workout'+(w===1?'':'s')+(done?' <span>·</span> '+done+' complete':'')+'</div></div>','','card '+(now?'current':''),'aria-label="Section '+num+' '+name+(complete?', completed':'')+'"')
 }).join('')+'</div>'+pathBanner()+libraryStrip()+'<div class="examLink between"><div><h3>'+entry.name+' assessment</h3><p>'+'Section quizzes, visual questions and ten graduation studies.'+'</p></div>'+B('go:test','Open test','list-checks','btn dark')+'</div>'+'</main>'
}
function section(n){sectionContent(n)}
function modal(content,prefix=''){
 dlg.innerHTML=ib('close','x','Close','style="position:absolute;right:12px;top:12px;background:#fffcf2eb;border-radius:50%;z-index:4"')+prefix+'<div class="pane stack">'+content+'</div>';if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function mastery(){showMastery()}
function settings(){
 modal('<h2>Settings</h2>'+(conflict?B('joinWindows','Combine changes from other windows','layers','btn dark'):'')+[['pen','Pen only','Ignore fingers on the canvas. Use with a stylus for palm rejection.'],['pressure','Pen pressure','Change ink width with stylus pressure.']].map(([k,l,s])=>'<label class="option"><input type="checkbox" data-opt="'+k+'" '+(state.opts[k]?'checked':'')+'><span><b>'+l+'</b><p>'+s+'</p></span></label>').join('')+'<div class="rule"></div><h3>Your data</h3><p>Drawings and mastery stay on this device. To move them between your PC and tablet, save a backup and merge it on the other device.</p><div class="row">'+B('backup','Back up','file-down')+B('restore','Restore','file-up')+'</div>'+B('close','Done','','btn dark'))
}
function downloadApp(){
 modal('<div class="kicker">Lineform on your tablet</div><h2>Take your course offline</h2><p>Install the standalone Android app on your MovinkPad or use your browser’s “Install app” or “Add to Home screen” option.</p>'+B('apk','Download Android app','tablet','btn primary')+(installEvent?B('pwa','Install web app','download'):'')+'<p class="small">The Android app includes both courses, all the studies and both assessments. The web and app have separate local storage. Use backups to transfer drawings and progress.</p>'+B('settings','Backup settings','settings','btn light'))
}
function progress(){
 const c=count(entry.lesson),w=count(entry.work),draws=state.sessions.filter(s=>rows.includes(keyOf(s.id))).length;
 return '<main class="base w"><div class="between"><div><h1>Progress</h1>'+tabs()+'</div>'+B('mastery','How mastery works','circle-help','help')+'</div><div class="data">'+[['Lessons completed',c,totalLessons],['Workouts completed',w,rows.filter(x=>x.id.startsWith(entry.work)).length],['Course drawings',draws,0]].map(([l,n,t])=>'<div class="box"><div class="sub">'+l+'</div><h2>'+n+(t?' <span>/ '+t+'</span>':'')+'</h2></div>').join('')+'</div>'+evidenceProgress()+'<div class="track stack box"><h3>Section progress</h3>'+units.map((t,i)=>{
 let total=rows.filter(r=>!r.extra&&r.section===i+1).length,val=count(entry.lesson,i+1)+count(entry.work,i+1);
 return B('section:'+(i+1),'<span class="accent">'+pad(i+1)+'</span><span class="grow">'+t+'</span>'+meter(val,total)+'<span class="sub">'+val+' / '+total+'</span>'+I('chevron-right'),'','')
 }).join('')+'</div><br><div class="row">'+B('resume',active()?'Continue course':'Review sections','play','btn dark')+B('backup','Back up progress','file-down')+'</div>'+studyProgress()+'</main>'
}
function titleOf(id){return keyOf(id)?.title||'Free drawing'}
const stamp=t=>new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
function book(){
 const s=state.sessions, end=s.length-12*bookPage, first=Math.max(0,end-12);
 return '<main class="base w"><div class="between"><div><h1>Sketchbook</h1><p>Your attempts and free drawings, saved on this device.</p></div>'+B('free','New drawing','plus','btn dark')+'</div>'+(s.length?'<div class="cards gallery">'+s.slice(first,end).map((x,j)=>B('view:'+(first+j),'<canvas class="work" width="640" height="400" data-thumb="'+(first+j)+'"></canvas><div class="bottom"><h3>'+titleOf(x.id)+'</h3><div class="sub">'+stamp(x.at)+' · '+(x.id==='free'?'Sketch':x.study?'Study · '+x.study.results.filter(Boolean).length+'/'+x.study.results.length:x.id.startsWith('T')?'Test · '+scoreDraw(x)+'/4':x.replay?'Practice':x.pass?'Passed':'Retry')+'</div></div>','','card')).reverse().join('')+'</div>'+(s.length>12?'<div class="between">'+B('bookpage:'+(bookPage-1),'Newer','chevron-left','btn outline',!bookPage?'disabled':'')+'<p>'+(bookPage+1)+' / '+Math.ceil(s.length/12)+'</p>'+B('bookpage:'+(bookPage+1),'Older','chevron-right','btn outline',first===0?'disabled':'')+'</div>':''):'<div class="blank box"><img src="./crane.webp" alt=""><h3>A blank page awaits</h3><p>Save a sketch here or make your first drawing in the course.</p>'+B('resume','Go to lesson','play','btn primary')+'</div>')+'</main>'
}
function view(i){
 const d=state.sessions[i];if(!d)return;modal('<h2>'+titleOf(d.id)+'</h2><p>'+stamp(d.at)+(d.id==='free'?'':d.study?' · '+studyPhase(keyOf(d.id),d.level):d.id.startsWith('T')?' · Test · '+scoreDraw(d)+'/4':' · '+phases[d.level])+'</p><canvas class="work" width="1600" height="1000" id="saved"></canvas>'+(d.id==='free'?'':'<p>'+esc(d.evidence?.prompt||keyOf(d.id)[phaseKey[d.level]]||'')+'</p>')+studyLog(d)+evidenceLog(d)+'<div class="row">'+B('png:'+i,'Save PNG','download','btn dark')+B('editSketch:'+i,'Edit a copy','pencil')+B(d.id.startsWith('T')?'report:'+d.id.slice(1)+'-'+i:'again:'+i,d.id.startsWith('T')?'Test results':'Practise again','pencil')+'</div>');
 paint($('saved'),d.strokes,d.id,d.level)
}
function render(dest=screen,page=0){
 bookPage=page;
 screen=dest;studio=null;document.body.classList.remove('inStudio');app.innerHTML=navigation()+(unsafe?'<div class="w alert">Local storage is unavailable. Back up your work before closing.</div>':'')+(dest==='path'?home():dest==='library'?library():dest==='test'?examHome():dest==='book'?book():progress())+'<div class="foot w between"><span>Lineform · Offline studio</span>'+B('settings','Storage & backups','hard-drive','help')+'</div>';
 if(dest==='book')app.querySelectorAll('[data-thumb]').forEach(c=>{let d=state.sessions[c.dataset.thumb];paint(c,d.strokes,d.id,d.level)})
 window.scrollTo(0,0)
}
function close(){dlg.close()}
function launch(id,level){
 if(id==='free')return draw('free',0,true);
 const r=keyOf(id);if(!r)return;
 if(r.study){
  const p={id,level:level??0};if(!validStudyPosition(p))return;
  state.studyCursor=p;save();return draw(id,p.level,false)
 }
 if(id.startsWith('T')){setCourse(testTrack(r.section));return draw(id,0,false)}
 setCourse(courseOf(id));
 const cursor=state.cursor[course];
 const k=level??(cursor?.id===id&&!hasPass(id,cursor.level)?cursor.level:missing(id));
 remember(id,k);draw(id,k,false)
}
function taskPicker(){
 const s=studio;
 modal('<div class="kicker">'+entry.name+' · '+stage(s.id)+' of 3 passed</div><h2>'+s.r.title+'</h2><p>Change task at any time. Each page saves separately.</p><div class="list">'+phases.map((p,k)=>B('task:'+k,'<span class="code">'+(hasPass(s.id,k)?I('circle-check'):pad(k+1))+'</span><span class="grow">'+p+'</span>'+(state.drafts[draftKey(s.id,k)]?.length?'Draft':'')+I('chevron-right',16),'','lesson '+(s.level===k?'on':''))).join('')+'</div>'+evidenceCard(s.id)+B('read:l'+s.id,'Worked example & practice','book-open-text','btn light')+B('section:'+s.r.section,'All lessons in this section','list','btn outline'))
}
function route(key,el){
 const [a,b]=key.split(':');
 if(evidenceAction(a,b,el))return;
 switch(a){
 case 'bookpage':render('book',Number(b));break;
 case 'close':if(!dlg.querySelector('.fullPrompt')||!previousReading())close();break;case 'go':close();render(b);break;case 'section':section(+b);break;
 case 'mastery':mastery();break;case 'settings':settings();break;
 case 'joinWindows':joinWindows();break;case 'backup':backup();break;case 'restore':restore();break;
 case 'install':downloadApp();break;case 'apk':{let f=document.createElement('a');f.href='./Lineform.apk';f.download='Lineform.apk';f.click();break}
 case 'pwa':if(installEvent){installEvent.prompt();installEvent=null;close()}break;
 case 'resume':{
  close();const r=active();
  if(r)launch(r.id);else modal(heading(entry.name,'Review sections')+units.map((name,i)=>B('section:'+(i+1),name,'layers')).join('')+B('go:test','Open assessment','list-checks','btn dark'));
  break
 }
 case 'assess':close();setCourse(b);save();render('test');break;
 case 'start':close();launch(b);break;case 'free':close();launch('free');break;
 case 'course':setCourse(b);save();render(screen);break;
 case 'tasks':taskPicker();break;
 case 'task':close();launch(studio.id,+b);break;
 case 'again':{close();const d=state.sessions[b];launch(d.id,d.level);break}
 case 'view':view(+b);break;
 case 'png':download('Lineform-'+state.sessions[b].id+'-'+b+'.png',$('saved').toDataURL());break;
 default:if(!studyAction(a,b)&&!examAction(a,b,el)&&studio)studioAction(a,b,el);
 }
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b&&!b.disabled) route(b.dataset.act,b)});
dlg.addEventListener('change',e=>{let k=e.target.dataset.opt;if(k){state.opts[k]=e.target.checked;save();if(studio&&k==='pen')toolState()}});
dlg.addEventListener('click',e=>{if(e.target===dlg&&e.clientX!==0){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
if(!android&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
window.addEventListener('DOMContentLoaded',load)


