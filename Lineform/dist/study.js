'use strict';
// Keep the three course tasks and the optional skill practices in separate namespaces.
const depth={...window.BEGINNER_DEPTH,...window.INTERMEDIATE_DEPTH};
const lib=window.STUDY,skills=new Map(lib.skills.map(s=>[s.id,s])),groups=new Map(lib.blocks.map(g=>[g.number,g]));
const lessonGuides=new Map(GUIDES.map(x=>[x.id,x])),researchNotes=new Map(RESEARCH.map(x=>[x.id,x]));
const topics=new Map(lib.topics.map(x=>[x.code,x]));
const esc=escapeText;
const sheetData=[
 ['Straight lines and curves','Rehearse each path in the air. Try the straight, C and S routes. Leave the first mark visible to compare with your next one.','The stroke reaches its destination with a continuous curve and no patching.',[1,2,3]],
 ['Measure a silhouette','Treat the pot height as one unit. Compare its width, mark four extremes, then connect the silhouette.','The height-to-width ratio and gaps match the model even if the drawing is a different size.',[4,5,9,11,12,21]],
 ['Turn an ellipse','Use the two crossing axes to turn each ellipse. Aim for four touches in a single sweep.','A smooth curve reaches the guides without pinched or flat ends.',[25,26,44]],
 ['One vanishing point','Use each rectangle as the front of a solid. Aim its depth edges towards V, then close the visible planes.','The depth edges meet at one point. The front faces remain square to you.',[38]],
 ['Above the horizon','Start at the two ends of each near corner. Send the edges towards the two marked points. Decide which horizontal face is visible.','Objects above eye level show their undersides. Corresponding edges converge together.',[39,42,51,52]],
 ['Three value groups','Use a broad brush with light, middle and dark grey. Merge the main light and shadow shapes before details.','The lighting is clear at thumbnail size with three distinct groups.',[8,15,22,23,36,37,54,56,59,60,62,66,68]],
 ['The supporting leg','Find the main movement first. Place the rib cage, pelvis and supporting foot under the load.','A viewer can identify the loaded leg without facial detail or costume.',[10,17,27,31,32,33,48,50,64,67]],
 ['Move the focal point','Make two tiny landscapes with different horizon heights. Shift the strongest contrast and compare where you look first.','A change in placement and contrast sends the eye to a different area.',[6,16,70,71,75,76,77,78,80]]
];
const extras=new Map();
function addStudy(id,title,kind,text,check,other={}){
 const item={id,title,kind,practice:text,checks:Array.isArray(check)?check:[check],study:true,...other};
 extras.set(id,item);catalog.set(id,item)
}
for(const r of allLessons){
 const d=depth[r.id];addStudy('d'+r.id,r.title+' · Application','New application',d.drill,d.check,{parent:r.id,context:d.explain,fix:r.fix})
}
for(const s of lib.skills){
 addStudy('s'+s.id,s.title,'Skill '+s.id,s.practice,s.ready,{context:s.why,fix:s.repair,skill:s.id,illustration:s.lesson})
}
for(const x of Object.values(lib.examples)){
 addStudy('e'+x.id,x.title,'Illustrated study',x.steps.join(' '),x.check,{context:x.concept,fix:x.repair,illustration:x.id,independent:x.transfer,steps:x.steps})
}
for(const x of lib.topics){
 const q=x.challenge;
 addStudy('p'+x.code,x.name,'Topic project',q.task,q.checks.map(c=>c.text),{independent:q.change,context:x.goal,links:q.checks.map(c=>c.id)})
}
for(const x of lib.stages){
 addStudy('z'+x.number,x.name,'Stage project '+x.number,x.project,x.criteria,{independent:x.change,context:x.goal,links:x.hints.map(c=>c.id)})
}
sheetData.forEach(([title,text,check],i)=>addStudy('w'+(i+1),title,'Practice sheet '+(i+1),text,check,{sheet:i+1}));
const relatedSkills=id=>lib.links[id].flatMap(n=>groups.get(n).ids);
const studyRecords=id=>state.sessions.filter(d=>d.id===id&&d.study);
const studyStatus=id=>evidenceLabel(id);
const safeStudy=x=>!extras.has(x.id)||!!(x.study&&Array.isArray(x.study.results)&&(x.study.results.length===extras.get(x.id).checks.length||x.study.results.length===studyCriteria(x.id,x.level).length)&&x.study.results.every(y=>typeof y==='boolean')&&typeof x.study.help==='boolean'&&typeof x.study.note==='string'&&x.study.note.length<=600&&typeof x.study.prediction==='string'&&x.study.prediction.length<=400&&x.replay&&!x.pass&&(x.level===0||x.level===1&&(extras.get(x.id).independent||extras.get(x.id).skill)||x.level===2&&extras.get(x.id).skill));
const reached=()=>new Set(state.sessions.filter(x=>x.study&&x.id[0]==='s').map(x=>x.id.slice(1)));
const txt=t=>'<p>'+esc(t).replaceAll('\n','<br>')+'</p>';
const studyLink=(id,title,sub='',icon='chevron-right')=>B('read:'+id,'<span class="grow">'+esc(title)+(sub?'<small>'+esc(sub)+'</small>':'')+'</span>'+I(icon,17),'','sourceLink');
const chip=(id,title)=>B('read:'+id,esc(title),'','studyChip');
const skillLink=id=>chip('s'+id,id+' · '+skills.get(id).title);
const detail=(label,body,open=false)=>'<details class="reading" '+(open?'open':'')+'><summary>'+esc(label)+'</summary><div class="stack">'+body+'</div></details>';
const heading=(k,title)=>'<div class="kicker">'+esc(k)+'</div><h2>'+esc(title)+'</h2>';
const studyStart=(id,level=0)=>B('lab:'+id+'_'+level,(state.drafts[draftKey(id,level)]?.length?'Resume ':studyRecords(id).some(d=>d.level===level)?'Repeat ':level?'Try ':'Start ')+(level?(keyOf(id).skill?(level===1?'unaided study':'challenge'):'variation'):'practice'),'pencil','btn '+(level?'outline':'primary'));
function groupedSkills(n){
 const g=groups.get(n);
 return detail(g.title,g.ids.map(id=>studyLink('s'+id,id+'  '+skills.get(id).title,studyStatus('s'+id))).join(''))
}
function teachingButton(id){
 const d=depth[id];
 return '<div class="enrich">'+B('read:l'+id,'Worked example & practice','book-open-text','btn outline')+detail('Why it works',txt(keyOf(id).concept)+txt(d.explain))+'</div>'
}
// A picture belongs to a particular task, not just to the subject it teaches.
const demoData=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
function pictureFor(id,level=0){
 const x=keyOf(id);
 let item=window.PROMPT_PICTURES[id+(level?'_1':'')];
 if(item)return {url:demoData(item.art),hint:item.hint,title:x.title,trace:true};
 if(x?.skill&&level&&(item=window.PROMPT_PICTURES[id]))return {url:demoData(item.art),hint:'Starting study · '+item.hint,title:x.title};
 if(x?.sheet)return {url:PLATES['sheet'+x.sheet],hint:'Use the model on the left. Draw in the space on the right.',title:x.title};
 if(x?.illustration){
  const e=lib.examples[x.illustration];return {url:e.image,hint:level?'Use the original illustration to plan your variation.':e.alt,title:e.title}
 }
 if(x&&allLessons.includes(x))return {url:demoData(menuDiagram(id,3)),title:x.title,hint:x.steps[0]};
 return null
}
function taskSteps(text){
 const sentences=String(text).split(/(?<=[.!?])\s+(?=[A-Z0-9“])/);
 return sentences.length===1?txt(text):'<ol class="doSteps">'+sentences.map(t=>'<li>'+esc(t)+'</li>').join(' ')+'</ol>'
}
function examplePicture(id,level=0,tools=false){
 const d=pictureFor(id,level);if(!d)return '';
 const cue=esc(d.hint),src=d.url;
 const label=id[0]==='w'?'Sheet preview':level&&!d.trace?'Original example':'Example';
 return '<div class="promptPic" data-example="'+id+'">'+
 '<div class="picTitle between"><span class="kicker">'+label+'</span>'+(tools?B('hidepic','Hide','eye-off','help','aria-expanded="true"'):'')+'</div>'+
 '<div class="picMain">'+
 B('read:v'+id+'_'+level,'<img src="'+src+'" alt="'+cue.replaceAll('"','&quot;')+'"><span>'+I('maximize-2',16)+'</span>','','plate sourceFigure','aria-label="Enlarge drawing example"')+
 (id[0]==='e'?'':'<p class="firstMark">'+cue+'</p>')+
 (tools&&d.trace?B('trace','Trace on canvas','layers','btn outline traceSwitch','aria-pressed="false"'):'')+
 '</div></div>'
}
function largePicture(spec){
 const [id,n]=spec.split('_'),d=pictureFor(id,+n);
 return heading('Drawing example',d.title)+'<img class="wideFig fullPrompt" src="'+d.url+'" alt="'+esc(d.hint).replaceAll('"','&quot;')+'">'+txt(d.hint)
}
function setTrace(on){
 const s=studio;if(!s?.study)return;
 const d=pictureFor(s.id,s.level);if(!d?.trace)return;
 let img=$('traceLayer');
 if(on){
  if(!img){
   img=document.createElement('img');img.id='traceLayer';img.alt='';img.draggable=false;img.src=d.url;
   $('base').after(img)
  }
  rememberHelp('Example')
 }
 if(img)img.hidden=!on;
 const b=app.querySelector('[data-act="trace"]');b.setAttribute('aria-pressed',String(on));
 b.innerHTML=I('layers',18)+(on?'Remove tracing guide':'Trace on canvas');
 s.tracing=on;
 if(on)toast('Draw over the faint example. Only your marks are saved.')
}
function togglePicture(){
 const b=app.querySelector('[data-act="hidepic"]'),main=app.querySelector('.picMain');
 if(!b||!main)return;
 main.hidden=!main.hidden;b.setAttribute('aria-expanded',String(!main.hidden));
 b.innerHTML=main.hidden?I('eye',16)+'Show':I('eye-off',16)+'Hide';
 if(main.hidden&&studio.tracing)setTrace(false)
}
function lessonStudy(id){
 const r=keyOf(id),d=depth[id],nums=lib.links[id],applied='d'+id;
 const matches=sheetData.map((x,i)=>x[3].some(g=>nums.includes(g))?i+1:0).filter(Boolean);
 const ideas=[...new Set(relatedSkills(id).map(x=>skills.get(x).lesson))];
 const help=d.pages.map(p=>studyLink('g'+p,lessonGuides.get(p).title,'Teaching guide')).join('')+d.refs.map(p=>studyLink('r'+p,researchNotes.get(p).title,'Research · '+p)).join('');
 const advanced=courseOf(id)==='intermediate';
 const here=laneIndex(r),linked=orderedSupport(r);
 const primary=linked.filter(n=>lanes.findIndex(l=>l[2].includes(n))<=here||n===nums[0]);
 const later=linked.filter(n=>!primary.includes(n));
 return heading((advanced?'Intermediate':'Beginner')+' · '+id,r.title)+
 examplePicture(id)+'<div class="theory">'+txt(d.explain)+'</div><h3>Worked example</h3>'+txt(d.example)+
 '<div class="callout stack"><h3>Try a new subject</h3>'+examplePicture(applied)+taskSteps(d.drill)+'<p class="small"><b>Check</b> · '+esc(d.check)+'</p>'+studyStart(applied)+'</div>'+
 mistakeCard(groups.get(nums[0]).track)+
 '<h3>Supporting skills</h3><p class="small">Start with the first group or choose a study to revisit.</p><div>'+primary.map(groupedSkills).join('')+'</div>'+
 (later.length?detail('A look ahead · '+later.length+' more '+(later.length===1?'group':'groups'),later.map(groupedSkills).join('')):'')+
 detail('Illustrated studies · '+ideas.length,ideas.map(k=>studyLink('e'+k,lib.examples[k].title,'Step by step')).join(''))+
 (matches.length?detail('Practice sheets',matches.map(n=>studyLink('w'+n,sheetData[n-1][0],'Draw on the sheet')).join('')):'')+
 detail('Teaching notes & sources',help)+studyLink('m'+(/^[JW]/.test(id)?id:workoutAt(courseOf(id),r.section)),'Section study plan','Projects and related reading','layers')+
 (studio?.id===id?B('close','Back to drawing','pencil','btn dark'):B('start:'+id,'Open lesson','pencil','btn dark'))
}
function indexSkills(ids){
 return '<div class="chipBox">'+ids.map(skillLink).join('')+'</div>'
}
function showExample(e){
 return '<div class="exampleFig"><button class="sourceFigure" data-act="read:f'+e.id+'" aria-label="Enlarge illustration"><img src="'+e.image+'" alt="'+esc(e.alt).replaceAll('"','&quot;')+'"></button></div>'
}
function referenceList(keys){
 return keys.map(k=>{const x=lib.sources[k];return '<div class="citation"><b>'+esc(x.title)+'</b><small>'+esc(x.url)+'</small></div>'}).join('')
}
function studyDetail(x){
 const s=skills.get(x.skill),e=lib.examples[x.illustration],isExample=x.id[0]==='e';
 const topic=s?topics.get(s.code):x.id[0]==='p'?topics.get(x.id.slice(1)):null;
 const libraryWork=studyRecords(x.id);
 const continued=libraryWork.length&&state.studyCursor?.id===x.id&&state.studyCursor.level>0?resumeStudy():'';
 const fix=x.fix?detail('When something looks off',txt(x.fix)):'';
 const body=(isExample?showExample(e)+txt(e.materials)+'<ol class="stepsList">'+e.steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>':examplePicture(x.id)+taskSteps(x.practice))+
 '<div class="row">'+studyStart(x.id)+(x.independent?studyStart(x.id,1):'')+'</div>'+
 (x.context?detail('Why it works',txt(x.context)):'')+(x.independent?detail('Change the problem',taskSteps(x.independent)):'')+
 detail('Check your drawing',studyCriteria(x.id,0).map((t,i)=>'<div>'+txt(t)+(x.links?.[i]?skillLink(x.links[i]):'')+'</div>').join(''))+fix;
 return heading(x.kind,x.title)+continued+body+studyExtras(x)+(topic?mistakeCard(topic.code):'')+
 (s?studyLink('e'+e.id,e.title,'Illustrated study','image')+
 (s.needs.length?detail('Earlier skills to revisit',indexSkills(s.needs)):'')+(s.used_by.length?detail('Builds towards',indexSkills(s.used_by)):'')+
 studyLink('p'+s.code,topic.name,'Topic project')+
 detail('Related course lessons',allLessons.filter(r=>lib.links[r.id].includes(s.block)).map(r=>studyLink('l'+r.id,r.title,courses[courseOf(r.id)].name)).join('')):'')+
 (isExample?detail('Related skills',indexSkills(e.skills)):'')+
 (topic?detail('Further reading',referenceList(topic.sources)):'')+
 (libraryWork.length?detail('Attempts · '+libraryWork.length,libraryWork.slice().reverse().map(a=>B('view:'+state.sessions.indexOf(a),stamp(a.at)+' · '+(a.study.help?'With help':'Independent attempt')+' · '+a.study.results.filter(Boolean).length+'/'+a.study.results.length,'image','btn outline')).join('')):'')
}
let readStack=[];
function openReading(k,goBack=false){
 if(!goBack){
  if(!dlg.open||!$('readMarker'))readStack=[];
  else if(readStack.length)Object.assign(readStack.at(-1),{y:dlg.scrollTop,folds:Array.from(dlg.querySelectorAll?.('details')||[],d=>d.open)});
  readStack.push({k,y:0})
 }
 let body='',id=k.slice(1);
 if(extras.has(k))body=studyDetail(extras.get(k));
 else if(k[0]==='v')body=largePicture(id);
 else if(k[0]==='l')body=lessonStudy(id);
 else if(k[0]==='g'){
  const t=lessonGuides.get(id);
  body=heading('Teaching guide',t.title)+txt(t.summary)+'<div class="readBody">'+t.body.split(/\n\n+/).map(txt).join('')+'</div>'
 }else if(k[0]==='r'&&k!=='refs'){
  const t=researchNotes.get(id);
  body=heading('Research · '+id,t.title)+txt(t.summary)+'<h3>In the studio</h3>'+txt(t.apply)+detail('Selected sources · '+t.sources.length,t.sources.map(s=>'<div class="citation"><b>'+esc(s.title)+'</b><small>'+esc(s.url||'')+'</small></div>').join(''))
 }else if(k[0]==='f'){
  const t=lib.examples[id];body=heading('Study '+id,t.title)+'<img class="wideFig" src="'+t.image+'" alt="">'+txt(t.alt)
 }else if(k[0]==='m'){body=sectionPlan(id)
 }else if(k[0]==='a'){
  const t=topics.get(id),seen=reached();
  body=heading('Topic · '+id,t.name)+txt(t.goal)+studyLink('p'+id,'Apply this topic','Two versions and a review','target')+
  t.blocks.map(n=>{const b=groups.get(n);return '<h3>'+esc(b.title)+'</h3><div>'+b.ids.map(key=>studyLink('s'+key,key+'  '+skills.get(key).title,seen.has(key)?studyStatus('s'+key):'')).join('')+'</div>'}).join('')+detail('Teaching notes & research',relatedReading(...readingTopics[id]))+detail('Further reading',referenceList(t.sources))
 }else if(k==='refs')body=heading('Course references','Reading list')+'<p>Source titles and addresses from the drawing fundamentals export. Select an address to copy it. Reading the original website requires a connection.</p>'+referenceList(Object.keys(lib.sources));
 else if(k==='still'||k==='point')body=plateSeries(k);
 else return;
 const back=readStack.length>1?B('readback','Back','chevron-left','help'):'';
 modal('<div id="readMarker" class="readMarker '+(k[0]==='v'||k[0]==='f'||k==='still'||k==='point'?'big':'')+'">'+back+'</div>'+body+(k[0]==='v'&&readStack.length>1?B('readback','Back to instructions','chevron-left','btn dark'):B('close',studio?'Return to canvas':'Close','','btn light')));
 const saved=readStack.at(-1);
 if(goBack&&saved.folds)dlg.querySelectorAll('details').forEach((d,i)=>d.open=!!saved.folds[i]);
 dlg.scrollTop=saved.y
}
function previousReading(){
 if(readStack.length>1&&$('readMarker')&&dlg.open){readStack.pop();openReading(readStack.at(-1).k,true);return true}
 return false
}
function plateSeries(k){
 const still=k==='still',names=still?['Draw the group','Measure against the rim','Build the hidden side','Change the viewpoint','Move the light','Control the focal point']:['Overview','Finish the box','Above and below','Corner shop','Check the far corner','Compare views','Place the window','Check the storefront'];
 return heading('Reference sequence',still?'One group, six decisions':'Two-point construction')+txt(still?'Use the first view as a starting drawing. Predict each change before revealing the next view.':'Use the prompts on pages 2–4. Make your own attempt before comparing pages 5–8.')+
 names.map((label,i)=>detail((i+1)+' · '+label,'<img class="wideFig" src="'+PLATES[k+(i+1)]+'" alt="'+label+'">',i===0)).join('')+studyLink(still?'sU01':'w5',still?'Make a starting drawing':'Practise two-point perspective','Open practice')
}
let shelf='topics',term='';
const shelves=[['topics','Skills'],['ex','Illustrations'],['sheets','Sheets'],['projects','Projects'],['guide','Guides'],['notes','Research'],['terms','Glossary']];
function library(){
 const seen=reached();
 return '<main class="w base lib"><div class="between libHead"><div><div class="kicker">Both courses</div><h1>Study library</h1><p>Start a practice, trace a skill back to its foundations or try it on a new subject.</p></div><div class="libStats"><b>'+seen.size+' / 320</b><p>Skills practised</p>'+meter(seen.size,320)+'</div></div>'+
 resumeStudy()+B('compass','Follow the ordered skill path','layers','btn outline')+'<input type="search" id="studySearch" aria-label="Search the study library" placeholder="Search skills, subjects, lessons and research" autocomplete="off" value="'+esc(term).replaceAll('"','&quot;')+'">'+
 '<div class="shelves">'+shelves.map(([k,t])=>B('shelf:'+k,t,'','shelf','aria-pressed="'+(shelf===k&&!term.trim())+'"')).join('')+'</div><div id="shelfBody">'+showShelf()+'</div></main>'
}
function showShelf(){
 const search=term.trim().toLowerCase(),found=t=>t.toLowerCase().includes(search);
 const list=(title,body)=>body?'<h3 class="shelfTitle">'+title+'</h3><div class="shelfList">'+body+'</div>':'';
 const e=illustrations;
 const terms=()=>lib.terms.filter(t=>found(t.term+' '+t.meaning)).map(t=>'<article class="box stack"><h3>'+esc(t.term)+'</h3>'+txt(t.meaning)+skillLink(t.id)+'</article>').join('');
 const docs=()=>GUIDES.filter(t=>found(t.title+' '+t.summary)).map(t=>studyLink('g'+t.id,t.title,'Teaching guide','book-open')).join('');
 const papers=()=>RESEARCH.filter(t=>found(t.id+' '+t.title+' '+t.summary+' '+t.apply)).map(t=>studyLink('r'+t.id,t.title,'Research · '+t.id,'library')).join('');
 const studies=()=>e.filter(t=>found(t.title+' '+t.concept)).map(t=>studyLink('e'+t.id,t.title,'Illustrated study · '+t.id,'image')).join('');
 const projects=()=>[...extras.values()].filter(t=>['z','p'].includes(t.id[0])&&found(t.title+' '+t.practice)).map(t=>studyLink(t.id,t.title,t.kind+(studyStatus(t.id)?' · '+studyStatus(t.id):''),'target')).join('');
 const sheets=()=>sheetData.map(([title,text],j)=>found(title+' '+text)?studyLink('w'+(j+1),title,'Sheet '+pad(j+1),'pencil'):'').join('');
 if(search){
  const results=list('Skills',lib.skills.filter(s=>found(s.id+' '+s.title+' '+groups.get(s.block).title+' '+topics.get(s.code).name+' '+s.why)).map(s=>studyLink('s'+s.id,s.id+' · '+s.title,topics.get(s.code).name)).join(''))+
   list('Lessons',allLessons.filter(r=>found(r.id+' '+r.title+' '+r.concept+' '+depth[r.id].drill)).map(r=>studyLink('l'+r.id,r.title,courses[courseOf(r.id)].name)).join(''))+
   list('Projects',projects())+list('Illustrations',studies())+list('Practice sheets',sheets())+list('Guides',docs())+list('Research',papers())+list('Glossary',terms());
  return results||'<p>No match. Try a short term such as “rim”, “gesture” or “shadow”.</p>'
 }
 if(shelf==='topics'){
  const seen=reached();
  return '<div class="libList">'+lib.topics.map(t=>{
   const n=lib.skills.filter(s=>s.code===t.code&&seen.has(s.id)).length;
   return B('read:a'+t.code,'<div class="between"><span class="kicker">'+t.code+' · '+n+' / '+t.count+'</span>'+I('chevron-right')+'</div><h3>'+esc(t.name)+'</h3>'+txt(t.goal)+meter(n,t.count),'','topicCard box stack')
  }).join('')+'</div>'
 }
 if(shelf==='ex')return '<div class="libList">'+e.map(t=>B('read:e'+t.id,'<img loading="lazy" src="'+t.image+'" alt=""><h3>'+esc(t.title)+'</h3>','','topicCard box stack')).join('')+'</div>';
 if(shelf==='sheets')return list('Draw on a sheet',sheets())+list('Reference sequences',studyLink('still','One group, six decisions','Still life · 6 pages','image')+studyLink('point','Two-point construction','Perspective · 8 pages','image'));
 if(shelf==='guide')return list('Teaching guides',docs());
 if(shelf==='notes')return studyLink('refs','Drawing fundamentals bibliography','62 additional sources','library')+list('Research summaries',papers());
 if(shelf==='terms')return '<div class="libList">'+terms()+'</div>';
 return '<div class="callout stack"><h3>Test transfer to a new subject</h3><p>Make the first drawing, then try the variation without the example. Review each drawing, then compare the pair. Each project keeps its own attempts.</p></div>'+list('19 topic projects and 6 stage projects',projects())
}
function libraryStrip(){
 const seen=reached();
 return '<div class="studyStrip between"><div><b>'+I('library',20)+' Study library</b><p>320 skills · 60 illustrated studies · 19 subjects</p></div><div class="row">'+B('shelf:projects','Projects','target','btn outline')+B('go:library',seen.size?seen.size+' skills practised':'Browse skills','chevron-right','btn dark')+'</div></div>'
}
function studyProgress(){
 const seen=reached(),independent=lib.skills.filter(s=>evidenceFor('s'+s.id).independent).length;
 return '<div class="box stack studyProgress"><h3>Across both courses</h3><p>'+seen.size+' of 320 skills practised · '+independent+' checked independently</p>'+meter(seen.size,320)+
 '<p>Projects show whether you can use a skill again after changing the subject. Finish the first version with the example, then check the variation without help.</p>'+
 ['z','p'].map(prefix=>{const project=[...extras.values()].filter(x=>x.id[0]===prefix);
 return detail(prefix==='z'?'Six stage projects':'19 subject projects',project.map(x=>{
 const count=[0,1].filter(k=>studyRecords(x.id).some(s=>s.level===k&&s.evidence?.complete&&(k===0||!s.study.help))).length;
 return studyLink(x.id,x.title,count+' / 2 versions complete',count===2?'circle-check':'chevron-right')
 }).join(''))}).join('')+B('go:library','View library','library','btn outline')+'</div>'
}
function studyLog(d){
 const w=d.study;if(!w)return '';
 return '<div class="callout stack"><b>'+w.results.filter(Boolean).length+' / '+w.results.length+' checks · '+(w.help?'With help':'Independent attempt')+'</b>'+
 (w.prediction?txt('Prediction · '+w.prediction):'')+(w.note?txt('Revision · '+w.note):'')+
 (d.evidence?.checks||keyOf(d.id).checks).map((t,i)=>'<div class="reviewLine">'+I(w.results[i]?'circle-check':'circle-dashed')+'<span>'+esc(t)+'</span></div>').join('')+'</div>'
}
document.addEventListener('input',e=>{
 if(e.target.id==='studySearch'){
 term=e.target.value;$('shelfBody').innerHTML=showShelf();
 app.querySelectorAll('[data-act^="shelf:"]').forEach(el=>el.setAttribute('aria-pressed',!term.trim()&&el.dataset.act==='shelf:'+shelf))
 }
});
function studyAction(a,b){
 switch(a){
 case 'read':openReading(b);break;
 case 'trace':setTrace(!studio.tracing);break;
 case 'hidepic':togglePicture();break;
 case 'readback':previousReading();break;
 case 'shelf':shelf=b;term='';close();render('library');break;
 case 'lab':{const [id,k]=b.split('_');close();launch(id,+k);break}
 case 'saveStudy':saveStudy();break;
 case 'sheetAnswer':{const s=studio;rememberHelp('Example');modal(heading('Compare one relationship',s.r.title)+'<div class="readMarker big"></div><img class="wideFig" src="'+PLATES['answer'+s.r.sheet]+'" alt="Worked example">'+txt(s.r.checks[0])+B('close','Back to my page','pencil','btn dark'));break}
 case 'palette':palette();break;
 case 'swatch':setInk('#'+b);break;
 case 'hideguides':toggleGuides();break;
 case 'grey':studio.grey=!studio.grey;close();toolState();break;
 default:return studyOptions(a,b)
 }
 return true
}
function topicStats(i){
 const scores=lib.topics.map(t=>state.topicAnswers?.[t.code+i]);
 return {answered:scores.filter(x=>x!==undefined).length,right:scores.filter(x=>x===0).length}
}
function refreshTopics(){
 const el=app.querySelector('.topicCall');if(el)el.outerHTML=topicQuizStrip()
}
function topicQuizStrip(){
 return '<div class="topicCall"><div><b>Subject checks</b><p class="small">Test all 19 topics separately at each level.</p></div><div class="row">'+[0,1].map(i=>B('topicquiz:'+i,(i?'Intermediate':'Beginner')+' · '+topicStats(i).answered+'/19','','btn outline')).join('')+'</div></div>'
}
function subjectQuestion(level,index){
 const m=topicStats(level),data=state.topicAnswers||{};
 if(index===undefined)index=lib.topics.findIndex(t=>data[t.code+level]===undefined);
 const title=level?'Intermediate':'Beginner';
 if(index<0||index>18){
  modal(heading(title+' · Subject checks',m.right+' correct · '+m.answered+' answered')+meter(m.answered,19)+'<p>Choose any topic to review the explanation or draw its project. Quiz scores are separate from your drawings.</p><div>'+lib.topics.map((t,i)=>{
   const v=data[t.code+level];
   return B('subq:'+level+'_'+i,'<span class="grow">'+esc(t.name)+'</span>'+I(v===undefined?'chevron-right':v===0?'circle-check':'target'),'','lesson '+(v===0?'ok':'')+' full')
  }).join('')+'</div>'+B('subjectReset:'+level,'Retake subject checks','refresh-cw')+B('shelf:projects','Drawing projects','pencil','btn dark'));return
 }
 const t=lib.topics[index],q=TOPIC_TEST[t.code][level],ans=data[t.code+level],order=topicOrder(level,index);
 
 const finished=ans!==undefined;
 modal(heading(title+' · Subject '+(index+1)+' of 19',t.name)+meter(m.answered,19)+'<b>'+esc(q.q)+'</b><div class="options subAnswers">'+
 order.map((k,j)=>B('subpick:'+level+'_'+index+'_'+k,'<span>'+('ABC'[j])+'</span>'+esc(q.answers[k]),'','answer '+(finished?(k===0?'correct':ans===k?'wrong':''):''),finished?'disabled':'' )).join('')+'</div>'+
 (finished?'<div class="callout stack"><b>'+(ans===0?'Correct':'Review this idea')+'</b>'+txt(q.why)+skillLink(q.skill)+studyLink('p'+t.code,'Try a drawing','Subject project')+'</div>':'')+
 '<div class="between">'+B('subq:'+level+'_-1','All topics','list','btn outline')+B('subq:'+level+'_'+(index+1),index===18?'Results':finished?'Next':'Skip','chevron-right','btn dark')+'</div>')
}
function palette(){
 modal(heading('Ink colour','Choose a swatch')+'<div class="swatches">'+['#222521','#50504e','#828280','#b8b8b4','#e3e2dc','#ffffff','#50221c','#ab3522','#df6032','#ed9c43','#ffc970','#ffe9ba','#163a37','#316455','#549588','#a8c69b','#bedbd7','#e2f1e6','#202841','#304977','#4c82b8','#8badc5','#b5c7eb','#e1eaf3','#4e2c48','#7b4770','#b34b82','#e39295','#e8b5ba','#ffded8'].map(c=>B('swatch:'+c.slice(1),studio.col===c?I('check'):'','','pigment','style="background:'+c+'" aria-label="Ink '+c+'"')).join('')+'</div><label class="between">Custom colour <input type="color" id="inkPick" value="'+studio.col+'"></label><p class="small">Choose a wide stroke to block in light and shadow. Greyscale preview changes only the display.</p>'+B('grey',studio.grey?'Show colour':'Preview in greyscale','eye','btn outline')+B('close','Back to drawing','','btn dark'));
 $('inkPick').onchange=e=>setInk(e.target.value)
}
function setInk(col){
 if(!/^#[a-fA-F0-9]{6}$/.test(col))return;
 StudioTools.action('tool','ink');studio.col=col;studio.tool='ink';close();toolState()
}
function toggleGuides(){
 const s=studio;s.hideGuides=!s.hideGuides;if(s.hideGuides&&s.tool==='guide')s.tool='ink';
 persistDrawing()
}
function studyOptions(a,b){
 const [k,i,v]=(b||'').split('_').map(Number);
 switch(a){
 case 'topicquiz':subjectQuestion(k);break;
 case 'subq':subjectQuestion(k,i);break;
 case 'subpick':{state.topicAnswers[lib.topics[i].code+k]=v;save();refreshTopics();subjectQuestion(k,i);break}
 case 'subjectReset':modal('<h2>Retake these 19 questions?</h2><p>This saves your answers in quiz history and restarts the '+(k?'intermediate':'beginner')+' subject answers only. Your other scores and drawings stay in place.</p>'+B('subjectResetGo:'+k,'Retake','refresh-cw','btn dark')+B('subq:'+k+'_-1','Keep results','','btn outline'));break;
 case 'subjectResetGo':archiveTopic(k);for(const t of lib.topics)delete state.topicAnswers[t.code+k];save();if(screen==='test'&&!studio)render('test');else refreshTopics();subjectQuestion(k);break;
 default:return false
 }
 return true
}


