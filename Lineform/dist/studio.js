'use strict';
// All drawings share the same 1600 × 1000 coordinate system.
const CW=1600,CH=1000;
const pairs=[
 [[255,168,1000,168],[475,334,1330,334],[180,500,1420,500],[364,666,1044,666],[550,832,1320,832]],
 [[360,125,1330,230],[230,375,960,287],[640,463,1450,496],[310,665,1210,605],[136,782,1190,892]],
 [[165,310,505,98],[715,110,1394,376],[435,468,929,344],[156,605,788,891],[932,841,1366,548]]
];
const sheetImages=new Map();
function sheetImage(id){
 if(!/^w[1-8]$/.test(id))return null;
 if(!sheetImages.has(id)){
  const img=new Image();
  img.src=PLATES['sheet'+id.slice(1)];sheetImages.set(id,img)
 }
 return sheetImages.get(id)
}
function paper(c,id,level,grid=false){
 const g=c.getContext('2d');g.save();g.scale(c.width/CW,c.height/CH);g.fillStyle='#fff';g.fillRect(0,0,CW,CH);
 const original=sheetImage(id);
 if(original){
  if(original.naturalWidth){
   const size=Math.min(CW/original.naturalWidth,CH/original.naturalHeight),w=original.naturalWidth*size,h=original.naturalHeight*size;
   g.drawImage(original,(CW-w)/2,(CH-h)/2,w,h)
  }else original.addEventListener('load',()=>{if(c.isConnected&&c.id==='base'&&studio?.id===id)paper(c,id,level,studio.grid)},{once:true})
 }
 if(grid){g.strokeStyle='#e5eaf0';g.lineWidth=1.8;g.beginPath();for(let i=0;i<=CW;i+=80){g.moveTo(i,0);g.lineTo(i,CH);g.moveTo(0,i);g.lineTo(CW,i)}g.stroke()}
 if(id==='B01')pairs[level].forEach(([x,y,X,Y],i)=>{
  g.fillStyle='#888882';g.font='500 26px DM, sans-serif';g.textAlign='center';g.fillText(i+1,x-48,y+10);if(level>0)g.fillText(i+1,X+48,Y+10);
  for(let [u,v] of [[x,y],[X,Y]]){g.fillStyle='#fae2d7';g.beginPath();g.arc(u,v,26,0,Math.PI*2);g.fill();g.fillStyle='#e44822';g.beginPath();g.arc(u,v,11,0,Math.PI*2);g.fill()}
 });g.restore()
}
function lineStyle(g,s){g.globalCompositeOperation=s.tool==='eraser'?'destination-out':'source-over';g.strokeStyle=g.fillStyle=s.tool==='guide'?'#8badc5':s.tool==='eraser'?'black':(s.col||'#222521');g.lineJoin=g.lineCap='round'}
function segment(g,s,i){
 const [x,y,p]=s.pts[i],last=s.pts[i-1],w=s.size*(.18+p*.82);
 g.beginPath();
 if(!last){g.arc(x,y,w/2,0,Math.PI*2);g.fill();return}
 g.lineWidth=(w+s.size*(.18+last[2]*.82))/2;g.moveTo(last[0],last[1]);g.lineTo(x,y);g.stroke()
}
const guideStroke=x=>x.tool==='guide'||x.tool==='eraser'&&!x.inkOnly&&!x.mask;
const inkStroke=x=>['ink','eraser'].includes(x.tool)&&!x.mask&&!x.guideOnly;
function paint(c,strokes,id,level){StudioTools.paint(c,strokes,id,level)}
function lineScore(strokes,level){
 const drawn=StudioTools.marks(strokes),dist=(p,x,y)=>Math.hypot(p[0]-x,p[1]-y);
 let hit=0,reverse=0,straight=0;
 for(let [x,y,X,Y] of pairs[level]){
  for(let {pts} of drawn){
   const a=pts[0],b=pts[pts.length-1],rev=dist(a,X,Y)<=30&&dist(b,x,y)<=30;
   if(!(rev||dist(a,x,y)<=30&&dist(b,X,Y)<=30))continue;
   hit++;if(rev)reverse++;
   let len=0,drift=0,base=dist(a,b[0],b[1]);
   pts.forEach((p,i)=>{if(i)len+=dist(p,...pts[i-1]);drift=Math.max(drift,Math.abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))/base)});
   if(len<=base*1.18&&drift<Math.max(34,base*.055))straight++;break
  }
 }
 const feedback=drawn.length!==5||strokes.some(t=>t.tool==='eraser'||t.tool==='image')?'Use five strokes, one per pair. Undo stray marks or erasing.':hit<4?'Land inside both circles on at least four pairs.':straight<4?'Aim for a direct path on at least four pairs.':level===1&&(reverse<2||5-reverse<2)?'Start two lines on the right and at least two on the left.':'';
 return {ok:!feedback,text:hit+' of 5 pairs connected · '+straight+' direct'+(feedback?' — '+feedback:'')}
}
function draw(id,level,replay){
 const free=id==='free',r=keyOf(id),study=!!r?.study,test=id.startsWith('T'),guided=!free&&!test&&!study&&level===0;
 const k=draftKey(id,level);
 studio={id,r,study,col:'#222521',hideGuides:!!state.drafts[k]?.at(-1)?.hideGuides,grey:false,test,level,replay,k,free,tool:'ink',step:0,strokes:state.drafts[k]||[],redo:[],widths:{ink:5,guide:4,eraser:44},grid:false,focus:false};
 document.body.classList.add('inStudio');window.scrollTo(0,0);
 const label=study?esc(r.kind):free?'Sketchbook':test?entry.name+' test · Drawing '+testSection(r.section):entry.name+' · '+(/^[WJ]/.test(id)?'Workout ':'Section ')+pad(r.section)+(replay?' · Review':'');
 app.innerHTML='<div class="desk"><header class="bar between"><div class="flex">'+ib(study&&r.parent?'start:'+r.parent:'go:'+(study?'library':free?'book':test?'test':'path'),'chevron-left',study?r.parent?'Return to lesson':'Study library':free?'Sketchbook':test?entry.name+' test':'Learning path')+'<div><div class="kicker">'+label+'</div><h3>'+esc(titleOf(id))+(!free&&!test&&!study?'<span class="exerciseIndex"> · '+(level+1)+'/3</span>':'')+'</h3></div></div><div class="controls">'+ib('settings','settings','Settings')+B('review',study?'Review study':free||replay?'Save drawing':'Review drawing',free||replay?'save':'check','btn primary')+'</div></header>'+
 '<div class="bench '+(free?'solo':'')+'">'+(free?'':'<aside class="brief stack'+(study?' isStudy':'')+'">'+(study?studyBrief(r,level):(test?'<h2>Drawing task</h2><p>'+testUnit(r.section)+'</p>':'<div class="between">'+B('tasks','<span>'+phases[level]+'</span>'+I('chevron-down'),'','choicePhase','aria-label="Change task, '+phases[level]+'"')+ib('mastery','circle-help','How mastery works')+'</div>')+
 (test?'':guided?'<div id="demo"></div>':'<div class="recall"><p>'+(level===1?'First try from memory.':'Apply the idea to a new subject.')+'</p>'+B('read:v'+id+'_0','See the lesson example','image','btn outline')+'</div>')+
 '<div class="task"><div class="kicker">Your task</div>'+taskSteps(r[phaseKey[level]])+'</div>'+(test?practicalHint(r):B('criteria','What to check','list-checks','btn outline')+teachingButton(id)))+'</aside>')+
 StudioTools.easel(studio)+'</div></div>';
 StudioTools.init(studio);
 if(guided)showDemo();toolState();redraw();bindPad();
 if(typeof beginEvidence==='function')beginEvidence(studio);
 $('width').oninput=e=>{studio.widths[studio.tool]=+e.target.value;toolState()}
}
function demoTabs(step){
 return '<div class="demoTabs" role="group" aria-label="Example or drawing steps">'+['Example','1','2','3'].map((t,i)=>B('frame:'+i,t,'','','aria-label="'+(i?'Step '+i:'Finished example')+'" aria-pressed="'+(i===step)+'"')).join('')+'</div>'
}
function showDemo(){
 const {id,step,r}=studio;
 $('demo').innerHTML=demoTabs(step)+'<button data-act="expand" class="plate" aria-label="Enlarge demonstration">'+menuDiagram(id,step||3)+'<span>'+I('maximize-2',15)+'</span></button>'+
 (step?'<div class="between demoBtns">'+ib('prev','chevron-left','Previous step')+'<b>Step '+step+' of 3</b>'+ib('next','chevron-right','Next step',step===3?'disabled':'')+'</div><p>'+esc(r.steps[step-1])+'</p>':B('next','Show me the steps','play','btn light beginSteps'));
 if(dlg.open&&dlg.querySelector('#bigDemo'))bigDemo()
}
function bigDemo(){
 const {id,step,r}=studio;
 modal('<h2>'+esc(r.title)+'</h2>'+demoTabs(step)+'<div class="plate" id="bigDemo">'+menuDiagram(id,step||3)+'</div><p>'+esc(step?r.steps[step-1]:r.practice)+'</p><div class="between">'+
 (step?B('prev','Previous','chevron-left','btn outline'):B('close','Back to drawing','','help'))+
 (step===3?B('close','Draw','pencil','btn primary'):B('next',step?'Next step':'Show me the steps','chevron-right','btn dark'))+'</div>')
}
function redraw(){StudioTools.redraw()}
function toolState(){StudioTools.refresh()}
function persistDrawing(){StudioTools.persist()}
function bindPad(){StudioTools.bind()}

function review(){
 const s=studio;
 if(!s.strokes.length||!hasMarks()){toast('Draw on the page before saving.');return}
 if(s.study)return reviewStudy();
 if(s.test)return reviewPractical();
 if(s.free)return saveCore(false);
 return coreReview(s)
}
function hasMarks(){
 const small=document.createElement('canvas');small.width=400;small.height=250;const g=small.getContext('2d');
 if(!studio.hideGuides)g.drawImage($('guides'),0,0,400,250);g.drawImage($('pad'),0,0,400,250);const data=g.getImageData(0,0,400,250).data;
 let ink=0;for(let i=3;i<data.length;i+=4){if(data[i]>2)ink++;if(ink>(studio.replay?0:28))return true}return false
}
function studioAction(a,b){
 const s=studio;
 if(s.pointer!=null)return;
 if(StudioTools.action(a,b))return;
 switch(a){
 case 'tool':s.tool=b;if(b==='guide'&&s.hideGuides){s.hideGuides=false;persistDrawing()}break;
 case 'frame':s.step=Number(b);showDemo();break;
 case 'prev':case 'next':s.step=Math.min(3,Math.max(0,s.step+(a==='next'?1:-1)));showDemo();break;
 case 'expand':bigDemo();break;
 case 'focus':s.focus=!s.focus;app.querySelector('.bench').classList.toggle('solo',s.focus);app.querySelector('[data-act="focus"]').innerHTML=I(s.focus?'minimize-2':'maximize-2');window.scrollTo(0,0);break;
 case 'undo':case 'redo':{
  let [from,to]=a==='undo'?[s.strokes,s.redo]:[s.redo,s.strokes];if(from.length){to.push(from.pop());redraw();persistDrawing()}break}
 case 'grid':s.grid=!s.grid;paper($('base'),s.id,s.level,s.grid);break;
 case 'penonly':state.opts.pen=!state.opts.pen;save();toast(state.opts.pen?'Pen only. Tap again to enable touch and mouse.':'Pen, touch and mouse enabled.');break;
 case 'clear':modal('<h2>Clear this page?</h2><p>This removes the current draft. Saved sketches and earlier passes stay in your sketchbook.</p><div class="row">'+B('close','Cancel','','btn outline grow')+B('wipe','Clear drawing','trash-2','btn dark grow')+'</div>');break;
 case 'wipe':close();s.strokes=[];s.redo=[];redraw();persistDrawing();break;
 case 'export':{let c=document.createElement('canvas');c.width=CW;c.height=CH;paint(c,s.strokes,s.id,s.level);download('Lineform-'+s.id+'-'+Date.now()+'.png',c.toDataURL());break}
 case 'criteria':modal('<div class="kicker">What to check</div><h2>'+s.r.title+'</h2>'+phaseCriteria(s.id,s.level).map(t=>'<div class="flex small">'+I('circle-dashed')+'<span>'+t+'</span></div>').join('')+'<div class="rule"></div><p>'+s.r.fix+'</p>'+B('close','Back to drawing','','btn dark'));break;
 case 'review':review();return;
 case 'pass':case 'retry':saveCore(a==='pass');return;
 }toolState()
}
window.lineformBack=()=>{
 if(dlg.open){if(!previousReading())close();return true}
 if(studio&&StudioTools.back())return true;
 if(studio){if(studio.focus)studioAction('focus');else if(studio.r?.parent)launch(studio.r.parent);else render(studio.study?'library':studio.free?'book':studio.test?'test':'path');return true}
 if(screen==='test'&&document.getElementById('examPage')){render('test');return true}
 if(screen!=='path'){render('path');return true}
 return false
};
document.addEventListener('keydown',e=>{
 if(!studio||dlg.open||e.altKey||e.repeat)return;
 const mod=e.ctrlKey||e.metaKey,key=e.key.toLowerCase();
 let action=mod?(key==='z'?(e.shiftKey?'redo':'undo'):key==='y'?'redo':null):({b:'tool:ink',g:'tool:guide',e:'tool:eraser',f:studio.free?null:'focus'})[key];
 if(action){e.preventDefault();route(action)}else if(e.key==='Escape')window.lineformBack()
});


