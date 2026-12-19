'use strict';
// Each section connects its original drawing challenge to projects from the supplied course.
const routesByCourse={
 beginner:[
  ['ULO','Mark three targets before drawing the parcel shelf. After each long stroke, compare direction and landing separately.','Try the same shelf narrower. Keep the outer corners and one shelf division aligned without a grid.'],
  ['PT','Choose the end of the roof closest to you. Draw its two level edges in blue and let them set the directions for the rest of the building.','Turn the building and check a second roof line from each family. Do both families meet the same eye level?'],
  ['FVE','Light a cup from one side. Compare its top and base curves, then shade only the side facing away. Use that turn of light on the bell.','Draw the bell with the light reversed. Keep the same silhouette while changing the shadow and rim accents.'],
  ['SWA','Start the reef with one large, branching silhouette. Compare the spaces left between branches before drawing smaller growth.','Change which branch is closest. Use overlap and one wrapping line to make the new order clear.'],
  ['CKG','Give the toy a supported base and one moving joint. Draw through the body with blue to locate the far side of each attachment.','Turn the key. Hold the axle steady and move only the parts attached to it.'],
  ['IDRHN','Imagine who works at the station. Make a tiny plan with a light face against a darker doorway and repeat one object across two moments.','Put away the plan and draw the second moment. Check the character, the main value contrast and the location of the doorway.']
 ],
 intermediate:[
  ['UOLP','Estimate the stall’s horizon before measuring. Use your first freehand edges to predict where equal bays will fall. Check on a second layer in blue.','Hide construction and move one crate out of alignment. The new edge families should meet the existing horizon.'],
  ['TDWH','Design the tram stop from a low viewpoint. Separate the background, platform and nearest passenger with three value groups before choosing colours.','Raise the viewpoint. Verify the order of the roofs, the slope and the main light shape in greyscale.'],
  ['CFVE','Develop the inspection mirror from side and end views. Predict how the hinge interrupts a reflected strip of light, then build the tilted view.','Make a second view with the hinge partly closed. Check the axle, section thickness and reflection as separate problems.'],
  ['SGARKIN','Make two thumbnails of the walker carrying a load. Give its legs distinct jobs, turn its head and vary a folded surface while preserving the design.','Show the instant after the load shifts without captions. Check the line of support, face direction and silhouette against the first drawing.']
 ]
};
const readingTopics={
 U:['kit-tablet kit-paper hand-health left-handed special-cases learning-differences older-learners','B01 B15 G01 D08 G13'],
 L:['lines-and-marks warm-up-pool','B02 C03 A01 A01B'],
 S:['stage-2 observation-and-measuring','B03 C04 A02 G11'],
 O:['reference-and-lighting benchmarks exemplars','A04 A05 G02 G03'],
 D:['composition stage-7','B10 D06 A11 G14'],
 V:['light-and-value stage-4','B06 G02 B16'],
 G:['gesture-and-figure life-drawing-sessions stage-6','B07 A03 A07 G08 G09'],
 A:['nature-animals-places','B12 A08 B07'],
 I:['memory-and-imagination own-drawing master-copies stage-7','B13 G06 A06'],
 W:['nature-animals-places reference-and-lighting','B12 D05 A12'],
 E:['still-life-and-textures line-art-and-ink','B11 B17'],
 H:['colour-as-value light-and-value','B16 B06 G01'],
 F:['form-and-construction stage-3','B04 A01B C01'],
 R:['head-and-portrait stage-6','B09 G08 G12'],
 K:['anatomy-hands-drapery','B08 G09 G12'],
 P:['perspective self-check-toolkit','B05 C04 G03'],
 C:['form-and-construction exercise-library','B04 A08 D03'],
 T:['still-life-and-textures nature-animals-places','B11 B12 G14'],
 N:['process-and-self-critique line-art-and-ink next-steps','B14 B17 C10']
};
const studyMethods=[
 ['Choose a starting point','index how-to-use your-plan ladder stage-0','C05 C06 D01 D09'],
 ['Build a practice habit','practice-system practice-log little-time','C02 C07 C09 G05 G07'],
 ['Judge your work','pass-tests test-sets troubleshooting mistakes','C08 C10 G04 G08'],
 ['Compare teaching methods','evidence debates master-copies','D07 R01 A09 A10 A12 G10 G11'],
 ['Find a term or a reference','resources glossary exercise-library','D02 D03 D04 D05']
];
function relatedReading(pages,refs){
 return pages.split(' ').map(k=>studyLink('g'+k,lessonGuides.get(k).title,'Guide','book-open')).join('')+
 refs.split(' ').map(k=>studyLink('r'+k,researchNotes.get(k).title,'Research · '+k,'library')).join('')
}
function sectionPlan(id){
 const key=courseOf(id),c=courses[key],n=keyOf(id).section,advanced=key==='intermediate',plan=routesByCourse[key][n-1];
 const workouts=c.list.filter(r=>r.section===n&&r.id.startsWith(c.work));
 const guides=workouts.map(r=>{
  const [tip,check]=['W7','W8','J5'].includes(r.id)?[r.practice,r.independent]:plan.slice(1);
  const action=B('start:'+r.id,'Open '+esc(r.title),'target','btn dark');
  const body=txt(tip)+'<b>Check from memory</b>'+txt(check)+action;
  return r.id===id?'<div class="callout stack"><div class="kicker">Workout · '+esc(r.title)+'</div>'+body+'</div>':detail('Also in this section · '+r.title,body)
 }).join('');
 return heading(c.name+' · Section '+pad(n),c.units[n-1])+
 guides+
 '<h3>Apply it to another subject</h3>'+txt(advanced?'Try a variation from memory. Compare it with the first version and explain one change.':'Use a reference for each project. Make a prediction before you compare the result.')+
 [...plan[0]].map(k=>{
  const t=topics.get(k);
  return detail(t.name,(advanced?'':examplePicture('p'+k,0))+taskSteps(advanced?t.challenge.change:t.challenge.task)+(advanced?detail('Original setup',txt(t.challenge.task)):'')+
  '<div class="row">'+studyStart('p'+k,advanced?1:0)+B('read:a'+k,'Related skills','layers','btn outline')+'</div>'+detail('Lessons and research',relatedReading(...readingTopics[k])))
 }).join('')+detail('Study methods',studyMethods.map(([name,p,r])=>detail(name,relatedReading(p,r))).join(''))
}


