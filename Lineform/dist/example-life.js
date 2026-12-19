// Figure, portrait, animal, clothing and nature studies. All coordinates are local to each plate.
;(()=>{
const pic=window.PROMPT_PICTURES ||= {}, ink='#28343a',blue='#6494b2',red='#d64c28',paper='#fff',wash='#f6e6d2',ice='#dceaf1',shade='#afc9d5',grey='#65838f',none='none';
const seq=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
function put(k,hint,body){
 const id=k[0]==='p'||k[0]==='d'?k:'s'+k;
 pic[id]={hint,art:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" stroke-linejoin="round" stroke-linecap="round"><rect width="480" height="260" fill="white"/>'+body+'</svg>'}
}
const style=(c=ink,w=3,f=none)=>' stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'"';
const p=(d,...a)=>'<path d="'+d+'"'+style(...a)+'/>';
const e=(x,y,rx,ry,...a)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+style(...a)+'/>';
const dot=(x,y,c=red,r=4.5)=>e(x,y,r,r,paper,1.3,c);
const group=(tr,b)=>'<g transform="'+tr+'">'+b+'</g>';
const at=(x,y,b,k=1,v=k)=>group('translate('+x+' '+y+') scale('+k+' '+v+')',b);
const rot=(x,y,a,b)=>group('rotate('+a+' '+x+' '+y+')',b);
const pair=(a,b)=>p('M240 36V224','#e6e1da',2)+a+at(240,0,b);
const solo=b=>at(120,0,b);
const guide=d=>'<g stroke-dasharray="7 6">'+p(d,blue,2.5)+'</g>';
const mark=d=>p(d,red,4);
const dots=(pts,c=red,r=4.5)=>pts.map(([a,b])=>dot(a,b,c,r)).join('');
const floor=p('M19 229H221',blue,2.3);
const poly=pts=>'M'+pts.join('L');
const mid=([x,y],[u,v])=>[(x+u)/2,(y+v)/2];
function bone(a,b,r,t,f=paper){
 const [x,y]=a,[u,v]=b,l=Math.hypot(u-x,v-y);
 return at(x,y,rot(0,0,Math.atan2(v-y,u-x)*180/Math.PI,p('M0 '+(-r)+'Q'+(l*.52)+' '+(-1.25*r)+' '+l+' '+(-t)+'Q'+(l+1.6*t)+' 0 '+l+' '+t+'Q'+(l*.42)+' '+(1.29*r)+' 0 '+r+'Q'+(-1.7*r)+' 0 0 '+(-r),ink,2.3,f)))
}
// Left and right refer to the marks on the page.
const stand=[[120,33],[96,58],[144,58],[106,126],[134,126],[99,177],[143,177],[93,220],[148,220],[86,99],[152,99],[80,140],[161,140]];
function person(ch={},flags=''){
 let [head,a,b,c,d,l,r,s,t,i,j,u,v]=stand.map((q,k)=>ch[k]||q);
 const m=mid(a,b),h=mid(c,d),chest=mid(m,mid(m,h));
 const egg=(q,w,y,ang)=>at(...q,rot(0,0,ang,e(0,0,w,y,blue,2.6,wash)+p('M0 -'+y+'Q'+w*.6+' 0 0 '+y+'M-'+w+' 0 Q0 '+y*.45+' '+w+' 0',blue,2)));
 const tilt=(z,q)=>Math.atan2(q[1]-z[1],q[0]-z[0])*180/Math.PI;
 const feet=[s,t].map(([x,y],k)=>at(x,y,p('M-6 -2Q-10 4 -9 9H17Q20 4 8 -1L5 -4Z',ink,2.3,wash),k||flags.includes('side')?1:-1,1)).join('');
 const lower=bone(d,r,12,8,ice)+bone(r,t,9,5,ice)+bone(c,l,12,8)+bone(l,s,9,5)+feet;
 const upper=bone(m,head,9,8)+p(poly([a,c,d,b])+'Z',ink,2.7,wash)+at(...head,rot(0,0,tilt(m,head)+90,e(0,0,14,17,ink,2.8,wash)+p('M-12 2Q0 5 13 1',blue,2)+p('M4 -12Q10 0 5 15',blue,2)));
 const arm=(start,k,end,f)=>bone(start,k,8,6,f)+bone(k,end,7,4.5,f)+e(...end,5,7,ink,2,wash);
 return (flags.includes('torso')?'':lower)+arm(b,j,v,ice)+upper+arm(a,i,u,paper)+
 (flags.includes('mass')?egg(h,22,14,tilt(c,d))+egg(chest,23,28,tilt(a,b)):'')+
 (flags.includes('joints')?dots([a,b,i,j,u,v,l,r,s,t],red,3.8):'')+
 (flags.includes('axes')?mark(poly([a,b])+' '+poly([c,d]))+dots([a,b,c,d]):'')
}
const bag=p('M157 144l-10 18v38h42v-38l-15-18 M147 162H189',ink,3,wash)+p('M153 164H183',red,4);
const loaded={0:[110,33],1:[89,52],2:[141,65],3:[93,131],4:[122,120],10:[154,106],12:[165,144]};
const chair=p('M39 223L42 146L28 66H42L58 145H147V155H56L50 223M138 155L145 226',grey,4,ice);
const sit={0:[98,45],1:[79,69],2:[110,65],3:[73,133],4:[99,130],5:[143,142],6:[154,130],7:[147,220],8:[172,220],9:[60,108],10:[132,93],11:[80,141],12:[157,107]};
const stretch={0:[142,43],1:[108,54],2:[153,67],3:[107,130],4:[133,125],9:[79,32],11:[100,13],10:[168,104],12:[163,146]};
put('G01','Start at the planted foot. Sweep up through the body to the fingertips.',pair(
 floor+e(135,62,14,16)+mark('M77 225Q98 181 104 137T176 23')+dots([[77,225],[176,23]]),
 floor+person({0:[131,59],1:[98,79],2:[145,65],3:[97,134],4:[123,135],7:[77,220],5:[95,176],9:[82,104],11:[61,127],10:[161,45],12:[176,23]})+mark('M77 225Q98 181 104 137T176 23')));
put('G02','Join the shoulder tips. Draw a second line across the hips and compare the tilts.',pair(floor+person({},'axes'),floor+bag+person(loaded,'axes')));
put('G03','Mark the foot on the floor and drop a guide from the hips towards it.',solo(floor+e(181,199,30,30,ink,3,ice)+person({0:[100,33],1:[76,58],2:[124,58],5:[98,176],6:[174,127],7:[99,220],8:[175,160],3:[86,120],4:[115,132],10:[145,96],12:[131,113]},'axes')+guide('M100 16V230')+mark('M83 229H109')+dot(100,126)));
put('G04','Put down the feet first. Curve the back over them and reach to the laces.',solo(floor+person({0:[181,130],1:[145,110],2:[157,127],3:[66,120],4:[80,135],5:[100,165],6:[143,163],7:[82,220],8:[143,220],9:[170,159],10:[142,168],11:[161,216],12:[143,215]},'axes side')+mark('M63 122Q87 72 151 106')+dots([[159,218],[142,217]])));
put('G05','Bracket the head from crown to chin. Step that distance down beside the pose.',solo(floor+person()+guide('M40 16H136 M40 50H137 M40 119H140 M40 177H151 M40 229H149')+seq(6,i=>at(39,16+i*34,p('M8 0H0V34H8',i%2?blue:red,3)))+dots([[86,99],[152,99],[80,140],[161,140]])));
put('G06','Fit an egg inside the chest. Leave a gap before the shallow bowl of the hips.',pair(person({},'mass'),at(-91,-41,person({},'mass torso'),1.75)));
put('G07','Trace the chest line first. Compare its direction with the lap in each pose.',pair(person(stretch,'mass')+mark('M132 60Q117 80 119 100 M105 130L136 125'),chair+person(sit,'mass side')+mark('M103 67Q112 93 100 102 M81 133L145 140')));
const wave={0:[129,35],1:[96,62],2:[132,54],9:[68,88],11:[87,126],10:[170,77],12:[181,30],3:[106,123],4:[135,132],6:[147,171],8:[172,210]};
put('G08','Locate the waving wrist and elbow. Join these points to the shoulder.',pair(person(wave,'mass joints'),person(wave,'side')+p('M177 25L173 14M181 24V11M184 26L189 14M176 29L168 22',ink,3)+guide('M132 54L170 77L181 30')));
function shoulders(b){
 return e(120,47,28,34,ink,3,wash)+p('M103 74L101 86L48 109Q24 128 24 219L57 224L70 162L80 222H160L170 162L183 224L216 219Q216 128 192 109L139 86L137 74',ink,3,ice)+guide('M120 87V213')+dots([[120,88],[48,109],[192,109]])+mark(b?'M48 116L80 139L64 176M192 116L160 139L176 176':'M64 118L100 124L92 175M176 118L140 124L148 175')+(b?e(46,136,20,26,ink,3,wash)+e(194,136,20,26,ink,3,wash):'')
}
put('G09','Start at the neck. Look for the two ridges that slide apart as the arms reach.',pair(shoulders(false),shoulders(true)));
const armUp=p('M62 225 Q44 206 72 154L101 95L87 59Q80 38 90 37L109 61L125 21Q131 13 137 22L158 28Q169 35 158 60L130 109Q110 205 86 225Z',ink,3,wash)+p('M122 55L135 25 M136 61L151 28 M146 64L161 36M98 64L117 77',ink,2);
put('G10','Find the thumb. Follow its side down to the elbow as the palm turns.',pair(floor+armUp+mark('M90 38Q93 50 102 94L68 164Q48 210 67 222'),floor+at(216,0,armUp,-1,1)+mark('M126 38Q115 55 114 93C120 132 159 158 153 222')+guide('M87 95L138 175')));
put('G11','Block the stair first. Connect the hip, raised knee and ankle on that step.',solo(p('M20 230H131V174H225',blue,4)+person({0:[83,36],1:[66,56],2:[94,59],3:[75,114],4:[88,124],5:[154,110],6:[86,169],7:[148,165],8:[54,221],9:[104,79],10:[68,98],11:[134,47],12:[44,128]},'side')+mark('M75 114L154 110L148 165')+dots([[75,114],[154,110],[148,165]])));
put('G12','Keep the chair fixed. Mark the shoulders, hands and knees in both frames.',pair(floor+chair+person(sit,'side')+dots([[79,69],[60,108],[80,141],[143,142]]),floor+chair+person({0:[150,31],1:[114,52],2:[145,61],3:[94,103],4:[116,110],5:[146,152],6:[169,156],7:[124,220],8:[148,220],9:[80,96],11:[79,142],10:[147,108],12:[128,142]},'side')+dots([[114,52],[80,96],[79,142],[146,152]])));
put('G13','Use the fist as a ruler. Count how many widths fit between wrist and elbow.',pair(bone([34,127],[87,142],29,19)+bone([87,142],[178,128],22,12,wash)+e(194,125,19,22,ink,3,ice)+guide('M88 141V188M179 126V188')+mark('M88 176H179 M88 170V182M126 170V182M164 170V182M175 89H213'),bone([68,115],[117,149],35,22)+bone([117,149],[147,127],26,21,wash)+e(158,104,38,36,ink,3,ice)+mark('M120 55H196 M117 187H147')+guide('M117 149V192M147 132V192')));
put('G14','Draw the cup first. Fit fingers around the near edge and let the arm recede behind it.',e(135,73,36,45,ink,3,wash)+p('M48 220Q29 92 145 117L213 134L246 219',ink,3,ice)+bone([196,146],[244,169],31,17)+bone([244,169],[280,143],22,30)+p('M379 86Q453 67 428 140Q410 176 381 168',ink,12)+p('M277 70L286 201Q325 224 377 201L390 70',ink,4,wash)+e(334,70,56,17,ink,4,paper)+seq(4,i=>bone([261,116+i*17],[308-i*3,111+i*17],10,9))+mark('M278 73Q330 101 390 72')+guide('M179 141L243 175L276 156'));
put('G15','Put the knees in front of the seat edge. Curve a band across each thigh.',solo(p('M41 58H199V152H41Z M45 155V227 M193 154V227',grey,6,ice)+person({0:[120,31],3:[105,112],4:[135,112],5:[80,143],6:[160,143],7:[75,220],8:[165,220]},'mass')+e(80,145,15,14,ink,3,wash)+e(160,145,15,14,ink,3,wash)+mark('M84 118Q86 132 107 131M134 131Q153 132 155 118')+guide('M35 153H208')+floor));
put('G16','Keep the ground level. Compare the front heel with the back toes as the weight shifts.',pair(floor+person({5:[141,174],6:[90,177],7:[172,220],8:[58,215],9:[72,102],11:[48,130],10:[171,92],12:[192,112]},'side')+mark('M164 229H174M67 225H78'),floor+person({5:[103,171],6:[167,164],7:[51,210],8:[151,221],9:[125,96],11:[155,125],10:[111,96],12:[78,112]},'side')+mark('M59 220L69 224M143 229H167')));
put('G17','Draw the seat as one long edge. Mark where the hips press down on it.',solo(floor+chair+person(sit,'side')+guide('M30 144H179')+dots([[82,145],[143,143],[158,227]])));
const box=(x,y)=>at(x,y,p('M-36 -23H36V23H-36Z M-36 -23L-22 -33H49V12L36 23M36 -23L49 -33',ink,3,wash)+p('M0 -23L14 -33M0 -23V-8',red,5));
put('G18','Outline the load first. Compare shoulder angles and check both hand contacts.',pair(floor+bag+person(loaded,'axes')+dot(165,144),floor+person({1:[89,62],2:[153,62],9:[70,101],11:[94,116],10:[174,100],12:[156,116]},'axes')+box(120,90)+dots([[94,113],[154,113]])));
const give=person({0:[143,38],1:[110,61],2:[141,65],3:[94,126],4:[123,131],9:[151,97],11:[207,101],10:[167,111],12:[215,120],7:[83,220],8:[183,220]},'side');
put('G19','Place the book between the two figures. Work back from the hands to the shoulders.',guide('M86 20H392 M72 229H397')+give+at(480,0,give,-1,1)+p('M197 91L276 91L284 108H207Z M208 108V118H284V108',ink,3,wash)+dots([[207,101],[273,101],[215,119],[265,119]]));
put('G20','Block in the chair and parcel first. Let the seated person reach up to the box.',give+at(430,0,chair+person({...sit,9:[132,104],11:[170,108],10:[143,92],12:[173,112]},'side'),-1,1)+box(236,97)+dots([[207,103],[257,111],[215,120]])+guide('M62 229H430'));
const basket=p('M123 130H217L209 173H132Z',ink,3,ice)+seq(5,j=>p('M'+(138+j*15)+' 141v20',blue,5));
put('pG','Set the basket between the hands. Bend both knees under the load.',solo(floor+person({0:[132,51],1:[99,65],2:[131,76],3:[69,128],4:[89,135],5:[120,165],6:[145,151],7:[72,220],8:[122,220],9:[109,105],11:[126,131],10:[183,99],12:[213,131]},'mass side')+basket+dots([[126,131],[213,131]])));
put('pG_1','Turn the chest towards the lowered basket and keep both feet visible.',solo(floor+person({0:[162,84],1:[125,99],2:[161,102],3:[72,126],4:[100,136],5:[88,167],6:[150,155],7:[50,220],8:[117,220],9:[116,146],11:[121,188],10:[192,143],12:[212,188]},'mass side')+at(0,55,basket)+dots([[123,185],[214,185]])));

// Portrait studies share facial landmarks, so a learner can compare small changes.
const ear=p('M100 111C67 88 68 147 91 148Q100 147 101 132M94 122Q84 111 83 127L90 131',ink,3,wash);
const skull=e(106,100,74,78,blue,3.3);
const side='M39 118C10 -3 177 -11 177 83L175 99L183 108L179 117L203 147L181 151L183 161L178 166L182 172L176 177Q188 199 159 199L108 178L90 146';
const profile=p(side+'Q51 154 39 118Z',ink,3,wash)+ear+p('M139 103Q158 96 177 105M169 116Q157 112 147 118L165 120M169 148L179 145M162 166H178',ink,3)+e(162,117,3,4,ink,2,ink);
const chest=p('M86 148V188Q82 199 44 207Q20 211 14 244H225Q221 211 198 205L152 189V148',ink,3,ice);
function face(opts=''){
 const sideview=opts.includes('turn'),smile=opts.includes('smile'),open=opts.includes('talk'),surprise=opts.includes('shock');
 const center=sideview?147:120,base=opts.includes('brown')?'#bc7a56':wash;
 const a=sideview?112:89,b=sideview?168:151;
 const chin=open||surprise?220:207;
 const eye=(x,w)=>at(x,111,p('M-18 -15Q0 '+(surprise?-39:-25)+' 18 -16',ink,4)+p('M-16 1Q-2 '+(surprise?-21:smile?-7:-11)+' 16 0Q0 '+(surprise?18:smile?3:10)+' -16 1',ink,2.8,paper)+e(1,0,4,smile?2:4,ink,2,ink),w,1);
 const edge='M54 103Q49 28 116 22Q188 18 188 98L182 141Q177 174 '+(center+19)+' '+(chin-6)+'Q'+center+' '+(chin+8)+' '+(center-18)+' '+(chin-2)+'L68 164Z';
 return (!sideview?e(187,123,10,20,ink,2,base):'')+p(edge,ink,3,base)+at(sideview?-22:-36,0,ear)+
  (opts.includes('lit')?p('M119 25Q192 18 186 113L180 140Q173 186 '+(center+15)+' 198L'+center+' 205L'+(center-11)+' 181L'+(center+9)+' 165L'+center+' 149L'+(center+10)+' 123L'+center+' 93L126 78Z',none,0,opts.includes('brown')?'#714239':shade)+p('M71 92Q100 76 116 92L104 114L89 116Z',none,0,opts.includes('brown')?'#8c4a34':shade):'')+
  eye(a,1)+eye(b,sideview?.68:1)+at(center,0,p('M-2 112L7 141L-7 144M-9 140L-13 144',ink,2.5))+
  at(center,0,surprise?e(0,176,10,15,ink,3,ink):open?p('M-21 163Q0 158 21 164Q10 182 -7 179Z',ink,3,ink):p(smile?'M-25 158Q0 179 24 157M-10 177Q0 182 10 177':'M-22 167L-7 164L0 167L7 164L19 167M-8 176Q0 178 8 175',ink,2.8))+
  (opts.includes('line')?guide('M58 114Q121 127 188 110')+mark(sideview?'M123 25Q166 101 141 206':'M120 23V206')+dots([[center,93],[center,143],[center,205]]):'')
}
put('R01','Draw the round skull first. Hang the jaw below the ear and take it forwards to the chin.',pair(skull+guide('M34 118H178')+mark('M91 128L106 177L159 199L180 190')+dot(91,128),profile+skull+mark('M91 146L108 178L159 199')+dot(91,128)));
put('R02','Run one line down the middle of the face. Bend it towards the turn in the second head.',pair(face('line'),face('turn line')));
put('R03','Connect ear and eye. Tilt that line upwards and look for the underside of the jaw.',pair(profile+mark('M89 128L161 117'),rot(105,117,-26,p('M97 150L158 216L181 191L156 197Z',ink,3,shade)+profile+mark('M89 128L161 117')+p('M176 144L201 147L181 155Z',ink,2,shade))));
put('R04','Place the ear and chin. Bring the nearer shoulder up in front of the neck.',solo(chest+at(20,0,profile,.94)+p('M5 245Q12 183 76 183Q108 184 121 246',ink,3,ice)+guide('M108 128L121 169L91 186')+dots([[104,120],[121,168],[76,183]])));
const iris=at(0,0,p('M-83 8Q-14 -36 48 -27L79 2Q2 47 -83 8Z',ink,3,paper)+e(8,-2,25,27,ink,3,shade)+e(8,-2,10,11,ink,1,ink)+e(0,-11,5,5,none,0,paper)+p('M-83 7Q4 -51 79 2L84 -38Q-24 -92 -91 -24Z',none,0,wash)+p('M-89 -35Q-23 -90 68 -49',ink,9)+mark('M-83 8Q4 -51 79 2')+dots([[-83,8],[79,2]]));
put('R05','Set the four corners first. Curve the upper lids so they cover the tops of the irises.',at(147,139,iris,1.32)+at(370,138,iris,-.88,1.2)+p('M281 80Q266 141 326 205L278 214',blue,3));
put('R06','Connect brow, nose tip and base into a wedge. Look for the narrow cheek beyond it.',pair(profile+p('M175 104L203 147L167 149Z',red,3,ice),face('turn')+p('M145 102L165 140L135 146Z',red,3,ice)+mark('M166 140H181')));
put('R07','Put a dot at each mouth corner. Join them with a bending line that turns around the face.',e(236,128,181,97,blue,2)+guide('M244 34Q322 122 272 218')+p('M101 125Q185 109 266 87L289 99L309 89Q342 102 371 126Q275 246 101 125Z',ink,3,wash)+mark('M101 125Q159 135 257 118L287 127L307 117L371 126')+dots([[101,125],[287,127],[371,126]]));
put('R08','Start with the ear opening. Compare its height with the eye and the base of the nose.',at(98,-3,profile,1.24)+guide('M140 162H393M142 149H391 M142 184H393')+dots([[208,156],[298,142],[321,184]])+mark('M210 177L232 218L293 244'));
put('R09','Box in each head. Compare how much the jaw narrows below the cheeks.',pair(at(-16,8,face(),1.15,.98)+guide('M44 27H201V211H44Z M42 98H201 M42 148H201')+mark('M66 168H184'),at(24,2,face(),.8,1.15)+guide('M67 27H175V240H67Z M67 109H175 M67 168H175')+mark('M80 189H163')));
put('R10','Drop a vertical through the nose tip. Check how far the brow, lips and chin sit behind it.',pair(profile+mark('M203 25V222')+guide('M180 107H203M180 166H203M159 199H203'),p(side+'Q51 154 39 118Z',ink,3,ink)+mark('M203 25V222')+dots([[182,108],[203,147],[178,166],[159,199]])));
put('R11','Use the eye corners as anchors. Compare the cheeks and corners of the smile.',pair(face()+dots([[74,111],[165,111],[98,167],[139,167]])+mark('M68 137Q79 128 87 136M147 136Q158 128 168 137'),face('smile')+dots([[74,111],[165,111],[95,158],[144,157]])+mark('M68 128Q79 119 87 127M147 127Q158 119 168 128')));
put('R12','Keep the brow marks level across both views. Lower the jaw as the lips open.',pair(face('turn'),face('turn talk'))+guide('M35 94H445M35 207H445')+mark('M131 205L149 207M371 218L389 220'));
const hair=p('M46 124Q13 76 49 37Q65 2 139 12Q212 10 203 128L184 155Q191 84 150 65L119 48Q102 75 58 91Z',ink,3,grey)+p('M66 80Q107 57 112 24M126 32Q168 53 188 95M144 26Q184 38 191 66',paper,3);
put('R13','Outline the skull. Group the hair into large curved locks and leave openings between them.',pair(face()+e(120,84,69,65,blue,3)+mark('M56 91Q90 84 119 48Q168 72 187 101'),p('M52 59Q-12 118 36 201Q-1 163 48 145L71 179L55 228L191 223Q226 173 192 117L181 64Z',ink,3,grey)+face()+hair+mark('M33 100Q28 156 56 178M191 129Q214 153 201 189')));
put('R14','Block the shadow side in one shape. Add the small triangular shadow cast by the nose.',solo(chest+face('lit')+p('M127 141L154 150L117 145Z',ink,2,grey)+mark('M122 113L127 141L154 150'))+mark('M85 52L157 89L146 71M157 89L138 90'));
put('R15','Match three large patches first, from the forehead to the lit cheek and the shaded cheek.',at(51,3,face('lit brown'),1.13)+p('M147 71L279 51H326M143 149L280 134H326M233 152L279 214H326',blue,2.5)+seq(3,i=>e(368,50+i*81,51,32,ink,2,['#d99969','#bc7a56','#714239'][i]))+e(144,69,16,13,none,0,'#d99969'));
put('R16','Frame the window first. Angle the face down towards the open book.',p('M31 18H253V235H31Z M124 18V231M31 116H253',blue,7,ice)+at(189,1,chest+rot(103,117,-18,at(220,0,profile,-1,1)+p('M44 111Q49 -7 151 17Q214 28 205 141L181 184Q167 63 122 65Z',ink,4,ink)),.98)+p('M72 121L169 145L238 118L275 210L188 240L114 224Z M169 145L188 240',ink,4,wash)+mark('M169 145L238 118'));
put('pR','Keep the shoulders in place. Turn the face and raise the eyebrows as the mouth opens.',pair(chest+face('lit'),chest+face('turn shock lit')));
put('pR_1','Keep the turn and the same shadow edge. Lower the brows and close the mouth.',pair(chest+face('turn shock lit'),chest+face('turn lit')));

// Hands, feet and cloth.
const palm=p('M60 184L54 103L137 92L156 174L114 222L70 219Z',ink,3,wash);
const thumb=p('M121 110L185 62Q203 53 198 81L163 135L139 177L108 141Z',ink,3,ice);
const mitten=p('M54 103L49 46L93 19L128 32L137 92Z',ink,3,ice);
const hand=p('M52 101L44 62Q39 43 52 41L69 41L70 25Q82 15 91 23Q110 9 119 27Q136 22 140 45L137 103',ink,3,wash)+p('M69 41L75 100M91 23L97 98M119 27L117 96M54 68L68 70M74 53L92 55M97 56L116 54M119 67L136 63',ink,2);
put('K01','Start with the palm block. Keep the fingers together and add a separate thumb wedge.',pair(palm+mitten+thumb+mark('M108 141L139 177L163 135Z'),p('M32 99L136 80L219 106L210 139L130 132L32 147Z M130 132L136 80',ink,3,wash)+p('M86 139L145 134L176 179L155 185Z',red,3,ice)));
put('K02','Mark the knuckles on one curved line. Add a second and third row for the bends.',pair(palm+mitten+thumb+mark('M54 103Q96 80 137 92')+dots([[54,103],[78,94],[101,90],[134,92]]),palm+thumb+hand+mark('M50 106Q81 80 138 92')+dots([[57,101],[83,93],[104,90],[130,92],[57,69],[83,54],[105,54],[127,65],[54,45],[81,32],[105,31],[129,42]])));
put('K03','Draw the card. Let the index finger disappear behind it and place the thumb in front.',p('M57 230L158 135L229 88Q264 83 239 108L212 126L240 122L222 183L173 232',ink,4,wash)+rot(320,94,12,p('M211 33H428V165H211Z',ink,4,ice)+p('M245 61H324M245 82H368',blue,5))+seq(3,i=>bone([211-i*16,145+i*20],[252-i*16,156+i*20],12,10))+bone([151,173],[247,123],20,13,wash)+mark('M228 120Q258 100 260 129')+guide('M210 119L245 96')+dots([[247,123],[235,94]]));
put('K04','Draw the bottle all the way through the grip. Wrap the fingers around its right edge.',p('M83 212L191 135L322 109L296 206L179 221L138 248',ink,4,wash)+p('M258 24V45Q221 67 221 91V222Q270 245 326 222V91Q325 65 289 45V24Z',ink,3,ice)+e(273,24,16,5,ink,3,paper)+e(273,220,52,12,blue,2)+seq(4,i=>bone([326,107+i*23],[270+i*4,111+i*23],13,11,wash))+bone([192,145],[254,96],18,13,wash)+guide('M326 92V221')+mark('M267 114Q307 116 327 106'));
const foot=p('M49 51L40 136Q7 204 54 205Q76 206 94 193Q120 177 139 200Q161 209 208 204Q221 191 203 182Q136 176 99 116L107 51',ink,3,wash)+e(68,124,12,13,blue,2.8)+p('M177 183Q186 189 180 203',ink,2.5);
const fbase=p('M12 205H230',blue,2.5);
put('K05','Place the heel under the ankle. Slope down to the ball and add the toe block.',pair(fbase+p('M31 156L69 119L89 153V205H31Z M89 153L173 176V205L89 184Z M173 176L217 186V205H173Z',ink,3,ice)+guide('M69 52V206'),fbase+foot+mark('M36 200L61 205M148 204H206')+guide('M69 52V205')));
put('K06','Find the highest point under the arch. Compare the gap on the two sides of the foot.',pair(fbase+foot+mark('M76 201Q119 170 143 203')+dot(114,187),fbase+at(240,0,foot+p('M58 202L142 203Q126 173 58 202',none,0,wash)+mark('M68 204Q110 193 143 203')+seq(3,i=>p('M'+(149+i*14)+' 185q9 6 3 19',ink,1.8)),-1,1)));
put('K07','Mark the ball and toes on the ground. Raise the heel without moving those two contacts.',solo(floor+p('M27 28L52 72Q34 98 64 124Q117 150 131 202Q135 233 160 229H213Q224 215 198 207L174 198Q149 118 102 73L97 22',ink,3,wash)+e(79,80,12,13,blue,3)+mark('M63 115Q113 149 146 216L204 220')+dots([[147,228],[202,228],[60,111]])));
put('K08','Draw the stair and the heel. Check how much toe projects beyond the front edge.',p('M29 167H344V230H455V249H28Z M32 187H320V230',grey,4,ice)+p('M100 44L93 133Q183 162 237 122L196 43',ink,3)+p('M71 157Q56 122 84 78Q140 108 194 64Q275 121 364 126Q388 134 381 162Q219 176 71 164Z',ink,4,wash)+p('M72 144Q200 152 380 142L381 162Q199 172 71 164Z',ink,3,ice)+p('M124 98L145 147M286 116Q315 124 309 145',ink,2.5)+seq(4,i=>p('M'+(203+i*16)+' '+(86+i*8)+'l-16 11',ink,3.5))+guide('M344 109V180')+mark('M344 166H380'));
const towel=p('M116 19Q101 95 39 212L91 237L137 222L176 236L210 169Q154 114 116 19Z',ink,3,wash)+p('M117 27Q123 107 91 234L137 220Q112 98 117 27',none,0,shade)+p('M47 200L92 220L139 207L173 223L202 162M141 104Q175 168 176 233',ink,2.8)+mark('M116 19Q119 151 91 235')+dot(116,19);
put('K09','Mark the corner you pinch. Follow one raised fold down to the hem.',solo(towel));
put('K10','Mark both supports and the low point between them. Connect them with one curve.',p('M47 227V62H144V222 M316 225V62H415V228',blue,8)+p('M77 197L83 62Q109 29 130 63Q242 207 331 60Q367 35 391 60L419 223L354 233L347 100Q250 242 120 104L129 199Z',ink,3,wash)+p('M99 62L109 171 M366 65L383 201 M122 88Q239 225 342 77',ink,3)+mark('M122 62Q230 228 339 62')+dots([[122,62],[231,145],[339,62]]));
const sleeve=p('M32 50Q62 19 86 42L109 137L176 70L208 99L103 224Q78 241 66 201Z',ink,3,wash)+p('M93 147L109 137L100 164L120 159L100 183 M162 85L195 115',ink,3);
put('K11','Trace the long outside edge. Look for the short, bunched folds inside the elbow.',pair(p('M68 48Q96 10 132 48L128 224H79Z M79 203H128',ink,3,wash)+guide('M99 38L100 134L109 224'),sleeve+guide('M60 48L92 191L191 90')+mark('M36 62L66 201Q78 241 103 224L197 114M93 147L109 137L100 164L120 159')));
put('K12','Sketch the bend first. Curve the stripes around the arm before adding the creases.',pair(bone([60,48],[92,191],28,23)+bone([92,191],[191,90],25,18)+guide('M60 48L92 191L191 90'),sleeve+seq(4,i=>at(7*i,26*i,mark('M36 69Q62 85 91 58')))+seq(3,i=>at(-15*i,18*i,mark('M158 91Q155 113 189 123')))));
const jacket=p('M45 220L22 206L32 72L84 46L119 69L151 46L209 73L217 208L192 220L174 136L173 227H61L65 134Z',ink,3,ice)+p('M32 72Q71 76 65 134M209 73Q174 78 174 136M84 46L70 88L91 86L117 137L151 88H167L151 46M119 69V226M64 215Q100 220 172 213',ink,3);
put('K13','Find the shoulders and centre opening. Wrap the collar and hem around the chest.',pair(at(-96,-61,person({},'mass torso'),1.8),jacket+mark('M119 69V225 M32 72Q71 76 65 134 M209 73Q174 78 174 136')));
put('K14','Mark the body underneath. Compare the spaces between the waist and the fabric.',pair(p('M37 72L97 44Q118 61 142 44L201 72L210 116L179 129L167 108L154 163L166 213Q122 227 75 214L83 161L67 110L59 129L28 117Z',ink,3,wash)+guide('M67 95L84 163L75 213 M167 96L154 163L166 211'),jacket+guide('M67 95L84 163L75 213 M167 96L154 163L166 211')+mark('M64 160H84 M154 160H173')));
put('K15','Place the seat and knees. Trace the cloth over the lap and down the front of the knee.',solo(floor+chair+person(sit,'side')+p('M76 72L115 61L128 115L162 124L183 203L132 211L119 161L48 159L64 121Z',ink,3,ice)+p('M66 122L118 149L136 137L147 200L133 211L118 161L48 158Z',none,0,shade)+mark('M87 119Q154 114 162 129L181 200')+bone([79,76],[66,104],11,8)+bone([66,104],[105,120],9,5)));
put('K16','Mark both feet. Follow the sleeve from the raised shoulder to the pulled cuff.',solo(floor+person({0:[95,39],1:[82,68],2:[128,59],3:[105,123],4:[134,128],9:[126,90],11:[175,79],10:[159,82],12:[203,70],7:[66,220],8:[163,220]})+p('M127 45L179 67L198 58L200 85L154 103L134 87L155 158L125 182L106 66Z',ink,3,ice)+mark('M129 51L172 73L189 65M154 102L149 82L128 79')+bone([122,94],[175,79],8,6)+dots([[175,79],[71,226],[165,226]])));
const hang=p('M165 34q5 -16 12 0q0 8 -13 8',ink,4);
put('pK','Place the hook and pinching hand together. Stretch one sleeve up and lift the heels.',solo(floor+person({0:[120,55],1:[97,79],2:[133,64],9:[132,42],11:[162,37],10:[152,105],12:[162,131],5:[103,172],6:[123,170],7:[92,215],8:[124,215]},'side')+bone([99,79],[132,42],12,10,ice)+bone([132,42],[161,37],11,8,ice)+at(103,27,towel,.53)+hang+mark('M89 211L105 228M123 211L139 228')+dot(165,37)));
put('pK_1','Keep the hook fixed. Lower the hand and plant both heels on the floor.',solo(floor+person({0:[92,49],1:[70,71],2:[111,73],3:[79,130],4:[111,132],10:[126,111],12:[153,90],5:[69,177],7:[65,220]},'side')+bone([111,73],[126,111],11,9,ice)+bone([126,111],[153,90],10,8,ice)+at(103,27,towel,.53)+hang+mark('M62 229H80M142 229H165')));

// Animal motion. Front and back pairs stay distinct through changes of stride.
const paw=(points,f=paper)=>points.slice(1).map((q,j)=>bone(points[j],q,11-j*3,8-j*2,f)).join('')+at(...points.at(-1),p('M-4 -5Q-17 -3 -13 5H6V-5',ink,2,f));
const catHead=at(0,0,p('M-26 -19L-14 -14Q-5 -19 9 -17L24 -27L19 -4Q24 20 -5 20Q-32 21 -24 -5Z',ink,3,wash)+p('M-14 -4L-11 -2M2 -5L6 -6M-11 5H-6',ink,3));
const dogFace=p('M41 77L17 91L24 103L52 103L77 127L91 88L75 68Q51 51 41 77',ink,3,wash)+p('M65 68Q93 58 71 96Q60 102 65 68Z',ink,3,grey)+e(20,91,5,4,ink,2,ink)+e(49,77,3,3,ink,2,ink);
const tail=p('M175 92Q206 100 215 71Q227 101 186 115',ink,3,wash);
function dog(mode=0,cat=false){
 const step=mode===0;
 const legs=[
 [[70,127],[72,161],[step?45:86,cat&&!step?182:199]],[[84,126],[95,161],[step?111:60,199]],
 [[159,116],[147,145],[181,177],[step?195:159,199]],[[179,116],[161,152],[step?164:198,178],[step?139:205,199]]];
 const ca=cat?p('M178 98 Q222 63 210 35Q204 13 194 18Q182 19 195 33Q218 60 173 85',ink,3,wash):tail;
 return p('M12 205H225',blue,2.5)+ca+paw(legs[1],shade)+paw(legs[3],shade)+p('M58 89Q97 96 148 86Q205 78 188 133L159 131Q128 116 103 136Q57 157 58 89',ink,3,wash)+
 (cat?at(48,96,catHead,1.14):dogFace)+paw(legs[2],wash)+paw(legs[0],wash)+e(133,104,11,12,none,0,grey)
}
const dogLine=mark('M38 86Q55 49 84 88Q116 101 168 91')+dots([[44,203],[110,203],[140,203],[194,203]]);
put('A01','Sweep from the head to the rump. Add dots where the four paws meet the ground.',pair(dog()+dogLine,dogLine+e(52,82,23,20,blue,3)+guide('M70 87L45 202 M80 96L110 202M158 90L141 203M168 90L194 203')));
put('A02','Match the two body lengths. Compare the tall ears on the left and the long tail on the right.',pair(
 p('M58 95Q33 55 43 25Q58 13 74 84Q68 9 87 18Q103 26 86 92L97 108Q155 79 178 125Q211 105 210 138Q208 156 191 152Q198 180 170 193H98Q76 190 114 176Q95 173 79 146L67 191H39Q32 181 53 176L52 133Q1 130 58 95Z',ink,3,ink),
 p('M46 109L55 78L70 99L83 77L88 115Q162 98 151 61C124 61 74 45 111 24Q187 7 206 67Q226 129 182 162Q179 181 163 193H104Q74 188 111 175Q74 172 67 147L60 186H35Q23 182 51 175L45 145L19 135Z',ink,3,ink))+guide('M32 193H456'));
put('A03','Draw the open shape under the belly first. Use its sides to locate the legs.',pair(dog()+p('M104 135Q125 122 138 132L143 151L167 177L180 201L117 201L105 163Z',red,3,ice),p('M104 135Q125 122 138 132L143 151L167 177L180 201L117 201L105 163Z',red,3,ice)+guide('M80 113L94 161L111 199 M164 115L148 143L181 177L195 199')));
function bird(mag=false,fold=0,colour=wash){
 let end=mag?234:202;
 return p('M100 147L89 194L74 196M126 148L133 194L114 196',ink,4)+p('M131 121L'+end+' '+(mag?172:141)+'L'+(end-6)+' '+(mag?185:157)+'L129 143',ink,3,mag?ink:colour)+
 p('M56 97Q40 62 58 55Q93 40 96 85Q151 79 172 129Q144 176 91 159Q55 146 56 97Z',ink,3,mag?grey:colour)+
 p('M85 108Q127 76 172 130Q111 149 85 108Z',colour===ink?paper:ink,3,mag?paper:colour)+
 p(mag?'M54 73L13 87L57 89Z':'M54 73L27 83L57 89Z',ink,2.8,ink)+e(64,69,3.6,3.6,none,0,colour===ink?paper:ink)
}
put('A04','Draw the body tilt, then the beak and tail. Start a second pose separately.',pair(bird()+mark('M71 77L160 142')+dots([[87,194],[132,194]]),rot(116,194,-19,bird())+mark('M36 98L144 129')+guide('M31 196H217')));
put('A05','Place one egg low for the chest and one high for the hips. Link them through the waist.',p('M54 222H428',blue,2)+p('M287 118Q336 35 384 33Q441 38 404 51Q367 35 313 133',ink,4,wash)+p('M71 203L162 159Q215 155 270 93Q317 65 333 126L373 218H340L306 158L277 208H250L279 146L211 180L176 204L72 220Z',ink,4,wash)+at(132,163,catHead,1.63)+e(188,179,43,29,blue,3)+e(301,119,36,43,blue,3)+mark('M176 154Q206 174 190 207M288 79Q320 116 301 160'));
put('A06','Zigzag from hip to knee, then back to the hock and down to the paw.',pair(dog()+mark('M159 116L147 145L181 177L195 199'),p('M123 47Q168 16 168 85L149 106L187 148L170 203Q169 223 128 218L115 208L147 193L152 161L76 110Q55 68 123 47Z',ink,3,wash)+mark('M131 62L95 109L170 155L153 207')+dots([[131,62],[95,109],[170,155],[153,207]])));
put('A07','Draw one ground line. Compare the long sole, raised heel and short hoof contact.',p('M12 208H468',blue,3)+p('M77 43L62 113Q65 170 31 172Q6 174 18 207H137Q157 175 129 132L135 43',ink,3,wash)+p('M202 42L180 101L236 137L216 181Q177 180 190 208H235L269 125L232 92L250 42',ink,3,ice)+p('M366 42L388 131L374 163L339 202L406 207L418 180L412 153L431 42M374 163L418 180',ink,3,wash)+mark('M24 206H133M190 206H232M340 206H405')+dots([[117,185],[251,131],[397,144]]));
const frontFace=p('M-42 -19L-63 -3L-52 20L-33 8Q-30 44 0 45Q35 45 32 8L49 18L62 -5L35 -24Q0 -50 -42 -19Z',ink,3,wash)+e(-18,-4,4,4,ink,1,ink)+e(18,-4,4,4,ink,1,ink)+e(0,19,12,8,ink,2,ink);
const coming=cat=>p('M20 230H221',blue,2)+e(141,91,50,55,ink,3,ice)+paw([[170,117],[180,155],[196,194]],shade)+paw([[120,109],[142,169],[132,201]],shade)+e(101,121,60,59,ink,3,wash)+paw([[64,128],[74,170],[66,225]],wash)+paw([[133,132],[148,167],[158,217]],wash)+at(87,85,cat?catHead:frontFace,cat?2:.97);
put('A08','Start with the farther hip mass. Overlap it with the bigger chest and drop the legs.',pair(e(141,91,50,55,blue,3,ice)+e(101,121,60,59,blue,3,wash)+mark('M170 117L180 155L196 194M64 128L74 170L66 225 M133 132L148 167L158 217')+dots([[66,225],[158,217],[196,194]]),coming(false)));
put('A09','Match the body ovals. Compare how far the bill and tail extend beyond them.',pair(bird()+mark('M29 83L55 82M171 140L201 147'),bird(true)+mark('M13 86L55 82M172 147L233 175')));
put('A10','Follow the front edge to the wrist joint. Fan the long feathers out from there.',pair(bird()+mark('M85 108Q127 76 172 130'),e(120,129,23,57,ink,3,wash)+p('M107 99L58 65L9 53L34 121L106 145 M133 99L182 65L231 53L206 121L134 145',ink,3,ice)+mark('M107 99L58 65L9 53M133 99L182 65L231 53')+dots([[58,65],[182,65]])+seq(4,j=>p('M58 66L'+(24+j*13)+' '+(96+j*10)+'M182 66L'+(216-j*13)+' '+(96+j*10),ink,2))));
put('A11','Place the three body sections. Attach all six legs to the middle section.',p('M88 109L47 76L23 92M89 149L50 182L26 169',ink,4)+e(119,130,47,39,ink,3,wash)+e(202,130,43,31,ink,3,ice)+e(267,130,25,16,ink,3)+e(350,130,75,49,ink,4,wash)+seq(2,j=>at(0,j?260:0,p('M176 114L145 80L158 37L111 15M200 104L216 64L250 71L272 24M226 111L277 56L351 57L389 22',ink,4)+dots([[176,114],[200,104],[226,111]]),1,j?-1:1)));
put('A12','Place the flower centre and the head. Trace the thin feeding tube between them.',p('M128 177Q121 199 107 245',ink,5)+e(117,173,92,17,ink,3,wash)+e(125,164,35,14,ink,2,shade)+p('M200 102L169 147L138 162M232 104L218 154L182 166M209 97L184 131L159 159M179 98Q148 43 113 55M181 93Q158 29 144 24',ink,3)+p('M211 101Q222 4 370 23Q432 44 302 94Q369 139 303 143L236 118Z',ink,3,ice)+p('M222 97L339 32M245 107L313 131M233 97L304 92',blue,3)+bone([238,105],[342,156],14,6,wash)+e(214,103,31,14,ink,3,ink)+e(175,99,15,15,ink,3,wash)+mark('M167 108Q145 99 128 158'));
const contacts=(xs)=>xs.map((x,i)=>dot(x,204,[red,blue,grey,ink][i],6)+p('M'+x+' 218v11',[red,blue,grey,ink][i],5)).join('');
put('A13','Keep both ground lines level. Use the same four colours to follow each paw.',pair(dog()+contacts([45,111,195,139]),dog(1)+contacts([86,60,159,205])));
const horse=t=>p('M26 179H223',blue,2)+p('M54 91L71 39L61 23L43 46L16 67L22 79L47 68L59 123H170L191 97L217 143L201 89L178 70L85 64L71 39',ink,3,wash)+
 p(t?'M60 109L74 138L112 177H101 M76 109L57 133L27 166H17 M157 114L150 141L134 166H125 M179 111L182 146L207 177H196':'M60 109L54 140L34 177H24M75 106L78 137L80 177H70M157 110L151 141L139 177H128 M177 111L169 141L201 156H189',ink,5)+e(122,88,54,27,blue,2)+p('M16 224H223',grey,2)+[0,1,2,3].map(j=>dot(43+(t?Math.floor(j/2)*142:j*49),t?215+j%2*16:224,[red,blue,grey,ink][j],7)).join('');
put('A14','Mark each landing on a line. Compare four separate beats with two paired beats.',pair(horse(false),horse(true)));
put('A15','Start at the nose. Compare the chest width with the hips partly hidden behind it.',solo(coming(false)+mark('M45 141H158 M124 48H169')+guide('M86 105V230')+dots([[86,105],[66,225],[156,218]])));
put('A16','Keep the post fixed. Use the same dark flank patch to follow the turn.',seq(3,i=>at(i*160+4,35,p('M77 29V207H101V29Z',blue,3,ice)+(i===0?dog():i===1?coming(false)+e(161,100,9,12,none,0,grey):at(240,0,dog(1),-1,1)),.64)));
const doorway=p('M14 213V26H213V213M25 211V38H201V211',grey,4);
put('pA','Frame the doorway. Draw the same front paw just lifting and then landing ahead.',pair(doorway+dog(1,true)+dot(85,182),doorway+dog(0,true)+dot(45,200)));
put('pA_1','Place the cat’s head in front of the chest. Compare each paw with the nose.',solo(coming(true)+guide('M87 85V230')+dots([[87,95],[66,225],[159,217]])));

// Plant construction and depth in the landscape.
const leaf=(a,b,c,d,fill='#c4dbcf')=>{
 const l=Math.hypot(c-a,d-b),w=l*.32;
 return at(a,b,rot(0,0,Math.atan2(d-b,c-a)*180/Math.PI,p('M0 0Q'+l*.32+' '+(-w*1.7)+' '+l+' 0Q'+l*.32+' '+w*1.7+' 0 0Z',ink,2.5,fill)+p('M0 0H'+l,ink,2.4)+seq(3,j=>at((.2+.18*j)*l,0,p('M0 0l'+l*.12+' '+(-w*.56)+'M0 0l'+l*.12+' '+(w*.56),grey,1.7)))))
};
const stem=mark('M118 231Q105 127 132 39');
const sprig=stem+leaf(116,186,28,149)+leaf(116,186,208,131)+leaf(117,121,49,73)+leaf(117,121,202,57)+leaf(126,69,98,15);
put('W01','Follow the stem upwards. Mark the points where each pair of leaves joins it.',pair(stem+guide('M28 149L116 186L208 131 M49 73L117 121L202 57M126 69L98 15')+dots([[116,186],[117,121],[126,69]]),sprig+dots([[116,186],[117,121],[126,69]])));
put('W02','Find the tip and base first. Then compare the widest span as the leaf turns.',pair(leaf(109,219,137,32)+mark('M109 219L137 32 M73 115L174 131'),p('M98 222Q86 144 178 37Q182 120 98 222Z',ink,3,'#c4dbcf')+mark('M98 222Q124 135 178 37M123 118L161 131')+seq(3,i=>at(17*i,-36*i,p('M102 175L119 166L142 160',grey,2)))));
const flower=seq(12,i=>rot(0,0,i*30,e(0,-46,12,34,ink,2.8,paper)))+e(0,0,19,19,ink,2.8,'#f5ba5a');
put('W03','Enclose the petal tips in an oval. Flatten the whole oval for the lower view.',pair(at(117,126,flower)+e(117,126,81,81,blue,2.6)+e(117,126,21,21,red,3),at(117,126,flower,1.25,.53)+e(117,126,102,43,blue,2.6)+e(117,126,26,11,red,3)));
put('W04','Box in all the blooms first. Connect the stems before drawing any petals.',guide('M61 19H412V238H61Z')+p('M205 236Q156 128 113 107M205 236Q212 104 256 82M205 236Q302 160 372 115',ink,5)+leaf(190,214,75,173)+leaf(237,209,323,215)+at(256,85,flower,.84)+at(119,98,flower,.68,.42)+at(372,115,flower,.49)+e(256,85,68,68,red,2.7));
const treeFork=p('M90 238Q120 173 94 134L44 88L28 37L51 83L94 108L87 38L114 117L128 149L158 85L157 25L168 75L209 39L169 97L134 177L140 238Z',ink,3,wash)+p('M118 183Q124 130 89 111M101 122L49 91',grey,2.5);
const forkLine=mark('M113 235L121 174L104 120L47 86L28 37 M104 120L87 38 M121 174L163 88L209 39 M163 88L157 25');
put('W05','Follow one branch to its tip. Add the smaller forks before thickening the trunk.',pair(forkLine+dots([[121,174],[104,120],[163,88]]),treeFork+guide('M112 225L125 175L166 88L208 44')));
const crown=p('M32 146Q-2 116 32 95Q5 51 69 49Q91 -12 132 26Q202 2 191 66Q248 78 215 123Q229 175 163 156Q134 198 97 159Q48 182 32 146Z',ink,3,'#abcab9')+p('M31 101Q37 136 80 119Q91 154 131 128Q173 152 215 102Q234 164 163 156Q133 199 98 158Q26 179 31 101',none,0,grey);
const tree=crown+treeFork+seq(3,i=>at([66,130,188][i],[72,111,128][i],p('M-8 6L0 -11L11 8Z',paper,2,paper)));
put('W06','Draw the big canopy shape. Leave three clear openings for the sky.',pair(crown+guide('M120 230V123L56 77 M120 136L174 53')+dots([[66,72],[130,111],[188,128]]),tree));
put('W07','Curve the bank first. Rest each tree base on a different height of that curve.',p('M14 220Q135 97 279 127Q365 146 465 70V244H14Z',none,0,'#c4dbcf')+p('M14 220Q135 97 279 127Q365 146 465 70',ink,3)+p('M55 244Q196 215 163 170Q144 136 221 124L238 124Q188 144 209 163Q272 201 150 244',ink,3,wash)+at(70,51,tree,.46)+at(286,9,tree,.63)+mark('M26 231Q175 151 451 165'));
const rock=p('M-62 11L-44 -28L4 -43L46 -28L64 18L10 33L-43 27Z',ink,3,ice)+p('M-43 -28L4 1L46 -28L64 18L10 33L4 1',ink,2.5,shade);
put('W08','Start with angular rock blocks. Let the roots taper down behind the front soil edge.',at(63,-6,treeFork,.94)+p('M151 184L88 223L137 211L86 242L160 219L198 232L176 209L227 224L189 181',ink,3,wash)+at(244,189,rock)+at(328,179,rock,1.25)+at(403,218,rock,.65)+p('M24 213Q160 254 249 216Q328 193 455 228V254H24',none,0,'#abcab9')+mark('M24 213Q160 254 249 216Q328 193 455 228'));
const cloud=p('M-84 27Q-128 -10 -68 -16Q-59 -65 -16 -44Q14 -95 53 -25Q103 -18 86 16Q55 39 -84 27',none,0,paper)+p('M-91 18Q-46 -14 -27 8Q5 -10 39 5Q58 -16 83 13Q71 33 -84 27',none,0,shade);
put('W09','Mark the horizon low. Group the shaded undersides below the bright cloud tops.',p('M16 19H464V223H16Z',none,0,'#87b2d0')+p('M16 125H464V223H16Z',none,0,ice)+at(157,101,cloud,1.24)+at(363,115,cloud,.83)+at(309,189,cloud,.43)+at(74,201,cloud,.28)+p('M16 222H464',ink,3));
const pier=seq(3,i=>at(192+i*81,0,p('M0 60H15V136H0Z',ink,2.5,wash)));
put('W10','Drop a guide under each post. Match the lengths above and below the waterline.',p('M20 136H460V245H20Z',none,0,ice)+at(22,19,tree,.46)+at(64,23,tree,.44)+at(21,221,tree,.46,-.37)+p('M22 126H168L209 105H458V133H22',none,0,grey)+at(0,272,pier,1,-1)+pier+p('M152 102H455V119H152Z',ink,3,wash)+mark('M27 136H457')+guide('M200 42V226 M281 42V226 M362 42V226'));
const bridge=p('M21 125V54H219V125H181C170 44 72 44 58 125Z',ink,3,grey);
const pond=p('M16 125H224V235H16Z',none,0,ice)+bridge+at(0,250,bridge,1,-1)+mark('M13 125H227');
put('W11','Block in the reflected arch. Break its edges with short, flat strips of light.',pair(pond,pond+seq(6,i=>at(i%2*12,141+i*11,p('M10 0H72 M122 2H153 M177 4H219',paper,3+i*.65)))));
const ranges=(haze)=>p('M11 30H227V225H11Z',none,0,haze?'#eef1ef':'#bedceb')+p('M11 124Q89 83 140 67L227 105V158H11Z',none,0,haze?'#d8e1df':'#839eae')+p('M11 87Q121 146 227 115V161H11Z',none,0,haze?'#b2c6ca':'#486574')+p('M11 155L227 141V224H11Z',none,0,ice)+p('M10 148L139 204L82 224H10Z',none,0,haze?grey:ink);
put('W12','Keep the ridges fixed. Lighten the distant shapes to see how haze changes depth.',pair(ranges(true),ranges(false)));
put('W13','Place skyline, roof and branches in that order. Let each new shape cover part of the last.',p('M44 116H93V48H123V112H191V67H225V93H290V44H321V116H391V80H437V204H44',none,0,shade)+p('M77 187L195 107L318 168L369 132L440 169V224H75Z',none,0,grey)+at(10,0,treeFork,.95)+p('M40 24H440V225H40Z',ink,8));
put('W14','Draw eye level through both heads. Bring the nearer feet farther down the page.',p('M109 236L245 83L417 236',ink,3,wash)+p('M65 222V46H204V135 M65 205L204 124M66 89L204 68',grey,6)+at(145,47,person(),.8)+at(290,63,person(),.32)+guide('M23 75H452')+dots([[241,75],[328,75]]));
const valley=p('M15 115L77 43L143 118L201 82L224 119V216H15Z',none,0,shade)+p('M15 86L138 173L224 93V216H15Z',none,0,'#bcd2bd')+p('M42 216Q201 176 128 146Q98 130 155 117Q120 133 147 145Q217 179 118 216Z',none,0,grey);
put('W15','Block in the valley twice. Put your darkest marks on the bridge, then on the hilltop.',pair(valley+p('M103 156L166 127M111 162L166 138M112 151V172M165 128V152',ink,6),at(2,4,valley)+p('M62 64L79 32L108 75L79 66Z',ink,4,ink)+mark('M78 38L103 73')));
const park=(mist)=>p('M18 24H224V214H18Z',none,0,mist?'#ecf0ef':'#b5d2e3')+p('M19 122L116 106L159 75L224 105V214H19Z',none,0,mist?'#d1dbda':'#8bae98')+p('M35 214Q228 130 153 94Q266 151 125 214',none,0,mist?'#e9e7e0':wash)+p('M142 70H218V104H142Z',ink,2,paper)+p('M135 71L179 48L223 71Z',ink,2,grey)+p('M162 104V80H176V104Z',none,0,ink)+p('M64 166L150 191L167 182L77 164Z',none,0,mist?'#c4d3c9':grey)+at(7,32,tree,.57)+ (mist?p('M18 24H224V214H18Z',none,0,'#ffffff68'):'');
put('W16','Record the tree, ground shadow and light direction. Rebuild those shapes in mist.',pair(park(false)+mark('M94 28L135 55L115 54 M135 55L126 38'),park(true)));
put('pW','Frame the path with the tree. Follow the bend all the way to the door.',at(90,-19,park(false),1.24)+dot(299,95));
put('pW_1','Keep the same path and door. Soften the distant building and shorten the shadow.',pair(park(false),park(true)));

// New subjects for beginner construction exercises.
const grassActions='M137 229Q122 113 24 95M141 229Q152 111 63 51M145 229Q176 97 140 38';
const grasses=p('M137 229Q122 113 24 95Q117 140 137 229Z',ink,3,'#9fbea8')+p('M141 229Q152 111 63 51Q144 135 141 229Z',ink,3,ice)+p('M145 229Q176 97 140 38',ink,3)+seq(5,i=>at(132+6*i,24+i*13,rot(0,0,-31,e(0,0,7,14,ink,2,wash))));
put('dB27','Give each stem a different sweep. Widen the left blade and put seeds on the right.',pair(mark(grassActions)+dots([[24,95],[63,51],[140,38]]),grasses+guide(grassActions)));
function bean(k){
 let y=[145,185,162][k],x=77;
 const d=k===1?'M7 212Q7 165 51 184L108 184Q157 162 152 211Q149 228 83 228Q13 229 7 212Z':k===0?'M14 207Q26 123 84 137Q134 136 144 206Q130 227 81 228Q33 227 14 207Z':'M12 213Q11 147 50 160Q77 171 104 160Q142 141 147 213Q102 240 12 213Z';
 return p(d,ink,3,ice)+at(x,k?203:187,p('M-20 -12H20V12H-20Z',ink,2,red),k===1?1.28:1,k===1?.68:1)+
 at(52,k===0?36:y-53,p('M0 0H52V52H0Z',ink,3,wash)+e(26,27,14,14,ink,3,paper)+p('M20 27H32M26 21V33',ink,3))+ (k===0?mark('M77 96V121L70 113M77 121L84 113'):'')
}
put('dB28','Draw one floor line. Keep the toy square and squash the patch with the cushion.',p('M8 229H472',blue,3)+seq(3,i=>at(160*i,0,bean(i))));
put('dB29','Join two tapered tubes at the elbow. Wrap one stripe around each tube.',pair(bone([60,48],[92,191],28,23)+bone([92,191],[191,90],25,18)+guide('M60 48L92 191L191 90'),sleeve+p('M40 95Q68 106 95 83M154 94Q153 112 184 122',red,12)+p('M91 147L109 137L100 163',ink,3)));
const fist=p('M-37 11L-49 -25Q-44 -41 -31 -28L-24 -18L-24 -55Q0 -75 29 -55L35 -17L24 14Z',ink,3,wash)+mark('M-34 -15Q-4 8 32 -11');
put('dB30','Keep the elbow circle the same size. Let the nearer mitten cover more of the arm.',pair(bone([53,146],[164,116],25,15,ice)+e(53,146,21,24,blue,2.8)+at(164,116,rot(0,0,74,fist),.82),bone([76,160],[139,142],25,40,ice)+e(76,160,21,24,blue,2.8)+at(139,142,rot(0,0,15,fist),1.43)));
const pepper=p('M90 94Q112 55 83 33L106 27Q122 59 117 91Z',ink,3,grey)+p('M92 82Q136 47 157 72Q225 68 186 184Q176 224 134 210Q114 240 84 212Q29 218 30 129Q23 56 92 82Z',ink,3,'#eaa15d')+p('M94 85Q46 90 83 211M145 81Q174 102 134 209',ink,3);
put('dB31','Drop a guide under the stem. Compare the two widths before grouping the tones.',pair(pepper+guide('M104 26V227')+mark('M35 128H104M105 142H197')+dot(104,128),at(238,0,p('M90 94Q112 55 83 33L106 27Q122 59 117 91Z',none,0,'#353839')+p('M92 82Q136 47 157 72Q225 68 186 184Q176 224 134 210Q114 240 84 212Q29 218 30 129Q23 56 92 82Z',none,0,'#bcbfbe')+p('M94 85Q46 90 83 211Q114 240 134 209Q154 91 122 76Z',none,0,'#717676')+p('M145 81Q174 102 134 209Q195 236 198 136Q196 92 145 81Z',none,0,'#353839'),-1,1)));
put('dB32','Start with a single curved shaft. Leave the top open and add only three short marks.',p('M47 213Q155 172 218 125T429 45',grey,4)+p('M115 183Q121 135 159 110Q172 101 203 94M327 53Q401 32 429 45Q379 112 317 134Q291 143 265 146M234 159Q179 192 115 183',ink,3)+p('M110 181Q155 188 212 169',ink,6)+p('M189 146Q193 120 209 113 M206 135Q212 112 225 102 M227 121Q235 98 251 92',ink,3)+dots([[203,94],[327,53]],red,3.5));
function reef(dark){
 return e(121,140,106,82,blue,3,ice)+at(58,121,rock,.52)+at(166,120,rock,.75)+p('M31 127L59 97L87 113L138 75L191 93L211 132L179 164L67 169Z',none,0,dark?'#364d53':'#f6f5e9')+p('M94 196Q131 176 106 140L107 75M109 149Q164 152 165 93M108 118Q76 129 76 87M126 145Q143 124 135 104',red,10)+seq(3,i=>p('M'+(61+27*i)+' 193h23',blue,2.3))
}
put('dW4','Repeat the same orange branches. Compare how they stand out on pale and dark rocks.',pair(reef(false),reef(true)));
const cube=(w,h,f=wash)=>p('M0 0L'+w+' 16V'+(h+16)+'L0 '+h+'Z',ink,3,f)+p('M0 0L32 -24L'+(w+32)+' -8L'+w+' 16Z',ink,3,paper)+p('M'+w+' 16L'+(w+32)+' -8V'+(h-8)+'L'+w+' '+(h+16)+'Z',ink,3,shade);
const gift=(w,h)=>cube(w,h)+p('M'+w/2+' '+(h+8)+'V8l32 -24M16 -12L'+(w+16)+' 4l0 '+h,red,5);
function floatBox(y){
 return p('M20 182L220 208',blue,2.4)+e(160,126,43,43,ink,3,ice)+p('M'+(y+36)+' 182L'+(y+141)+' 198L'+(y+176)+' 173L'+(y+68)+' 157Z',none,0,grey)+at(37,114-y,cube(105,67))+ (y?mark('M23 128V181M17 136L23 128L29 136 M17 172L23 181L29 172'):mark('M42 182L131 195'))+p('M12 39L81 68L64 51M81 68L57 66',blue,3)
}
put('dB33','Keep the ball behind the box. When the box rises, let a gap open above the shadow.',pair(floatBox(0),floatBox(27)));
put('dB34','Keep the lower gift fixed. Slide the top gift until one corner lines up with the base.',pair(at(29,125,gift(146,74))+at(70,61,gift(66,62))+guide('M118 50V216'),at(29,125,gift(146,74))+at(29,63,gift(66,62))+mark('M29 125V200')));
put('dB35','Draw the fork as two lines first. Carry the surface marks around the join.',pair(guide('M113 227L122 132L71 34M122 132L192 71')+dots([[113,227],[122,132],[71,34],[192,71]]),p('M85 230Q101 135 54 50L86 25L125 107L188 58L203 80L149 140L154 230Z',ink,3,wash)+p('M100 225Q119 137 72 43M120 228Q111 149 193 70',blue,2.7)+mark('M126 119Q137 125 143 143M146 100Q156 103 160 124M164 85Q177 88 180 107')));
put('dB36','Mark two mounting ovals on one sloping centre line. Project each knob towards you.',p('M40 27L447 86V223L40 199Z',ink,4,wash)+guide('M51 111L445 153')+seq(2,i=>at(i?341:158,i?142:123,e(0,0,27,34,blue,3,paper)+e(-6,34,38,14,none,0,grey)+bone([0,0],[-27,14],13,14,ice)+e(-34,15,30,37,ink,3,paper)+mark('M-55 40Q-21 62 -8 33'),i?.71:1.1)));
const roll=p('M-60 103V-36Q0 -89 60 -36V103Q0 155 -60 103Z',ink,3,ice)+e(0,-36,60,31,ink,3,paper)+p('M59 -39Q57 -61 12 -58Q-44 -56 -38 -33Q-34 -10 9 -18Q44 -26 26 -40Q10 -50 -13 -36',grey,3);
put('dB37','Draw both rolls first. Bridge the narrow gap with one band and shade underneath.',at(180,100,roll)+at(303,100,roll)+p('M189 129L243 111L293 129L310 178L244 187L196 172Z',none,0,ink)+p('M120 114Q136 145 241 142Q349 144 363 114V157Q333 191 241 184Q134 189 120 157Z',ink,3,wash)+mark('M123 159Q140 174 185 181M300 182Q347 177 360 159'));
const wheel=(x,y,w=19)=>e(x,y,w,20,ink,3,paper)+e(x,y,w*.35,7,ink,3,blue);
put('dB38','Set the two axles below the crate. Turn the wheels into narrower ovals in the second view.',pair(p('M21 56H47V181H217V192H44Z',ink,3,ice)+p('M67 40H194V180H67ZM67 40L194 180M67 180L194 40',ink,3,wash)+wheel(77,208)+wheel(184,208)+mark('M77 208H184'),at(31,61,cube(119,117))+p('M15 171L152 191L201 151V167L152 206L15 188Z M30 173V66L14 64',ink,3,ice)+wheel(45,201,13)+wheel(144,215,13)+wheel(185,185,9)+guide('M45 201L144 215L185 185')));
put('dB39','Place the inner rectangle off centre. Let the doorway cut off part of the far fence.',p('M33 16H449V243H33Z',none,0,'#333637')+p('M93 32H370V241H93Z',none,0,'#8f9292')+p('M146 54H353V221H146Z',none,0,'#f4f4f4')+p('M146 145H353V164H146M146 181H353V191H146',none,0,'#8f9292')+seq(5,i=>p('M'+(148+i*49)+' 122l-2 94',ink,6))+p('M93 241L146 221H353L370 241',none,0,'#d5d6d5')+p('M93 32L146 54M93 241L146 221M370 32L353 54',ink,2));
put('dB40','Place the hole near one corner. Use a dashed line for the ribbon behind the square.',p('M228 84Q195 36 259 14',red,12)+p('M117 80L293 29L367 166L193 237L175 227Z',ink,3,shade)+p('M117 80L293 29L351 168L175 227Z',ink,3,wash)+e(167,98,17,20,ink,3,grey)+p('M66 42Q99 119 166 99',red,12)+guide('M167 98L228 83Q215 64 221 52'));
put('dB41','Draw the end profile first. Make one dip and one bump, then extend both backwards.',p('M43 172L164 61H438L320 172V218H43Z',ink,3,'#d4d5d5')+p('M43 172H93Q115 218 146 172H205Q232 117 264 172H320V218H43Z',ink,3,'#b6b8b8')+p('M93 172L211 61L259 61L146 172Q112 215 93 172Z',ink,3,'#616364')+p('M111 188L231 77L260 61L146 172Q124 195 111 188',none,0,'#efefef')+p('M205 172L321 61Q350 11 384 61L264 172Q232 117 205 172Z',ink,3,'#efefef')+p('M236 145L350 39Q368 34 384 61L264 172Z',none,0,'#616364')+mark('M39 37L98 81L88 58M98 81L75 82'));
put('dB42','Mark the pin at the centre of the side view. Use the same pin to align both arms of the fork.',pair(guide('M28 99H212M116 30V218')+rot(116,99,-18,p('M79 50H161V148H79ZM161 75H183V131H161',blue,3,ice))+p('M117 105V214M68 214H164',blue,9)+dot(117,105),p('M40 100V163L162 181L206 155V83M120 177V218M64 213L178 227',grey,11)+at(42,63,cube(126,78))+e(101,112,33,35,ink,4,ice)+e(101,112,20,22,ink,4,ink)+p('M161 180L187 168V101',ink,11)+dot(187,101,red,8)));
const cable=(y)=>p('M14 154Q43 60 55 62Q87 '+y+' 180 99Q208 61 204 206',ink,5)+e(55,68,8,8,ink,3,wash)+e(180,105,8,8,ink,3,wash)+p('M193 195H215V219H193ZM200 218V229H208V218',ink,2.7,ice)+dots([[55,68],[180,105]]);
put('dB43','Keep both pegs fixed. Lower the middle of the hanging loop on the second drawing.',pair(cable(181),cable(325)));
const frogBody=at(59,49,cube(107,51))+e(87,44,17,17,ink,3,paper)+e(90,44,7,7,ink,3,ink)+p('M58 79L88 85',ink,3);
const frog=(high)=>floor+at(0,high?-6:64,frogBody)+bone([158,high?85:156],[87,high?150:175],12,9,ice)+bone([87,high?150:175],[176,222],9,7)+p('M113 222H201',ink,9)+p(high?'M119 103L102 112L125 124L105 141L130 153L110 165L131 178L115 191L129 200L116 219':'M119 169L104 175L126 180L105 187L129 194L110 199L132 205L114 213L121 220',grey,3)+dot(158,high?85:156,red,8);
put('dW5','Keep the foot on the ground. Open the leg around the red pivot to stretch the spring.',pair(frog(false),frog(true)));



const pump=p('M116 77V48H62V55H42V33H145V50H133V77Z',ink,3,ice)+p('M97 81H155V99H97ZM107 78V69H145V78Z',ink,3,wash);
const dispenser=p('M99 95C69 95 63 114 63 140V211Q125 225 187 211V140Q185 94 154 95Z',ink,3,ice)+pump;
put('dB44','Use one bottle width as your ruler. Compare it with the pump from tip to back.',pair(dispenser+guide('M42 31V227M63 54V231 M187 107V232M145 26V105')+mark('M42 25H145 M63 231H187'),at(3,76,pump,1.35)+guide('M59 100V175M198 100V178')+mark('M59 103H198')+dots([[59,149],[195,122]])));
const eating=p('M49 163Q87 80 146 82L214 49L215 64L172 104Q154 168 101 162L71 184Q81 207 52 208L27 219L33 207Q9 174 49 163Z',ink,3,ink)+p('M82 145Q96 107 167 97Q155 139 82 145Z',paper,2.7)+dot(41,188)+p('M103 156L89 217H77M134 147L135 217H117',ink,4)+dots([[23,224],[34,228],[43,222]]);
put('dB45','Draw the two dark outlines first. Add just the wing edge and one bright eye to each.',pair(at(0,22,bird(false,0,ink))+dot(64,91)+p('M13 221H225',blue,2),eating+p('M13 221H225',blue,2)));
const leafModel=p('M31 176Q44 42 202 64Q193 207 31 176Z',ink,3,'#539477')+p('M31 176Q44 42 202 64Q119 84 31 176Z',ink,2,'#b5d0a2')+p('M54 151L65 102M78 133L147 137M113 101L96 73M136 90L174 110',ink,2.5);
put('dB46','Place the overlapping leaves first. Reverse which side of the nearest leaf is light.',pair(p('M52 230Q98 172 124 75',ink,4)+at(42,18,rot(87,100,-48,leafModel),.71)+at(179,15,leafModel,-.72,.73)+at(33,60,leafModel,.83)+mark('M37 25L82 60L73 40M82 60H65'),p('M18 176Q27 54 202 64Q193 207 18 176Z',ink,3,'#b5d0a2')+p('M18 176Q27 54 202 64Q106 102 18 176Z',ink,2,'#539477')+mark('M205 23L174 49L180 32M174 49L193 48')));
const light=(degrees)=>rot(175,153,degrees,p('M162 159L162 29H188V159Z',ink,3,ice)+p('M150 53L126 95H221L196 53Z',ink,3,wash)+p('M175 53V26',ink,6));
put('dB47','Set the red pivot once. Swing the lamp around it and keep the tip above the book.',p('M15 232H459',ink,4)+p('M323 176H423V230H323Z M331 187H423 M331 218H423',ink,3,wash)+p('M172 155V222H130V232H221V222H184V155',ink,3,shade)+guide('M55 112A127 127 0 0 1 300 131')+'<g opacity=".46">'+light(-57)+light(62)+'</g>'+light(0)+dot(175,153,red,8));
const coatSeat=chair+person(sit,'side')+p('M74 76L114 65L130 122L167 128L192 201L136 209L121 160L50 153Z',ink,3,shade)+p('M77 111L137 150L163 129M122 160L149 139L168 170M134 117L76 114',ink,2.6)+bone([79,76],[66,104],11,8)+bone([66,104],[105,120],9,5);
put('dB48','Mark the seat heights first. Fit the smaller figure on the farther chair.',p('M20 236L436 134 M20 77H457',blue,2)+at(78,-14,chair+p('M48 156L143 154L189 121L88 123Z',ink,2.8,paper),1.1)+at(305,15,coatSeat,.68)+guide('M90 174L380 108M111 77L341 58'));
const platform=p('M23 251V230H215V251',grey,3,ice)+mark('M75 230H98M139 230H167');
put('dB49','Repeat the same low step. Follow the weight of the bag through the shoulder to the feet.',pair(platform+person()+dots([[78,229],[93,229],[140,229],[163,229]],red,3.6),platform+bag+person(loaded,'axes')+dots([[78,229],[93,229],[140,229],[163,229]],red,3.6)));
const glasses=p('M35 96L98 100Q118 163 68 164Q23 165 35 96Z M141 100L204 96Q217 165 169 164Q120 163 141 100Z',ink,5,ice)+p('M99 111Q117 94 142 111 M36 99L163 127Q177 130 176 144M205 97L72 144Q64 149 56 137',ink,4)+mark('M109 131L138 121')+dots([[36,99],[205,97]]);
put('dB50','Mark the two hinges. Track which arm stays on top after a quarter turn.',pair(glasses,rot(120,130,90,glasses)+p('M178 71L205 71L205 98',red,4)+e(205,71,14,14,red,3)+dot(205,71,ink,4)));
const repair=(fix)=>p('M10 20H230V236H10Z',grey,2.5,paper)+p('M23 153H217V167H23ZM35 167V223 M204 167V223',ink,3,wash)+at(2,5,person({0:[75,43],1:[36,59],2:[70,71],3:[33,118],4:[60,119],5:[34,164],6:[70,164],7:[35,212],8:[75,215],9:[64,96],10:[102,66],11:[92,129],12:fix?[142,112]:[99,33]}),.98)+e(146,104,48,48,ink,6)+seq(4,i=>rot(146,104,45*i,p('M99 104H193',grey,2)))+e(146,104,7,7,ink,3,paper)+(fix?mark('M146 104L160 79')+dot(146,104):mark('M119 43L128 60M148 37V55M174 44L165 61'));
put('dW6','Keep the workbench and wheel in the same place. Change the mechanic’s hand to show the repair.',pair(repair(false),repair(true)));
})();

