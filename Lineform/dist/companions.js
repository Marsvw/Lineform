'use strict';
// Each block has four skills. The order follows the actual prerequisite graph,
// while the construction lessons retain their own positions and permanent ids.
const lanes=[
 ['See before you draw','Check a real object against the edges of your page. Place its top, bottom and sides, then compare its longest slant with the horizontal.',[1,2,3,4,5,6,7,8,9,11,12], 'O04',1],
 ['Measure the whole group','Use the height of one object as a ruler for the rest. Look through the empty spaces as carefully as you look at the objects.',[13,14,15,16,20,21,24,25,38,39],'O13',2],
 ['Give volume a light source','Put a pale cup beside a box. Mark where light stops on each. Follow the shadow onto the table before adding any detail.',[22,23,26,28,36,37,42,54,59],'V10',3],
 ['Capture life and gesture','Try a single sweeping line first. Compare shoulder and hip tilts. Think of the chest, head and pelvis as masses you can turn.',[10,17,19,27,29,31,33,34,35],'G01',0],
 ['Connect parts under load','Check what touches what. For a hand holding a tool, mark the thumb and fingers on opposite sides of the handle. Work out where the weight goes.',[30,32,40,41,43,44,45,46,61],'K03',0],
 ['Observe, remember and invent','Choose a familiar object, sketch it, then hide it. After drawing from memory, mark one error. Change its purpose while keeping its construction.',[18,47,48,53,57,69,70,72,73],'I03',0],
 ['Build a believable place','Draw a real room twice. Change eye height, carry the scale of a doorway through both views and keep the light on the same side of the room.',[49,50,51,52,71,55,56],'P18',4],
 ['Stage light and distance','Try a low viewpoint, a backlit subject and a quiet background. Reduce both contrast and detail in the distance. Test your focal point in greyscale.',[58,60,62,63,68,75],'E10',5],
 ['Develop a design language','Study how another artist groups large and small shapes. Sketch three original alternatives. Preserve the important ratios while changing silhouette and purpose.',[65,66,64,74,76],'R09',0],
 ['Finish a connected body of work','Use a gesture to carry an action through two moments. Review at the intended size. Save a study, a correction and the final version with your reasons.',[67,77,78,79,80],'N13',6]
];
function laneIndex(r){return r.section-1+(courseOf(r.id)==='intermediate'?6:0)}
const laneIds=n=>lanes[n][2].flatMap(i=>groups.get(i).ids);
const blockOrder=lanes.flatMap(a=>a[2]);
const blockIndex=new Map(blockOrder.map((n,i)=>[n,i]));
function orderedSupport(r){
 return [...lib.links[r.id]].sort((a,b)=>blockIndex.get(a)-blockIndex.get(b))
}
const workoutAt=(c,n)=>courses[c].list.findLast(r=>r.section===+n&&r.id.startsWith(courses[c].work)).id;
function laneRow(n){
 const [title,,,,]=lanes[n],ids=laneIds(n),done=ids.filter(k=>studyRecords('s'+k).length).length;
 return B('lane:'+n,'<span class="grow">'+title+'<small>'+(n<6?'Beginner ':'Intermediate ')+pad(n<6?n+1:n-5)+' · '+done+' / '+ids.length+' practised</small></span>'+I('chevron-right'),'layers','sourceLink')
}
function pathGuide(){
 modal(heading('Alongside the lessons','Skill path')+txt('Follow this order from your first mark to a finished portfolio. Every group has four studies. You can jump to any study.')+lanes.map((_,i)=>laneRow(i)).join(''))
}
function openLane(n,block){
 const [title,tip,blocks,focus,stage]=lanes[n],c=n<6?'beginner':'intermediate',sec=n<6?n+1:n-5;
 const ids=blocks.includes(block)?groups.get(block).ids:laneIds(n),upcoming=state.studyCursor?.id?.slice(1);
 const id=state.studyCursor?.id.startsWith('s')&&ids.includes(upcoming)?upcoming:ids.find(k=>!studyRecords('s'+k).length)||(block?ids[0]:focus);
 const card=keyOf('s'+id);
 modal(heading(courses[c].name+' · '+pad(sec)+' / Skill path',title)+txt(tip)+
 '<div class="spotStudy">'+examplePicture('s'+id)+'<div><small>Suggested study</small><h3>'+card.title+'</h3>'+B('read:s'+id,'See the steps','chevron-right','help')+'</div></div>'+
 blocks.map((b,i)=>{const g=groups.get(b),num=g.ids.filter(k=>studyRecords('s'+k).length).length;
 return detail(pad(i+1)+'   '+g.title+'  ·  '+num+'/4',txt(g.bridge)+g.ids.map(k=>studyLink('s'+k,skills.get(k).title,evidenceLabel('s'+k))).join('')+studyLink('e'+skills.get(g.ids[0]).lesson,'See a worked study','Illustrated sequence','image'),g.ids.includes(id))}).join('')+
 (stage?studyLink('z'+stage,lib.stages[stage-1].name,'Combined drawing · Stage '+stage,'target'):'')+
 studyLink('m'+workoutAt(c,sec),'Apply this section','Projects, sources and review','book-open')+
 '<div class="row">'+B('compass','All sections','layers')+(n<9?B('lane:'+(n+1),'Next group','chevron-right','btn dark'):'')+'</div>')
}
function sectionContent(n){
 const first=active(),i=n-1+(course==='intermediate'?6:0),main=rows.filter(r=>r.section===n&&!r.extra),more=rows.filter(r=>r.section===n&&r.extra);
 let lesson=0;
 const drawRow=r=>{
 const work=r.id.startsWith(entry.work),label=r.extra?'Extra':work?'Workout':pad(++lesson),ev=evidenceFor(r.id);
 return B('start:'+r.id,'<span class="code">'+(work?I('target'):r.extra?I('pencil'):label)+'</span><span class="grow">'+r.title+(work||ev.label?'<small>'+(work?'Workout  ·  ':'')+(ev.label||'Combined study')+'</small>':'')+'</span>'+(ev.integrated?I('circle-check'):stage(r.id)+' / 3 '+I('chevron-right',16)),'','lesson '+(first===r?'on':''))+
 (r.drillAfter?B('read:d'+r.id,'Extra practice · '+r.title,'pencil','help drillStep'):'')
 };
 modal(heading(entry.name+' · Section '+pad(n),units[n-1])+txt(entry.desc[n-1])+laneRow(i)+
 '<div class="list">'+main.map(drawRow).join('')+'</div>'+(more.length?detail('Further studies · '+more.length,more.map(drawRow).join('')):'')+
 B('read:m'+workoutAt(course,n),'Section projects & reading','library','btn light'),art(n-1,'','modalpic'))
}
// A fresh set of four studies is linked to each lesson. Opening a suggestion never gates the path.
function companionFor(r){
 const lane=laneIndex(r),blocks=lanes[lane][2],ls=courses[courseOf(r.id)].list.filter(k=>k.section===r.section&&!k.extra);
 return groups.get(blocks[Math.floor(Math.max(0,ls.indexOf(r))*blocks.length/ls.length)])
}
function studyExtras(x){
 if(x.skill){
 const skill=skills.get(x.skill),n=lanes.findIndex(l=>l[2].includes(skill.block));
 return '<div class="row">'+B('lab:'+x.id+'_1','Try independently','pencil')+B('lab:'+x.id+'_2','Change the subject','refresh-cw')+'</div>'+B('lane:'+n,'Back to '+lanes[n][0],'layers','help')+evidenceCard(x.id)
 }
 if(isPair(x.id))return detail('Variation checks',studyCriteria(x.id,1).map(txt).join(''))+pairButton(x.id);
 return ''
}
const isPair=id=>/^[pz]/.test(id);
// First study, variation and a separate side-by-side comparison.
const projectChecks={
 U:['Hatching makes a continuous tone behind the leaf.|The subject can move independently of the pattern.|Veins stay clear at bookmark size.','The solid fill covers the old pattern.|The dark background stops at the leaf edge.|The outline and veins remain readable.','Which background makes the veins easiest to see at actual size?'],
 L:['Each lens closes smoothly.|The folded arms overlap in the right order.|A few breaks suggest reflected light.','Only one arm opens.|The frame fits a space half as wide.|The hinge is clear with fewer strokes.','Do the breaks in the contours still read as highlights when smaller?'],
 S:['Both handle openings stay clear.|The two bags differ in height and width.|Both handles could carry the load.','The smaller body still holds a gift.|There is room for fingers.|The handle stays connected to the bag.','Does one handle design link all three?'],
 O:['The width agrees with the eraser unit.|The pencil slant matches the setup.|The fold and corners line up.','The pencil crosses the fold at the new height.|The eraser still works as a scale unit.|The enlarged drawing keeps the new slant.','Check the eraser gap against the notebook width in both.'],
 D:['The backwards tip is visible.|Spacing and contrast point towards it.|The wide crop keeps enough repeats.','The frame is tall.|The reversed tip still draws the eye first.|The pattern remains obvious.','How did you protect the focus when changing format?'],
 V:['The roll turns gradually from light to dark.|The cast shadow crosses the corner continuously.|Its direction agrees with the lamp.','A prediction is visible.|The observed shadow changes direction at the wall.|A second mark shows where you checked your guess.','Trace what changed when you lowered the light.'],
 G:['The torso leans into the lift.|Hands reach opposite sides of the basket.|Feet carry the load.','The shoulders turn relative to the hips.|Hands lower the load together.|The feet remain planted.','Does the shift of weight explain the movement?'],
 A:['The chest and hips connect in both side views.|The same paw lifts and lands.|Supporting paws are identifiable.','The chest overlaps the receding body.|A forward paw is larger or lower as observed.|The animal still has a clear supporting leg.','Which visible lengths changed as the cat approached?'],
 I:['A correction separates recall from guessing.|The case can attach to the belt.|The contents remain accessible.','Seed packets fit the case.|A hand can reach inside.|The fastening could support the load.','Which recognisable feature survived the redesign?'],
 W:['Branches connect back to the trunk.|The path leads to the doorway.|Three depth zones read at a small size.','Near and far shapes stay distinct.|Mist softens the distant doorway.|The path still leads into depth.','Check that major landmarks stayed put.'],
 E:['The pencil appears to shift at the waterline.|Grouped pores suggest the sponge.|Glass and sponge have different edges.','The lower viewpoint changes the rim.|The waterline draws attention.|The far sponge edge is quieter.','Compare sharpness at the new focal point.'],
 H:['The fruit has the strongest colour accent.|Light and shade survive greyscale.|Vegetables form a quieter group.','Morning and evening have different colour casts.|The fruit remains the focus.|Form survives a greyscale check.','Compare the same lit surface in all three studies.'],
 F:['The carrot narrows as observed.|Three bands wrap around its form.|The centre line follows its bend.','The thick end faces the viewer.|The length appears shorter.|Only the visible band segments remain.','Compare the length to the width of the thick end.'],
 R:['Skull and jaw turn together.|Surprise shows in the brows and eyes.|The nose shadow agrees with the window.','The turned head holds its pose.|The eyelids and brows relax.|The light still comes from the window.','Cover both mouths. Is the expression change visible?'],
 K:['The fingers oppose the thumb.|The heels rise from the ground.|The folds lead to the grip.','The fingers release the towel.|Both heels settle.|Folds now gather at the hook.','Compare the points supporting body and cloth.'],
 P:['Counter edges share one horizon.|Four panels compress into depth.|The cash box follows the counter.','The cash box has its own directions.|Both sets meet the horizon.|Its base still sits flat.','Check that the counter stayed still during the turn.'],
 C:['Both side views show the pivot.|The handles close as the tips open.|The spring remains seated.','The end view shows the jaw opening.|Near parts hide the spring correctly.|A correction checks the predicted gap.','Compare the hinge position relative to the tips.'],
 T:['Tyres meet the drive.|Roof peak sits above the centre.|The doorway has thickness.','Only part of the car is visible.|The near wall interrupts its outline.|Visible tyres still meet the drive.','Do the roof, walls and camera agree between views?'],
 N:['The launch reads without text.|The plane lands on the high shelf.|The reaction is visible.','The weak moment has a clear change.|Frame or pose directs attention.|The action still fits the sequence.','Which single change clarified the action?'],
 z1:['Two different crops are visible.|Cup and spoon read as silhouettes.|One dark shape joins the group.','The spoon crosses the other way.|The page has a different shape.|The handle gap is clear.','Which crop makes the overlap easier to read?'],
 z2:['One height measures the whole group.|The extremes and two slants are marked.|The cloth gaps match the setup.','The group is resized.|The new viewpoint changes visible overlaps.|Measured slants match the second setup.','Compare stable proportions and changed gaps.'],
 z3:['The axes match each object.|The rim and band wrap the forms.|Visible box planes agree with the view.','The higher view changes the visible tops.|A correction checks the prediction.|A living form shows the same wrapping principle.','What changed in the carton when your eye height rose?'],
 z4:['Door halves meet at the projected centre.|The knob follows the door.|The book and figure sit in the same room.','The door rotates round its hinge.|The book has its own vanishing directions.|The distant figure keeps its scale.','Check that the room and viewpoint did not move.'],
 z5:['Three value groups read clearly.|Ceramic, cloth and spoon are distinct.|The cast shadow meets its object.','The cast shadow follows the moved lamp.|A reflected shape changes.|The lit patch agrees with the new light.','Check the predictions against the observed changes.'],
 z6:['The study, transfer and invention are identifiable.|The references and assistance are recorded.|The revision addresses a specific weakness.','The subject changes.|One decision preserves the intent.|A later review or viewer response is recorded.','Which choice carried the same intention into a new picture?']
};
function studyCriteria(id,k){
 const x=keyOf(id);
 if(isPair(id))return projectChecks[id.length===2&&id[0]==='p'?id[1]:id][k].split('|');
 if(x.skill&&k===0)return [x.skill==='U01'?x.checks[0]:'Check this step against your drawing. '+window.PROMPT_PICTURES[id].hint];
 return x.checks
}
function pairButton(id){
 const saved=[0,1].map(k=>studyRecords(id).findLast(x=>x.level===k));
 return saved.every(Boolean)?B('pair:'+id,'Compare both drawings','layers','btn dark'):''
}
function comparePair(id){
 const both=[0,1].map(k=>studyRecords(id).findLast(x=>x.level===k));if(!both.every(Boolean))return;
 const k=both.map(d=>d.at).join('-');
 modal(heading('Compare both versions',keyOf(id).title)+'<div class="twins">'+['First drawing','Variation'].map((title,j)=>'<div><b>'+title+'</b><canvas id="side'+j+'" width="960" height="600" class="work"></canvas></div>').join('')+'</div>'+txt(projectChecks[id.startsWith('p')?id[1]:id][2])+'<textarea id="pairNote" maxlength="600" aria-label="What changed?" placeholder="One difference I can point to">'+esc(state.learning.pairs[k]||'')+'</textarea>'+B('recordPair:'+k,'Save comparison','save','btn dark'));
 both.forEach((v,i)=>paint($('side'+i),v.strokes,v.id,v.level))
}
