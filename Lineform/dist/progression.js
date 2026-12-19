'use strict';
// A completed attempt advances the route. The rubric and help flags decide credit separately.
const skillSequence=blockOrder.flatMap(n=>groups.get(n).ids.map(id=>'s'+id));
const illustrations=Object.values(lib.examples).sort((a,b)=>{
 const ai=/^\d+$/.test(a.id),bi=/^\d+$/.test(b.id);
 return ai&&bi?Number(a.id)-Number(b.id):ai?-1:bi?1:0
});
const studyOrder={
 s:skillSequence,
 e:illustrations.map(x=>'e'+x.id),
 w:sheetData.map((_,i)=>'w'+(i+1)),
 z:lib.stages.map(x=>'z'+x.number),
 p:lib.topics.map(x=>'p'+x.code)
};
function nextLesson(r){
 const list=courses[courseOf(r.id)].list;
 return list.slice(list.indexOf(r)+1).find(item=>!item.extra&&!passed(item.id))
}
function nextPosition(r,level){
 for(let k=level+1;k<3;k++){
  if(!hasPass(r.id,k)&&!state.sessions.some(s=>s.id===r.id&&s.level===k&&s.evidence?.complete))return {id:r.id,level:k}
 }
 const next=nextLesson(r);
 return next?{id:next.id,level:missing(next.id)}:null
}
function pointCourse(r,position){
 state.cursor[courseOf(r.id)]=position?{...position,forward:true}:{id:r.id,level:2,end:true,forward:true}
}
function currentLesson(){
 const cursor=state.cursor?.[course];
 if(cursor?.end)return;
 const last=keyOf(cursor?.id);
 if(last&&rows.includes(last))return passed(last.id)?nextLesson(last):last;
 return rows.find(r=>!r.extra&&!passed(r.id))
}
function repairCursor(){
 if(state.studyCursor===undefined){
  const study=state.sessions.findLast(s=>s.study);
  if(study&&extras.has(study.id))state.studyCursor=nextStudy(keyOf(study.id),study.level)
 }
 for(const name of Object.keys(courses)){
  const c=state.cursor[name];if(!c||c.forward)continue;
  const r=keyOf(c.id);
  if(!courses[name].list.includes(r)||state.drafts[draftKey(c.id,c.level)]?.length)continue;
  const saved=state.sessions.findLast(d=>courses[name].list.includes(keyOf(d.id)));
  // v2 could leave the active page on the supported attempt just saved.
  if(saved?.id===c.id&&saved.level===c.level&&saved.evidence?.assisted&&saved.evidence.complete&&!saved.pass)
   pointCourse(r,nextPosition(r,c.level))
 }
}
function nextStudy(x,level){
 if(x.parent)return null;
 const last=x.skill?2:x.independent?1:0;
 for(let k=level+1;k<=last;k++){
  if(!studyRecords(x.id).some(d=>d.level===k&&d.evidence?.complete))return {id:x.id,level:k}
 }
 const list=studyOrder[x.id[0]],index=list?.indexOf(x.id)??-1;
 if(index<0||index+1===list.length)return null;
 return {id:list[index+1],level:0}
}
function validStudyPosition(c){
 if(c==null)return true;
 const x=extras.get(c.id);
 return !!x&&Number.isInteger(c.level)&&c.level>=0&&c.level<=(x.skill?2:x.independent?1:0)
}
function studyPhase(x,k){
 return x.skill?['Guided study','Unaided study','Change the subject'][k]:k?'Variation':x.kind
}
function positionAction(p){return 'take:'+p.id+'_'+p.level}
function onward(action,label,value,primary=true){
 return B(action,'<span><small>'+esc(label)+'</small>'+esc(value)+'</span>'+I('chevron-right'),'','advance '+(primary?'btn dark':'btn outline'))
}
function courseDestination(r,next,primary=true){
 if(!next)return onward('assess:'+courseOf(r.id),'End of path',courses[courseOf(r.id)].name+' assessment',primary);
 const type=/^[WJ]/.test(next.id)?'Next workout':'Next lesson';
 return onward(positionAction({id:next.id,level:missing(next.id)}),type,next.title,primary)
}
function lessonChoices(r,pos){
 const same=pos?.id===r.id;
 return (same?onward(positionAction(pos),'Next exercise · '+(pos.level+1)+' of 3',phases[pos.level]):'')+
 courseDestination(r,nextLesson(r),!same)
}
function studyChoices(x,pos){
 if(x.parent){
  const parent=keyOf(x.parent);
  return courseDestination(parent,nextLesson(parent))+B('start:'+parent,'Return to '+esc(parent.title),'chevron-left','help')
 }
 const same=pos?.id===x.id;
 const after=same?nextStudy(x,2):pos;
 const nextWord={s:'Next skill',e:'Next illustration',w:'Next sheet',p:'Next subject project',z:'Next stage project'}[x.id[0]];
 const shelfName={s:'topics',e:'ex',w:'sheets',p:'projects',z:'projects'}[x.id[0]];
 return (same?onward(positionAction(pos),'Next exercise',studyPhase(x,pos.level)):'')+
 (after?onward(positionAction(after),nextWord,titleOf(after.id),!same):onward('shelf:'+shelfName,'End of this set','Return to the library',!same))
}
function resumeStudy(){
 const c=state.studyCursor;if(!c||!validStudyPosition(c))return '';
 const x=keyOf(c.id);
 return onward(positionAction(c),'Continue in the library · '+studyPhase(x,c.level),x.title,false)
}
function retryLink(id,level){
 const x=keyOf(id),label=x.study?studyPhase(x,level):phases[level];
 return B('take:'+id+'_'+level,'Repeat · '+esc(label),'refresh-cw','help repeat')
}
