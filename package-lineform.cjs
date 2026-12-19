// Package Lineform for local study. The entry page controls loading order.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const folder=path.join(__dirname,'Lineform','dist');
const read=name=>fs.readFileSync(path.join(folder,name),'utf8');
const types={woff2:'font/woff2',webp:'image/webp',png:'image/png',svg:'image/svg+xml',apk:'application/vnd.android.package-archive'};
function url(name){
 const mime=types[path.extname(name).slice(1)];
 assert(mime,'Unsupported resource '+name);
 return 'data:'+mime+';base64,'+fs.readFileSync(path.join(folder,name)).toString('base64');
}
const entry=read('index.html');
const scripts=[],styles=[];
const scriptCount=(entry.match(/<script\b/gi)||[]).length;
const styleCount=(entry.match(/<link\b[^>]*\brel=["']stylesheet["']/gi)||[]).length;
const embedAssets=text=>text.replace(/\.\/(mark\.svg|icon-\d+\.png|crane\.webp|chapters\.webp|intermediate\.webp|Lineform\.apk)/g,(_,name)=>url(name));
let html=entry
 .replace(/<link\b[^>]*\brel=["']manifest["'][^>]*>/gi,'')
 .replace(/<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["'](?:\.\/)?([^"']+)["'][^>]*>/gi,(_,name)=>{
   styles.push(name);
   const css=read(name).replace(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g,(match,v)=>
    /^(?:data:|#)/.test(v)?match:'url("'+url(v)+'")');
   return '<style>'+css+'</style>';
 })
 .replace(/<script\b[^>]*\bsrc=["'](?:\.\/)?([^"']+)["'][^>]*>\s*<\/script>/gi,(_,name)=>{
   scripts.push(name);
   return '';
 });
assert.equal(scripts.length,scriptCount,'Each script must be a local file');
assert.equal(styles.length,styleCount,'Missing stylesheet');
assert.equal(new Set(scripts).size,scriptCount,'Duplicate script');
for(const name of ['study.js','library-data.js','study-plates.js','research.js','beginner-depth.js','intermediate-depth.js','topic-test.js','plans.js','example-pen.js','example-life.js','example-space.js','example-light.js','route.js','graduation.js','tools.js','companions.js','variations.js','i-models.js','evidence.js','progression.js']){
 assert(scripts.includes(name),'Missing from index.html: '+name);
}
for(const name of ['study.css','path.css','style.css','exam.css','studio.css'])assert(styles.includes(name),'Missing '+name);
assert(scripts.includes('intermediate-test.js')&&scripts.indexOf('intermediate-test.js')<scripts.indexOf('exam.js'),
 'Load intermediate-test.js before exam.js');
// Inline scripts execute immediately. Place them in source order after the application root.
const tags=scripts.map(name=>{
 const source=embedAssets(read(name)).replace(/<\/script/ig,()=>'<\\/script');
 new vm.Script(source,{filename:name});
 return '<script>\n'+source+'\n</script>';
});
const licenses=['dm-sans','fraunces','icons'].map(n=>read(n+'-LICENSE.txt')).join('\n\n');
html=embedAssets(html).replace('</body>',()=>tags.join('\n')+'\n<template id="licenses">'+licenses.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template></body>');
assert(html.includes('id="app"')&&html.indexOf('id="app"')<html.indexOf('<script>'),'App root must precede scripts');
assert.equal((html.match(/<script>/g)||[]).length,scriptCount,'Wrong inline script count');
assert.equal((html.match(/<style>/g)||[]).length,styleCount,'Wrong inline stylesheet count');
assert(!/<script\b[^>]*\bsrc=|<link\b[^>]*\brel=["'](?:stylesheet|manifest)["']|\.\/(?:Lineform\.apk|crane\.webp)/i.test(html),'External asset remains');

// Evaluate exactly the same scripts as the offline reader, in the order specified by the page.
// Event registration is inert. No database, browser storage or network operations are needed.
const context={document:{getElementById:()=>({addEventListener(){}}),addEventListener(){}},
 addEventListener(){},navigator:{},location:{protocol:'file:'},setTimeout(){},clearTimeout(){},
 Blob,URL:{createObjectURL:()=> 'blob:package'}};
context.window=context;
vm.createContext(context);
for(const file of scripts)vm.runInContext(read(file),context,{filename:file});
const pics=context.PROMPT_PICTURES;
const cue=k=>{
 assert(pics[k]?.hint&&pics[k].art?.includes('<svg'),'Missing picture '+k);
 return 'Start here    '+pics[k].hint;
};
const {courses,routesByCourse,readingTopics,studyMethods,projectChecks,lanes,blockOrder,graduationDomains,
 visualTests,questions,phaseExample,studyCriteria,studyTask,keyOf,requiredChecks,sheetData,companionFor,orderedSupport}
 =vm.runInContext(`({courses,routesByCourse,readingTopics,studyMethods,projectChecks,lanes,blockOrder,graduationDomains,
 visualTests,questions,phaseExample,studyCriteria,studyTask,keyOf,requiredChecks,sheetData,companionFor,orderedSupport})`,context);
const {LESSONS,INTERMEDIATE,BEGINNER_TEST,INTERMEDIATE_TEST,PRACTICALS,INTERMEDIATE_PRACTICALS,TOPIC_TEST,STUDY:lib,GUIDES,RESEARCH,
 BEGINNER_DEPTH,INTERMEDIATE_DEPTH,lessonDiagram,intermediateDiagram}=context.window;
const tracks=[
 ['BEGINNER',LESSONS,courses.beginner.units,lessonDiagram,BEGINNER_DEPTH],
 ['INTERMEDIATE',INTERMEDIATE,courses.intermediate.units,intermediateDiagram,INTERMEDIATE_DEPTH]
];
const both=[...LESSONS,...INTERMEDIATE];
const rowsBy=(rows,key='id')=>new Map(rows.map(x=>[x[key],x]));
const groups=rowsBy(lib.blocks,'number'),skills=rowsBy(lib.skills),guides=rowsBy(GUIDES),notes=rowsBy(RESEARCH);
const topics=rowsBy(lib.topics,'code');
const examples=Object.values(lib.examples).sort((a,b)=>Number(a.id)-Number(b.id));
const related=id=>lib.links[id].flatMap(n=>groups.get(n).ids);
assert.equal(skills.size,320,'Incomplete skill library');
assert.equal(lessonsCount(LESSONS,'B'),50);
assert.equal(lessonsCount(INTERMEDIATE,'I'),30);
assert.equal(lessonsCount(LESSONS,'W'),8);
assert.equal(lessonsCount(INTERMEDIATE,'J'),5);
function lessonsCount(rows,prefix){return rows.filter(r=>!r.extra&&r.id[0]===prefix).length}
assert.equal(both.filter(r=>r.extra).length,13);
assert.equal(lanes.length,10);
assert.equal(blockOrder.length,80);
assert.equal(new Set(blockOrder).size,80);
assert(blockOrder.every(n=>groups.has(n)));
assert.equal(Object.keys(pics).length,skills.size+both.length+2*(lib.stages.length+lib.topics.length));
assert.equal(Object.keys(projectChecks).length,lib.stages.length+lib.topics.length);
assert.equal(new Set(both.map(l=>l.id)).size,both.length,'Duplicate lesson');
assert.equal(INTERMEDIATE_PRACTICALS.length,tracks[1][2].length,'Incomplete intermediate drawing assessment');
assert.equal(graduationDomains.length,20);
assert.equal(PRACTICALS.length,10+2*graduationDomains.length);
assert(PRACTICALS.every((t,i)=>t.id==='T'+(i+1)&&t.section===i+1&&t.checks.length===4));
assert.equal(visualTests.length,2);
assert(visualTests.every(form=>form.length===20));
const testsByTrack=[BEGINNER_TEST,INTERMEDIATE_TEST];
const numbered=a=>a.map((t,k)=>(k+1)+'. '+t);
const checks=a=>a.map(t=>'[ ] '+t);
const rule='─'.repeat(52);
const sources=a=>a.map(s=>s.title+(s.url?'   '+s.url:''));
const lines=['LINEFORM    /    DRAWING FUNDAMENTALS',
'Beginner and Intermediate    ·    80 core lessons    ·    13 workouts    ·    13 further studies    ·    320 supporting skills',
'Open Lineform on your PC, tablet or in a local browser. No login is required. This text edition can be read offline.','',
'Finding your way',
'Begin with the course maps. The order shown is the learning order. IDs stay with existing drawings when lessons move. Each section pairs construction lessons with a skill path. Search this text for “Lesson B01”, “Skill U01”, “Study 06” or “Research B01”. In Lineform, enlarge a visual example or practise with a tracing guide where offered.',
'After the lessons you will find assessments and subject checks for both levels, answer keys, skill library, illustrated study descriptions, stage and topic projects, glossary, teaching guides, research summaries and reading list. The page numbers for skills and projects refer to Drawing-fundamentals.pdf.','',
'How to coach with this file',
'All lessons, workouts and projects are open. Start where you choose. Drawing tasks have separate checks for guided practice, independent work and a changed subject. Save a PNG when you want feedback.',
'Keep instruction short. Describe what you can see, point to one place to improve and give one concrete correction. For the guided pass, teach the three steps in order. For independent practice and the challenge, let the learner draw before offering a demonstration.',
'Three ticks record completion. Build evidence separately. Meet the independent checks on a fresh page without help. Solve the challenge unaided on a different subject. At least seven days after both successes, use a changed viewpoint or subject for an unaided repeat. Identify where the skill works in an unaided workout or project.',
'Lineform stores each installation separately. In Settings, use Back up and Restore, then merge when bringing work across devices. The first lesson measures targets and line paths. Artistic judgements rely on self-assessment.','',
'COURSE MAPS'];
for(const [level,[name,lessons,titles]] of tracks.entries()){
 lines.push('',name,'');
 titles.forEach((title,i)=>{
  const group=lessons.filter(l=>l.section===i+1),[pathName,tip,blocks,start,stage]=lanes[(level?6:0)+i];
  lines.push('0'+(i+1)+'    '+title,...group.filter(l=>!l.extra).map(l=>'    '+l.id+'    '+l.title+(l.drillAfter?'    ·    extra practice follows':'')),
   ...group.filter(l=>l.extra).map(l=>'    Further study    '+l.id+'    '+l.title),
   'Skill path    '+pathName,tip,'Suggested study    '+start+'    '+skills.get(start).title,
   ...blocks.map(n=>'    Group '+n+'    '+groups.get(n).title+'    '+groups.get(n).ids.join(', ')),
   ...(stage?['Combined drawing    Stage '+stage+'    '+lib.stages[stage-1].name]:[]),'');
 });
}
for(const [name,lessons,titles,diagram,depth] of tracks){
 const linked=new Set(lessons.flatMap(l=>related(l.id)));
 assert.equal(linked.size,skills.size,name+' must reach the complete skill library');
 let section=0;
 for(const l of lessons){
  const d=depth[l.id],ids=related(l.id);
  assert(d?.explain&&d.example&&d.drill&&d.check&&d.pages.length&&d.refs.length,'Incomplete teaching notes for '+l.id);
  if(l.section!==section){
   section=l.section;
   lines.push('',name+'    /    SECTION 0'+section+'    /    '+titles[section-1].toUpperCase());
   const [codes,workout,recall]=routesByCourse[name.toLowerCase()][section-1];
   const advanced=name==='INTERMEDIATE';
   lines.push('','Section plan',workout,'Check from memory',recall,'',
    advanced?'Draw these project variations from memory and explain one change.':'Try these projects with a reference. Predict one difference before checking.',
    ...[...codes].map(code=>{
     const t=topics.get(code);
     return 'Topic '+code+'    '+t.name+'    '+(advanced?t.challenge.change:t.challenge.task);
    }));
  }
  const models=[1,2].map(k=>phaseExample(l.id,k));
  assert(models.every(m=>m.art?.includes('<svg')&&m.checks.length===3&&m.checks.every(Boolean)),'Incomplete phase model '+l.id);
  assert.equal(l.checks.length,3);
  lines.push('',rule,'Lesson '+l.id+'    '+l.title+(l.extra?'    ·    Further study':/^[WJ]/.test(l.id)?'    ·    Workout':''),l.concept,'','Why it works',d.explain,'','Worked example',d.example,'',
   'Demonstration',...numbered(l.steps),'','Pass 1   Guided practice',l.practice,...checks(l.checks),
   '','Pass 2   Independent drawing',l.independent,...checks(models[0].checks),
   '','Pass 3   New challenge',l.transfer,...checks(models[1].checks),'','If you need another try',l.fix,'',
   l.drillAfter?'Extra practice':'Try a new subject',cue('d'+l.id),d.drill,'[ ] '+d.check,'',
   'Path suggestion    '+companionFor(l).title,'Supporting skills',
   ...orderedSupport(l).map(n=>groups.get(n).title+'    '+groups.get(n).ids.join(', ')),
   'Illustrated studies    '+[...new Set(ids.map(id=>skills.get(id).lesson))].join(', '),
   ...d.pages.map(id=>'Guide '+id+'    '+guides.get(id).title),
   ...d.refs.map(id=>'Research '+id+'    '+notes.get(id).title));
  for(let n=1;n<4;n++)assert(diagram(l.id,n).includes('<svg'),'Missing frame '+l.id);
 }
}

const key=[];
function question(label,q,order){
 assert.equal(q.answers.length,3);
 assert.deepEqual([...order].sort(),[0,1,2]);
 assert(q.q&&q.why&&q.answers.every(Boolean),'Incomplete quiz item '+label);
 assert.equal(new Set(q.answers).size,3,'Repeated option '+label);
 lines.push(label+'    '+q.q,...order.map((idx,i)=>'ABC'[i]+'. '+q.answers[idx]),'');
 key.push(label+'    '+'ABC'[order.indexOf(0)]+'    '+q.answers[0],q.why+(q.skill?'    Review Skill '+q.skill+'.':''),'');
}
let sectionOffset=0;
for(const [level,[name,lessons,titles]] of tracks.entries()){
 const sectionQuestions=titles.flatMap((_,i)=>questions(sectionOffset+i+1,0)),byLesson=rowsBy(lessons);
 assert.deepEqual([...sectionQuestions].map(q=>q.id),[...testsByTrack[level]].map(q=>q.id),'Course and assessment order differ');
 assert.equal(sectionQuestions.length,lessons.length,'Incomplete '+name+' assessment');
 assert.equal(new Set(sectionQuestions.map(q=>q.id)).size,lessons.length,'Duplicate '+name+' question');
 lines.push('',name+' ASSESSMENT',sectionQuestions.length+' section questions and '+titles.length+' section drawings',
  'Aim for 80% in each quiz. For a drawing, show enough visible work and meet at least three of four checks including both required checks, without extra help. Use a requested subject or reference. Answer letters below refer to this file. The app shuffles the choices.','');
 let section=0;
 for(const [i,q] of sectionQuestions.entries()){
  const lesson=byLesson.get(q.id);
  assert(lesson,'Unknown '+name+' question '+q.id);
  if(lesson.section!==section){
   section=lesson.section;
   lines.push('Quiz '+section+'    '+titles[section-1],'');
  }
  const order=[1,2];
  order.splice((i*127+Math.floor(i/3))%3,0,0);
  question(q.id,q,order);
 }
 lines.push(name+' DRAWING TASKS','');
 for(const [i,title] of titles.entries()){
  const n=sectionOffset+i+1,task=PRACTICALS[n-1];
  assert(task.id==='T'+n&&task.section===n,'Unexpected drawing task order for T'+n);
  assert.equal(task.checks.length,task.lessons.length,'Check the review links for '+task.id);
  lines.push('Section '+(i+1)+'    '+title,task.id+'    '+task.title,task.practice,
   ...task.checks.map((t,j)=>'[ ] '+(requiredChecks(task).includes(j)?'Required    ':'')+t+'    Review Lesson '+task.lessons[j]),'');
 }
 sectionOffset+=titles.length;
}
lines.push('','PORTFOLIO DRAWINGS',
 'Each area has two subjects. Use both to practise applying the skill to different problems. For a delayed recheck, meet the target on different subjects at least seven days apart.',
 'Record your own judgement. Meet both required checks and at least one other check without extra help. Revisit the skill beside any missed item.');
for(const [i,domain] of graduationDomains.entries()){
 const tasks=[PRACTICALS[domain.n-1],PRACTICALS[domain.n+9]];
 if(i%10===0)lines.push('',tracks[i<10?0:1][0]+' PORTFOLIO');
 lines.push('',rule,(i%10+1)+'    '+domain.name);
 assert.equal(domain.links.length,4);
 for(const [k,t] of tasks.entries()){
  assert(t.graduation&&t.domain===i&&t.variant===k&&domain.links.every(id=>skills.has(id)),'Invalid portfolio '+t.id);
  lines.push(t.id+'    '+t.title+'    ·    Subject '+'AB'[k],t.practice);
 }
 lines.push(...domain.criteria.map((t,j)=>'[ ] '+(requiredChecks(tasks[0]).includes(j)?'Required    ':'')+t+'    Review Skill '+domain.links[j]),
  'Correction    '+domain.repair);
}
for(const [level,[name]] of tracks.entries()){
 lines.push('',name+' VISUAL DIAGNOSIS',
  'Open the visual test in Lineform for the original drawings. Both question sets use the same pictures. The text below describes each picture for offline reading.');
 for(const form of [0,1]){
  const list=questions(51+level,form);
  assert.equal(list.length,10);
  lines.push('','Set '+'AB'[form]);
  for(const [i,q] of list.entries()){
   const alt=q.svg.match(/aria-label="([^"]+)"/)?.[1];
   assert(alt&&q.domain===level*10+i,'Missing diagnostic figure '+q.id);
   lines.push('Picture    '+alt);
   const order=[1,2];order.splice((i+form*2+level)%3,0,0);
   question(name+' · '+'AB'[form]+' · '+q.id,q,order);
  }
 }
}
for(const [level,[name]] of tracks.entries()){
 lines.push('',name+' SUBJECT CHECKS','');
 for(const [i,t] of lib.topics.entries()){
  const order=[0,1,2];
  order.push(...order.splice(0,(i*41+level*13+Math.floor(i/3))%3));
  if(i%2)order.reverse();
  question(name+' · '+t.code+'    '+t.name,TOPIC_TEST[t.code][level],order);
 }
}
lines.push('','ANSWER KEY','',...key,'','SHARED SKILL LIBRARY',
 'Earlier skills are suggestions. Any practice can be attempted now. Each group lists its related lessons at both levels.','');
for(const n of blockOrder){
 const g=groups.get(n);
 lines.push('',rule,'Group '+g.number+'    '+g.title+'    ·    '+g.topic+'    ·    Stage '+g.stage,
  ...tracks.map(([name,ls])=>name+'    '+ls.filter(l=>lib.links[l.id].includes(g.number)).map(l=>l.id).join(', ')));
 for(const id of g.ids){
  const s=skills.get(id);
  const item=keyOf('s'+id);
  lines.push('','Skill '+id+'    '+s.title+'    ·    p. '+s.page,s.why,cue('s'+id),
   'Guided    '+studyTask(item,0),...checks(studyCriteria(item.id,0)),
   'Independent    '+studyTask(item,1),...checks(studyCriteria(item.id,1)),
   'Change the subject    '+studyTask(item,2),...checks(studyCriteria(item.id,2)),'Repair    '+s.repair,
   'Study '+s.lesson+'    '+lib.examples[s.lesson].title+'    ·    Topic '+s.code);
  if(s.needs.length)lines.push('Earlier skills    '+s.needs.join(', '));
  if(s.used_by.length)lines.push('Builds towards    '+s.used_by.join(', '));
 }
 lines.push('',g.bridge);
}
lines.push('','ILLUSTRATED STUDIES',
 'Open the Illustrations shelf in the study library to see the images. A description of each image follows here.');
for(const e of examples){
 lines.push('',rule,'Study '+e.id+'    '+e.title,'Skills    '+e.skills.join(', '),e.materials,e.concept,
  'In the illustration    '+e.alt,...numbered(e.steps),'Variation    '+e.transfer,...checks(e.check),'Repair    '+e.repair);
}
lines.push('','PRACTICE SHEETS');
sheetData.forEach(([title,prompt,check],i)=>lines.push('',(i+1)+'    '+title,prompt,'[ ] '+check));
lines.push('','STAGE PROJECTS',
 'Make the first drawing and its variation. Check each against its own criteria, then compare the two drawings.');
function projectPair(id,original,change){
 const key=id[0]==='p'?id[1]:id;
 const first=studyCriteria(id,0),second=studyCriteria(id,1),compare=projectChecks[key][2];
 assert(first.length===3&&second.length===3&&compare,'Incomplete project checks '+id);
 return [cue(id),'First drawing    '+original,...checks(first),cue(id+'_1'),'Variation    '+change,...checks(second),'Compare    '+compare];
}
for(const s of lib.stages){
 lines.push('',rule,'Stage '+s.number+'    '+s.name+'    ·    p. '+s.checkpoint,s.goal,...projectPair('z'+s.number,s.project,s.change),
  ...s.hints.map(h=>'Watch for    '+h.miss+'    Review Skill '+h.id));
}
lines.push('','TOPIC PROJECTS');
for(const t of lib.topics){
 const [pages,refs]=readingTopics[t.code];
 lines.push('',rule,'Topic '+t.code+'    '+t.name+'    ·    p. '+t.challenge_page,t.goal,
  'Groups    '+t.blocks.join(', '),...projectPair('p'+t.code,t.challenge.task,t.challenge.change),
  'Review skills    '+t.challenge.checks.map(c=>c.id).join(', '),
  'Guides    '+pages,'Research    '+refs,'Reading list    '+t.sources.join(', '));
}
lines.push('','GLOSSARY','',...lib.terms.map(t=>t.term+'    '+t.meaning+'    Skill '+t.id),'','STUDY METHODS');
for(const [label,pages,refs] of studyMethods)lines.push('',label,'Guides    '+pages,'Research    '+refs);
lines.push('','TEACHING GUIDES');
for(const g of GUIDES)lines.push('',rule,'Guide '+g.id+'    '+g.title,g.summary,'',g.body);
lines.push('','RESEARCH SUMMARIES',
 'These summaries distil the research supplied with the course. Each studio activity applies one idea. Selected sources are listed with each note.');
for(const r of RESEARCH)lines.push('',rule,'Research '+r.id+'    '+r.title,r.summary,'In the studio    '+r.apply,'Selected sources',...sources(r.sources));
lines.push('','READING LIST','',...Object.entries(lib.sources).map(([id,s])=>id+'    '+s.title+'    '+s.url),
 '','Progression reference',
 'The broad order of topics follows the public beginner and intermediate outlines at ArtWod. Lineform is independent. The core lessons use original demonstrations, assignments and checks. The shared library also includes studies, projects and references from your supplied drawing materials.');
const project=lines.join('\n').replace(/\r?\n/g,'\r\n');
assert(!/\[object Object\]|\bundefined\b/.test(project),'Check text export fields');
fs.writeFileSync('Lineform.html',html);
fs.writeFileSync('Lineform-project.txt',project);
console.log(both.length+' lessons & workouts, '+both.length*3+' frames, '+scriptCount+' scripts, '+styleCount+' styles, '+skills.size+' skills, '+examples.length+' studies, '+GUIDES.length+' guides, '+RESEARCH.length+' research notes. Portable bytes: '+Buffer.byteLength(html));



