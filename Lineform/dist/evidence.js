'use strict';
const gapDays=7*24*60*60*1000;
function initLearning(x){
 x.learning={views:{},help:{},pairs:{},...(x.learning||{})}
}
function cleanLearning(v){
 if(v===undefined)return true;
 if(!v||typeof v!=='object'||Array.isArray(v))return false;
 return Object.keys(v).every(k=>['views','help','pairs'].includes(k)&&v[k]&&typeof v[k]==='object'&&!Array.isArray(v[k])&&Object.entries(v[k]).every(([id,t])=>k==='views'?!!keyOf(id)&&Number.isFinite(t):k==='pairs'?/^\d+-\d+$/.test(id)&&typeof t==='string'&&t.length<=600:!!keyOf(id.replace(/-[012]$/,''))&&typeof t==='string'&&t.length<100))
}
function validEvidence(e){
 return !e||(typeof e.complete==='boolean'&&typeof e.assisted==='boolean'&&Array.isArray(e.results)&&e.results.length<=15&&e.results.every(b=>typeof b==='boolean')&&Array.isArray(e.checks)&&e.checks.length===e.results.length&&e.checks.every(t=>typeof t==='string'&&t.length<1000)&&typeof e.note==='string'&&e.note.length<=600&&typeof e.prompt==='string'&&e.prompt.length<=4000&&(!e.includes||Array.isArray(e.includes)&&e.includes.every(id=>typeof id==='string'&&!!keyOf(id))))
}
function evidenceFor(id){
 const a=state.sessions.filter(d=>d.id===id),viewed=state.learning?.views[id];
 const complete=a.filter(d=>d.evidence?.complete&&!d.evidence.assisted);
 const first=complete.find(d=>d.level===1),fresh=complete.find(d=>d.level===2);
 const transferred=!!(first&&fresh),from=transferred?Math.max(first.at,fresh.at):0;
 const later=transferred&&complete.find(d=>d.level>0&&d.at>=from+gapDays);
 const integrated=!!(later&&state.sessions.some(d=>d.at>=later.at&&d.evidence?.complete&&!d.evidence.assisted&&d.evidence?.includes?.includes(id)));
 const due=transferred&&!later?from+gapDays:0;
 const label=integrated?'Integrated':later?'Retained':transferred?'Transfer demonstrated':first?'Independent':a.length?'Practised':viewed?'Introduced':'';
 return {label,first,independent:!!first,transfer:transferred,retained:!!later,integrated,due,ready:!!due&&Date.now()>=due,latest:a.at(-1)}
}
const evidenceLabel=id=>evidenceFor(id).label;
function evidenceCard(id,actions=true){
 const e=evidenceFor(id),main=allLessons.includes(keyOf(id));
 const detail=e.integrated?'You applied this skill in a combined picture.':e.retained?'Use this skill in a combined picture and identify it in your review.':e.ready?'Try a different subject today without the model.':e.due?'Recall check from '+stamp(e.due)+'. Use a fresh example.':e.independent?'Apply the principle to a new subject without the model.':'Try it without the example, then change the subject. A second success after a week checks recall.';
 const target=main?workoutAt(courseOf(id),keyOf(id).section):'p'+keyOf(id).skill[0];
 const link=e.integrated?'':e.retained?B('take:'+target+(main?'_2':'_1'),'Apply in a picture','pencil','help'):e.ready?B('take:'+id+'_2','Recheck from memory','pencil','help'):'';
 return '<div class="evidenceCard"><b>'+esc(e.label||'Ready to begin')+'</b>'+txt(detail)+(actions?link:'')+'</div>'
}
function rememberHelp(reason){
 if(!studio||studio.free)return;
 studio.help=true;state.learning.help[studio.k]=reason;
 if(studio.level>0&&!app.querySelector('.supportNotice'))app.querySelector('.brief')?.insertAdjacentHTML('afterbegin','<span class="helpFlag supportNotice">Supported attempt</span>');
 save()
}
function markOpened(id){
 if(keyOf(id)&&!state.learning.views[id]){state.learning.views[id]=Date.now();save()}
}
function beginEvidence(s){
 if(!s||s.free)return;
 markOpened(s.id);
 s.help=!!state.learning.help[s.k];
 const brief=app.querySelector('.brief');if(!brief||s.test)return;
 const guided=s.level===0;
 if(guided&&(s.study||allLessons.includes(s.r)))rememberHelp('Guided');
 if(!s.study){
  const rec=brief.querySelector('.recall');
  if(rec){
   rec.innerHTML='<p class="small">'+(evidenceFor(s.id).ready?'Recall check · Change the object or viewing angle.':s.level===1?'Try without the model first.':'Apply the idea on a fresh subject.')+'</p>'+B('model','Show this example','image','btn outline');
  }
  const b=companionFor(s.r);
  brief.insertAdjacentHTML('beforeend',B('lane:'+laneIndex(s.r)+'_'+b.number,'<span>Alongside this lesson<small>'+b.title+'</small></span>','layers','sideLink'));
 }
 if(s.level>0&&evidenceFor(s.id).ready)brief.insertAdjacentHTML('afterbegin','<div class="helpFlag">Recall check · Use a new example. Change the subject, viewing angle or direction.</div>');
 if(s.help&&!guided)brief.insertAdjacentHTML('afterbegin','<span class="helpFlag supportNotice">Supported attempt</span>');
 if(!guided)brief.insertAdjacentHTML('beforeend',B('fresh','Start an unaided attempt','refresh-cw','help'));
 const ev=evidenceFor(s.id);
 if(ev.latest?.evidence?.results.includes(false)){
  const x=ev.latest.evidence;
  brief.insertAdjacentHTML('beforeend',detail('Last thing to revisit',txt(x.checks[x.results.indexOf(false)])+(x.note?txt(x.note):'')))
 }
}
function modelPanel(){
 const s=studio,x=s.r;rememberHelp('Example');
 
 const pic=s.study?examplePicture(x.id,s.level,true):phasePicture(x.id,s.level);
 const out=app.querySelector('.recall');if(out)out.innerHTML=pic+'<p class="small">This attempt now counts as guided practice.</p>';
}
function showPhase(){
 const s=studio;
 modal(heading(phases[s.level],s.r.title)+phasePicture(s.id,s.level,true)+txt(s.r[phaseKey[s.level]])+B('close','Back to drawing','pencil','btn dark'));
}
function hasSubstance(s){
 if(s.id==='B01')return lineScore(s.strokes,s.level).ok;
 if(StudioTools.hasImage(s.strokes))return true;
 const marks=StudioTools.marks(s.strokes).filter(t=>t.tool==='ink'||t.tool==='guide'&&!s.hideGuides);
 let minX=CW,minY=CH,maxX=0,maxY=0,length=0;
 for(let a of marks){let prev;for(let p of a.pts){minX=Math.min(minX,p[0]);maxX=Math.max(maxX,p[0]);minY=Math.min(minY,p[1]);maxY=Math.max(maxY,p[1]);if(prev)length+=Math.hypot(p[0]-prev[0],p[1]-prev[1]);prev=p}}
 const smallTask=/^s[UL]|^w1$/.test(s.id);
 if(smallTask)return length>=45&&Math.max(maxY-minY,maxX-minX)>=28;
 return length>=150&&maxX-minX>38&&maxY-minY>24&&marks.some(t=>t.tool==='ink')&&(marks.length>=2||length>450)
}
function assessmentHint(s){
 if(s.id==='B01'){let a=lineScore(s.strokes,s.level);return '<p class="'+(a.ok?'ok':'alert')+'">'+a.text+'</p>'}
 return hasSubstance(s)?'<p class="small">Self-review · Check each feature you can point to in your picture.</p>':'<p class="alert">There is very little visible work. Include the subject in ink before recording a completed study. You can still save this sketch.</p>'
}
function makeEvidence(s,results,checks,note,complete){
 const assisted=!!(s.help||state.learning.help[s.k]||$('withHelp')?.checked);
 return {assisted,results,checks,prompt:s.study?studyTask(s.r,s.level):s.r[phaseKey[s.level]],note,complete:!!(complete&&hasSubstance(s)&&results.every(Boolean)),
 includes:assisted?[]:Array.from(dlg.querySelectorAll('.applied:checked'),el=>el.value)}
}
function integrationList(s){
 let ids=[];
 if(isPair(s.id)){
  const k=s.id[1];
  ids=s.id.startsWith('p')?lib.skills.filter(x=>x.code===k).map(x=>'s'+x.id):lib.stages[Number(k)-1].blocks.flatMap(b=>groups.get(b).ids.map(x=>'s'+x));
 }else if(/^[WJ]/.test(s.id)){
  ids=rows.filter(x=>x.section===s.r.section).map(x=>x.id);
  ids.push(...laneIds(laneIndex(s.r)).map(k=>'s'+k))
 }else if(s.id==='free')ids=allLessons.map(r=>r.id).concat(lib.skills.map(s=>'s'+s.id));
 if(!ids.length||s.help)return '';
 const eligible=ids.filter(id=>{const e=evidenceFor(id);return e.retained&&!e.integrated});
 return eligible.length?detail('Skills used in this picture',txt('Tick only the skills you can identify in this combined drawing.')+eligible.map(id=>'<label class="option small"><input type="checkbox" class="applied" value="'+id+'"><span>'+esc(titleOf(id))+'</span></label>').join('')):''
}
function helpedControl(s){
 const aid=!!(s.help||state.learning.help[s.k]);
 return '<label class="option small"><input id="withHelp" type="checkbox" '+(aid?'checked disabled':'')+'><span>'+(aid?'Guided work or example used. Start a fresh page for an unaided attempt.':'I used a worked example, overlay or other guidance.')+'</span></label>'
}
function watchComparison(s){
 const form=s.reviewForm||{};
 dlg.querySelectorAll('details .wideFig').forEach(img=>{
  img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Enlarge comparison');img.setAttribute('aria-pressed','false');
  img.onclick=()=>img.setAttribute('aria-pressed',String(img.classList.toggle('zoomReview')));
  img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}}
 });
 const update=()=>{
  s.reviewForm={
   results:Array.from(dlg.querySelectorAll('.evidence,.verify'),el=>el.checked),
   applied:Array.from(dlg.querySelectorAll('.applied:checked'),el=>el.value),
   note:$('revision').value,prediction:$('predict')?.value,help:$('withHelp').checked
  };
  const finish=dlg.querySelector('[data-act="pass"]');
  if(finish)finish.disabled=!(hasSubstance(s)&&s.reviewForm.results.every(Boolean))
 };
 $('revision').value=form.note||'';
 if($('predict'))$('predict').value=form.prediction||'';
 if(!$('withHelp').disabled)$('withHelp').checked=!!form.help;
 dlg.querySelectorAll('.verify,.evidence').forEach((c,i)=>c.checked=!!form.results?.[i]);
 dlg.querySelectorAll('.applied').forEach(el=>el.checked=!!form.applied?.includes(el.value));
 dlg.querySelectorAll('input,textarea').forEach(el=>el.oninput=update);
 update();
 if(!s.level||s.help)return;
 for(const d of dlg.querySelectorAll('details'))if(d.querySelector('img,svg')&&!d.querySelector('.applied'))d.addEventListener('toggle',()=>{if(d.open)s.compared=true});
}
function coreReview(s){
 const checks=phaseCriteria(s.id,s.level);
 modal(heading(phases[s.level],'Review your drawing')+'<canvas id="preview" width="800" height="500" class="work"></canvas>'+assessmentHint(s)+
 checks.map(t=>'<label class="option small"><input type="checkbox" class="verify"><span>'+esc(t)+'</span></label>').join('')+
 detail('Compare after drawing',s.level===0?'<img class="wideFig" src="'+pictureFor(s.id,0).url+'" alt="Finished example">':phasePicture(s.id,s.level,true))+mistakeCard(groups.get(lib.links[s.id][0]).track)+integrationList(s)+helpedControl(s)+
 '<textarea id="revision" maxlength="600" placeholder="One thing I would change" aria-label="Correction"></textarea>'+
 '<div class="row">'+B('retry','Save for review','save','btn outline grow')+B('pass','Finish attempt','check','btn primary grow','disabled')+'</div>'+B('close','Keep drawing','','help'));
 watchComparison(s);paint($('preview'),s.strokes,s.id,s.level);

}
function saveCore(pass){
 const s=studio,{id,level,r,strokes}=s;if(s.test||!hasMarks())return;
 const checks=s.free?[]:phaseCriteria(id,level),results=Array.from(dlg.querySelectorAll('.verify'),x=>x.checked);
 if(pass&&(!hasSubstance(s)||results.length!==checks.length||!results.every(Boolean)))return;
 const note=$('revision')?.value.trim()||'',evidence=s.free?null:makeEvidence(s,results,checks,note,pass);
 const credited=!!(pass&&(level===0||!evidence.assisted));
 const row={id,level,pass:credited,replay:s.free||hasPass(id,level),at:Date.now(),strokes};
 if(evidence)row.evidence=evidence;
 state.sessions.push(row);delete state.drafts[s.k];delete state.learning.help[s.k];
 const pos=s.free?null:nextPosition(r,level);
 if(!s.free)pointCourse(r,pos);
 save();close();render(s.free?'book':'path');
 if(s.free){toast('Saved in your sketchbook.');return}
 const missed=checks.filter((_,i)=>!results[i]);
 const msg=!pass?'Saved for review. '+(missed[0]||'You can repeat this exercise when you want to.')+(!missed.length?'':' '+r.fix):
 !credited?'Saved as supported practice. You can move on now or repeat without help for independent credit.':
 passed(id)?'All three exercises passed.':phases[level]+' passed.';
 const e=evidenceFor(id);
 modal(heading('Saved · '+stage(id)+' of 3 passed',r.title)+txt(msg)+meter(stage(id),3)+
 lessonChoices(r,pos)+
 (r.drillAfter&&passed(id)?B('read:d'+id,'Extra practice · '+esc(r.title),'pencil'):'')+
 (e.transfer?evidenceCard(id,!e.ready):'')+
 '<div class="row finishLinks">'+retryLink(id,level)+B('view:'+(state.sessions.length-1),'See drawing','image','help')+'</div>'+
 B('go:path','Learning path','layers','help'))
}
function evidenceLog(d){
 const e=d.evidence;if(!e||d.study)return '';
 return '<div class="callout stack"><b>'+(!e.complete?'Practice':e.assisted?'With help':'Unaided self-review')+'</b>'+e.checks.map((t,i)=>'<div class="reviewLine">'+I(e.results[i]?'circle-check':'circle-dashed')+'<span>'+esc(t)+'</span></div>').join('')+(e.note?txt(e.note):'')+(e.includes||[]).map(k=>txt('Applied · '+titleOf(k))).join('')+'</div>'
}
function showMastery(){
 modal(heading('Learning progress','What counts as mastery?')+txt('All tasks stay open. The three practice ticks show what you completed. Earlier ticks are kept. New evidence is tracked separately.')+
 [['Introduced','Open the lesson or skill.'],['Practised','Save a first drawing. Worked examples and tracing count as practice.'],['Independent','Meet the checks on a fresh page without help.'],['Transfer demonstrated','Also solve the challenge on a different subject unaided.'],['Retained','Repeat either unaided task at least seven days after both successes. Change the subject or viewpoint again.'],['Integrated','Show the skill in an unaided workout or subject project and identify it during review.']].map(([k,t],i)=>'<div class="flex how"><div class="legend">'+(i+1)+'</div><div><b>'+k+'</b>'+txt(t)+'</div></div>').join('')+txt('Lineform measures your first line exercise and checks for marks. Artistic decisions rely on your own judgement. Compare the drawings yourself or share them with a teacher.')+B('close','Got it','','btn dark'))
}
function studyTask(x,k){
 if(x.skill&&k===1)return 'Without the model, use a second example. '+x.practice+' Check this result. '+x.checks[0];
 if(x.skill&&k===2)return changeBrief[x.skill[0]]+' '+x.checks[0];
 return k?x.independent:x.practice
}
const changeBrief={
 U:'Change your file or setup. Keep a copy showing the decision.',L:'Try the movement in a new direction or at twice the size.',S:'Change the proportions and check the gaps again.',O:'Move your seat and measure the new view before making corrections.',
 D:'Change the frame from wide to tall or tall to wide.',V:'Move the lamp or choose a different surface. Check the result from life.',G:'Choose a different pose and locate its support.',A:'Pick another view or phase of movement.',I:'Use a different reference. Hide it after studying it and check your recall afterwards.',
 W:'Choose a different natural subject or a new viewpoint.',E:'Move the light and observe how the edges change.',H:'Try another palette. Check the result in greyscale as well.',F:'Tilt the object towards you and check which parts shorten.',R:'Use a new head angle or expression.',K:'Change the pose or point of support.',P:'Move your eye level and predict the visible planes.',C:'Rebuild the object at a different angle.',T:'Change the viewpoint without changing the proportions.',N:'Change the setting and ask whether the intention still reads.'
};
function studyBrief(x,k){
 const model=k?'<div class="recall"><p class="small">Try independently first.</p>'+B('model','Show an example','image')+'</div>':examplePicture(x.id,0,true);
 return (x.sheet?'<div class="stack">'+txt(x.practice)+B('sheetAnswer','Compare with example','eye')+'</div>':
 model+'<div class="task"><div class="kicker">'+(k===2?'Change the subject':k?'Independent study':'Your steps')+'</div>'+(x.steps&&!k?'<ol class="stepsList">'+x.steps.map(y=>'<li>'+esc(y)+'</li>').join('')+'</ol>':taskSteps(studyTask(x,k)))+'</div>')+
 (k&&(!x.skill||k===2)?detail('Original setup',txt(x.practice)):'')+
 (x.skill?'<div class="modes">'+['Study','Unaided','Change'].map((name,i)=>B('lab:'+x.id+'_'+i,name,'','', 'aria-pressed="'+(i===k)+'"')).join('')+'</div>':x.independent?B('lab:'+x.id+'_'+(k?'0':'1'),k?'Original task':'Try variation','refresh-cw'):'')+
 detail('What to check',studyCriteria(x.id,k).map(txt).join('')+(x.fix?txt(x.fix):''))+
 B('read:'+x.id,'Study notes & checks','book-open-text')+
 (x.id==='sU01'||x.id[0]==='z'?B('read:still','Still-life reference','image'):'')+
 (!k?mistakeCard(x.skill?.[0]||(x.id.startsWith('p')?x.id[1]:'')):'')+
 (x.skill&&x.illustration&&!k?detail('Related illustration',showExample(lib.examples[x.illustration])):'')+
 (x.parent?B('start:'+x.parent,'Return to lesson','chevron-left'):'')+
 (x.skill&&/^(U0[57]|U1[0123456])$/.test(x.skill)?txt('Use the studio tools or import your work. Keep layered originals in a backup. PNG is a flat copy.'):'')
}
function reviewStudy(){
 const s=studio,x=s.r,checks=studyCriteria(x.id,s.level);
 modal(heading('Review your study',x.title)+'<canvas id="preview" class="work" width="880" height="550"></canvas>'+assessmentHint(s)+
 '<label class="stack small">Before comparing, where might the drawing be off?<textarea id="predict" maxlength="400" placeholder="My prediction"></textarea></label>'+
 detail('Compare with the example',x.sheet?'<img class="wideFig" src="'+PLATES['answer'+x.sheet]+'" alt="Worked sheet">':'<img class="wideFig" alt="Study example" src="'+pictureFor(x.id,s.level).url+'">')+
 checks.map(t=>'<label class="option small"><input class="evidence" type="checkbox"><span>'+esc(t)+'</span></label>').join('')+
 (x.fix?detail('Try this repair',txt(x.fix)):'')+'<label class="stack small">What would you change?<textarea id="revision" maxlength="600" placeholder="One correction"></textarea></label>'+
 integrationList(s)+helpedControl(s)+B('saveStudy','Save study','save','btn primary')+B('close','Keep drawing','','help'));
 watchComparison(s);paint($('preview'),s.strokes,s.id,s.level)
}
function saveStudy(){
 const s=studio,x=s.r;if(!x.study||!hasMarks()||!$('revision'))return;
 const checks=studyCriteria(x.id,s.level);
 const study={prediction:$('predict').value.trim(),note:$('revision').value.trim(),results:Array.from(dlg.querySelectorAll('.evidence'),el=>el.checked),help:!!(s.help||$('withHelp').checked)};
 const evidence=makeEvidence(s,study.results,checks,study.note,true);
 const record={id:s.id,level:s.level,at:Date.now(),pass:false,replay:true,strokes:s.strokes,study,evidence};
 if(!safeStudy(record)){toast('This review needs a fresh page. Keep your draft and try the review again.');return}
 state.sessions.push(record);delete state.drafts[s.k];delete state.learning.help[s.k];
 const pos=nextStudy(x,s.level);
 state.studyCursor=pos;
 if(x.parent){
  const r=keyOf(x.parent),next=nextLesson(r);
  setCourse(courseOf(x.parent));pointCourse(r,next?{id:next.id,level:missing(next.id)}:null)
 }
 save();close();render(x.parent?'path':'library');
 const msg=evidence.complete?(study.help?'Checked with help':'Checked independently'):'Saved for practice';
 const missed=checks.filter((_,j)=>!study.results[j]);
 modal(heading('Saved · '+study.results.filter(Boolean).length+' of '+checks.length+' checks',x.title)+
 txt(msg+'.'+(missed.length?' Revisit this next. '+missed[0]:!evidence.complete?' Add more visible work to meet the drawing check.':''))+
 studyChoices(x,pos)+(isPair(x.id)?pairButton(x.id):'')+
 (x.skill&&evidenceFor(x.id).transfer?evidenceCard(x.id,false):'')+
 '<div class="row finishLinks">'+retryLink(x.id,s.level)+B('view:'+(state.sessions.length-1),'See drawing','image','help')+'</div>')
}
function pathBanner(){
 const n=laneIndex(active()||rows[0]);
 return '<div class="skillPath between"><div><div class="kicker">Alongside your course</div><h3>'+lanes[n][0]+'</h3><p>'+esc(lanes[n][1])+'</p></div><div class="row">'+B('lane:'+n,'Study this group','pencil','btn dark')+B('compass','All 320 skills','layers')+'</div></div>'
}
function evidenceProgress(){
 const ids=[...rows.map(x=>x.id),...lib.skills.map(x=>'s'+x.id)];
 const seen=ids.map(id=>[id,evidenceFor(id)]).filter(([id,e])=>e.label);
 const display=([id,e],retry=false)=>B('take:'+id+'_'+(retry?e.latest.level:e.due||e.independent?2:0),'<span class="grow">'+esc(titleOf(id))+'<small>'+e.label+(e.due?' · '+(e.ready?'Due now':'Recall '+stamp(e.due)):'')+'</small></span>'+I('chevron-right'),'','sourceLink');
 const due=seen.filter(([,e])=>e.due).sort((a,b)=>a[1].due-b[1].due);
 const redo=seen.filter(([,e])=>e.latest?.evidence&&(!e.latest.evidence.complete||e.latest.level>0&&e.latest.evidence.assisted));
 return '<div class="box stack evidencePath"><h3>Evidence of learning</h3>'+txt('This course and the shared skill library. Tap a stage to revisit your work.')+
 (due.length?detail('Recall checks · '+due.length,due.map(x=>display(x)).join(''),due.some(([,e])=>e.ready)):'')+
 (redo.length?detail('Needs another look · '+redo.length,redo.map(x=>display(x,true)).join('')):'')+
 '<div class="stageTiles">'+['Introduced','Practised','Independent','Transfer demonstrated','Retained','Integrated'].map(label=>{const a=seen.filter(([id,e])=>e.label===label);return B('levelList:'+label,'<strong>'+a.length+'</strong><span>'+label+'</span>','','',!a.length?'disabled':'')}).join('')+'</div></div>'
}
function mergeState(local,other){
 const merged={...local,studyCursor:local.studyCursor??other.studyCursor,exam:mergeExam(local.exam||{},other.exam||{},local.topicAnswers||{},other.topicAnswers||{}),topicAnswers:{...other.topicAnswers,...local.topicAnswers},cursor:{...other.cursor,...local.cursor},track:course,drafts:{...local.drafts},sessions:[...local.sessions]};
 const l=local.learning,r=other.learning||{};
 merged.learning={views:{...r.views,...l.views},pairs:{...r.pairs,...l.pairs},help:{...r.help,...l.help}};
 const signature=s=>s.id+'-'+s.level+'-'+s.at;
 const identities=new Map();
 const register=s=>{const key=signature(s);if(!identities.has(key))identities.set(key,[]);identities.get(key).push(s)};
 merged.sessions.forEach(register);
 for(const s of other.sessions){
  const matches=identities.get(signature(s));
  if(matches?.some(d=>d.strokes===s.strokes||JSON.stringify(d.strokes)===JSON.stringify(s.strokes)))continue;
  register(s);merged.sessions.push({...s})
 }
 for(const [key,v] of Object.entries(other.drafts)){
  if(!merged.drafts[key]){merged.drafts[key]=v;continue}
  if(JSON.stringify(v)===JSON.stringify(merged.drafts[key]))continue;
  // Two active pages under one task cannot share a slot. Keep the incoming drawing as an editable sketch.
  const token=key+':'+hashDraft(JSON.stringify(v));
  if(!merged.sessions.some(x=>x.fromDraft===token))merged.sessions.push({id:'free',at:Date.now(),level:0,pass:false,replay:true,strokes:v,fromDraft:token})
 }
 merged.sessions.sort((a,b)=>a.at-b.at);
 const kept=new Set();
 merged.sessions=merged.sessions.map(s=>{
  if(!s.pass||s.replay)return s;
  const key=s.id+'-'+s.level;if(kept.has(key))return {...s,replay:true};kept.add(key);return s
 });
 return merged
}
function hashDraft(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return h>>>0}
function backupOptions(d){
 const apply=merge=>{
  const prior=state,priorCourse=course;
  try{
   const loaded=merge?mergeState(state,d):d;
   if(!valid(loaded))throw Error();
   if(unsafe){if(conflict)collisionWarning();else toast('Storage unavailable. Keep the original backup.');return}
   state=loaded;normalise();
   if(!save(true,()=>toast(merge?'Work combined. Your local drafts stay active.':'Your backup is restored.')))throw Error();
   close();render('path')
  }catch{state=prior;setCourse(priorCourse);toast('Could not read these records. Your work is unchanged.')}
 };
 modal(heading('Backup · '+d.sessions.length+' saved attempts','Bring in your work')+txt('Merge keeps drawings from both devices. If two drafts share a page, the incoming one goes into your sketchbook. Your local settings stay in place.')+B('merge','Merge with this device','layers','btn primary')+B('backup','Back up this device first','file-down')+
 detail('Replace instead',txt('This removes current drawings and progress from this device and loads the selected backup.')+B('replace','Replace with backup','refresh-cw','btn dark')));
 dlg.querySelector('[data-act="merge"]').onclick=()=>apply(true);
 dlg.querySelector('[data-act="replace"]').onclick=()=>apply(false)
}
function evidenceAction(a,b){
 if(a==='read'&&b){
  if(extras.has(b))markOpened(b);
  if(studio?.level>0&&(b==='l'+studio.id||b===studio.id||b.startsWith('v')||b.startsWith('f')||b.startsWith('e')))rememberHelp('Example');
 }
 if(studio&&!studio.test&&a==='grid'&&!studio.grid)rememberHelp('Grid');
 if(studio&&a==='trace'&&!studio.tracing)rememberHelp('Trace');
 switch(a){
 case 'lane':openLane(...b.split('_').map(Number));break;
 case 'compass':pathGuide();break;
 case 'model':modelPanel();break;
 case 'phaseBig':showPhase();break;
 case 'pair':comparePair(b);break;
 case 'recordPair':state.learning.pairs[b]=$('pairNote').value.trim();save();close();toast('Comparison saved with this pair.');break;
 case 'take':{const [id,k]=b.split('_');close();launch(id,+k);break}
 case 'combine':{const r=keyOf(b);close();launch(workoutAt(courseOf(b),r.section),2);break}
 case 'fresh':{
 const s=studio;
 const reset=()=>{delete state.learning.help[s.k];save();close();launch(s.id,s.level)};
 if(!s.strokes.length){reset();break}
 modal(heading('Independent attempt','Start a fresh page?')+txt('This keeps your current work as a practice sketch and opens a clean drawing.')+B('restartAttempt','Save sketch & restart','refresh-cw','btn dark')+B('close','Keep drawing','','help'));
 dlg.querySelector('[data-act="restartAttempt"]').onclick=()=>{state.sessions.push({id:'free',at:Date.now(),level:0,pass:false,replay:true,strokes:s.strokes});delete state.drafts[s.k];reset()};break
 }
 case 'levelList':{
 const ids=[...rows.map(r=>r.id),...lib.skills.map(x=>'s'+x.id)].filter(id=>evidenceLabel(id)===b);
 modal(heading('Evidence of learning',b)+ids.map(id=>B('take:'+id+'_'+(evidenceFor(id).independent?2:1),esc(titleOf(id)),'pencil','btn outline')).join(''));break
 }
 case 'editSketch':{const d=state.sessions[+b];if(!d)return;
 if(state.drafts.free?.length)state.sessions.push({id:'free',level:0,at:Date.now(),strokes:state.drafts.free,pass:false,replay:true});
 state.drafts.free=JSON.parse(JSON.stringify(d.strokes));save();close();launch('free');break}
 default:return false
 }
 return true
}
