'use strict';
// Standalone practice comparisons. No quiz keys or test artwork are used here.
window.mistakeCard=(()=>{
 const ink='#283733',grey='#a1afa8',warm='#edd1ab',paper='#fffcf6',white='#fff',cool='#c4d8d0';
 const red='#bb4027',green='#21654f';
 const path=(d,f='none',s=ink,w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const line=(d,s=ink,w=2)=>path(d,'none',s,w);
 const ellipse=(x,y,a,b,f=paper,s=ink,w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const dot=(x,y,r,c=ink)=>ellipse(x,y,r,r,c,'none');
 const box=(x,y,w,h,f='none',s=ink,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>';
 const g=(x,y,v,art)=>'<g transform="translate('+x+' '+y+') scale('+v+')">'+art+'</g>';
 const guide=(d,s=grey)=>'<g stroke-dasharray="5 5">'+line(d,s,1.6)+'</g>';
 const examples={};
 function add(key,title,wrong,good,advice,draw){
  const panes=[false,true].map(ok=>{
   const x=ok?246:0,c=ok?green:red;
   const badge=dot(22,20,11,c)+line(ok?'M17 20L21 24L28 16':'M18 16L26 24M26 16L18 24',white,2.5);
   return g(x,0,1,box(1,1,237,185,ok?'#f0f6ef':'#fdf0e9','none',14)+badge+
    '<text x="41" y="26" font-size="16" font-weight="650" font-family="DM, Arial, sans-serif" fill="'+c+'">'+(ok?'Correction':'Near miss')+'</text>'+
    g(0,32,1,draw(ok,c)))
  }).join('');
  const art='<svg xmlns="http://www.w3.org/2000/svg" class="wideFig" viewBox="0 0 485 188" role="img" aria-label="Left. '+wrong+' Right. '+good+'" stroke-linejoin="round" stroke-linecap="round">'+panes+'</svg>';
  examples[key]='<details class="reading" data-comparison="'+key+'"><summary>Common mistake · '+title+'</summary><div class="stack">'+art+'<p class="small">'+advice+'</p></div></details>'
 }
 add('U','Keep the clean drawing separate','The blue search lines and final ink sit on the same sheet.','A clean ink leaf is on its own sheet above the blue sketch.',
 'Put your final linework on a fresh layer so you can hide the rough sketch without erasing either drawing.',(ok,c)=>{
  const rough=line('M42 78Q69 21 141 23Q116 72 47 76M36 94L145 18M42 78Q95 29 144 27M68 71L94 67','#7598b8',3);
  const leaf=path('M45 78Q62 24 141 23Q121 73 45 78Z','none',ink,3)+line('M32 89L119 36M74 67L70 50M87 58L111 56',ink);
  return ok?g(40,50,.85,box(13,9,146,96,'#dce8ed',grey,6)+rough)+g(29,-5,.86,box(13,9,146,96,paper,c,6)+leaf):g(27,12,1,box(13,9,157,102,paper,c,6)+rough+leaf)
 });
 add('L','A broken sweep','A curve is built from short overlapping patches.','One stroke connects both targets through the curve.',
 'Rehearse the whole curve above the screen and make one stroke between the dots.',(ok,c)=>
  guide('M26 114C48 18 165 4 209 94')+line(ok?'M26 114C48 18 165 4 209 94':'M26 114Q29 99 39 89M34 97L45 70M39 78Q69 42 85 42M71 53L101 34M91 41L114 35M112 31L142 36M130 31L158 45M146 37L173 52M161 38L190 64M183 60L209 94',c,3.5)+dot(26,114,5,ink)+dot(209,94,5,ink));
 add('S','Open the handle','The handle of a black mug merges into a solid lump.','A light gap separates the handle from the body.',
 'Cut the empty space inside the handle before adding detail to the outside edge.',(ok,c)=>
  path('M136 44C218 21 222 119 139 107Z',ink)+
  (ok?path('M147 58C194 40 198 103 147 91Z','#f0f6ef',c,3):ellipse(168,74,15,12,'none',c,3))+
  path('M46 28L54 111Q55 137 130 127Q144 124 147 105L149 28Z',ink)+ellipse(97,29,51,10,ink));
 add('O','Align two landmarks','The bottle lip and base are offset from one another across a plumb line.','Their centres sit on the same vertical guide.',
 'On a straight upright bottle, check the centres of the lip and base against one vertical before refining the contour.',(ok,c)=>{
  const x=ok?118:90;
  return path('M'+(x-18)+' 21V49Q'+(x-18)+' 58 80 72V121Q118 138 156 121V72Q'+(x+18)+' 55 '+(x+18)+' 49V21Z',warm)+
   ellipse(x,21,18,5,paper)+ellipse(118,121,38,7,'none',grey)+guide('M118 4V143',c)+dot(118,121,4,c)+dot(x,21,4,c)
 });
 add('D','Give movement room','A right-facing bird is almost touching the right border.','The same bird has open sky in front of its beak.',
 'Shift the bird away from the edge it faces so the viewer can follow its flight.',(ok,c)=>{
  const bird=path('M4 43L19 49Q38 40 54 49Q61 39 70 46L83 49L70 53Q55 69 24 56L9 63L13 53Z',ink)+
   path('M50 55Q27 36 18 10Q48 12 59 49Z',cool)+dot(65,47,1.9,paper);
  const x=ok?28:132;
  return box(17,16,202,113,paper,ink,4)+g(x,28,1,bird)+line('M'+(x+82)+' 93V101H216V93',c,3)
 });
 add('V','Ground the shadow','White space under a block separates it from the cast shadow.','The cast shadow starts at the base of the block.',
 'Start the cast shadow at the block’s contact edge, then extend it away from the light.',(ok,c)=>{
  return line('M28 14L49 36L46 25M49 36L37 32',grey,2)+
   path(ok?'M95 132L155 107L179 99L220 116L162 141Z':'M120 130L166 110L216 119L169 140Z',grey,'none')+
   path('M44 58L104 34L155 52L95 79Z',paper)+path('M44 58V111L95 132V79Z',warm)+path('M95 79L155 52V107L95 132Z','#71817d')+
   line(ok?'M95 132L155 107':'M107 134L147 117',c,3)
 });
 add('G','Put weight on the seat','A seated figure hovers above the chair.','The bottom of the pelvis and the seat share a contact edge.',
 'Place the pelvis on the seat first and build the spine and legs from that contact.',(ok,c)=>{
  const h=ok?0:-15;
  return line('M48 90H125M57 91L49 139M116 91L127 139M52 90L43 25',grey,6)+
   g(0,h,1,ellipse(98,35,14,16,warm)+path('M89 51Q61 62 72 86Q81 93 102 88L108 58Z',cool)+
    line('M89 83L154 80',ink,13)+line('M153 83L167 '+(135-h)+'H190',ink,8)+line('M93 57L103 72L133 68',ink,6))+
   line(ok?'M76 90H113':'M72 82H115',c,3)
 });
 add('A','Count the leg attachments','The rear pair of legs grows directly from the abdomen.','All three pairs of legs leave the centre body segment.',
 'For a six-legged insect, start every pair on the thorax between head and abdomen.',(ok,c)=>{
  const y=ok?72:105;
  return line('M110 23L86 9M129 23L153 9M99 56L69 35L51 46M141 56L171 35L189 46M99 64L62 72L40 85M141 64L178 72L200 85',ink,3)+
   ellipse(120,104,25,34,warm)+ellipse(120,61,24,22,cool)+ellipse(120,29,17,13,ink)+
   line('M99 '+y+'L72 104L58 130M141 '+y+'L168 104L182 130',c,4)+dot(99,y,4,c)+dot(141,y,4,c)
 });
 add('I','Preserve a design cue','A triangular pocket becomes a circular patch in the redesigned bag.','The same triangular pocket carries into the new bag shape.',
 'Keep one distinctive feature, such as the triangular pocket, when you redesign the rest of the bag.',(ok,c)=>
  line('M41 48V35Q59 15 77 35V48M163 67V39Q178 21 193 40V67',ink,4)+
  box(21,43,75,79,warm,ink,10)+box(132,62,90,60,cool,ink,9)+
  path('M39 69H78L59 94Z',ink)+line('M102 84H124L117 77M124 84L117 91',grey,2)+
  (ok?path('M158 82H196L177 107Z',c,c):ellipse(177,92,14,14,c,c)));
 add('W','Taper a fork','The trunk and both twig tips have equal thickness.','Each main branch narrows from the fork towards its tip.',
 'Carry the trunk into thinner branches, then narrow each branch again at its next fork.',(ok,c)=>{
  const p='M117 133Q125 97 111 71L64 37L53 15 M112 71L157 46L184 14M65 38L30 45M157 46L192 54';
  return ok?path('M103 134Q117 89 104 75L64 44L31 45L64 36L53 15L70 36L113 61L155 42L184 14L163 45L192 54L157 49L124 71Q137 103 131 134Z',c,c):line(p,c,17)
 });

 add('E','Wrap the texture','The painted stripes cross a curved pot as straight bars.','The stripes turn down and around the curved wall.',
 'Curve each painted stripe around the pot in the same direction as its rim.',(ok,c)=>
  path('M56 38L70 115Q120 147 170 115L184 38Z',warm)+ellipse(120,38,64,18,paper)+ellipse(120,38,51,11,cool,ink,1.5)+
  line(ok?'M62 68Q120 100 178 68M65 87Q120 119 175 87':'M62 71H178M66 95H174',c,6));
 add('H','Choose a colour accent','Six saturated flowers compete with the red centre bloom.','Muted surrounding flowers make the same red bloom stand out.',
 'Mute the neighbouring colours so the red flower becomes the clearest accent.',(ok,c)=>{
  function flower(x,y,r,f){
   let petals='';
   for(let i=0;i<5;i++){const a=2*Math.PI*i/5;petals+=dot(x+Math.cos(a)*r,y+Math.sin(a)*r,r*.78,f)}
   return petals+dot(x,y,.62*r,paper)
  }
  const points=[[45,40],[114,24],[190,40],[48,105],[117,123],[186,104]];
  return points.map(([x,y],i)=>flower(x,y,12,ok?['#9bad9e','#bdc7b8','#bcc7b2'][i%3]:['#ed9936','#3e82cf','#bb59d5','#36b5a0','#e1b718','#e45193'][i])).join('')+
   flower(117,73,14,'#cb3e26')+ellipse(117,73,30,30,'none',c,1.5)
 });
 add('F','Centre a cone','The tip of an upright cone falls beside the axis of its base.','The tip sits above the centre of the base.',
 'For an upright circular cone viewed straight on, line the tip up with the midpoint of the base ellipse.',(ok,c)=>{
  const tip=ok?120:78;
  return path('M51 112L'+tip+' 16L189 112A69 22 0 0 1 51 112Z',warm,'none')+
   line('M51 112A69 22 0 0 0 189 112')+guide('M51 112A69 22 0 0 1 189 112',ink)+
   line('M51 112L'+tip+' 16L189 112',ink,2.5)+guide('M120 8V141M51 112H189',c)+dot(tip,16,5,c)+dot(120,112,4,c)
 });
 add('R','Relax the gaze','A complete iris floats between the eyelids with white above it.','The upper lid covers part of the iris.',
 'For a relaxed gaze like this one, let the upper lid overlap the top of the iris.',(ok,c)=>{
  const upper=ok?'M33 78Q108 33 206 78':'M33 78Q108 11 206 78';
  return line('M38 40Q93 3 173 26',ink,6)+path(upper+'Q117 139 33 78Z',white)+
   ellipse(116,76,26,26,cool,ink)+dot(116,76,11,ink)+dot(123,68,4,white)+
   (ok?path('M68 62Q113 24 165 60Q124 50 68 62Z','#f0f6ef','none'):line('M107 47H125',c,3))+
   line(upper,c,4)+line('M51 112Q112 133 176 111',grey,2)
 });
 add('K','Hang a loose cloth','The top edge of the loose fabric rises between the two hooks.','The fabric hangs below both supports.',
 'Let a slack cloth dip between its hooks, then pull the upper folds back towards those two supports.',(ok,c)=>{
  const edge=ok?'M46 37Q120 117 194 37':'M46 37Q120 -10 194 37';
  return path(edge+'L207 90Q128 155 31 90Z',cool)+line(edge,c,4)+
   line(ok?'M46 37Q97 126 177 58 M189 50Q139 140 65 80M46 37L61 84M194 37L186 77':'M46 37L59 90M194 37L181 90M66 60Q118 39 175 61',grey,2)+
   dot(46,37,6,ink)+dot(194,37,6,ink)
 });
 add('P','Find the projected centre','A divider is at the page midpoint and misses the diagonals’ crossing.','The divider passes through the crossing, making the near panel appear wider.',
 'For two equal panels on a receding wall, put the divider through the diagonal crossing.',(ok,c)=>{
  // Height drops from 112 to 49. The perspective centre is 112/(112+49) along the width.
  const x=ok?154.4:120;
  const t=(x-32)/176;
  return path('M32 16L208 48V97L32 128Z',paper)+guide('M32 16L208 97M32 128L208 48',ink)+
   dot(154.4,72.35,4,ink)+line('M'+x+' '+(16+32*t)+'V'+(128-31*t),c,4)
 });
 add('C','Give a recess depth','A smaller square sits flat inside a larger frame.','An offset inner corner and two shaded walls explain the depth of the opening.',
 'Draw the back corner of the opening first, then connect it to the front rim and shade the visible inside walls.',(ok,c)=>
  path('M44 38L85 12H197L156 38Z',paper)+path('M156 38L197 12V105L156 132Z',grey)+box(44,38,112,94,warm)+
  box(63,56,75,58,ok?'#71847d':'none',c)+
  (ok?path('M63 56L80 56V99L63 114Z','#485d53')+path('M63 114L80 99H138V114Z',cool)+line('M63 56H138V114H63Z',c,2.5):''));
 add('T','Place a wheel arch','The circular wheel crosses a low, shallow arch.','There is visible clearance between the tyre and the arch.',
 'Leave a clear strip of space above the tyre so the wheel can turn inside its arch.',(ok,c)=>{
  const tyre=(x,r)=>ellipse(x,104,r,r,ink,ink)+ellipse(x,104,r*.45,r*.45,paper,grey);
  return line('M19 133H219',grey,2)+path('M20 107V50H88L113 23H162L180 54L217 65V107H20Z',warm)+
   path('M105 51L119 30H157L169 51Z',cool)+
   path('M25 107Q25 70 58 70Q91 70 91 107',paper,grey)+tyre(58,28)+
   path(ok?'M129 107Q129 65 165 65Q201 65 201 107':'M143 107Q143 87 165 87Q187 87 187 107',ok?'#f0f6ef':'#fdf0e9',c,3)+
   tyre(165,28)+(ok?'':line('M143 107Q143 87 165 87Q187 87 187 107',c,3))
 });
 add('N','Keep the direction of travel','A boat abruptly faces the other way after the cut.','The bow points right in both frames as the boat crosses the scene.',
 'Keep the bow facing the same way across a cut unless the story shows the boat turning.',(ok,c)=>{
  const boat=path('M0 21H54L40 33H8Z',warm)+line('M21 20V0H36L21 7',ink,2.5);
  const panel=(x,flip,dx)=>g(x,19,1,box(0,0,100,102,paper,ink,6)+dot(23,20,8,warm)+
   line('M6 72Q18 68 30 72T54 72T78 72T94 72M7 79Q16 76 25 79T43 79T61 79T79 79T93 79',grey,1.8)+
   '<g transform="translate('+dx+' 38) scale('+(flip?-1:1)+' 1)">'+boat+'</g>'+
   line(flip?'M70 91H31L39 85M31 91L39 97':'M31 91H70L62 85M70 91L62 97',c,3));
  return panel(12,false,8)+panel(127,!ok,ok?38:92)
 });
 return code=>Object.hasOwn(examples,code)?examples[code]:''
})();

