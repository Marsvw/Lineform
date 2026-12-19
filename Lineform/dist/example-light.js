// A pocket sketch for each exercise in composition, light, materials, colour and invention.
;(()=>{
'use strict';
const bank=(window.PROMPT_PICTURES ||= {});
const k='#28343a',b='#6494b2',a='#d64c28',w='#fff',f='#f5ebd9',u='#edede9',m='#adb3b2',v='#646964',l='#cfdcdf',dark='#343638',clear='none';
const line=(s,width)=>' stroke="'+s+'" stroke-width="'+width+'"';
const p=(d,c=clear,s=k,z=3)=>'<path d="'+d+'" fill="'+c+'"'+line(s,z)+'/>';
const shape=(d,c=k)=>p(d,c,clear,0);
const r=(x,y,dx,dy,c=clear,s=clear,z=3,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+dx+'" height="'+dy+'" rx="'+rx+'" fill="'+c+'"'+line(s,z)+'/>';
const e=(x,y,dx,dy=dx,c=clear,s=k,z=3)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+dx+'" ry="'+dy+'" fill="'+c+'"'+line(s,z)+'/>';
const dot=(x,y,c=a,sz=5)=>e(x,y,sz,sz,c,clear,0);
const g=(x,y,body,scale=1,ang=0,sy=scale)=>'<g transform="translate('+x+' '+y+') rotate('+ang+') scale('+scale+' '+sy+')">'+body+'</g>';
const opacity=(o,d)=>'<g opacity="'+o+'">'+d+'</g>';
const dashed=d=>'<g stroke-dasharray="6 7">'+d+'</g>';
const row=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('');
const arr=(x,y,X,Y,c=a,z=3)=>g(x,y,p('M0 0H'+Math.hypot(X-x,Y-y)+'m-11 -7 11 7 -11 7',clear,c,z),1,Math.atan2(Y-y,X-x)*180/Math.PI);
const card=(x,y,dx,dy,c=w)=>r(x,y,dx,dy,c,l,3,5);
const pair=(left,right,bg=w)=>[left,right].map((art,j)=>g(20+232*j,49,card(0,0,208,162,bg)+art)).join('');
const trip=(cb,bg=w)=>row(3,i=>g(14+i*156,45,card(0,0,140,170,bg)+cb(i)));
let UID=0,defs='';
function grad(stops,type='linear',attr=''){
 const tag=type+'Gradient',id='lfShade'+ (++UID);
 defs+='<'+tag+' id="'+id+'" '+attr+'>'+stops.map((c,i)=>'<stop offset="'+(Array.isArray(c)?c[0]:i/(stops.length-1))+'" stop-color="'+(Array.isArray(c)?c[1]:c)+'"/>').join('')+'</'+tag+'>';
 return 'url(#'+id+')'
}
const radial=c=>grad(c,'radial','cx="32%" cy="27%" r="75%"');
function cut(mask,art){
 const id='lfCut'+(++UID);
 defs+='<clipPath id="'+id+'">'+mask+'</clipPath>';
 return '<g clip-path="url(#'+id+')">'+art+'</g>'
}
function add(id,hint,body){
 const art='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" role="img" aria-label="'+hint+'" stroke-linecap="round" stroke-linejoin="round">'+(defs?'<defs>'+defs+'</defs>':'')+r(0,0,480,260,w)+body+'</svg>';
 bank['pd'.includes(id[0])?id:'s'+id]={art,hint};defs=''
}
const apple=(c,leaf='#527143')=>p('M0 -34 C-43 -55 -60 -19 -40 22 Q-27 58 0 46 Q27 58 40 21 C58 -21 43 -54 0 -34Z',c,clear)+p('M-2 -30Q-2 -47 7 -58',clear,'#634637',5)+shape('M3 -45 Q17 -69 35 -59 Q28 -41 3 -45',leaf);
const mug=(c=w,inside=f,s=k)=>p('M45 -24 C97 -48 97 31 43 27',clear,s,12)+p('M-51 -41L-44 39Q-36 61 36 50 Q45 47 46 38L51 -41Z',c,s)+e(0,-41,51,14,inside,s);
const wheel=(x,y,s=1)=>g(x,y,e(0,0,37,37,clear,k,5)+dot(0,0,k,4));
const bike=wheel(0,0)+wheel(129,0)+p('M0 0L57 1 40 -54 0 0M44 -44L111 -45 57 1M129 0L104 -62H120M28 -58H51',clear,b,5)+e(57,1,10,10,w,a,4)+p('M57 1l11 11h10',clear,a,5);
const bird=shape('M-49 16Q-20 8 -10 -6Q-3 -22 13 -20Q25 -40 37 -21L53 -16L38 -12Q40 21 -4 19L-36 26L-24 18Z')+p('M-14 10L5 -6L17 -5',clear,w,2)+dot(30,-20,w,2.5)+p('M4 18l-3 13h8M18 16v15h9');
const head=(x,y,sc=1,c=k)=>g(x,y,dot(0,0,c,10)+p('M-13 48L-10 18Q0 7 10 18L14 48Z',c,c)+p('M-6 46L-7 77M6 46L8 77',clear,c,8),sc);
const coach=(x,y,sc=1,c=k)=>g(x,y,p('M0 9L-9 53H12L22 32L36 55',clear,k,9)+p('M-9 -23Q-34 -14 -27 8L0 17L3 -11Z',c,c)+p('M-4 -12L8 -3L25 -6',clear,k,6)+dot(4,-32,k,12)+p('M-8 -31Q-4 -57 22 -37L15 -32Z',b,k),sc);
const cyclist=(c=a)=>g(35,118,bike,.86)+coach(84,76,.86,c);
const stall=(walls,middle,shade,emphasis)=>{
 return r(22,34,165,91,walls)+r(30,47,149,59,shade)+r(18,102,173,39,middle)+shape('M11 52L26 20H182L197 52Z',middle)+row(4,i=>shape('M'+(26+40*i)+' 20h20l'+(-12+i*3)+' 32h-22Z',walls))+row(4,i=>dot(48+i*17,93,middle,10))+p('M136 101V77M117 73Q137 90 156 73ZM122 98H150',emphasis,emphasis,5)+e(136,59,13,13,emphasis,shade,2)+p('M136 60l5 -5',clear,shade,2)
};
const tree=(x,y,c=k)=>g(x,y,shape('M-7 0V-27Q-33 -29 -24 -53Q-31 -76 -13 -82Q2 -114 17 -85Q33 -76 24 -56Q42 -35 8 -28L6 0Z',c));
const house=(x,y,c,sc=1)=>g(x,y,shape('M-28 0V-39L0 -58L28 -39V0Z',c)+r(-16,-32,10,13,w)+r(6,-26,10,26,w),sc);
const bottle=(x,y)=>g(x,y,p('M-12 0H12V37C12 52 36 53 36 80V155Q36 162 27 162H-27Q-36 162 -36 155V80C-36 53 -12 52 -12 37Z',f)+p('M-12 10H12',clear,k,2)+dot(0,0)+dot(0,162)+dot(-36,93)+dot(36,93));
add('D01','Place the four orange dots before joining the bottle outline.',card(35,21,116,216)+card(173,21,275,216)+bottle(93,48)+bottle(310,48));
add('D02','Keep the orange pedal in view when you crop the wheels.',pair(g(39,104,bike),cut(r(1,1,206,160,w),g(-12,120,bike,1.98))));
const birdFrame=x=>g(x,84,bird)+p('M20 116H188',clear,m)+shape('M'+(x+53)+' 68L204 36V100Z','#fde0c9');
add('D03','Slide the same bird left to leave it room to look into.',pair(birdFrame(132),birdFrame(65)));
const chair=r(52,13,129,90,l,b)+p('M117 15V100M54 55H179',clear,w,5)+p('M41 67L48 145M83 103L81 145M110 96V133M70 89V130',clear,k,5)+p('M40 44L47 97L84 105L111 95L72 88L68 36Z',f,k)+p('M47 97L72 88')+p('M48 97L83 105L111 95',clear,a,5);
add('D04','Frame the seat close up, then step back to show the room.',pair(chair,p('M7 118H201',clear,m)+g(43,54,chair,.60)));
const cat=p('M60 144Q47 119 77 97L73 55L94 67Q106 62 116 65L137 51L135 91Q135 112 120 114Q144 125 144 144Z','#f8f4ea','#ded7c9',3)+dot(92,86,k,3)+dot(120,86,k,3)+p('M102 95h7l-4 4z',a,a)+p('M55 139Q20 111 40 80',clear,'#ebe6db',13);
add('D05','Keep the cat pale and place the dark cushion behind its ears.',pair(cat,r(36,36,133,110,k,clear,0,26)+cat,'#f3f0e9'));
add('D06','Connect the dark sides of the jars to the strip below.',r(41,195,401,19,k)+row(4,i=>g(60+i*96,195,shape(['M-4 0V-83Q-6 -97 12 -101V-114H60V-101Q77 -93 77 -79V0H20L45 -10V-80L29 -101H9Q-2 -96 -4 -83','M0 0V-132L14 -149H60L76 -132V0H35L51 -20V-118L32 -144H19L5 -130Z','M0 0V-58Q0 -77 7 -83H71Q78 -72 78 -58V0H14L54 -10V-61L40 -79H10L5 -59Z','M0 0V-109L9 -119H61L75 -108V0H17L52 -12V-100L41 -114H10L5 -107Z'][i])+r(4,[-119,-159,-100,-130][i],60,12,k))));
const bench=(x)=>g(x,138,p('M0 -17H27M0 -10H27M4 -8V0M23 -8V0',clear,k,4));
add('D07','Try the bench close to the tree, far away and centred.',trip(i=>p('M8 139H132',clear,b)+tree(i===2?70:35,138)+bench([64,101,57][i])));
add('D08','Reserve the brightest white for the scales.',g(58,-11,stall('#dddcd3','#b7b9b4','#393f41',w),1.74));
const coats=(xs)=>p('M10 42H198',clear,k)+xs.map((x,i)=>g(x,42,p('M-3 -4Q4 -8 1 1L0 9')+shape('M-10 12L0 7L10 12L15 54L10 56L6 33L9 81H-9L-6 33L-10 56L-15 54Z',i%2?k:v)+p('M-5 11L0 24L5 11M0 24V75',clear,w,1.8))).join('');
add('D09','Copy the coats, then change only the gaps between them.',pair(coats([23,64,105,146,187]),coats([21,50,80,155,185])));
const umbrellas=n=>p('M15 107H193M27 112L32 146H176L181 112',clear,m,5)+row(5,i=>g(i*31+42,67,p('M0 62V-20Q-10 -32 -11 -19',clear,k,3)+(i===n?'':shape('M-9 1Q0 -20 9 1L0 65Z',b))))+g(42+31*n,59,p('M-39 0Q0 -61 39 0Q25 -10 13 0Q0 -10 -13 0Q-25 -10 -39 0Z',b,k,2));
add('D10','Move the open umbrella without changing the colour.',pair(umbrellas(2),umbrellas(4)));
const kite=(string)=>head(39,96,.7)+p('M38 113l23 -13',clear,k,5)+g(159,37,p('M0 -25L20 -5L0 27L-20 -5Z',a,a)+p('M0 -25V27M-19 -5H19',clear,w,2),.86,17)+shape('M56 37Q54 24 66 27Q80 6 90 29Q101 21 110 37Z M117 104Q118 93 130 95Q145 77 157 98L177 104Z',l)+(string?p('M60 101Q112 104 153 53',clear,b,2):'')+shape('M43 89L51 91L43 95Z');
add('D11','Angle the face up towards the kite before adding the string.',pair(kite(true),kite(false)));
add('D12','Draw the posts first and break the rhythm at the traveller.',p('M28 236L439 141M138 239L450 155M230 240L454 169M30 28L430 107',clear,b,3)+row(5,i=>g(48+i*68,228-i*15,p('M0 0V-195',clear,i>2?m:v,12),1-i*.14))+head(118,95,1.35,v)+head(270,109,.85,v)+head(191,87,1.5)+g(250,186,r(-25,-40,42,46,a,clear,0,6)+p('M-6 -40L8 -63L19 -56',clear,a,6),1,24)+r(359,96,80,58,k,k,3,12)+r(368,106,62,25,l)+dot(376,142,w,5)+dot(421,142,w,5));
const arch=(x)=>house(60,98,l)+house(121,98,l,.81)+house(169,98,l,.95)+head(109,83,.83)+p('M107 101L126 106L149 87',clear,k,7)+dot(151,85,a,6)+r(57,116,113,32,'#b8a995')+shape('M4 158V4H204V158H'+x+'V69Q'+(x-7)+' 9 99 17Q36 21 32 69V158Z');
add('D13','Leave a clear gap between the arch and the working hand.',pair(arch(145),arch(182)));
add('D14','Compare the lamp touching the helmet, behind it and clear.',trip(i=>g([70,56,127][i],0,p('M0 29V142',clear,v,5)+r(-9,16,18,24,f,v,2,4))+g(0,42,cyclist(),.65)));
add('D15','Repeat the curve of the sail in a coat and a wave.',p('M32 171H456',clear,l,4)+shape('M56 184Q169 178 225 32L225 172Z')+shape('M224 50Q232 116 294 159L231 169Z',b)+shape('M63 191H302L277 208H99Z')+p('M35 230Q163 247 240 220Q191 238 333 231',clear,b,5)+dot(377,105,v,17)+shape('M308 191Q349 177 364 128L391 125L401 200Z',m)+p('M375 198V239M394 198L399 239',clear,v,9));
const clock=(x,y)=>g(x,y,e(0,0,24,24,w,k,5)+p('M0 -16V0L11 7',clear,a,4));
add('D16','Place the clock and the waiting figure in both formats.',card(17,57,256,146)+card(303,13,147,234)+g(24,56,head(61,74,.85,l)+head(31,77,.8,m)+head(219,83,.7,l)+head(153,61,1)+clock(152,30))+g(302,8,head(31,152,.8,m)+head(45,151,.94,l)+head(112,164,.81,m)+head(80,115,1.4)+clock(80,45)));
const pencilStack=(tall)=>row(5,i=>{const odd=i===2,len=odd?130:240;return g(tall?74+i*81:odd?310:90,tall?odd?60:223:35+i*48,p('M0 -12H'+len+'l25 12 -25 12H0Z',odd?a:l,odd?a:v,2)+p('M'+len+' -12v24',clear,w)+p('M13 -11v22',clear,w),tall?.7:1,tall?(odd?90:-90):(odd?180:0))});
add('pD','Reverse the shortest pencil and give it a strong accent.',pencilStack(false));
add('pD_1','Turn the row upright and keep one short pencil pointing down.',g(117,0,pencilStack(true),.52,0,1));


const greys=[w,'#c5c5c5','#898989','#525252','#222'];
const scale=(x,y,cs=greys,sw=80,ht=80)=>cs.map((c,i)=>r(x+i*sw,y,sw,ht,c,m,2)).join('');
const box=(front=u,side=v,top=w)=>p('M0 0V-87L75 -74V12Z',front,k,2)+p('M75 12V-74L115 -96V-13Z',side,k,2)+p('M0 -87L37 -107L115 -96L75 -74Z',top,k,2);
const shade=()=>grad([m,'#fafafa','#e1e1e1','#888','#444','#666']);
const tin=(fill)=>p('M-54 -62V62C-54 87 54 87 54 62V-62Z',fill,k,2)+e(0,-62,54,18,u,k,2);
const egg=fill=>p('M0 64C-88 65 -38 -78 0 -78C38 -78 88 65 0 64Z',fill,m,1.5);
add('V01','Space the strokes farther apart as you move to the right.',r(29,75,395,111,w,k,3,6)+[27,17,10,6,3].map((n,i)=>row(n,j=>p('M'+(34+i*79+j*72/n)+' 81v97',clear,k,2.7))).join('')+dot(408,130,w,10)+e(408,130,9)+p('M408 130Q456 100 458 151',clear,a,5));
add('V02','Set white and black at the ends, then fill the middle.',scale(40,88)+arr(240,28,240,76)+arr(160,223,160,181,b)+arr(320,223,320,181,b));
add('V03','Block in three greys for the cloth, cup and inside.',r(41,24,398,154,dark)+g(220,106,mug(u,'#999',m))+scale(119,196,[u,'#999',dark],80,41));
const bag=c=>p('M49 66V51C49 9 101 9 101 51V67',clear,k,9)+r(19,54,115,79,k,k,2,9)+shape('M98 136L94 86L121 80Q144 107 179 111Q196 115 190 136Z',c)+p('M95 139H188',clear,k,6);
add('V04','Join the darks, then use grey to bring the shoe back.',pair(bag(k),bag(m)));
const litbox=p('M21 122L95 140L201 102L121 87Z',m,clear)+g(30,120,box());
add('V05','Point both arrows towards the light before shading the sides.',pair(litbox+arr(66,43,23,10),g(34,35,litbox,.72)+arr(93,56,47,16)));
add('V06','Fill each face with one flat grey from crease to crease.',row(5,i=>g(34+i*80,80+(i%2?-36:0),p('M0 0l80 '+(i%2?36:-36)+'v142l-80 '+(i%2?-36:36)+'Z',[u,v,w,dark,u][i],v,2))));
add('V07','Carry the same diagonal shadow across both papers.',r(51,44,378,166,w,v,2)+r(51,44,189,166,'#444')+shape('M51 132L429 51V122L51 203Z',grad([[0,'#171717'],[.5,'#171717'],[.5,'#aaa'],[1,'#aaa']]))+scale(155,224,[w,'#aaa','#444','#171717'],42,20));
add('V08','Switch the wide and narrow faces as you turn the carton.',pair(litbox+dot(56,85),g(200,0,g(36,120,box(v,u,w)) + dot(64,85),-1,0,1)));
add('V09','Leave a broad light band and darken the turn on the right.',g(233,132,tin(shade()),1.33)+arr(67,69,140,96)+p('M166 239H301',clear,m));
add('V10','Follow the orange curve where light gives way to shadow.',pair(g(104,88,egg('#f7f7f7')+p('M0 -78Q64 10 -8 63',clear,a,4)),g(104,88,egg(radial([w,u,m,v,m])))));
const ball=c=>p('M143 30L193 14V116L143 145Z',c,m,2)+e(94,129,75,14,m,clear)+e(85,88,54,54,radial([w,u,m,'#404040',c===w?'#999':'#333']),clear);
add('V11','Change only the card and compare the dark side of the ball.',pair(ball(w),ball(k),u));
const shiny=x=>g(103,87,apple(radial([w,'#bbb',dark,'#555']),k),1.26)+e(x,75,7,12,w,clear);
add('V12','Keep the broad light still and shift the tiny bright reflection.',pair(shiny(87),shiny(108),'#999'));
const lamp=(x,y)=>g(x,y,dot(0,0,'#ffdfa1',13)+row(8,i=>g(0,0,p('M20 0H27',clear,a,3),1,i*45)));
add('V13','Continue a ray past each top corner until it hits the floor.',lamp(64,37)+shape('M144 194L216 206L422 232L384 139L252 181Z',m)+g(143,195,box())+dashed(p('M64 37L422 232M64 37L384 139',clear,a,3))+dot(422,232)+dot(384,139));
const pencil=ang=>g(22,119,p('M0 0L16 -7H166V7H16Z',f,k,2)+p('M16 -7V7M150 -7V7',clear,b,3),1,ang);
add('V14','Keep the tip touching its shadow as the far end lifts.',pair(p('M21 121L186 128',clear,v,10)+pencil(0),p('M21 121L186 128',clear,m,9)+r(138,71,42,49,b)+pencil(-21)));
const spoon=(s=k,sc=1)=>g(0,0,p('M-9 66L-4 -14C-43 -18 -28 -89 0 -91C28 -89 43 -18 4 -14L9 66Q0 79 -9 66Z',s,clear),sc);
const shadowSpoon=(n)=>row(n,j=>opacity(1/n,g(72+j-n/2,99,spoon(v,.78),1,30)));
add('V15','Compare a narrow shadow edge with a soft one and a crisp one.',trip(i=>shadowSpoon([4,25,1][i])+g(56,82,spoon(m,.78),1,30)));
const wall=shape('M27 24H453V151H27Z',u)+p('M27 151H453',clear,v,2);
add('V16','Mark both crossing points along the crease before going up.',wall+shape('M95 200L180 218L350 151V58L272 75V151Z','#818384')+g(78,206,box())+dot(272,151)+dot(350,151));
add('V17','Put two white cards at different distances from each light.',pair(lamp(37,88)+r(79,24,45,94,w)+r(145,49,45,94,'#777'),lamp(33,88)+r(107,24,38,94,'#bbb')+r(156,49,38,94,'#999'),dark));
const kettle=(c=k)=>p('M-53 19Q-80 -91 0 -92Q80 -91 52 19',clear,c,14)+shape('M-53 22L-104 -10L-113 -7L-73 54Q-71 76 0 75Q76 76 72 49Q70 -11 34 -18H-33Z',c)+r(-36,-26,73,9,c)+dot(0,-34,c,9)+r(-47,72,16,8,c)+r(31,72,16,8,c);
add('V18','Fill the kettle dark and leave the handle opening white.',r(42,17,395,221,w,m,8)+p('M136 18V235M350 18V235M43 95H437',clear,l,5)+g(255,137,kettle(),1.1)+p('M196 58Q221 25 260 30M300 126Q324 151 325 180',clear,w,3));
add('V19','Draw each shadow separately, then overlap them in the last frame.',trip(i=>(i!==1?lamp(30,32)+opacity(.53,shape('M47 122L72 143L131 150L112 128Z')):'')+(i!==0?lamp(110,32)+opacity(.53,shape('M93 122L68 143L9 150L28 128Z')):'')+g(70,95,tin(shade()),.51)));
const relit=()=>shape('M20 130L109 146L204 118L178 95Z',m)+g(88,109,box(),.84)+g(65,101,mug(shade(),m),.76)+arr(28,26,57,51);
add('V20','Switch the light and shadow sides on both objects together.',pair(relit(),shape('M14 139L84 127L171 112L99 99L10 117Z',m)+g(88,109,box(v,u,w),.84)+g(65,101,mug(grad(['#666','#444','#888','#e1e1e1',w,m]),m),.76)+arr(184,26,155,51)));
const roll=height=>wall+shape('M125 194L209 221L385 151V'+height+'q-65 -21 -106 13V151Z',v)+g(164,141,tin(shade())+e(0,-62,18,6,dark,k))+dot(279,151)+dot(385,151);
add('pV','Start with the roll and mark where its shadow turns up the wall.',roll(94));
add('pV_1','Lower the light and carry the shadow higher up the wall.',roll(42));


const edgeShadow=()=>grad([dark,m,u,w]);
add('E01','Find the sharp crease first, then blend across the roll.',pair(p('M35 107L59 34L120 13L174 107L112 142Z',u)+shape('M60 35L120 15L172 106L112 141Z','#777')+p('M60 35L112 141',clear,a,3),g(104,81,tin(shade()),.93,22)));
add('E02','Use a hard edge for the pale square and fade the shadow.',r(23,38,204,184,'#c8c8c8')+r(66,70,118,118,u)+r(262,70,198,118,edgeShadow()));
add('E03','Merge the shaded mug into the towel and pick out the rim.',r(47,29,217,204,dark)+shape('M80 232L131 28H186L102 232Z','#292b2d')+g(251,146,mug(dark,'#191a1b',dark)+p('M-43 -33Q42 -18 51 -41L46 21',clear,w,3),1.44));
const keys=focus=>g(53,83,r(-29,-64,94,123,m,clear,0,4)+row(3,i=>r(-29,-52+i*32,94,12,u))+row(11,i=>p('M'+(-25+i*8)+' 59l-2 12',clear,focus?m:k,focus?6:3))+g(32,-20,e(0,0,16,16,clear,k,8)+p('M16 0H100M96 1V14M84 1V10M76 1V14',clear,focus?k:v,focus?6:8)+p('M0 16V66M0 61L11 61',clear,k,6),1,20));
add('E04','Put your sharpest marks on the key teeth, then on the fringe.',pair(keys(true),keys(false)));
const pores=(n,c='#b47935')=>row(n,i=>e((i*47)%91,(i*59)%49,1+i%4,2+i%3,c,clear));
add('E05','Mark one big air pocket before grouping smaller holes.',g(118,31,p('M14 72Q-22 41 17 17Q110 -15 205 18Q254 40 211 72L207 167Q213 194 177 189H40Q9 195 14 170Z','#ffe7bb','#b97932',13)+e(60,66,24,15,'#c28647',clear)+g(96,35,pores(27))+g(40,114,pores(18))+g(159,102,pores(12),.53)+dashed(p('M15 81H210',clear,b,2))+p('M36 87H84',clear,a,4)));
const checks=()=>{const xs=[-54,-48,-30,0,30,48,54],ys=[0,11,16,18,16,11,0];
 return row(5,j=>row(6,i=>{let X=xs[i],Y=ys[i]-62+j*25,T=xs[i+1],U=ys[i+1]-62+j*25;
 return p('M'+X+' '+Y+'Q'+((X+T)/2)+' '+((Y+U)/2+1)+' '+T+' '+U+'v25Q'+((X+T)/2)+' '+((Y+U)/2+26)+' '+X+' '+(Y+25)+'Z',(i+j)%2?b:w,clear)}))};
add('E06','Bend the rows and squeeze the checks at both sides.',pair(g(104,80,tin(f)+p('M-54 -12C-54 12 54 12 54 -12',clear,a,4)),g(104,80,tin(w)+checks())));
const dimples=(flip)=>row(15,i=>g(23+i%5*35,18+Math.floor(i/5)*21,dot(0,0,'#94420f',6)+dot(3,0,'#ffdc81',5),1,flip?180:0));
const markings=flip=>r(11,13,186,57,f)+row(9,i=>dot(24+i*20,34+i%2*16,dark,6))+r(11,83,186,69,'#ea9337')+g(0,82,dimples(flip));
add('E07','Reverse the lamp. Only the dimple shadows switch sides.',pair(markings(false),markings(true))+arr(18,19,67,41)+arr(462,19,413,41));
const stone=p('M40 169L52 112L96 75L171 68L226 110L242 178L197 202L92 199Z',m,k,2)+shape('M42 167L82 157L155 161L193 124L225 111L241 178L197 201L92 198Z',v);
add('E08','Keep the egg smooth. Break the rock edge with a few pits.',e(246,191,211,25,u,clear)+stone+g(94,106,pores(19,v))+p('M97 74L112 82L121 72M52 111L66 115L62 124M145 165L154 174L169 161',clear,k)+g(338,127,egg(radial([w,u,m,v,m])),1.26));
add('E09','Compare the wide light on paper with the sharp window reflection.',g(132,128,p('M-63 -65L-50 68Q0 87 50 68L63 -65Z',shade(),v,2)+e(0,-65,63,13,u,v,2))+g(311,132,mug(grad(['#45494b','#828582','#4a4d51','#26282a']),k,k)+p('M-36 -13L-21 -8L-19 21L-33 18ZM-16 -7L-9 -6L-8 22L-14 22Z',w,clear),1.32));
const chrome=()=>grad([k,m,w,v,dark,u]);
const mirrorSpoon=x=>g(45,106,g(0,-25,r(-16,-44,32,81,dark),1,x===0?0:27)+g(80,27,spoon(chrome())+g(x,0,shape('M-23 -70Q-28 -42 -7 -29L2 -44L-11 -78Z',k))+shape('M8 -74Q22 -69 18 -47L6 -55Z',w),1.37,0,1.16));
add('E10','Map the black card as a curved patch inside the spoon.',pair(mirrorSpoon(0),mirrorSpoon(8)));
const tumbler=(wet,back=true)=>{
const side='M-53 -54L-43 55Q-35 71 38 60Q44 59 44 52L53 -54Z';
return (back?row(8,i=>r(-83+i*22,-64,9,108,'#708c99'))+row(8,i=>p('M'+(-79+i*22)+' 43l-10 27',clear,b,9)):'')+
p(side,wet?'#e4f3f4':w,b,2)+cut(p(side,w),back?row(6,i=>wet?shape('M'+(-49+19*i)+' -56v53l'+(i%2?10:5)+' 3v65h8V1l'+(i%2?-10:-5)+' -4v-53Z',b):r(-49+i*19,-57,8,122,'#a0b4bc')):'')+
e(0,-54,53,10,clear,b,2)+(wet?e(0,-3,48,9,clear,b,3):'')+p('M-40 -43L-34 42M41 -40L36 34',clear,w,5)
};
add('E11','Mark the waterline, then shift the stripes below it.',pair(g(103,80,tumbler(false)),g(103,80,tumbler(true))));
const leaf=(color,wires=true)=>shape('M0 57Q-75 9 0 -67Q75 9 0 57Z',color)+(wires?p('M0 76V-46M0 3L22 -14M0 30L26 10M0 -15L-14 -29M0 19L-24 -4',clear,'#f6f6df',3):'');
add('E12','Compare a visible leaf, a muted silhouette and an opaque card.',trip(i=>g(70,82,leaf('#47714c',i===0),.93,11)+[r(21,34,98,116,clear,b,3,9)+e(70,34,49,9,clear,b)+p('M35 48V131',clear,w,4),opacity(.74,r(12,32,116,120,'#fbf6ed',m,2)),r(11,31,118,121,'#777a77')][i],f));
add('E13','Carry the long grain round the corner into curved bands.',p('M32 81L308 107L443 69V170L308 212L32 180Z','#edd5b2')+p('M32 81L161 45L443 69L308 107Z',f)+p('M308 107V212')+row(5,i=>p('M33 '+(96+i*18)+'q80 14 140 10T308 '+(122+i*18)+'q55 -45 135 -39',clear,'#ac754c',2.5))+p('M157 57L398 79M84 74L322 93',clear,'#bf9869',2));
const weave=(x,y)=>g(x,y,row(8,i=>p('M'+i*6+' 0v31M0 '+i*4+'h41',clear,'#8b827b',1.4)));
add('E14','Block in both folds, then give the ribbon a sharp shine.',r(56,69,367,95,f,v,3,10)+p('M98 73L151 34H253L211 72L222 206L178 217L146 201L104 209Z',grad([u,m,f,u,m,w]),v,2)+p('M98 73H211M117 199L127 113M167 212Q159 175 163 151',clear,m,2)+weave(132,151)+p('M294 35H364L324 74L342 210H278L264 74Z',grad([k,b,w,b,k,b,k],'linear','x2="0" y2="1"'),b,2));
const pet=shape('M-48 40L-56 9L-42 5L-46 -51L-16 -30Q1 -35 20 -28L48 -57L43 4L55 15L46 40L0 61Z',m)+shape('M25 -31L45 -50L39 -6L51 10L42 5L56 24L43 22L49 42L31 38L0 61L12 34L-1 20Z',v)+p('M-30 4L-14 8M14 8L30 4M-4 20H5L0 26Z',k,k,4)+p('M-21 18L-46 25M-15 23L-36 36M18 19L45 26M15 23L32 35',clear,w,2);
add('E15','Start with one head shape and break the outline at the cheeks.',pair(g(103,83,pet),g(103,83,pet+p('M-39 -21L-14 -9M-41 -4L-21 -1M-21 16L-49 11M25 -8L38 -27M24 13L49 17M-17 30L-29 43M17 34L11 49',clear,k,2)+p('M-31 16L-56 12M31 17L57 20M-34 34L-54 30',clear,v,5),1.2)));
add('E16','Set the towel stripes first and bend them under the glass.',r(51,34,378,192,f)+row(12,i=>p('M'+(66+i*31)+' 41v179',clear,l,8))+weave(57,180)+g(160,136,spoon(chrome()),1.2,29)+g(310,127,tumbler(true),1.22));
const waterPencil=()=>g(0,0,shape('M-56 -104L-43 -107L17 -2L3 0Z','#dc8c26')+tumbler(true,false)+shape('M1 -50L52 -55L43 51L-2 63Z','#cbdde5')+shape('M-27 -52L-15 -51L13 -2L-1 -2Z','#e79c34')+shape('M10 -1L28 0L35 38L30 50L21 39Z','#b88339')+p('M-48 -3Q0 12 48 -3',clear,b,3)+p('M-39 -42L-33 36M41 -31L36 27',clear,w,4));
const sponge=r(0,0,138,70,'#e7bd63',clear,0,9)+shape('M137 2L168 -18V49L137 69Z','#c08335')+shape('M0 0L33 -20H167L137 0Z','#f4d18e')+g(10,12,pores(25),.78);
add('pE','Mark the waterline before shifting the lower pencil edge.',g(159,150,waterPencil(),1.3)+g(257,144,sponge));
add('pE_1','Keep the sharpest contrast at the waterline.',opacity(.4,g(262,143,sponge))+g(174,160,waterPencil(),1.86,0,1.39)+arr(331,112,206,151));


const greens=['#a5bc3c','#549849','#258581'];
add('H01','Place yellow-green first and blue-green last.',greens.map((c,i)=>g(111+i*129,98,leaf(c),.98,22)+r(54+i*129,186,114,47,c)).join(''));
const ribbon=cs=>shape('M18 55L118 23L118 57L18 89Z',cs[0])+shape('M18 89L118 57L188 88L78 118Z',cs[2])+shape('M78 118L188 88L188 123L78 153Z',cs[1])+scale(16,10,cs,28,12);
add('H02','Use one blue at three lightness levels for the ribbon.',pair(ribbon(['#abdcff','#4589bc','#143d68']),ribbon(['#d7d7d7','#868686','#444'])));
const reds=['#e1433e','#b6615d','#8e7774'];
add('H03','Start with vivid red. Mute it twice while matching the grey below.',reds.map((c,i)=>g(98+142*i,109,apple(c,'#647059'),1.27)+r(45+142*i,198,103,28,'#7e7e7e')).join(''));
const citrus=(c,d)=>r(9,9,190,144,'#5c8190')+e(108,115,71,23,'#344e62',clear)+e(95,80,54,54,d,clear)+shape('M43 90Q84 117 138 48A52 52 0 0 0 43 90Z',c)+g(90,27,shape('M0 8Q7 -11 42 -8Q27 15 0 8Z','#4e653e'));
add('H04','Compare the shadow first. Try a more orange light patch.',pair(citrus('#fad63d','#bc6134'),citrus('#ff9935','#bc6134')));
add('H05','Begin at yellow and add a little more blue at each step.',scale(37,88,['#ffd637','#ccd24b','#98bd64','#63a677','#42958a','#337bac','#3056a0'],58,100)+arr(57,56,420,56,b));
add('H06','Nudge blue towards orange until it matches the stone.',scale(41,36,['#2b659c','#5a738c','#787d81','#94887a','#be845b','#ee8734'],66,64)+g(112,72,stone,.81)+dot(221,158,'#787d81',13)+arr(207,109,216,139));
add('H07','Draw one continuous grey strip over both backgrounds.',r(36,38,204,178,'#183367')+r(240,38,204,178,'#ffd694')+r(71,101,338,52,'#888'));
add('H08','Try a see-through wash first and an opaque one beside it.',r(57,73,363,116,f)+row(12,i=>r(60+i*30,73,14,116,'#3b6171'))+row(13,i=>p('M57 '+(79+i*8)+'l-23 4M420 '+(79+i*8)+'l24 -6',clear,b,2))+opacity(.46,r(106,42,107,177,'#df6948'))+r(267,42,107,177,'#df6948'));
add('H09','Compare the grey on each side of the plate.',r(39,39,168,181,'#ba6243')+r(269,39,168,181,'#437697')+e(238,127,118,114,grad(['#e0d0c6',w,'#c7d7e3']),m,2)+e(238,127,86,82,'#f9f7f3',m,2)+r(183,108,47,40,'#d1c2b8')+r(247,108,47,40,'#b9c8d2'));
const appleStudy=(bg,paper,c1,c2)=>r(4,4,200,154,bg)+p('M66 21H157L197 128H111Z',paper,clear)+e(89,122,64,18,'#4e3836',clear)+g(74,83,apple(radial([c1,c2,'#611f26']))); 
add('H10','Match the paper under each light before choosing the red.',pair(appleStudy('#b8c0c8',w,'#ff9f8c','#bb3440'),appleStudy('#a9714f','#ffdc99','#ffbd61','#d64c28')));
const bounce=c=>p('M147 47L195 20V130L145 148Z',c,clear)+e(102,134,70,14,v,clear)+g(95,86,egg(grad([[0,w],[.22,u],[.47,m],[.63,'#756e6a'],[.8,c],[1,c]])),.88);
add('H11','Put a hint of the card colour on the shaded edge of each egg.',pair(bounce('#d95343'),bounce('#50915a'),'#dcddd9'));
const doorway=(wall,recess,floor,light)=>r(4,4,200,113,wall)+r(4,117,200,41,floor)+r(67,27,77,90,recess)+shape('M67 27H82V116L67 124Z',light)+shape('M82 117L145 117L179 155L48 155Z',light)+r(98,11,20,10,light);
add('H12','Match the wall, dark recess and ground in each light.',pair(doorway('#f6dca7','#354e68','#8aa8be','#fff3d2'),doorway('#354461','#181e36','#28304d','#f3a44e')));
add('H13','Use these three mixtures to separate the kitchen shapes.',scale(145,12,['#1c4857','#828274','#f2e1c4'],65,30)+r(44,62,392,114,'#f2e1c4')+r(44,176,392,55,'#828274')+g(192,134,kettle('#1c4857'),.83)+g(314,155,mug('#f2e1c4','#828274','#1c4857'),.7));
add('H14','Keep the stall in warm hues, then try a cool blue interior.',pair(stall('#ffdb8e','#ca6840','#8b4432','#fac868'),stall('#ffdb8e','#ca6840','#264f7d','#fac868')));
const town=cs=>row(4,i=>g(27+i*51,134,r(-21,-[97,120,100,117][i],46,[97,120,100,117][i],cs[i])+r(-13,-82,11,20,f)+r(6,-82,11,20,f)))+r(6,134,196,14,m)+g(40,41,cyclist('#e93c20'),.68);
add('H15','Use the same red jacket against muted and vivid buildings.',pair(town(['#b4bdb5','#c8c2b0','#b6b3ad','#b7c3cc']),town(['#2b9a93','#ec8b23','#7cb14a','#c15473'])));
const bus=(sky,back,light,post)=>r(4,4,200,154,sky)+r(4,121,200,37,back)+r(38,39,128,82,light)+r(27,28,150,11,back)+r(37,37,8,85,back)+r(163,37,8,85,back)+r(58,94,60,6,back)+r(67,95,4,26,back)+r(107,95,4,26,back)+head(137,60,.78,back)+p('M190 128V51',clear,back,5)+dot(190,51,post,10);
add('H16','Keep the shelter fixed. Try warm light, then cold light.',pair(bus('#805769','#3e293c','#ffdc88','#ffa640'),bus('#567288','#183549','#8da9b5','#cc9865')));
const fruit=(c,d,s)=>r(6,6,196,150,c)+e(109,113,85,26,d,clear)+g(54,74,leaf(s),.75,-18)+g(138,83,leaf(s),.9,73)+g(105,94,apple('#e95224',s),.9);
add('pH','Start with three greys and give the fruit the strongest colour.',pair(r(6,6,196,150,u)+e(109,113,85,26,v,clear)+g(54,74,leaf(m),.75,-18)+g(138,83,leaf(m),.9,73)+g(105,94,apple('#777',m),.9),fruit(f,'#646d60','#91a385')));
add('pH_1','Keep the fruit bright while the surrounding colours shift.',pair(fruit('#b6d6dd','#425876','#708f81'),fruit('#f9c583','#734035','#987b42')));


add('I01','Compare the open handle at the side with its two joins above.',pair(g(87,78,mug(),1.11),e(90,82,59,59,u,k,4)+e(90,82,49,49,w,b,3)+p('M148 74Q201 75 190 84Q188 90 148 90',clear,k,7)+dot(148,74)+dot(148,90)));
const shoe=p('M9 76Q10 28 23 30Q47 63 99 20L107 8L170 63Q217 68 206 99Q160 118 18 103Q5 100 9 76Z',f)+p('M12 87Q144 97 204 82M99 22L134 61M113 42L133 28M128 52L145 40',clear,k,3);
add('I02','Record the heel height, curved sole and tongue angle.',g(72,42,shoe+p('M10 48V98M98 20L107 8L161 54M14 101Q159 117 204 100',clear,a,4),1.57)+arr(29,101,72,119,b)+arr(173,27,225,65,b)+arr(282,239,245,220,b));
const scissors=g(20,110,e(0,0,18,13,clear,k,5)+e(1,39,18,13,clear,k,5)+p('M17 0L157 55L81 17L17 39M17 39L157 -15L82 26L17 0',u,k)+dot(70,19,a,6),1,-30);
add('I03','Sketch the pivot and handles. Circle what you guessed.',pair(g(12,-6,scissors),g(12,-6,scissors)+dashed(e(61,130,33,20,clear,b,3))+p('M32 125Q35 95 70 118Q77 129 59 142',clear,a,3)));
const can=len=>g(33,91,p('M30 -24C-14 -69 -22 31 28 18',clear,k,11)+p('M92 -5L'+len+' -50l7 12L94 33Z',f,k)+p('M15 -32V42H103V-33Z',f,k)+p('M31 -32Q49 -101 88 -33',clear,k,8)+dot(99,2));
add('I04','Keep the attachment point fixed. Lengthen only the spout.',pair(can(126),can(158)));
const land=shape('M8 108L69 48L91 72L120 36L200 116L200 155L8 155Z',m)+shape('M8 128L197 97L200 155L8 155Z',k)+tree(54,140)+tree(88,155);
add('I05','Frame a small part of a drawing and leave room for its source.',pair(land+r(100,32,91,65,clear,a,4),g(-123,-32,cut(r(100,32,91,65,w),land),1.63)+r(40,20,148,106,clear,a)+p('M42 137h105M42 147h127',clear,m,4)));
add('I06','Reduce a view to dark masses, then to its main directions.',pair(land,p('M8 108L69 48L91 72L120 36L200 116M9 128L197 97',clear,b,5)+p('M54 140V53M88 145V69',clear,a,6)));
const profile=c=>r(8,8,192,146,dark)+shape('M71 139Q77 95 55 70Q48 28 92 18Q143 7 158 48L146 83L114 148Z',dark)+shape('M64 140Q69 90 54 61Q63 18 107 27L128 39L118 67L128 89L112 97L97 122L95 140Z','#c7b498')+shape('M98 46L105 67L93 85L107 87L125 48L128 41Z','#876c56')+p('M116 51Q137 54 149 48L150 65L164 84L148 87Q142 125 117 121L115 146',clear,c,3)+p('M78 60L93 58M98 104L117 102',clear,k,4);
add('I07','Let the shadow cheek merge into the background in the second view.',pair(profile('#ecd9ba'),profile(dark)));
const tools=r(17,123,175,19,k)+g(54,79,spoon(),.76,180)+g(111,77,p('M0 50V-17M-17 -57V-26Q0 -5 17 -26V-57M0 -57V-17',clear,k,9),1,10)+g(151,111,r(-7,-77,14,97,k)+r(-17,-91,34,36,k,clear,0,6),1,-7);
add('I08','Connect your utensils into one dark shape like the tree group.',pair(land,tools));
const hinge=(n)=>p('M22 142H118M51 142V91',clear,k,8)+p(['M51 91L104 38','M51 91L111 91','M51 91L25 50L82 33'][n],clear,b,9)+dot(51,91,a,9)+(n===2?dot(25,50,a,8):'')+r(16,154,86,3,m);
add('I09','Mark each pivot in orange and the moving arm in blue.',trip(hinge));
const lightHead=g(0,0,shape('M-14 -15H15L34 13H-34Z',k)+dot(0,-17,k,6));
add('I10','Test a clamp, a hook and a hinged arm in silhouette.',trip(i=>[p('M97 130H39V98H91M65 99V53L102 32',clear,k,12)+g(103,46,lightHead,.75,36)+r(72,100,8,24,k),p('M55 34Q86 -5 93 34Q99 49 71 58V98',clear,k,8)+g(70,116,lightHead,1.28),r(14,43,12,94,k)+p('M25 109L69 48L108 75',clear,k,9)+dot(69,48,k,10)+g(98,90,lightHead,.78,29)][i]));
const grip=p('M-90 21L-47 -8Q-24 -48 -11 -43Q-3 -37 -14 -16H20Q32 -14 24 -4Q35 3 24 11Q32 23 19 28Q24 40 9 43L-29 43L-73 64Z','#ebd4b5')+p('M24 -4H0Q-7 3 0 9H24M21 10H0Q-7 19 0 25L20 27M-4 26L-2 38',clear,k,2);
const flask=p('M-25 61V-27L-15 -40V-57H15V-40L25 -27V61Z',l,k)+r(-13,-70,26,13,a)+r(-31,-25,62,54,b)+g(8,0,grip,.86);
add('I11','Block in the grip. Tilt the bottle without moving the fingers.',pair(g(112,84,flask),g(120,61,flask,1,48)+arr(105,40,140,25)));
const workLamp=open=>r(18,123,105,23,k,clear,0,6)+p(open?'M33 121L79 32L152 62':'M33 117L116 103L32 91',clear,b,12)+dot(33,121)+dot(open?79:116,open?32:103,a,7)+g(open?151:73,open?65:79,p('M-17 -8C-17 -55 17 -55 17 -8',clear,k,5)+r(-33,-10,66,24,f,k,3,5),1,open?20:0)+g(181,105,grip,.49,-83);
add('I12','Fold the same two arm segments back above the base.',pair(workLamp(true),workLamp(false)));
const roundCase=r(21,48,98,80,k,clear,0,24)+r(34,124,13,11,k)+r(94,124,13,11,k);
add('I13','Repeat the rounded body and short feet on all three objects.',trip(i=>[g(82,87,kettle(),.57),roundCase+p('M44 65H96M44 78H96',clear,w,5)+r(117,87,13,8,k),roundCase+e(52,90,18,18,clear,w,3)+dot(93,82,w,9)+p('M83 48L113 14',clear,k,4)][i]));
const heron=shape('M38 101Q111 54 127 90Q134 101 135 63L135 33Q133 19 153 19L198 28L155 33L151 82Q139 129 68 109Z')+p('M96 109L99 144H111M119 107L128 144H140',clear,k,4)+dot(147,25,w,2);
add('I14','Keep the wren compact and stretch the neck of the heron.',pair(g(108,98,bird,1.43),heron));
const courier=i=>g(68,i===2?66:27,dot(i===0?0:9,0,k,14)+p(i===2?'M7 67L42 65L34 88M-27 68L14 86L-25 97':i===0?'M-13 88V128M13 88V128':'M-5 88L-17 128M7 88L16 128',clear,k,10)+p(i===2?'M-35 71L-3 14H16L7 78Z':i===0?'M-28 102L-14 18H14L28 102Z':'M-21 102L-9 17H17L25 102Z',b,k)+p('M-8 24L20 60',clear,k,6)+dot(20,61,a,16)+p(i===2?'M-36 65L8 72':'M-26 96L25 96',clear,w,3));
add('I15','Follow the same orange bag and pale hem in each pose.',trip(courier));
const gardener=head(89,60,1.04)+p('M62 52H114M77 49H100',clear,k,8)+p('M99 73L121 92L161 69M136 35V138',clear,k,7)+shape('M121 119H151L136 143Z');
add('I16','Reduce the gardener to a sign, then restore the garden setting.',pair(g(-8,-8,gardener),r(6,6,196,150,f)+g(30,118,leaf('#87a47c'),.5,-8)+g(172,106,leaf('#6e875f'),.65,12)+r(6,138,196,17,'#aabe93')+gardener+p('M82 77L96 107M80 104H101',clear,w,2)));
const pouch=(open,seeds)=>r(7,33,194,33,'#ae7953',k,3,6)+r(91,18,28,59,k,clear,0,7)+(open?(seeds?r(71,26,56,74,f,v)+g(99,46,leaf('#5f7141'),.22):row(4,i=>g(76+i*20,53,r(-5,-25,10,56,[a,b,v,m][i])+shape('M-5 -25L0 -33L5 -25Z'),1,-12+i*9))):'')+r(48,63,115,84,'#90acac',k,3,8)+(open?'':r(48,58,115,38,b,k,3,6))+dot(106,94,a,8);
add('pI','Use one belt loop and snap in the closed and open views.',pair(pouch(false,false),pouch(true,false)));
add('pI_1','Keep the loop and snap. Make room for seed packets.',pair(pouch(false,true),pouch(true,true)));


const kitchen=(hi)=>p(hi?'M8 154L104 98L201 149M104 98V8':'M8 149L104 126L201 146M104 126V8',clear,b)+p(hi?'M20 26L80 29V112L20 146ZM20 78L80 64':'M20 15L80 43V132L20 145ZM20 72L80 81',u)+p(hi?'M113 41L185 46V125L113 95ZM113 67L185 84':'M113 76L185 70V136L113 119ZM113 88L185 87',f)+p(hi?'M29 85V111M150 50V105':'M29 81V111M150 82V126')+dashed(p(hi?'M5 32H203':'M5 96H203',clear,a,3));
add('dI01','Draw the fridge first. Raise the eye line when you stand.',pair(kitchen(false),kitchen(true)));
const game=p('M14 82L87 46L194 56L132 117L14 82V108L132 153L194 73V56M132 117V153',f)+dashed(p('M87 46V63L194 73M87 63L14 108',clear,b,2))+shape('M14 82L132 117V153L14 108Z','#ddbc9e')+dot(109,75,a,13)+p('M109 64V86M98 75H120',clear,w,3);
add('dI02','Pick one edge family. Extend even the hidden edge in blue.',g(22,18,game+dashed(p('M14 82L301 168M14 108L301 217M87 46L301 66M87 63L301 83',clear,b,2)),1.1)+g(453,74,game,-.56,0,.56));
const px=[39,179,285,368,435];
const faceRail=(shop)=>{
 let art='';
 for(let i=0;i<4;i++){
 const x=px[i],X=px[i+1],y=t=>25+(t-39)*.128,yy=t=>235-(t-39)*.128;
 art+=p('M'+x+' '+y(x)+'L'+X+' '+y(X)+'L'+X+' '+yy(X)+'L'+x+' '+yy(x)+'Z',shop?(i%2?l:dark):(i===1?m:f),shop?k:v,4);
 if(shop)art+=dashed(p('M'+x+' '+y(x)+'L'+X+' '+yy(X),clear,b,2.5))
 }
 return art+(shop?p('M39 130H435',clear,w,6)+p('M39 130H435',clear,b,2)+px.map(x=>dot(x,235-(x-39)*.128)).join(''):p('M40 225L433 86',clear,a,13))
};
add('dI03','Narrow each panel as it recedes. Keep the diagonal unbroken.',faceRail(false));
add('dI04','Mark four bays, carry the centre rail across and add diagonals.',faceRail(true));
const lobby=turn=>row(5,i=>p('M'+(21+i*40)+' 8V153M8 '+(14+i*33)+'H200',clear,l,2))+g(104,81,g(0,0,r(-54,-23,108,46,f,k)+r(-54,16,108,7,m)+dot(0,0,a,6)+r(-25,-63,50,32,l,b,2,6)+dot(0,-46,k,13)+p('M-17 -43H17',clear,k,10),1,turn?90:0));
add('dI05','In a top view, turn desk and chair around the orange centre.',pair(lobby(false),lobby(true)));
const stool=(accent=false)=>p('M42 57L33 145M65 38L59 124M147 59L158 145M168 42L178 125',clear,k,5)+p('M25 43L70 21L183 35L146 64L25 54ZM25 43L146 54L183 35',f)+p('M68 48L102 24L145 30L112 55L119 108L95 121L69 111ZM68 48L112 55M84 55L79 96M104 61L106 111',w)+(accent?p('M84 55L80 80M45 56L66 58M27 146L42 146',clear,k,8):'');
add('dI06','Add just three heavy marks, including the foot on the floor.',pair(stool(),stool(true)));
const bookfair=r(9,82,132,13,m)+row(3,i=>r(14+59*i,94,6,53,k))+g(38,62,r(-22,-20,68,45,k)+row(5,i=>r(-18+12*i,-17,8,39,i%2?m:w)),1,-12)+head(156,37,1.4);
add('dJ1','Place the stall legs and turned book display before the shopper.',pair(bookfair,cut(r(5,5,198,152,w),g(-30,-10,bookfair,1.18))));
const shelves=(up)=>{
 const x0=up?46:30,x1=up?155:177;
 return p('M'+x0+' 15H'+x1+'L178 150H28Z',f)+row(3,i=>{const x=up?42-i*5:31,X=up?160+i*7:176,y=39+i*41;
 return p('M'+x+' '+y+'H'+X+'l-9 -11H'+(x+8)+'Z',m,k,2)+row(5,j=>r(x+10+13*j,y+6,10,22,j%2?b:v))})+p('M126 40V64',clear,a,2)+r(119,64,15,19,w,a,2)
};
add('dI07','Compare the upright posts with the second pair leaning inward.',pair(shelves(false),shelves(true)));
const coins=low=>p(low?'M15 72L54 40H184L160 74Z':'M15 121L54 14H184L160 121Z',l)+row(6,i=>p(low?'M'+(33+i*21)+' 70l31 -26':'M'+(26+i*21)+' 117l31 -93',clear,b,1.6))+e(132,low?60:35,18,low?5:12,'#efc368',v,2)+e(77,low?77:97,20,low?6:15,'#efc368',v,2)+p(low?'M15 72L160 74L184 40V112L160 144H15ZM160 74V144':'M15 121L160 121L184 14V48L160 148H15ZM160 121V148',f);
add('dI08','Lower the rim against the coins and check the front coin first.',pair(coins(false),coins(true)));
const steps=()=>p('M62 224H346V190L369 171V137L392 118V84L412 65H180L139 84V119L99 137V171L62 190Z',f)+p('M62 190H346M99 171H369M99 137H369M140 118H392M140 84H392',clear,k)+shape('M62 190H346V224H62ZM99 137H369V171H99ZM139 84H392V118H139Z',m);
add('dI09','Fit the steps inside the blue slope. Bend the shadow at each lip.',row(8,i=>r(179+i*31,18,14,55,b,k,2))+r(180,34,231,11,f,k)+steps()+opacity(.79,shape('M385 66H406L333 84V118L264 137V171L220 190V224H184V190L236 171V137L304 118V84Z',k))+dashed(p('M62 190L179 63',clear,b,4)));
const rollEnd=far=>p(far?'M59 36L159 33Q217 79 159 124L59 136Z':'M59 36L173 50Q216 76 173 104L59 136Z',l)+row(3,i=>g(107+i*23,62,shape('M0 0l15 -1v'+(far?42:38-i*5)+'l-15 3Z',i===0?a:b)))+e(59,86,34,50,w)+e(59,86,23,38,f,k,2)+e(57,86,13,22,w,m,2);
add('dI10','Fix the near oval size and change the far end of the magazine.',pair(rollEnd(false),rollEnd(true)));
const seated=(x,y,sc=1)=>g(x,y,dot(0,-48,k,11)+p('M0 -31L0 -2L30 -2L38 44H53M1 0L-4 40H9',clear,k,10)+p('M0 -31L13 -12L28 -7',clear,v,6),sc);
add('dI11','Place both standing heads near eye level. Draw through the seat.',dashed(p('M25 59H460',clear,b,2))+p('M23 234L236 59L455 232M169 228L236 59',clear,l)+head(106,63,2.04)+head(217,61,.88,v)+seated(332,148,1.64)+p('M272 148H425L442 133H302ZM283 148V227M412 148V227M438 134V201',clear,b,4)+dot(331,147)+dot(395,220));
const ferry=shift=>r(4,4,200,153,'#aec8d2')+r(4,99,200,58,'#4c768b')+shape('M45 94H183L162 126H69Z',k)+r(81,57,64,37,'#456070')+r(96,64,30,19,shift?b:'#fffbc4')+r(23,45,13,109,k)+r(180,39,14,115,k)+head(59,77,.9,shift?'#fff39c':k);
add('dI12','Move the warm light from the cabin window to the worker.',pair(ferry(false),ferry(true)));
const tram=open=>p('M10 144L202 69M10 153L204 78',clear,k,4)+p('M24 120V68L157 17V69Z',b)+p('M24 68L157 17',clear,k,7)+p('M189 12V111',clear,k,4)+r(41,73,23,19,l)+r(121,43,22,19,l)+r(76,55,34,44,open?k:f)+dot(open?88:150,open?67:30,'#ffba42',5)+head(open?99:136,open?49:70,.88,open?w:k);
add('dJ2','Keep the rail and roof fixed. Change the doorway and passenger.',pair(tram(false),tram(true)));


add('dI13','Carry one dark stripe over the top and down the front.',g(122,222,box(f,m,w)+shape('M16 -84L53 -105L68 -103L31 -81Z',b)+shape('M16 -84L31 -81V5L16 2Z','#466e87')+shape('M0 -75L75 -62L115 -84V-75L75 -52L0 -65Z',v)+p('M0 -78L75 -65L115 -87',clear,k,3),1.85));
const pull=rounded=>r(86,21,98,103,m,clear,0,14)+r(53,62,97,74,v,clear,0,11)+(rounded?r(31,36,108,90,radial([w,u,m,v]),v,2,37):p('M29 57L47 37H118L139 58V105L119 126H47L29 105Z',u,v,2)+shape('M47 105H118V55L139 58V105L119 126H47Z',v)+r(47,55,71,50,m,k,2))+r(52,64,17,6,w);
add('dI14','Keep the knobs the same size. Compare a bevel with a soft turn.',pair(pull(false),pull(true)));
const paddle=p('M11 6H187L221 -18Q290 -31 371 -17L371 21Q321 31 228 21L187 12H11Z','#eedbbc')+p('M13 8H190Q246 6 368 -7',clear,'#a67c4a',3);
add('dI15','Mark three blade sections before turning the paddle towards you.',g(35,42,paddle)+e(101,94,10,10,u,b)+e(239,94,24,9,u,b)+e(370,94,41,9,u,b)+p('M24 147L171 168Q200 154 247 140Q327 131 426 146Q442 180 422 222Q258 233 211 201L174 183L24 154Z','#eedbbc')+p('M26 151L175 174Q256 150 418 157',clear,'#a67c4a',4));
const vase=shape('M-25 -65Q-14 -28 -51 -11Q-71 19 -32 66H32Q71 19 51 -11Q14 -28 25 -65Z');
add('dI16','Mark four widths and let the reflection bend around the shoulder.',pair(g(103,83,vase+row(4,i=>p('M-'+[34,36,64,52][i]+' '+(-60+i*38)+'h'+[68,72,128,104][i],clear,a,3))),g(103,82,vase+e(0,-65,25,9,f,k)+shape('M-16 -61L-9 -61Q-9 -31 -26 -13Q-42 2 -26 57Q-62 12 -39 -13Q-18 -30 -16 -61Z',w))));
const rail=(tilt)=>g(95,72,p('M-66 51V12Q-65 -32 -12 -24L78 -10V70',clear,k,19)+p('M-66 51V12Q-65 -32 -12 -24L78 -10V70',clear,m,12)+g(47,-8,grip,.78,52),1,tilt?-18:0);
add('dI17','Bend the rail first and wrap the thumb opposite the fingers.',pair(rail(false),rail(true)));
const twist=swap=>g(swap?207:0,0,dot(22,33,k)+dot(179,33,k)+p('M22 33Q87 214 177 34L151 83Q83 218 40 30Z',f)+p('M22 33Q92 199 173 28L151 83Q90 171 40 30Z',b)+p('M22 33Q87 214 177 34',clear,a,4)+p('M174 28Q191 39 175 67L151 83Z',w),swap?-1:1,0,1);
add('dI18','Track the orange edge as the paper hangs and twists.',pair(twist(false),twist(true)));
add('dI19','Draw the slot and button as openings. Add the broken reflection last.',p('M60 71L418 24V198L60 232Z',m)+p('M107 119L235 103V126L107 141Z',k)+p('M111 133L230 119',clear,v,6)+e(327,124,59,64,k,k)+e(339,124,45,57,v,k)+e(341,121,39,50,u,v)+p('M91 90L191 77M228 72L255 69M315 90L348 86M379 57L399 54',clear,w,7));
add('dI20','Draw the two openings in side view. Keep only their overlap bright.',pair(r(39,36,136,89,f,k)+shape('M57 37H110L151 122H98Z',w)+dashed(p('M57 37L98 122M110 37L151 122',clear,b,3)),g(38,132,box(f,m,u),1.2)+e(84,85,31,35,k,k)+shape('M58 101Q85 64 114 95Q103 127 73 118Z','#ffce59')+p('M74 52Q126 55 114 98',clear,k,5)));
const mirror=turned=>r(13,18,104,126,l,k,8)+p(turned?'M118 18L147 42V130L118 144Z':'M118 18L192 24V145L118 144Z',l,k,8)+g(70,66,bottle(0,0),.31)+(turned?'':g(159,70,bottle(0,0),.29))+p('M10 154H118L'+(turned?143:185)+' 158',clear,b,4)+dot(76,152);
add('dJ3','Turn the hinged wing and check whether its bottle reflection remains.',pair(mirror(false),mirror(true)));
const catBody=shape('M-40 7Q-28 -17 17 -11L34 -19L38 -31L46 -20L60 -15L57 -7L41 -5L29 6L-25 14Z',v)+p('M-31 1Q-48 -20 -61 -10',clear,v,6);
const leap=(n)=>g(70,n===1?75:96,catBody+p(['M-25 4L-15 25L-44 38M22 3L39 21L62 20','M-25 4L-63 18M21 1L59 9','M-22 5L-48 30M24 3L48 29L63 28'][n],clear,v,8),.91,[ -24,0,18][n])+p('M9 141H130',clear,l,2);
add('dI21','Compare the back angle and the landing feet across all three poses.',trip(leap));
const face=(turn,star,smile)=>g(0,0,e(0,-6,49,54,f,k)+p('M-46 14L-32 46L'+(turn?13:0)+' 68L'+(turn?31:34)+' 55L46 9',f,k)+dashed(p(turn?'M7 -59Q41 -22 13 68M-46 -18Q0 5 49 -18M-30 31Q14 46 40 28':'M0 -59V68M-49 -12Q0 0 49 -12M-38 32Q0 41 38 32',clear,b,2))+g(turn?17:0,-1,p('M-32 1Q-22 -5 -11 1M12 1Q20 -5 '+(turn?25:33)+' 1',clear,k,3)+p(turn?'M4 -4L13 18L3 20':'M-1 0L-5 19L4 19',clear,k,2)+p(smile?'M-17 31Q0 49 17 30M-33 9Q-21 4 -12 9M12 9Q19 5 25 9':'M-15 35Q0 37 14 35',clear,k,2.7)+(star?g(turn?-32:-26,19,shape('M0 -12L3 -4L12 -3L5 3L7 11L0 6L-7 11L-5 3L-12 -3L-3 -4Z',a),.82):'')));
add('dI22','Wrap the face guides and keep the star on the same cheek.',pair(g(104,76,face(false,true,false),1.12),g(104,76,face(true,true,false),1.12)));
const shirt=lean=>g(103,80,p(lean?'M-39 66Q-15 16 -67 -25L-41 -68L18 -58L82 -74L93 -52L20 -23Q41 5 25 66Z':'M-34 66L-33 -26L-61 -12L-78 -41L-24 -68H24L78 -41L61 -12L33 -26L34 66Z',u)+dashed(e(lean?-18:0,-27,34,35,clear,b,2)+e(-2,42,31,19,clear,b,2))+p(lean?'M-42 1Q-18 -17 28 -8M-31 15Q-2 4 32 24':'M-32 -6Q0 3 32 -6M-32 23Q0 32 32 23',clear,a,6));
add('dI23','Follow both stripes. Close the gap on the compressed side.',pair(shirt(false),shirt(true)));
const towel=rev=>stool()+p('M53 28L123 38Q153 39 146 78L154 122L115 121L101 62L44 50Z',rev?v:f,k)+p('M50 28L125 38Q158 38 144 80L154 122L140 118L132 80Q136 57 113 56L44 50Z',rev?f:v,k)+dot(104,59,a,5);
add('dI24','Mark where the towel leaves the stool and switch the light side.',pair(towel(false),towel(true)));
const cardHand=turn=>g(116,83,p('M-85 47L-46 25L-35 43L-70 66Z',l,k)+p('M-50 -43L12 -46L60 -19L52 48L0 21L-61 36Z',f)+p('M12 -46L0 21',clear,b)+g(-4,16,grip,.80,-15)+dot(1,21,a),1,turn?26:-9);
add('dI25','Aim the orange corner at you. Turn the wrist in the second view.',pair(cardHand(false),cardHand(true)));
const gaps=shape('M27 41Q69 108 85 92L78 30L64 76Z M98 92L146 53L117 48Z',l);
add('dI26','Start with two sky gaps and build the forks around them.',pair(gaps,shape('M62 146L74 108L31 57L84 92L80 22L98 90L155 50L104 109L105 146Z')+dot(52,42,'#8eb095',32)+dot(88,36,'#668876',32)+dot(147,52,'#87a98b',37)+gaps));
const curl=rev=>r(18,25,169,111,f,k)+r(17,87,136,17,a)+shape(rev?'M187 136L98 129L131 79Z':'M76 136L145 79L176 136Z',v)+p('M97 136Q148 130 187 73L187 136Z',w,clear)+p('M97 136Q155 124 187 73Q149 66 129 81Q133 125 97 136Z',w)+arr(rev?193:34,11,rev?164:76,44,b);
add('dI27','Stop the coloured stripe where the plain reverse folds over it.',pair(curl(false),curl(true)));
const breast=shape('M94 41C117 14 147 18 160 47L186 56L158 66Q147 150 72 146L18 156L53 114Q43 78 94 41Z',m)+shape('M53 114Q116 147 158 66Q147 150 72 146L18 156Z',v)+shape('M101 41Q155 56 118 101L64 113Z',u)+dot(141,45);
add('dI28','Set the three tones. Curve two rows of feathers along the breast.',pair(breast,breast+row(2,j=>row(5,i=>g(65+i*12+6*j,101-i*i*1.07+15*j,p('M0 0Q5 15 13 0',clear,i<2?m:k,2),1,-7*i)))));
const legs=[[25,114],[55,42],[177,113],[22,79],[137,38],[125,147]];
const mech=legs.map(([x,y],i)=>p('M96 87L'+((96+x)/2)+' '+(y-22)+'L'+x+' '+y,clear,i<3?k:b,6)+dot(x,y,i<3?a:w,5)).join('')+e(98,81,47,23,l,k)+r(78,59,43,19,v,k)+dot(106,69,w,5);
add('dI29','Connect the three planted feet. Lift the other three over the cable.',pair(shape('M25 114L55 42L177 113Z','#fde1be')+mech,p('M9 145Q55 75 130 119Q161 133 199 116',clear,v,9)+mech));
add('dI30','Turn the face, then lift the cheeks and lower eyelids for a smile.',trip(i=>g(69,82,face(i>0,false,i===2),1.06)));
const march=rev=>g(rev?208:0,0,shape('M8 135H200V155H8Z',l)+e(82,138,47,12,v,clear)+e(164,123,34,9,m,clear)+g(93,91,catBody+p('M-25 3L-21 42M20 2L35 32L50 32',clear,v,7))+e(158,81,14,9,'#c89241',k,2),rev?-1:1,0,1);
add('dJ4','Place the seed and landing stone, then reverse the travel direction.',pair(march(false),march(true)));

})();