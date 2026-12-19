'use strict';
// Small construction studies for the independent and transfer briefs.
// Coloured strokes isolate the change that makes each new problem different.
function phaseExample(id,k){return /^[IJ]/.test(id)?window.iExample(id,k):beginnerModel(id,k)}
function phaseCriteria(id,k){return k?phaseExample(id,k).checks:keyOf(id).checks}
function phasePicture(id,k,big=false){
 const x=phaseExample(id,k),img='<img class="wideFig" alt="'+esc(keyOf(id)[phaseKey[k]]).replaceAll('"','&quot;')+'" src="'+demoData(x.art)+'">';
 return (big?img:'<button class="phaseArt" data-act="phaseBig" aria-label="Enlarge example">'+img+I('maximize-2',16)+'</button>')+'<p class="small">'+esc(x.checks[0])+'</p>'
}
function beginnerModel(id,k){
 const t=k===2,cream='#eee8d8',grey='#b4c5bd',pink='#fac4a6',red='#d94622',blue='#658da3',ink='#282d29',paper='#fffdf7';
 const p=(d,f='none',s=ink,w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>',
 q=(d)=>p(d,'none',red,2.3),g=d=>'<g stroke-dasharray="5 4">'+p(d,'none',blue,1.4)+'</g>',
 e=(x,y,a,b,f=cream,s=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>',
 r=(x,y,a,b,f=cream,radius=0)=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+radius+'" fill="'+f+'"/>',
 tr=(a,X=0,Y=0,j=1,angle=0)=>'<g transform="translate('+X+' '+Y+') rotate('+angle+') scale('+j+')">'+a+'</g>',
 tip=(x,y)=>e(x,y,3,3,red,red),
 block=(x,y,w,h,d=20,f=cream)=>p('M'+x+' '+y+'l'+d+' '+(-d*.65)+'h'+w+'l-'+d+' '+d*.65+'Z',paper)+p('M'+(x+w)+' '+y+'l'+d+' '+(-d*.65)+'v'+h+'l-'+d+' '+d*.65+'Z',grey)+r(x,y,w,h,f),
 ring=(x,y,a,b,h=0)=>p('M'+(x-a)+' '+y+'v'+h+'a'+a+' '+b+' 0 0 0 '+(a*2)+' 0v-'+h,cream)+e(x,y,a,b,paper),
 arc=(x,y,a,b)=>q('M'+(x-a)+' '+y+'a'+a+' '+b+' 0 0 0 '+(a*2)+' 0'),
 tube=(x,y,w,h,f=cream)=>tr(p('M0 -'+h+'h'+w+'a'+h*.38+' '+h+' 0 0 1 0 '+h*2+'H0Z',f)+e(0,0,h*.38,h,paper),x,y),
 text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-size="12" font-family="sans-serif" fill="#484e47" stroke="none" text-anchor="middle">'+s+'</text>',
 loop=(d,w,f=cream)=>p(d,'none',ink,w+4)+p(d,'none',f,w),
 card=(x,y,w,h,a)=>tr(r(-w/2,-h/2,w,h,paper,3)+(t?r(w*.22,-h/2,w*.28,h,pink):r(-w*.32,-h*.18,w*.5,h*.36,pink)),x,y,1,a),
 fan=(x,k)=>tr(r(-39,61,78,12,grey,4)+r(-6,0,12,61)+tr(t?tube(-28,0,65,28)+q('M-37 -18L-75 -33M-37 18L-75 33'):tube(-21,0,39,45)+e(-21,0,14,38,'none',red),0,0,1,k)+tip(0,0),x,95),
 person=(x,y,j=1,a=1)=>tr(e(0,-42,8,10)+p('M-14 -28L10 -33 7 0 -11 1Z',cream)+p('M-12 -24L-26 -4 -17 8M9 -26L27 -37 37 -48M-7 2L-6 23 -4 49h10M4 2L22 25 25 49h10')+g('M0 -30L-4 49')+q('M-11 1L-4 49'),x,y,j,a),
 stem=()=>p('M130 119 L145 177H213L232 119',pink)+e(181,119,51,12,cream);
 let art='',a='',b='',c='';
 switch(id){
 case 'B01':
 art=pairs[k].map(([x,y,X,Y],i)=>{let l=x*.2+20,h=y*.165+18,u=X*.2+20,v=Y*.165+18;return p('M'+l+' '+h+'L'+u+' '+v)+tip(l,h)+tip(u,v)+(i<2&&!t?q('M'+(l+12)+' '+(h-5)+'l-9 5 9 5'):'')}).join('');
 a='Join at least four complete pairs with direct strokes.';b='Use exactly five strokes, one for each pair.';c=t?'Try the steepest direction first.':'Reverse the direction on two lines.';break;
 case 'B02':
 art=t?card(74,54,112,40,-13)+card(185,132,136,52,11)+card(282,61,105,47,-29):card(73,88,111,65,0)+card(182,99,67,132,0)+card(284,108,94,77,24);
 a=t?'Each ticket has a tear-off section across its short end.':'One card is wide, one tall and one tilted.';b='Four closed edges enclose each paper shape.';c='The small rectangles follow their own card edges.';break;
 case 'B03':
 art=t?g('M16 42H343M55 177L190 42 309 177')+p('M55 177L156 76H220L309 177M120 177L173 76M243 177L205 76',cream)+tip(190,42):g('M20 79H343')+p('M16 180L93 79 345 180M122 180L93 79 235 180M46 141H248M65 116H186')+tip(93,79);
 a=t?'Check both jetty edges against the same distant point.':'A low eye level crosses the left-hand vanishing point.';b='The two inside seams aim at that point.';c='The space between them shrinks into depth.';break;
 case 'B04':
 art=tr(g('M22 179L'+(t?172:275)+' 12 317 179')+[0.32,.57,.89].map(f=>{let h=t?.055:.15,x=t?172:275;let pt=(u,z)=>(x+(u-x)*z)+' '+(12+167*z);return p('M'+pt(22,f)+'L'+pt(317,f)+' '+pt(317,f+h*.58)+' '+pt(22,f+h*.58)+'Z',t?pink:grey)}).join('')+tip(t?172:275,12));
 a=t?'Three separate bands cross the track.':'Three stones aim towards a point on the right.';b='The inside edges stay parallel to the start line.';c='The far marks are smaller and closer together.';break;
 case 'B05':
 art=t?g('M16 161H346M284 55L46 161M284 120L46 161')+p('M137 35L98 70V131L137 119H284L181 137L98 131Z',grey)+r(137,35,147,84)+r(154,49,112,55,pink,6)+p('M175 54V99M200 54V99M225 54V99M249 54V99'):g('M18 38H340M131 80L42 38M131 169L42 38')+p('M131 80L96 63H193L292 80M131 80L96 63V118L131 169Z',grey)+r(131,80,161,89)+r(151,99,121,9,ink)+r(191,125,42,27,paper);
 a=t?'The speaker sits above the horizon with its underside visible.':'The front of the mailbox is right of the vanishing point.';b='The front edges are level or vertical.';c='The receding edges aim towards the marked horizon.';break;
 case 'B06':
 art=[0,1,2].map(i=>tr(e(0,0,47,(t?[41,25,9]:[8,22,36])[i],paper),68+i*110,100,1,t?0:-31)).join('');
 a=t?'As the lid tips away, its rim gets narrower.':'Each oval opens more along the same slant.';b='The two ends turn smoothly.';c='Each shape closes in one continuous motion.';break;
 case 'B07':
 art=ring(180,132,92,22,18)+ring(180,72,41,12,62)+ring(180,45,92,22,25)+e(180,45,18,6,grey)+g('M180 11V192')+(t?q('M139 91Q180 105 221 91M139 111Q180 127 221 111'):'');
 a=t?'The cable drum meets the centre of each broad end.':'Two thick rims project beyond the narrow core.';b='The centre axis runs through the ends.';c='The lower rim opens at least as much as the upper one.';break;
 case 'W1':
 art=block(48,144,243,17,38)+block(t?79:148,79,t?94:124,58,19,pink)+ring(t?229:100,t?58:34,28,8,t?73:94);a=t?'The trunk and bin share a flat platform.':'A taller tin now stands to the left of the wide parcel.';b='Both bases sit behind the front edge.';c='The box front and shelf edge agree.';break;
 case 'B08':
 case 'B09':
 case 'B10':
 case 'B11':{
 const box=(x,y,w,h,j)=>tr(p('M0 0L-66 -26V'+(h-26)+'L0 '+h+'L86 '+(h-39)+'V-39Z',cream)+p('M0 0L-66 -26 15 -53 86 -39Z',paper)+q('M0 0V'+h),x,y,j);
 if(id==='B08'){art=t?g('M8 173H352M186 23L8 173M186 23L352 173M186 88L8 173M186 88L352 173')+p('M111 86L186 23 260 90 260 126 186 88 111 124Z',pink)+q('M186 23V88'):g('M9 28H352M9 28L225 72 352 28M9 28L225 175 352 28')+p('M70 40L225 72 294 48 294 96 225 175 70 70Z',cream)+q('M225 72V175');a=t?'The sign sits entirely above eye level.':'The corner sits closer to the right vanishing point.'}
 if(id==='B09'){art=p('M28 82L99 57 338 110 231 157Z',cream)+q(t?'M188 141L285 98M207 148L308 103':'M28 82L99 57 338 110');a=t?'The stripe follows a pair of blanket edges.':'The slab has one long and one short direction.'}
 if(id==='B10'){art=t?tr(box(0,0,0,83,1),180,105,1,180)+g('M16 180H346'):box(172,86,1,101,1)+g('M15 18H344');a=t?'The underside of the raised crate is visible.':'The top of the pedestal is below the horizon.'}
 if(id==='B11'){art=box(88,99,1,t?58:14,.83)+tr(box(0,0,1,t?50:11,1),263,113,t?1.03:.98,0).replace('scale(1.03)','scale(-1.03 1.03)').replace('scale(0.98)','scale(-.98 .98)');a=t?'One turned crate stands closer.':'The two books have visibly different footprints.'}
 b='Within each object, edges in each family converge consistently.';c='The two vanishing directions agree on eye level.';break}
 case 'B12':
 case 'B36':
 art=block(124,52,134,114,33)+tube(92,108,id==='B36'?100:75,42,pink)+e(92,108,11,30,t?grey:paper)+g('M46 108H240')+(id==='B12'&&!t?q('M92 108L88 85'):'');
 a=id==='B12'?(t?'The porthole has a projecting rim.':'The wider dial is centred on its marked axis.'):(t?'The adjustment knob projects from its support.':'The drum is longer than its diameter.');b='A single axis crosses both round ends.';c='The outer rim hides part of the mount.';break;
 case 'B13':
 case 'B37':
 case 'B51':{
 if(id==='B51'&&t){art=ring(180,45,54,20,105)+arc(180,68,54,20);a='The stripe repeats the turning direction of the lid.'}
 else{
 const n=id==='B13'?3:id==='B37'&&!t?2:1;
 art=tr(tube(-98,0,196,39)+e(-98,0,8,25,paper)+Array.from({length:n},(_,i)=>tr(q('M0 -39C22 -26 22 26 0 39M12 -39C34 -26 34 26 12 39'),-74+(i+1)*140/(n+1),0)).join('')+(id==='B51'?r(5,-10,19,20,pink):id==='B37'&&t?p('M-99 -24H-140M-99 8H-135M-98 22H-152M98 0H135M98 24H148'):'') ,180,101,1,t?-15:153);
 a=id==='B37'?(t?'Reed tips protrude beyond their securing band.':'Two narrow straps wrap the tilted roll.'):id==='B13'?'Three bands turn away at the sides.':'The patch sits across the curved seam.'}
 b='The band follows the local round section.';c='The hidden half of each band disappears.';break}
 case 'B14':
 art=[0,1].map(i=>tr((t?r(-12,-66,24,22,pink):'')+e(0,0,55,55)+q('M-55 0Q0 '+(i?-53:53)+' 55 0M0 -55Q'+(i?47:-47)+' 0 0 55'),97+165*i,105)).join('');
 a=t?'Two lantern bands cross on each round surface.':'One ball turns up and the other turns down.';b='The seams follow the surface to its edge.';c='Each crossing changes with the turn.';break;
 case 'B15':
 art=t?ring(211,65,57,19,74)+e(124,115,53,52,pink)+q('M124 63Q84 107 124 166M124 63L131 43'):e(218,84,56,56)+q('M173 50Q176 132 268 110')+ring(132,80,55,15,69)+arc(132,117,55,16);
 a=t?'The fruit interrupts the tin behind it.':'The cylindrical buoy now hides the round buoy.';b='Only the nearer outline continues through the overlap.';c='A short curved mark describes each surface.';break;
 case 'W2':
 art=block(74,122,186,53,32)+p('M137 113A63 63 0 0 1 263 113Q200 144 137 113Z',cream)+tr(tube(0,0,86,16,pink),107,36,1,25)+(t?e(107,36,11,17,paper):'');
 a=t?'The searchlight meets the domed mount.':'An offset dome supports a reversed telescope.';b='The dome has a curved ground contact.';c='The tube enters the dome without a gap.';break;
 case 'B16':
 art=block(108,36,121,141,31)+(t?p('M117 61L166 29 220 60Z',pink)+r(125,90,85,62,pink,6):r(125,54,86,75,grey)+tube(225,103,37,19,pink)+r(134,138,56,12,ink));
 a=t?'The bag has room for its folded top.':'The dial projects beyond the tall radio.';b='The largest shape fits its enclosing block.';c='The smaller part is attached to the correct face.';break;
 case 'B17':
 art=r(60,22,120,50)+r(60,106,120,59)+r(222,106,50,59)+g('M60 73V105M180 73V105M181 106H300M181 165H300')+(t?r(92,41,57,12,pink)+r(92,96,57,10,pink)+r(240,96,12,10,pink):r(141,61,17,11,pink)+r(141,106,17,20,pink))+text(120,16,'Top')+text(120,186,'Front')+text(247,186,'Side');
 a=t?'The raised grip matches across the three views.':'The latch stays off-centre wherever visible.';b='Top and front share a width.';c='Side width matches the top view depth.';break;
 case 'B18':
 art=t?p('M64 146V70Q64 44 92 52L272 128V146Z',cream)+p('M80 51L121 34 313 110 272 128Z M272 128L313 110V128L272 146Z',paper)+q('M64 70Q64 44 92 52'):p('M88 147V55H195Q238 55 238 98V147Z',cream)+p('M88 55L139 29H243Q290 29 290 72V121L238 147V98Q238 55 195 55Z',pink)+q('M195 55Q238 55 238 98');
 a=t?'One rounded shoulder leads to the wedge.':'The radius grows on the opposite end.';b='The arc touches both straight edges smoothly.';c='The curve continues through the depth.';break;
 case 'B19':
 art=r(50,53,260,92,cream,t?30:16)+(t?r(108,62,143,74,grey,8)+e(79,99,11,11,pink)+e(278,93,7,7,pink)+e(286,110,6,6,pink):q('M50 103Q56 109 68 109H293Q310 109 310 103'));
 a=t?'The screen sits inside the console.':'A fine seam separates the lid from its base.';b='Corners turn smoothly into straight runs.';c='All four corners use a consistent radius.';break;
 case 'B20':
 art=p('M144 39H216L267 148Q180 183 93 148Z',cream)+e(180,39,36,8,paper)+(t?e(180,148,87,25,grey)+e(180,148,76,17,paper):arc(180,148,87,17))+g('M180 18V184');
 a=t?'You can see up into the broad lower opening.':'The base is wider than the neck.';b='Straight sides taper towards the small end.';c='Both ends share a centre line.';break;
 case 'B21':
 art=(t?e(83,88,22,22,pink):'')+p('M23 151Q82 -38 145 151L120 157Q82 8 48 157Z',cream)+p('M190 36C273 40 234 155 333 147L330 115C254 113 274 12 190 70Z',pink)+q('M190 36C273 40 234 155 333 147')+text(82,183,'Bend')+text(264,183,'Twist');
 a=t?'One belt curves around the peg. The loose belt turns over.':'The bend and twist are shown separately.';b='The same face stays visible in the bend.';c='The twist shows a narrow crossing and a reverse face.';break;
 case 'B22':
 art=tr(p('M65 76L133 85V119L65 128Z',pink)+r(131,79,67,46,grey,4)+r(198,88,94,28,cream,12)+p('M68 86L111 91M68 97H117M68 108L118 104M68 119L105 112'),12,-9,1,t?7:-3);
 a=t?'A removable head enters the short grip through the collar.':'The short brush has a deep, visibly wider collar.';b='All three parts follow one axis.';c='No gap opens at the joins.';break;
 case 'B23':
 art=tr(p('M68 155V92H167V43H262V155Z',cream)+p('M68 92L102 71H167V92ZM167 43L201 22H296L262 43Z',paper)+p('M262 43L296 22V134L262 155Z',grey)+q('M68 92H167V43'),t?350:0,10,1,0);if(t)art=art.replace('scale(1)','scale(-1 1)');
 a=t?'Both levels have usable horizontal surfaces.':'The cut is deeper on the opposite end.';b='One continuous block supports both levels.';c='The cut face shares the original vertical direction.';break;
 case 'B24':
 art=t?tube(124,100,116,72,pink)+e(124,100,16,48,paper)+p('M124 52Q150 100 124 148Q134 100 124 52Z',grey):ring(180,80,86,20,42)+e(180,80,65,13,grey)+arc(180,80,65,13);
 a=t?'The roll stands on its curved side with a cardboard core.':'The far turn reduces the visible opening.';b='The outer and inner rims align.';c='The lip shows thickness and hides part of the inner wall.';break;
 case 'B25':
 case 'B26':
 case 'W3':{
 let d;
 if(id==='W3')d=t?'M179 14V57Q120 64 87 147H273Q240 64 181 57V14Z':'M166 86Q140 14 180 14Q220 14 194 86Q240 89 273 147H87Q120 89 166 86Z';
 else if(id==='B26')d=t?'M123 22H237Q240 58 192 68L192 136 250 161H110L168 136V68Q118 56 123 22Z':'M178 32Q130 33 170 74H149V84H167V94H145V104H164Q167 140 113 161H247Q193 140 196 104H215V94H193V84H211V74H190Q230 33 178 32Z';
 else d=t?'M139 28Q179 60 125 96Q87 115 117 161H243Q273 115 235 96Q181 60 221 28Z':'M123 30Q88 71 140 112L127 161H233L220 112Q272 71 237 30Z';
 art=p(d,cream)+g('M180 6V190')+(id==='W3'?e(180,147,93,23,grey)+e(180,147,80,16,paper)+p('M180 132V149')+e(180,153,14,16,pink):p('M'+(id==='B26'?110:t?117:127)+' 161Q180 180 '+(id==='B26'?250:t?243:233)+' 161',cream,red)+(id==='B25'?e(180,29,t?41:57,9,paper):t?e(180,22,57,9,paper):e(180,41,25,24,pink)));
 a=id==='W3'?(t?'The cable and bulb share a vertical.':'A tall grip rises above the short shell.'):id==='B25'?(t?'A round base leads into a pinched neck.':'The widest section sits near the rim.'):(t?'The stem connects a broad foot and a raised cup.':'Two raised collars wrap the tall piece.');
 b='Sections balance across one axis.';c=id==='W3'?'The rim hides part of the hanging fitting.':'The silhouette touches each section smoothly.';break}
 case 'W7':
 art=t?p('M33 82Q156 -4 323 78L299 102Q169 64 106 162Q56 148 33 82Z',cream)+q('M36 94Q58 156 106 172Q197 79 299 110'):p('M41 93Q67 51 131 80Q164 99 228 90Q313 78 321 141L298 148Q286 97 226 110Q159 118 124 132Q53 153 41 93Z',cream)+q('M41 93Q87 115 131 80M50 118Q85 150 122 137');
 a=t?'The broad front narrows at both ends.':'The bowl tapers into a handle with a downward bend.';b='Each curve joins its straight run cleanly.';c='A second edge shows the thickness of the lip.';break;
 case 'B27':case 'B29':case 'B32':{
 const d=id==='B27'?t?'M48 159Q63 18 308 54Q140 70 48 159Z':'M44 53Q97 197 310 63Q105 119 44 53Z':id==='B29'?'M52 56Q66 175 315 47Q172 229 52 127Z':t?'M54 140Q80 38 262 44L317 32Q277 135 115 158Z':'M260 129Q63 237 81 86Q117 5 222 58Q259 71 261 126Z';
 art=p(d,cream)+(id==='B29'?q('M86 99Q70 133 90 150M139 113Q119 150 143 163M207 94Q201 118 214 136')+(t?'':e(52,91,19,36,pink)):id==='B32'?t?q('M54 140Q198 105 262 44Q197 71 196 112'):q('M200 114C147 172 92 76 167 75Q230 69 246 132'):t?q('M34 171Q86 93 247 59'):q('M38 39Q113 162 279 83'));
 a=id==='B27'?(t?'A single sweep runs from stem towards the feather tip.':'The pod dips, then rises towards its tip.'):id==='B29'?(t?'Three bands shrink as the horn tapers.':'The bands open as the tip turns forwards.'):(t?'One edge folds over the leaf.':'The opening is turned away.');b='The outer edge turns without a sudden corner.';c=id==='B32'?'Three or fewer inside lines explain the turn.':'The width changes gradually along the sweep.';break}
 case 'B28':
 art=[0,1,2].map(i=>{let w=(t?[55,40,30]:[25,40,53])[i],h=(t?[24,40,54]:[58,40,29])[i];return e(63+i*117,157-h,w,h,i===1?cream:pink)+tip(63+i*117+w*.4,157-h*1.3)}).join('')+p('M13 158H348');
 a=t?'Landing flattens the body and lift makes it taller.':'The middle ball is relaxed between two deformations.';b='Shortening in one direction makes the body wider in the other.';c='The surface spot stays on the same side.';break;
 case 'B30':case 'B52':
 art=loop('M42 123C91 187 308 184 245 69C183 -38 88 76 172 113L299 131',32)+loop('M152 154Q235 159 252 105',34,pink)+p('M126 155Q151 158 176 152','none',pink,29)+q('M165 138Q182 153 167 173M204 133Q226 146 222 166')+(id==='B52'?e(301,132,26,21,pink)+tip(311,127)+(t?p('M286 116L279 95 299 113',cream):''):e(t?43:295,t?124:131,13,18,paper));
 a=id==='B52'?(t?'The neck crosses itself just once.':'The caterpillar head and loop have a visible front side.'):(t?'One turn covers the retreating tail tip.':'The new near end has a wider opening.');b='The closest contour is uninterrupted.';c='Two curved sections follow the nearest turn.';break;
 case 'B31':
 art=p(t?'M57 105Q171 -40 303 105Z':'M117 91Q184 -50 243 91Z',pink)+e(180,t?105:91,t?123:63,t?38:12,cream)+p(t?'M70 106L180 92 259 125M100 85L180 92 285 88M112 134L180 92':'M140 96L185 86 219 98')+p('M163 93Q177 120 144 173Q187 186 210 170Q190 111 194 93Z',paper)+q('M163 93Q178 100 194 93');
 a=t?'More of the underside is visible from below.':'The narrower cap sits above the chosen join.';b='The stalk joins inside the lower oval.';c='Compare cap width and stalk height with the reference.';break;
 case 'W4':
 art=t?tr(tube(0,0,224,18),63,159):e(180,163,127,16,grey);
 art+=[0,1,2].map(i=>tr(t?p('M-10 0Q-15 -75 43 -92Q4 -67 10 0Z',grey)+q('M-6 -12Q-2 -60 29 -81'):loop('M0 0Q28 -60 22 -110',29)+e(22,-110,14,7,pink),100+i*65,146,[1.1,1.28,.69][i],t?i*14-22:23)).join('');
 a=t?'Three separate shoots begin on the log.':'The growths lean into one current.';b='The growths vary in length and angle.';c='An overlap establishes the closest one.';break;
 case 'B33':
 art=[0,1,2].map(i=>tr(block(0,8,35,72,10)+block([61,35,18][i],42,49,38,10,pink)+(t?q('M17 9V80M'+([85,59,42][i])+' 42v38'):'')+text(48,111,['Gap','Touch','Overlap'][i]),7+i*120,48,.93)).join('');
 a='Show a gap, a contact and an overlap separately.';b=t?'Wrapping lines follow both boxes.':'The tall and short blocks keep their sizes.';c='Only the front outline runs through the overlap.';break;
 case 'B34':
 art=block(57,124,206,41,52)+block(t?115:78,71,101,48,35,pink);a=t?'A border is visible around the upper platform.':'The smaller step is offset to the left.';b='Both levels share edge directions.';c='The contact seam stays within the base.';break;
 case 'B35':
 art=t?loop('M201 165L207 37',53)+loop('M192 100Q120 106 73 41',29)+q('M167 88Q193 111 207 115'):ring(216,35,44,13,121)+tr(tube(0,0,98,24,pink),101,39,1,39);
 a=t?'The limb grows from the trunk with a soft crease.':'The steeper branch opens towards you.';b='Both volumes have readable axes.';c='The smaller form connects to the larger one.';break;
 case 'B38':
 art=block(79,75,191,61,30)+(t?p('M79 119L39 118 17 66'):block(99,42,74,32,27,pink))+[119,234].map(x=>e(x,141,24,24,grey)+e(x,141,11,11,paper)+p('M'+(x+18)+' 158q29 0 32 -26')).join('');
 a=t?'A low handle joins the deep cart box.':'The cab sits over the rear axle.';b='The visible wheels touch one ground plane.';c='The hidden pair line up with their axle partners.';break;
 case 'W8':
 art=t?block(143,64,139,78,34)+tube(75,102,92,32)+q('M126 70Q151 101 126 134M140 70Q165 101 140 134'):p('M75 98H115V146H242V98H283V177H75Z',cream)+r(115,78,126,23,grey)+ring(180,32,24,9,46)+arc(180,61,24,8);
 a=t?'The round lens barrel meets the box torch.':'A round handle sits above the paired jaws.';b='The strap turns around the cylinder.';c='The mount and grip share a visible contact.';break;
 case 'B39':
 art=block(74,53,166,116,49)+r(128,79,t?80:47,91,paper)+p(t?'M128 79L151 103V170H128Z':'M175 79H153V155L175 170Z',grey)+q(t?'M128 79H208V170':'M128 79H175V170');
 a=t?'A strip of ground shows through the covered opening.':'The narrow cut exposes a deep side wall.';b='The jambs align with the enclosing block.';c='The near wall interrupts the far outline.';break;
 case 'B40':
 art=block(t?49:113,53,t?233:118,108,26)+e(t?89:153,92,30,33,grey)+e(t?96:160,95,21,25,paper)+(t?r(149,82,98,49,pink,5):'');
 a=t?'The pierced tag has a visible inner edge.':'The wider hole sits near a corner.';b='A band of material surrounds the hole.';c='The near rim hides a portion of the exit.';break;
 case 'B41':
 art=p('M55 84H109Q137 135 165 84H228V149H55Z',cream)+p('M55 84L117 40H290L228 84H165Q137 135 109 84Z',paper)+p('M228 84L290 40V105L228 149Z',grey)+p('M109 84L171 40H227L165 84Q137 135 109 84Z',pink)+q('M109 84Q137 135 165 84');
 a=t?'The curved channel runs the full length of the gutter.':'The groove is shallow and offset.';b='The trough retains its width in depth.';c='A continuous wall surrounds the trough.';break;
 case 'B42':
 art=ring(101,151,54,13,11)+r(93,81,16,71,grey)+loop('M101 83L209 113',11)+e(101,83,11,11,pink)+e(209,113,11,11,pink)+p(t?'M211 102L289 59V155L212 126Z':'M205 101L215 37 290 69 219 120Z',cream)+(t?e(289,107,14,48,pink):tr(e(0,0,41,12,pink),253,53,1,23));
 a=t?'The horn widens away from the final hinge.':'The shade points up from the extended arm.';b='The upright seats on the base and carries the pivot.';c='Overlaps hide the buried ends of each join.';break;
 case 'B43':
 art=t?block(40,73,249,40,33)+loop('M80 159C70 26 142 35 151 82S225 213 284 121',14,pink):tube(92,102,149,39)+loop('M125 62C155 65 150 145 122 142M152 62C190 108 166 155 251 169',10,pink);
 a=t?'The rope hangs down from its contact with the rail.':'One cable turn partly hides the other.';b='The support keeps its shape.';c='The loose part changes direction smoothly.';break;
 case 'W5':
 art=(t?p('M91 97L44 57V140Z',pink)+e(163,98,87,50)+e(140,127,26,16,pink):block(79,113,149,37,28)+p('M83 113Q134 9 226 113Z',pink)+e(111,145,22,22,grey)+e(209,145,22,22,grey)+p('M205 93Q230 4 304 41'))+e(203,86,5,5,ink)+tr(p('M0 0V-36')+e(0,-44,20,11,pink)+e(0,-44,11,5,paper),173,81,1,t?16:-40);
 a=t?'Fins and tail meet the rigid fish body.':'The key has turned around the same mounting point.';b='A visible inner rim gives the key thickness.';c='The flexible part overlaps or meets the body.';break;
 case 'B44':
 art=[55,238].map((x,i)=>tr(r(0,65,47,93,cream,11)+r(11,44,26,25,grey)+r(-12,19,71,25,pink,6)+text(23,178,i?'Rebuild':'Observe'),x)).join('')+q('M130 92H209M199 83L210 92 199 101');
 a=t?'The handle, collar and head account for the real tool.':'The second drawing is made after hiding the subject.';b='Three masses keep their relative sizes.';c='The attachments return to the same sides.';break;
 case 'B45':
 art=p('M87 96L27 57 96 71Z',grey)+tr(e(0,0,81,34),164,100,1,t?-12:13)+e(240,t?70:118,24,24)+p(t?'M262 64L288 72 262 77Z':'M262 112L289 128 261 127Z',pink)+tip(251,t?64:113)+p(t?'M191 87Q181 19 101 10L139 96Z':'M195 104Q143 129 98 81Q150 73 195 104Z',grey)+p('M158 124L147 154M180 123L170 152');
 a=t?'The lifted wing grows from the turning chest.':'The beak and chest lean forward.';b='A single sweep connects head, body and tail.';c='The wing root stays attached during the movement.';break;
 case 'B46':
 art=stem()+p('M177 121Q180 47 284 51M190 77Q173 71 153 48')+tr(e(0,0,41,15,grey),276,51,1,t?-42:18)+tr(e(0,0,37,12,grey),150,43,1,t?-21:22)+(t?q('M291 15L247 38M261 18L205 46'):'');
 a=t?'Two leaves turn towards the changed light.':'The plant leans while its root stays in the rim.';b='Branches connect to one stem.';c='The leaf widths and folds show their turns.';break;
 case 'B47':
 art=fan(93,24)+fan(270,-25);a=t?'The two beam directions differ.':'Both fan heads show different tilt settings.';b='The pivot stays put relative to the base.';c='The housing rotates without changing size.';break;
 case 'B48':
 art=[0,1].map(i=>tr(r(0,28,151,118,paper)+r(31,54,89,55)+p('M0 28L31 54M151 28L120 54M0 146L31 109M151 146L120 109')+g('M0 '+(i?57:91)+'H151')+block(15,i?101:107,43,25,i?24:8)+block(89,t?98:54,28,t?22:68,i?17:7,pink)+(t?block(60,126,30,10,9):'')+text(78,166,i?'Higher':'Lower'),13+178*i)).join('');
 a=t?'Both seats and the platform keep their positions.':'The tall unit stays on the same side of the crate.';b='The eye level changes between pictures.';c='More of the low top shows in the higher view.';break;
 case 'B49':
 art=block(114,158,120,20,19)+person(176,96,1.17,t?0:-7)+(t?r(241,30,55,60,pink):'');a=t?'The visitor reaches without tipping over.':'The weight moves onto the other leg.';b='The supporting foot sits on the platform.';c='The pelvis stays over the supporting leg.';break;
 case 'B50':
 art=[0,1,2].map(i=>tr((i?r(24,73,24,65,cream,i===2?11:1)+tube(13,58,44,19):r(-17,40,102,36,pink)+r(19,76,25,62))+text(34,166,['Study','Predict','Check + change'][i])+(i===2?q('M28 90Q50 111 41 130')+g('M13 38V146'):''),29+i*117)).join('');
 a=t?'A new grip attaches to the checked tool.':'The quarter turn exposes a different face.';b='An observed correction is visible next to the prediction.';c='The attachment stays on the same physical side.';break;
 case 'W6':
 art=ring(41,89,23,7,56)+text(41,174,'Study')+p('M93 152V61L179 23 263 61V152M87 152H271')+ring(147,95,30,11,50)+person(209,106,.76)+(t?p('M279 140L314 52 347 140Z',grey):p('M298 151Q305 88 273 66 259 54 292 54M299 98L321 68'))+q('M205 90L183 81 153 93')+g('M205 90L164 72')+text(181,176,'Scene + repair');
 a=t?'The shelter uses a feature of the new object.':'An operator and a leaning plant share the setting.';b='A person can reach the equipment.';c='A changed line shows the original and corrected join.';break;
 default:throw Error('Missing example '+id)
 }
 return {art:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" stroke="'+ink+'" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect width="360" height="200" stroke="none" fill="'+paper+'"/>'+art+'</svg>',checks:[a,b,c]}
}
