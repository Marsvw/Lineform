'use strict';
window.PRACTICALS=[
 {id:'T1',section:1,title:'The print room',practice:'Face the back wall of a small print room. Draw three floor seams running away from you, a low flat-front cabinet against one side and an upright roll of paper on top. Show the top of both objects.',
 checks:['The three seams and cabinet depth edges aim at one point on the horizon.','The cabinet front closes cleanly. Its front edges stay horizontal and vertical.','The roll sits on the cabinet. Its sides touch the curves of both rims without sharp corners.','I can follow each visible front edge as one deliberate mark without repeated patching.'],lessons:['B03','B05','B07','B01']},
 {id:'T2',section:2,title:'The turning platform',practice:'Look slightly down at a rectangular pallet turned corner-first. Turn a smaller carton a different way on it. Put a round inspection hatch on the top of the carton and a striped ball beside it.',
 checks:['Each pair of parallel horizontal edges narrows in the distance. All directions meet the same eye level when extended.','The smaller carton has its own two directions and rests flat on the pallet.','The hatch looks circular in the tilted top plane and has a visible rim.','The stripe curves around the ball. Overlaps show which object is nearest.'],lessons:['B08','B11','B12','B14']},
 {id:'T3',section:3,title:'A desk organiser',practice:'Design a chunky pen holder with a broad base and a narrower rounded top. Cut a deep square pencil well into the top and remove a step from one side to make a shelf. Leave light construction visible.',
 checks:['The original enclosing block remains easy to identify.','Both sides taper gradually and the rounded corners meet straight edges smoothly.','The pencil well has a rim and inner walls that descend into the solid.','The step reveals a horizontal ledge and a vertical cut face aligned to the block.'],lessons:['B16','B20','B24','B23']},
 {id:'T4',section:4,title:'A soft curled creature',practice:'Invent a long, soft creature curling towards you and back behind itself. Add three bands along its body. Beside it, show the same creature squashed under a low arch.',
 checks:['A single flowing path explains how the body turns from head to tail.','The bands wrap around the changing width and turn with the body.','At the crossing, the nearer contour continues and hides part of the far contour.','The second creature spreads sideways where it flattens and still looks like the same volume.'],lessons:['B27','B29','B30','B28']},
 {id:'T5',section:5,title:'The hose station',practice:'Construct a hose reel on a square base. Add an upright bracket, a horizontal drum through it, a round hole through the visible end and a hose winding off onto the ground.',
 checks:['The bracket rests on the base with a clear contact edge.','The drum and its support share a believable axis through the joint.','The spindle hole reveals a curved inside wall, with the far rim partly hidden.','The hose wraps in contact with the drum, separates, then rests on the floor.'],lessons:['B34','B36','B40','B43']},
 {id:'T6',section:6,title:'A mobile workshop',practice:'Study a household object. Draw its main solids in a small thumbnail. Turn it in your imagination into a mobile workshop. Show a person operating a hinged part and a second tiny view of how it opens.',
 checks:['A few simple masses in the thumbnail explain the original object.','The new viewpoint preserves the original proportions and physical connections.','The hinge stays fixed while the moving part changes angle and clears the body.','The operator can reach the controls and balance over the ground at a convincing scale.'],lessons:['B44','B50','B47','B49']}
];
window.PRACTICALS.push(...(window.INTERMEDIATE_PRACTICALS||[]));


const tests=window.BEGINNER_TEST;
const testTrack=n=>n<=10?(n>6?'intermediate':'beginner'):(n>=31?'intermediate':'beginner');
const testSection=n=>n<=10?(n>6?n-6:Number(n)):(n-11)%10+1;
const testUnit=n=>n<=10?courses[testTrack(n)].units[testSection(n)-1]:graduationDomains[PRACTICALS[n-1].domain].name;
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const scoreDraw=d=>d.rubric.filter(Boolean).length;
const lastPractical=n=>state.sessions.reduce((latest,s)=>s.id==='T'+n&&(!latest||s.at>=latest.at)?s:latest,null);
const examDelay=7*24*60*60*1000;
const visualQuiz=n=>n===51||n===52;
const quizTrack=n=>visualQuiz(n)?(n===51?'beginner':'intermediate'):testTrack(n);
const testName=n=>visualQuiz(n)?'Visual diagnosis':testUnit(n);
const sectionRecord=n=>state.exam[n]||{answers:{},done:false,seed:0};
const questions=(n,form=sectionRecord(n).form||0)=>visualQuiz(n)?visualTests[form].slice(n===51?0:10,n===51?10:20):
 (n>6?window.INTERMEDIATE_TEST:tests).filter(q=>keyOf(q.id).section===testSection(n));
const answered=(rec,q)=>[0,1,2].includes(rec.answers[q.id]);
const scored=(rec,list)=>list.filter(q=>rec.answers[q.id]===0).length;
const quizLabel=n=>n>52?'Subject checks':testName(n);
const requiredChecks=t=>t.required||[null,[0,2],[0,1],[2,3],[0,3],[1,3],[2,3],[0,1],[0,2],[1,3],[2,3]][t.section];
const drawingMeets=d=>!!d&&scoreDraw(d)>=3&&!d.feedback?.help&&!d.feedback?.thin&&requiredChecks(keyOf(d.id)).every(i=>d.rubric[i]);
const recordObject=r=>!!r&&typeof r==='object'&&!Array.isArray(r);
function validPractical(s){
 if(!Array.isArray(s.rubric)||s.rubric.length!==4||!s.rubric.every(x=>typeof x==='boolean'))return false;
 const f=s.feedback;
 if(f===undefined)return Number(s.id.slice(1))<=10;
 return recordObject(f)&&['help','thin'].every(k=>typeof f[k]==='boolean')&&['note','change'].every(k=>typeof f[k]==='string'&&f[k].length<=700)
}
// Version 1 allowed only ten numbered sections. Keep the original boundaries for old backup validation.
const oldExamGroups=[[],...[['B',1,7,'W1'],['B',8,15,'W2'],['B',16,26,'W3'],['B',27,32,'W4'],['B',33,43,'W5'],['B',44,50,'W6'],['I',1,6,'J1'],['I',7,12,'J2'],['I',13,20,'J3'],['I',21,30,'J4']].map(([letter,a,b,w])=>[...Array.from({length:b-a+1},(_,i)=>letter+String(a+i).padStart(2,'0')),w])];
const allowedQuizIds=n=>questions(n,0).map(q=>q.id);
const oldOrNew=(n,v,list)=>Object.keys(v.answers).every(id=>list.includes(id)&&answered(v,{id}))&&(!v.done||list.every(id=>answered(v,{id})));
function validQuiz(n,v,archive=false,legacy=false){
 if(!recordObject(v)||typeof v.done!=='boolean'||!recordObject(v.answers))return false;
 if(!archive&&!Number.isSafeInteger(v.seed))return false;
 if(v.at!==undefined&&(!Number.isSafeInteger(v.at)||v.at<0||v.at>8640000000000000))return false;
 if(v.form!==undefined&&![0,1].includes(v.form))return false;
 if(archive&&[53,54].includes(n))return oldOrNew(n,v,lib.topics.map(t=>t.code+(n-53)));
 if(!Number.isInteger(n)||!(n>=1&&n<=10||visualQuiz(n)))return false;
 return oldOrNew(n,v,allowedQuizIds(n))||!!((legacy||archive)&&n<=10&&oldOrNew(n,v,oldExamGroups[n]))
}
function examValid(exam){
 return recordObject(exam)&&Object.entries(exam).every(([n,v])=>{
  if(n==='revision')return v===2;
  if(n==='history')return Array.isArray(v)&&v.every(h=>recordObject(h)&&validQuiz(h.n,h,true));
  if(n==='topicSeeds')return Array.isArray(v)&&v.length===2&&v.every(Number.isSafeInteger);
  return /^(?:[1-9]|10|51|52)$/.test(n)&&validQuiz(+n,v,false,exam.revision!==2)
 })
}
function freshSeed(){return 1+Math.floor(Math.random()*2147483645)}
// Avalanche each question separately before Fisher–Yates. Consecutive IDs no longer expose seed parity.
function quizOrder(seed,index){
 let x=(seed+Math.imul(index+1,0x9e3779b9))|0;
 x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);x=(x^(x>>>15))>>>0;
 const order=[0,1,2];
 for(let j=2;j>0;j--){const k=x%(j+1);x=Math.floor(x/(j+1));[order[j],order[k]]=[order[k],order[j]]}
 return order
}
function topicOrder(level,index){
 if(!state.exam.topicSeeds){state.exam.topicSeeds=[freshSeed(),freshSeed()];save()}
 return quizOrder(state.exam.topicSeeds[level],index)
}
function previousQuiz(exam,n,v){
 if(!v||!Object.keys(v.answers).length)return;
 const row={n,answers:{...v.answers},form:v.form||0,done:v.done,at:v.at||0};
 (exam.history??=[]).push(row)
}
function topicSnapshot(topics,level){
 const answers=Object.fromEntries(Object.entries(topics||{}).filter(([k])=>k[1]===String(level)));
 return {answers,done:Object.keys(answers).length===19,at:Date.now()}
}
function archiveTopic(level){
 previousQuiz(state.exam,53+level,topicSnapshot(state.topicAnswers,level));
 state.exam.topicSeeds??=[freshSeed(),freshSeed()];state.exam.topicSeeds[level]=freshSeed()
}
function migrateExam(source){
 if(source?.revision===2)return source;
 const target={...source,revision:2},old={};
 for(let n=1;n<=10;n++)if(target[n])old[n]=target[n];
 const moved=Object.entries(old).filter(([key,r])=>{
  const ids=allowedQuizIds(+key),before=oldExamGroups[key];
  return oldOrNew(+key,r,before)&&(before.length!==ids.length||before.some(id=>!ids.includes(id)))
 });
 if(!moved.length)return target;
 // Save submitted v1 results as submitted. Carry each canonical answer to its new section.
 const answers=new Map();
 for(const [key,r] of Object.entries(old)){
  for(const [id,value] of Object.entries(r.answers))answers.set(id,{value,done:r.done});
  if(moved.some(([k])=>k===key))previousQuiz(target,+key,r)
 }
 for(let n=1;n<=10;n++){
  const ids=allowedQuizIds(n),found=ids.filter(id=>answers.has(id));
  // All answers in an unfinished quiz may now belong to a different section.
  if(!found.length){if(old[n]&&Object.keys(old[n].answers).length)delete target[n];continue}
  const done=ids.every(id=>answers.get(id)?.done===true);
  target[n]={seed:old[n]?.seed??freshSeed(),answers:Object.fromEntries(found.map(id=>[id,answers.get(id).value])),done,at:old[n]?.at||0}
 }
 return target
}
function normaliseExam(){state.exam=migrateExam(state.exam)}
function mergeExam(a,b,localTopics={},incomingTopics={}){
 const copy=data=>JSON.parse(JSON.stringify(migrateExam(data)));
 const out=copy(a),other=copy(b);
 out.history=[...(out.history||[]),...(other.history||[])];
 for(const n of [1,2,3,4,5,6,7,8,9,10,51,52]){
  if(!other[n])continue;
  if(!out[n]){out[n]=other[n];continue}
  const old=out[n],next=other[n];
  if(JSON.stringify(old)===JSON.stringify(next))continue;
  const sameAttempt=old.seed===next.seed&&(old.form||0)===(next.form||0);
  if(sameAttempt){
   const conflicts=Object.keys(next.answers).some(k=>old.answers[k]!==undefined&&old.answers[k]!==next.answers[k]);
   if(!old.done&&!next.done){
    if(conflicts)previousQuiz(out,n,next);
    old.answers={...next.answers,...old.answers};
   }else{
    const useNext=next.done&&(!old.done||(next.at||0)>(old.at||0));
    if(conflicts)previousQuiz(out,n,useNext?old:next);
    if(useNext)out[n]=next
   }
   continue
  }
  // An older unfinished backup must not turn a marked quiz back into a draft.
  // A different retake can supersede it if that result is in its history.
  const laterRetake=!next.done&&old.at&&other.history?.some(h=>h.n===n&&h.done&&h.at>=old.at);
  if(old.done&&(laterRetake||next.done&&(next.at||0)>(old.at||0))){previousQuiz(out,n,old);out[n]=next}
  else previousQuiz(out,n,next)
 }
 for(const level of [0,1]){
  const local=topicSnapshot(localTopics,level),remote=topicSnapshot(incomingTopics,level);
  if(Object.keys(local.answers).length&&Object.keys(remote.answers).length&&Object.entries(remote.answers).some(([k,v])=>local.answers[k]!==v)){
   local.at=remote.at=0;previousQuiz(out,53+level,local);previousQuiz(out,53+level,remote)
  }
 }
 if(!out.topicSeeds&&other.topicSeeds)out.topicSeeds=other.topicSeeds;
 out.history=Array.from(new Map(out.history.map(h=>[JSON.stringify(h),h])).values());
 return out
}
function sectionStatus(n){
 const rec=sectionRecord(n),list=questions(n),sent=rec.done,d=visualQuiz(n)?null:lastPractical(n);
 const correct=scored(rec,list),filled=list.filter(q=>answered(rec,q)).length;
 return {n,rec,list,sent,d,correct,filled,conceptOK:sent&&correct/list.length>=.8,drawingOK:drawingMeets(d)}
}
function graduationStatus(i){
 const {n}=graduationDomains[i];
 const attempts=state.sessions.filter(s=>s.id==='T'+n||s.id==='T'+(n+10)).sort((a,b)=>a.at-b.at);
 const latest=attempts.at(-1),independent=attempts.filter(drawingMeets);
 const both=[n,n+10].every(x=>independent.some(s=>s.id==='T'+x));
 const retained=both&&independent.some(s=>s.id!==independent[0].id&&s.at-independent[0].at>=examDelay ||
   s.id!==independent.at(-1).id&&independent.at(-1).at-s.at>=examDelay);
 const due=independent.length&&!retained?independent[0].at+examDelay:0;
 const next=independent.length?(independent[0].id==='T'+n?n+10:n):latest?.id==='T'+n?n+10:n;
 return {i,n,attempts,latest,both,retained,independent,next,due}
}
function graduationLabel(r){
 return r.retained?'Rechecked after a week':r.both?'Two subjects':r.independent.length?'One subject':r.latest?.feedback?.help?'With help':r.latest?'Revise':'Open'
}
function quizHistory(advanced){
 const history=(state.exam.history||[]).filter(h=>(h.n>52?h.n===54:quizTrack(h.n)==='intermediate')===advanced);
 if(!history.length)return '';
 return '<details class="result examHistory"><summary>Earlier quizzes · '+history.length+'</summary>'+history.slice().reverse().map(h=>{
  const values=Object.values(h.answers),wrong=Object.keys(h.answers).filter(k=>h.answers[k]!==0);
  const concept=id=>h.n>52?topics.get(id[0]).name:visualQuiz(h.n)?graduationDomains[Number(id.slice(1))-1].name:keyOf(id).title;
  return '<div class="examPast"><b>'+quizLabel(h.n)+' · '+values.filter(v=>v===0).length+' / '+values.length+'</b><p class="small">'+(h.at?stamp(h.at):'Earlier version or import')+' · '+(h.done?'Graded':'In progress')+(wrong.length?' · Revisit '+wrong.map(concept).map(escapeText).join(', '):'')+'</p></div>'
 }).join('')+'</details>'
}

function examHome(){
 const advanced=course==='intermediate',sections=entry.units.length,amount=entry.list.length;
 const all=entry.units.map((x,j)=>sectionStatus(j+1+(advanced?6:0)));
 const sum=fn=>all.reduce((total,row)=>total+fn(row),0);
 const marked=sum(x=>x.sent?x.list.length:0),correct=sum(x=>x.sent?x.correct:0),drawings=sum(x=>x.d?1:0),points=sum(x=>x.d?scoreDraw(x.d):0);
 const complete=all.every(x=>x.sent&&x.d);
 const retry=all.filter(x=>x.sent&&!x.conceptOK||x.d&&!x.drawingOK);
 const headline=complete?(retry.length?'Review '+retry.length+' section'+(retry.length===1?'':'s'):advanced?'All four targets met':'All six targets met'):'Construction checks';
 const visual=sectionStatus(advanced?52:51);
 const profile=Array.from({length:10},(_,j)=>graduationStatus((advanced?10:0)+j));
 const shown=profile.filter(r=>r.independent.length).length,twice=profile.filter(r=>r.both).length,retained=profile.filter(r=>r.retained).length;
 const recommended=profile.find(r=>!r.latest)||profile.find(r=>!r.independent.length)||profile.find(r=>!r.both)||profile.find(r=>r.due&&r.due<=Date.now());
 const recheck=profile.filter(r=>r.due).sort((a,b)=>a.due-b.due)[0];
 const diagnosis=visual.sent?'Review · '+visual.correct+'/10':visual.filled?'Resume · '+visual.filled+'/10':'Start · 10 questions';
 return '<main class="base w exam"><div class="examIntro"><div>'+tabs()+'<h1>'+entry.name+' assessment</h1><p>Choose a drawing, diagnose a picture or check a course section. Everything stays open. Your work saves on this device.</p></div>'+B('testhelp','Scoring guide','circle-help','btn outline')+'</div>'+
 '<div class="assessmentIntro"><div><div class="kicker">Graduation portfolio</div><h2>'+shown+' of 10 areas demonstrated</h2>'+meter(shown,10)+'<p>'+twice+' with two subjects · '+retained+' rechecked after a week</p><p class="small">Self-assessed drawings. Try both briefs for each area. Leave seven days between attempts to check retention.</p>'+
 (recommended?B('profile:'+recommended.i,'Suggested · '+graduationDomains[recommended.i].name,'chevron-right','btn dark'):recheck?'<b>Next recheck · '+stamp(recheck.due)+'</b>':'<b>All ten areas rechecked. Review your drawings side by side.</b>')+'</div>'+
 '<div class="visualIntro"><div class="kicker">Visual diagnosis</div><h2>Read the drawing</h2><p>Look for evidence in a diagram. On a retake, tackle a different question about the same picture.</p>'+B((visual.sent?'report:':'questions:')+visual.n,diagnosis,'image','btn outline')+'</div></div>'+
 '<div class="gradGrid">'+profile.map(r=>B('profile:'+r.i,'<span class="numDisc '+(r.retained?'done':'')+'">'+(r.retained?I('check'):pad(r.i%10+1))+'</span><span class="grow"><b>'+graduationDomains[r.i].name+'</b><small>'+graduationLabel(r)+(r.independent.length&&r.latest&&!drawingMeets(r.latest)?' · Latest needs review':'')+(state.drafts['T'+r.n]||state.drafts['T'+(r.n+10)]?' · Draft':'')+(visual.sent&&visual.rec.answers['V'+(r.i+1)]!==0?' · Review concept':'')+'</small></span>'+I('chevron-right',16),'','gradArea')).join('')+'</div>'+
 '<div class="examIntro"><div><div class="kicker">Section tests</div><h2>'+headline+'</h2><p>'+amount+' concept questions · '+sections+' construction drawings</p></div></div>'+
 '<div class="scoreband"><div><b>'+marked+' / '+amount+'</b><span>Questions graded</span>'+meter(marked,amount)+'</div><div><b>'+(marked?correct+' / '+marked:'—')+'</b><span>Correct answers</span>'+meter(correct,marked||1)+'</div><div><b>'+drawings+' / '+sections+'</b><span>Drawings reviewed</span>'+meter(drawings,sections)+'</div><div><b>'+(drawings?points+' / '+(4*drawings):'—')+'</b><span>Self-rated criteria met</span>'+meter(points,4*drawings||1)+'</div></div>'+
 (retry.length?'<p class="alert">Review '+retry.map(x=>testUnit(x.n)).join(', ')+'. Open the results to see specific skills to practise.</p>':complete?'<p class="alert">All section targets met. Use a new portfolio subject to check how well the skill travels.</p>':'')+
 '<div class="testlist">'+all.map(({n,rec,list,sent,d,correct,filled,conceptOK,drawingOK})=>{
 const questionLabel=sent?'Review '+correct+'/'+list.length:filled?'Resume '+filled+'/'+list.length:'Quiz · '+list.length;
 const drawLabel=state.drafts['T'+n]?.length?'Resume drawing':d?'Draw again':'Draw';
 return '<div class="testrow"><span class="numDisc '+(conceptOK&&drawingOK?'done':'')+'">'+(conceptOK&&drawingOK?I('check'):pad(testSection(n)))+'</span><div class="grow"><h3>'+testUnit(n)+'</h3><p>'+PRACTICALS[n-1].title+(d?' · '+scoreDraw(d)+'/4 self-rated':'')+'</p></div><div class="examActions">'+B((sent?'report:':'questions:')+n,questionLabel,sent?'list-checks':'book-open','btn outline')+B('start:T'+n,drawLabel,'pencil','btn dark')+((d||sent)?ib('report:'+n,'chart-no-axes-column','Section '+testSection(n)+' results'):'<span class="emptyAction"></span>')+'</div></div>'
 }).join('')+'</div>'+topicQuizStrip()+quizHistory(advanced)+'<div class="row">'+B('go:path','Back to courses','book-open','btn outline')+(complete&&!advanced?B('inter','Try intermediate','chevron-right','btn primary'):'')+'</div></main>'
}
function testGuide(){
 modal('<div class="kicker">'+entry.name+' assessment</div><h2>Reading your results</h2><p><b>Drawings</b> · Mark only evidence you see. A target needs at least three of four checks, including both marked Required, enough visible work and an attempt without extra help. Using a requested subject or reference is allowed. Earlier section drawings keep their original checks and show when help was unrecorded.</p><p><b>Portfolio</b> · One independent result demonstrates an area by self-assessment. For stronger evidence, use both subjects and repeat after seven days. Your strongest evidence and latest attempt appear separately.</p><p><b>Quizzes</b> · Aim for 80% in each section and on the visual test. The 19 subject questions are separate. Retakes preserve earlier answers. A quiz measures recognition, and cannot establish drawing ability.</p><p>These are practice benchmarks. Nothing unlocks or closes based on your score.</p>'+B('close','Got it','','btn dark'))
}
function examPage(n,body){
 setCourse(quizTrack(n));close();studio=null;document.body.classList.remove('inStudio');screen='test';
 const kicker=visualQuiz(n)?'Visual diagnosis':(n>10?'Portfolio ':'Section ')+pad(testSection(n))+' · '+testUnit(n);
 app.innerHTML=navigation()+'<main class="w" id="examPage">'+B('go:test','All assessments','chevron-left','help')+'<div class="kicker">'+kicker+'</div>'+body+'</main>';window.scrollTo(0,0)
}
function reviewChecklist(t,d){
 return t.checks.map((text,k)=>{
  const needed=requiredChecks(t).includes(k),miss=d&&!d.rubric[k];
  const link=miss?(t.graduation?skillLink(graduationDomains[t.domain].links[k]):B('start:'+t.lessons[k],'Practise '+keyOf(t.lessons[k]).title,'pencil','help learnLink')):'';
  return '<div class="reviewLine">'+I(d&&d.rubric[k]?'circle-check':'circle-dashed')+'<div>'+(needed?'<b class="examRequired">Required</b> ':'')+text+(link?'<br>'+link:'')+'</div></div>'
 }).join('')
}
function practicalHint(t){
 const guidance=t.graduation?'Use the references named in the brief. Keep any comparisons together on your page.':'Work independently. Use a real object when the prompt calls for one.';
 return '<p class="small">'+guidance+' Aim for three checks including both marked Required.</p><details class="examRubric"><summary>What to check</summary><div class="stack">'+reviewChecklist(t)+'</div></details>'
}
function practicalFeedback(d){
 return '<p><b>'+(drawingMeets(d)?'Drawing target met':d.feedback?.thin?'Add more visible work':d.feedback?.help?'Practice with support':'Revise this drawing')+'</b> · '+scoreDraw(d)+'/4 self-rated'+(!d.feedback?' · Help unrecorded':'')+'</p>'+
 (d.feedback?.note?'<p class="small examNote"><b>Observation</b> · '+escapeText(d.feedback.note)+'</p>':'')+
 (d.feedback?.change?'<p class="small examNote"><b>Next change</b> · '+escapeText(d.feedback.change)+'</p>':'')
}
function forwardButton(action,label){
 return B(action,label,'chevron-right','btn primary examForward')
}
function nextPortfolio(start,limit){
 for(let j=start;j<limit;j++){
  if(!graduationStatus(j).both)return forwardButton('profile:'+j,'Next area · '+graduationDomains[j].name)
 }
 return forwardButton('go:test','Return to assessments')
}
function graduationPage(i,selected){
 const group=graduationDomains[i],r=graduationStatus(i),{n,latest,attempts,independent}=r;
 const row=(selected!==undefined&&attempts.includes(state.sessions[selected]))?state.sessions[selected]:latest;
 const task=row?keyOf(row.id):PRACTICALS[n-1],first=independent[0];
 const due=r.due;
 const comparison=row&&attempts.findLast(x=>x!==row&&x.id!==row.id)||attempts.findLast(x=>x!==row);
 const visual=sectionStatus(i<10?51:52);
 const implication=!first?'Show both required decisions and one more in a drawing of your own.':r.retained?'You have evidence on two subjects with at least a week between successful attempts.':'Try brief '+(first.id==='T'+n?'B':'A')+(Date.now()<due?' on or after '+stamp(due):' now')+' to check what stayed with you.';
 const other=latest?.id==='T'+n?n+10:n;
 const forward=!latest?'':attempts.some(d=>d.id==='T'+other)?nextPortfolio(i+1,i<10?10:20):
  forwardButton('start:T'+other,(state.drafts['T'+other]?.length?'Resume':'Next')+' · '+PRACTICALS[other-1].title);
 examPage(n,'<h1>'+group.name+'</h1><div class="box stack reportBlock"><div class="between"><b>'+graduationLabel(r)+'</b><span>'+attempts.length+' saved</span></div>'+forward+'<p>'+implication+'</p>'+
 (visual.sent?'<p class="small">Visual check · '+(visual.rec.answers['V'+(i+1)]===0?'Correct':'Review the diagram')+' '+B('report:'+visual.n,'Open results','chevron-right','help')+'</p>':'')+
 [n,n+10].map((num,v)=>{
  const t=PRACTICALS[num-1],d=lastPractical(num);
  return '<section class="gradBrief"><div class="kicker">Brief '+(v?'B':'A')+(d?' · '+(drawingMeets(d)?'Target met':'Reviewed'):'')+'</div><h3>'+t.title+'</h3>'+taskSteps(t.practice)+B('start:'+t.id,state.drafts[t.id]?.length?'Resume drawing':d?'Draw again':'Draw brief '+(v?'B':'A'),'pencil','btn '+(num===r.next&&(!r.both||due&&due<=Date.now())?'dark':'outline'))+'</section>'
 }).join('')+'</div>'+
 '<section class="box stack reportBlock"><h2>'+(row?row===latest?'Latest review':'Earlier review':'What to check')+'</h2>'+
 (row?'<div class="examCompare">'+[row,comparison].filter(Boolean).map((d,k)=>'<button class="gradSheet" data-act="view:'+state.sessions.indexOf(d)+'"><canvas class="work" id="gradSheet'+k+'" width="800" height="500"></canvas><b>'+keyOf(d.id).title+'</b><span>'+stamp(d.at)+' · '+scoreDraw(d)+'/4</span></button>').join('')+'</div>'+practicalFeedback(row):'')+
 reviewChecklist(task,row)+(row?'<p class="alert"><b>Try this adjustment</b> · '+group.repair+'</p>':'')+
 (attempts.length>1?'<details class="result"><summary>Review previous drawings</summary>'+attempts.slice().reverse().map(d=>B('profile:'+i+'-'+state.sessions.indexOf(d),keyOf(d.id).title+' · '+stamp(d.at)+' · '+scoreDraw(d)+'/4','image','lesson')).join('')+'</details>':'')+
 '<div class="row">'+group.links.map(skillLink).join('')+'</div></section>'+B('go:test','Back to assessments','chevron-left','btn outline'));
 if(row)[row,comparison].filter(Boolean).forEach((d,k)=>paint($('gradSheet'+k),d.strokes,d.id,0))
}

function beginQuiz(n){
 const prev=state.exam[n];
 previousQuiz(state.exam,n,prev);
 state.exam[n]={answers:{},done:false,seed:freshSeed(),form:visualQuiz(n)&&prev?1-(prev.form||0):0};save()
}
function question(n,index){
 if(!state.exam[n])beginQuiz(n);
 const {rec,list,filled}=sectionStatus(n);
 if(rec.done)return report(n);
 let idx=index??list.findIndex(q=>!answered(rec,q));
 if(idx<0||idx>=list.length)idx=list.length-1;
 const q=list[idx],selected=rec.answers[q.id],last=idx===list.length-1,order=quizOrder(rec.seed,idx);
 const remaining=list.findIndex((x,j)=>j!==idx&&!answered(rec,x));
 const advance=!last?B('question:'+n+'-'+(idx+1),'Next','chevron-right','btn primary'):
  remaining>=0?B('question:'+n+'-'+remaining,'Go to '+(remaining+1),'chevron-right','btn primary'):
  B('grade:'+n,visualQuiz(n)?'Grade test':'Grade section','check','btn primary',filled===list.length?'':'disabled');
 examPage(n,'<div class="box quizbox '+(q.svg?'visualTest':'')+'"><div class="between"><b>Question '+(idx+1)+' of '+list.length+'</b><span class="sub">'+filled+' answered</span></div>'+meter(filled,list.length)+'<h2>'+escapeText(q.q)+'</h2>'+(q.svg||'')+'<div class="options">'+order.map((k,j)=>B('answer:'+n+'-'+idx+'-'+k,'<span>'+(q.svg?j+1:['A','B','C'][j])+'</span>'+escapeText(q.answers[k]),'','answer','aria-pressed="'+(selected===k)+'"')).join('')+'</div>'+
 (last&&remaining<0&&filled<list.length?'<p class="small answerPrompt">Choose an answer to finish the quiz.</p>':'')+
 '<div class="between">'+B('question:'+n+'-'+(idx-1),'Previous','chevron-left','btn outline',idx===0?'disabled':'')+advance+'</div></div>'+
 '<div class="jump">'+list.map((x,j)=>B('question:'+n+'-'+j,String(j+1),'','iconbtn '+(idx===j?'currentQ':answered(rec,x)?'answered':''),'aria-label="Question '+(j+1)+(answered(rec,x)?', answered':'')+'"')).join('')+'</div>'+(filled===list.length&&!last?B('grade:'+n,visualQuiz(n)?'Grade test':'Grade section','check','btn dark'):'') )
}
function nextAssessment(n){
 if(visualQuiz(n))return n===51?nextPortfolio(0,10):nextPortfolio(10,20);
 const end=n<=6?6:10;
 for(let j=n;j<=end;j++){
  const row=sectionStatus(j);
  const name=j===n?'':testUnit(j)+' · ';
  if(!row.sent)return forwardButton('questions:'+j,'Next · '+name+(row.filled?'Resume quiz':'Start quiz'));
  if(!row.d)return forwardButton('start:T'+j,(state.drafts['T'+j]?.length?'Resume':'Next')+' · '+PRACTICALS[j-1].title)
 }
 const visual=end===6?51:52;
 return sectionStatus(visual).sent?forwardButton('go:test','Return to assessments'):forwardButton('questions:'+visual,'Next · Visual diagnosis')
}
function report(n,selected){
 if(n>10&&!visualQuiz(n))return graduationPage(PRACTICALS[n-1].domain,selected);
 const {rec,list,sent,d:latest,correct,conceptOK}=sectionStatus(n),task=PRACTICALS[n-1];
 const d=task&&state.sessions[selected]?.id===task.id?state.sessions[selected]:latest;
 const attempts=d?state.sessions.filter(x=>x.id===d.id):[];
 const past=attempts.length>1?'<details class="examHistory"><summary>Review other drawings</summary>'+attempts.slice().reverse().filter(x=>x!==d).map(x=>
  B('report:'+n+'-'+state.sessions.indexOf(x),(x===latest?'Latest · ':'')+stamp(x.at)+' · '+scoreDraw(x)+'/4','image','lesson')).join('')+'</details>':'';
 const reviews=sent?list.slice().sort((a,b)=>Number(rec.answers[a.id]===0)-Number(rec.answers[b.id]===0)).map(q=>{
  const answer=rec.answers[q.id],ok=answer===0;
  const label=q.svg?graduationDomains[q.domain].name:keyOf(q.id).title;
  const link=q.svg?B('profile:'+q.domain,'Practise this area','pencil','help learnLink'):B('start:'+q.id,'Practise '+label,'pencil','help learnLink')+B('read:l'+q.id,'Worked example & practice','book-open-text','help learnLink');
  return '<details class="result" '+(ok?'':'open')+'><summary class="'+(ok?'ok':'correction')+'">'+I(ok?'circle-check':'target',17)+(ok?'Correct · ':'Review · ')+label+'</summary><div class="stack"><b>'+escapeText(q.q)+'</b>'+(q.svg||'')+(ok?'':'<p>Your answer was “'+escapeText(q.answers[answer])+'”</p>')+'<div><b>Best answer</b><p>'+escapeText(q.answers[0])+'</p></div><p>'+escapeText(q.why)+'</p>'+link+'</div></details>'
 }).join(''):'';
 examPage(n,'<h1>'+(task?'Section results':'Visual results')+'</h1>'+nextAssessment(n)+(task?'<div class="box stack reportBlock"><h3>'+(d!==latest?'Earlier drawing':'Drawing')+' · '+task.title+'</h3>'+
 (d?practicalFeedback(d)+'<p class="small">'+task.practice+'</p><canvas id="reviewImage" width="1200" height="750" class="work"></canvas>'+reviewChecklist(task,d):'<p>Apply the ideas to a new drawing and check it against four criteria.</p>')+
 (d?'<div class="row">'+B('start:T'+n,state.drafts[task.id]?.length?'Resume drawing':'Draw again','pencil','btn outline')+B('view:'+state.sessions.indexOf(d),'View saved drawing','image')+'</div>'+past:'')+'</div>':'')+
 '<div class="box stack reportBlock"><div class="between"><h3>Concepts</h3><b>'+(sent?correct+' / '+list.length:'—')+'</b></div>'+
 (sent?'<p>'+(conceptOK?'Concept target met.':'Work towards 80% in this section.')+' Open an item for the reasoning and a practice link.</p><div>'+reviews+'</div>'+B('retake:'+n,visualQuiz(n)?'Try the other question set':'Retake this quiz','refresh-cw','btn dark'):'<p>Grade the quiz to see explanations and lessons to revisit.</p>')+'</div>'+B('go:test','All assessments','chevron-left','btn outline'));
 if(d)paint($('reviewImage'),d.strokes,d.id,0)
}
function reviewPractical(){
 const s=studio,t=s.r,thin=typeof hasSubstance==='function'&&!hasSubstance(s);
 const review=s.reviewDraft||{rubric:[],feedback:{}};
 modal('<div class="kicker">Self-assessment</div><h2>'+t.title+'</h2><canvas id="preview" width="880" height="550" class="work"></canvas>'+
 (thin?'<p class="alert">There is too little visible work to count as a demonstration. You can save this attempt and try again.</p>':'')+
 '<p>Mark what you can see. Aim for three checks, including both marked Required.</p>'+
 t.checks.map((text,k)=>'<label class="option small"><input type="checkbox" class="practicalCheck" '+(review.rubric[k]?'checked':'')+'><span>'+(requiredChecks(t).includes(k)?'<b class="examRequired">Required</b> ':'')+text+'</span></label>').join('')+
 '<label class="option small"><input type="checkbox" id="examHelp" '+(s.help?'checked disabled':review.feedback.help?'checked':'')+'><span>I used extra help, tracing or a worked answer. References requested in the brief are allowed.</span></label>'+
 '<label class="stack small">What evidence or feedback stands out?<textarea id="examNote" maxlength="700" placeholder="Name a visible relationship, feedback or source."></textarea></label>'+
 '<label class="stack small">What will you revise?<textarea id="examChange" maxlength="700" placeholder="Choose one change for the next version."></textarea></label>'+
 B('gradeDrawing','Save my review','check','btn primary')+B('close','Keep drawing','','help'));
 $('examNote').value=review.feedback.note||'';
 $('examChange').value=review.feedback.change||'';
 dlg.querySelectorAll('input,textarea').forEach(el=>el.oninput=()=>{s.reviewDraft=readPractical()});
 paint($('preview'),s.strokes,s.id,0)
}
function readPractical(){
 const rubric=Array.from(dlg.querySelectorAll('.practicalCheck'),b=>b.checked);
 const feedback={help:$('examHelp').checked,note:$('examNote').value,change:$('examChange').value};
 return {rubric,feedback}
}
function recordPractical(){
 const s=studio;
 if(!s?.test||!hasMarks()||!$('examHelp'))return;
 const {rubric,feedback}=readPractical();if(rubric.length!==4)return;
 feedback.help=!!s.help||feedback.help;
 feedback.thin=typeof hasSubstance==='function'&&!hasSubstance(s);
 feedback.note=feedback.note.trim();feedback.change=feedback.change.trim();
 state.sessions.push({id:s.id,level:0,pass:false,replay:true,at:Date.now(),strokes:s.strokes,rubric,feedback});
 delete state.drafts[s.k];if(state.learning?.help)delete state.learning.help[s.k];
 save();report(s.r.section)
}
function examAction(a,b){
 const [n,i,k]=(b||'').split('-').map(Number);
 switch(a){
  case 'inter':setCourse('intermediate');save();render('path');break;
  case 'testhelp':testGuide();break;
  case 'profile':graduationPage(n,i);break;
  case 'report':report(n,i);break;
  case 'questions':question(n);break;
  case 'question':question(n,i);break;
  case 'answer':{const q=questions(n)[i],y=window.scrollY;state.exam[n].answers[q.id]=k;save();question(n,i);window.scrollTo(0,y);app.querySelector('.answer[aria-pressed="true"]')?.focus({preventScroll:true});break}
  case 'grade':{const row=sectionStatus(n);if(row.filled!==row.list.length)return true;row.rec.done=true;row.rec.at=Date.now();save();report(n);break}
  case 'gradeDrawing':recordPractical();break;
  case 'retake':modal('<h2>Retake this quiz?</h2><p>Your earlier result stays in quiz history. '+(visualQuiz(n)?'The same diagrams will have a different set of questions.':'You will see the same questions with fresh answer positions.')+'</p>'+B('resetquiz:'+n,'Start a fresh quiz','refresh-cw','btn dark')+B('close','Keep results','','help'));break;
  case 'resetquiz':beginQuiz(n);question(n,0);break;
  default:return false;
 }
 return true
}

