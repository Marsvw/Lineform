'use strict';
// Small, original construction plates for the two unassisted intermediate phases.
// Blue locates a measurement or hidden structure, red isolates the decision to check.
window.iExample=(()=>{
 const ink='#2a3130',blue='#739eb4',light='#c1d3da',red='#cb492c',paper='#fffefa',shade='#edebe3',dark='#acbcbf',rose='#fee4d4';
 const f=n=>Math.round(n*10)/10,pt=([x,y])=>f(x)+' '+f(y);
 const p=(d,fill='none',stroke=ink,w=2.3)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const g=(d,w=1.4)=>p(d,'none',blue,w),a=(d,w=2.7)=>p(d,'none',red,w);
 const l=(points,c=ink,w=2)=>p('M'+points.map(pt).join('L'),'none',c,w);
 const poly=(points,fill=paper,c=ink,w=2.3)=>p('M'+points.map(pt).join('L')+'Z',fill,c,w);
 const e=(x,y,w,h=w,fill=paper,c=ink,sw=2.1)=>'<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(w)+'" ry="'+f(h)+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+sw+'"/>';
 const o=(x,y,r=4,c=red)=>e(x,y,r,r,c,c,0);
 const t=(x,y,s,c=blue)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="DM,sans-serif" font-size="13" text-anchor="middle">'+s+'</text>';
 const group=(body,transform)=>'<g transform="'+transform+'">'+body+'</g>';
 const put=(x,y,body,z=1,ang=0)=>group(body,'translate('+x+','+y+') rotate('+ang+') scale('+z+')');
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const mix=(x,y,z)=>[x[0]+(y[0]-x[0])*z,x[1]+(y[1]-x[1])*z];
 const face=(x1,y1,x2,y2,fun)=>[fun(x1,y1),fun(x2,y1),fun(x2,y2),fun(x1,y2)];
 const cross=pts=>l([pts[0],pts[2]],blue,1.3)+l([pts[1],pts[3]],blue,1.3);
 const rect=(x,y,w,h,fill=paper,c=ink,weight=2.2)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill,c,weight);
 const pair=(k,first,second)=>k?second:first;
 function model(id,k){
  const b=k===2;
  let art='',checks='';
  const set=(svg,first,second)=>{art=svg;checks=pair(b,first,second)};
  switch(id){
  case 'I01':{
   const v=b?[300,52]:[54,52],bottom=b?[[32,196],[215,196]]:[[125,196],[329,196]],side=b?0:1;
   const marks=[1,.56,.34].map(z=>mix(v,bottom[side],z));
   set(poly([v,...bottom],b?paper:shade,blue,1.4)+many(7,i=>l(bottom.map(x=>mix(v,x,1/(1+i*.45))),light,1.3))+
    bottom.map(x=>l([mix(v,x,.2),x])).join('')+g('M10 52H350')+o(...v)+marks.map(([x,y])=>l([[x,y],[x,52]],ink,b?7:3)+o(x,52,4.5)).join(''),
    'Both boardwalk edges meet at one point on the left.|Three feet sit on one edge at different depths.|All marker tops touch the recovered horizon.',
    'The two pavement seams meet towards the right.|The farther bollards are shorter on the page.|One eye level touches all three tops.');break
  }
  case 'I31':case 'I07':case 'I08':{
   const up=id==='I07',hole=id==='I08',A=[165,up?173:103],L=[-190,up?213:-123],R=[575,up?213:-123],V=[179,up?10:207];
   const W=hole?.39:b?.30:.22,D=hole?.36:b?.29:.17,H=hole?.72:up?1.92:b?.64:1.6;
   function pr(x,y,z){
    const u=x*W,v=y*D,w=z*H;
    return [0,1].map(i=>(A[i]+L[i]*u+R[i]*v+V[i]*w)/(1+u+v+w))
   }
   const X=(x,z)=>pr(x,0,z),Y=(y,z)=>pr(0,y,z),roof=(x,y)=>pr(x,y,0);
   let svg=[[0,0],[1,0],[0,1]].map(([x,y])=>l([pr(x,y,0),V],blue,1.3)).join('')+o(...V);
   svg+=poly(face(0,0,1,1,X),shade)+poly(face(0,0,1,1,Y),dark);
   if(hole){
    const rim=(x,y)=>pr(x,y,b?-.08:0),r=b?.155:.105;
    if(b)svg+=poly([roof(0,0),rim(0,0),rim(1,0),roof(1,0)],shade)+poly([roof(0,0),rim(0,0),rim(0,1),roof(0,1)],dark);
    const q=face(r,r,1-r,1-r,rim);
    svg+=poly(face(0,0,1,1,rim))+poly(q,dark)+poly([q[1],q[2],mix(q[2],V,.23),q[0]],'#869698','none')+l([q[2],mix(q[2],V,.23)],ink,1.5)+l([q[1],q[0],q[3]],red,3)
   }else if(up){
    svg+=poly(face(.18,.48,.81,.76,Y),rose,red);
    if(b)svg+=poly(face(.18,.19,.81,.38,Y),paper)+poly([X(.5,.55),[68,81],[68,106],X(.5,.31)],shade)+l([X(.5,.60),[62,75]],ink,3);
    svg+=l([X(0,1),V],blue,1.5)
   }else{
    svg+=poly(face(0,0,1,1,roof))+(b?poly(face(.18,.22,.73,.68,roof),rose,red):cross(face(0,0,1,1,roof)))+l([X(0,0),X(0,1)],red,2.7)
   }
   if(hole)set(svg,'The opening sits inside the outer rim.|Matching inner and outer edges recede together.|An inner corner shows the depth below the rim.','A raised curb sits above the roof plane.|The lip has four corresponding inner edges.|A shaded wall drops into the opening.');
   else if(up)set(svg,'Three upright edges narrow towards one point above.|The hatch sits high on one wall.|Hatch edges follow the wall directions.','The hotel narrows overhead.|Both windows follow one wall plane.|The sign projects beyond the other wall.');
   else set(svg,'Four corners close the roof plane.|Three upright guides aim below the tower.|The lower wall span narrows.','The roof shows two broad receding directions.|All four hatch edges follow the roof.|Three wall edges aim at the same low point.');
   break
  }
  case 'I10':{
   const ring=(x,r,c,fill=paper)=>e(x,0,r*.48,r,fill,c,c===red?3:2);
   const svg=(b?p('M224 -17L260 -38L257 -13L269 0L257 13L260 38L224 17Z',shade):'')+p('M0 -59L220 -28A14 28 0 0 1 220 28L0 59Z',shade)+
    [168,100].map(x=>{const r=59-x*31/220;return a('M'+x+' '+(-r)+'a'+r*.48+' '+r+' 0 0 1 0 '+r*2,4)}).join('')+
    ring(0,59,ink)+(b?ring(0,37,ink,rose):ring(0,43,ink,dark))+g('M-42 0H256');
   set(put(62,140,svg,1,-16),'The round opening faces lower left.|Two bands turn like the end rim.|The projected gaps shrink towards the far end.','The near end is wider than the tail end.|Two wrapping seams divide the body into three shrinking spans.|The tail meets the same barrel axis.');break
  }
  case 'I32':{
   const svg=b?g('M180 10L80 198M180 10L280 198')+
    p('M134 59Q180 24 226 59L276 128Q180 171 84 128Z',shade)+e(180,128,96,23)+a('M126 70Q180 109 234 70M118 81Q180 120 242 81')+p('M114 134L83 192M246 134L277 192','none',ink,7):
    g('M74 11L147 192M286 11L213 192M180 14V207')+p('M88 52L128 150A52 24 0 0 0 232 150L272 52',shade)+e(180,52,92,37)+e(180,52,78,29,shade,blue,1.5)+a('M128 150A52 24 0 0 0 232 150');
   set(svg,'The full lid is visible from above.|The side edges narrow downwards.|Only the near arc continues across the bottom.','The underside ellipse is fully visible.|The band follows the near arc of the upper rim.|Both supports converge towards the same point overhead.');break
  }
  case 'I02':{
   const drawBox=()=>g('M12 31H349M10 31L182 98L350 31M10 31L182 194L350 31')+
    p('M55 48L182 98L242 74V136L182 194L55 74Z',shade)+p('M55 48L90 46L242 74L182 98Z',paper)+p('M182 98L242 74V136L182 194Z',dark)+
    g('M10 31L182 98L350 31M10 31L182 194L350 31')+a('M182 98V194')+(b?'':p('M74 65L108 79V92L74 75Z',ink));
   set(b?group(drawBox(),'translate(0,216) scale(1,-1)'):drawBox(),'The left face is wider.|Four edges close the top.|Both blue edge families meet the same horizon.','The cabinet is above eye level.|The underside joins both side faces.|The two bottom edge families each agree with the matching top edges.');break
  }
  case 'I03':{
   const at=(x,z)=>mix([348,104],[25,36+146*z],1/(1+x*1.9));
   const near=b?0:.5,far=b?.5:1,quarter=b?.25:.75;
   const seg=x=>l([at(x,0),at(x,1)],x===quarter?red:ink,3);
   set(poly(face(0,0,1,1,at),shade)+(b?poly(face(.02,.15,.235,1,at),dark):'')+
    cross(face(0,0,1,1,at))+cross(face(near,0,far,1,at))+seg(.5)+seg(quarter),
    'The full diagonals locate the half division.|The second cross sits inside the farther half.|The last two panes narrow in depth.',
    'The main cross locates the middle of the wall.|The nearer cross divides the first half again.|The doorway stays inside that nearest quarter.');break
  }
  case 'I04':case 'I11':{
   const people=id==='I11',n=people?(b?4:3):(b?4:5),h=people?(b?36:104):68;
   const v=[337,h],at=(i,y)=>mix(v,[35,y],1/(1+.52*i));
   let svg=l([[10,h],[350,h]],blue,1.3)+o(...v)+l([at(0,186),v],blue,1.5);
   if(!people)svg+=l([at(0,31),v],blue,1.5)+l([at(0,108.5),v],blue,1)+many(n-2,i=>l([at(i,31),at(i+2,186)],blue,1.3));
   for(let i=n-1;i>=0;i--){
    const top=at(i,people?36:31),foot=at(i,186);
    if(people)svg+=put(...top,e(0,13,11,13,shade)+p('M-12 139L-11 62L-18 40Q0 14 18 40L11 62L13 139M-11 74H11M0 78V146',shade,ink,4)+a('M-17 '+(h-36)+'h34'),1/(1+.52*i));
    else svg+=l([top,foot],ink,b?6:4)+(b?'':e(...top,8/(1+.52*i),6/(1+.52*i),rose))+o(...foot)
   }
   if(people)set(svg,'Three figures stand on one floor line.|Their heights decrease in depth.|The eye level crosses each waist.','Four figures share one runway.|A single horizon grazes all four crowns.|The feet rise in progressively smaller gaps.');
   else set(svg,'There are five stands on one receding edge.|Each new base follows a diagonal through the preceding midpoint.|The four gaps shrink progressively.','Four rack posts have a wide first gap.|Their tops and bases share a direction.|Diagonal checks locate the last two feet.');break
  }

  case 'I12':{
   const trees=many(6,i=>put(31+i*54,88+9*(i%2),p('M0 40V0M-15 0L0 -55L15 0Z',paper,light,1.3)));
   set((b?trees:many(9,i=>rect(4+i*39,57+i%3*13,35,65,shade,light,1)))+
    g('M14 148H350M28 199L144 148M321 199L240 148')+
    (b?p('M95 94L184 51L270 94Z',shade)+rect(111,94,146,60)+rect(166,100,41,54,ink,red,4)+p('M57 207V22H303V207','none','#717a74',5)+p('M57 22L10 7V206L57 182Z',shade,'#717a74',5):
     rect(130,94,130,62)+rect(112,80,163,16,shade)+rect(153,128,87,12,shade)+rect(161,61,54,28,ink,red,4)+p('M31 205Q63 90 19 10L60 10Q76 54 119 11L131 10Q74 72 91 205',shade,'#616a67',4)),
    'A foreground trunk frames the shelter.|The skyline is paler than the shelter.|The sign has the strongest local contrast.',
    'The doorway surrounds the pavilion.|Trees beyond the roof recede in pale lines.|The darkest contrast sits at the entrance.');break
  }
  case 'J1':{
   const box=(flip=false)=>p('M0 0L81 15L134 1V60L81 84L0 61Z',shade)+p('M81 15L134 1V60L81 84Z',dark)+p('M0 0L50 -10L134 1L81 15Z',paper)+
    (flip?'':g('M0 0L81 84M0 61L81 15')+a('M38 7V72')+p('M0 61L81 84','none',ink,4));
   set(g('M12 40H350M11 182L349 40M11 24L349 40')+many(b?3:4,i=>l([[349-338/(1+i*.57),40-16/(1+i*.57)],[349-338/(1+i*.57),40+142/(1+i*.57)]],ink,4))+
    put(294,88,group(box(true),'scale(-1,1)'),.82)+put(85,111,box())+(b?p('M135 114V101H161V119M232 84V75H252V84'):p('M93 119L157 183M157 132L93 166','none',blue,1)),
    'Four fence posts have three shrinking gaps.|Two crates turn in different directions.|A diagonal crossing centres the near seam above its dark contact.',
    'Three posts establish a shrinking interval.|The trunks turn differently with one edge interrupted.|A dark overlap and a centred seam make the near trunk clear.');break
  }
  case 'I06':{
   function pot(x,y,h,near){
    const r=b?46:59,u=b?r:42,w=near?3.7:1.6;
    return put(x,y,p('M-'+r+' 0L-'+u+' '+h+'a'+u+' 13 0 0 0 '+2*u+' 0L'+r+' 0',near?paper:shade,ink,w)+e(0,0,r,15,shade,ink,w)+e(0,0,r-7,10,paper,ink,1.2))
   }
   set(p('M12 175H346M12 186H346')+(b?pot(96,55,93,false)+pot(261,55,93,false)+pot(178,73,88,true):pot(211,43,100,false)+pot(120,96,64,true)),
    'Two pots rest on the shelf.|The shorter pot interrupts the taller pot.|The nearer outline is heavier than the far rim.',
    'All three tins have hollow rims.|The middle tin interrupts both neighbours.|The strongest outline belongs to the front tin.');break
  }
  case 'I05':{
   const z=b?.92:1;
   set((b?poly([[190,24],[315,42],[292,60],[165,39]],shade)+t(238,18,'Stage'):'')+
    put(177,147,rect(-125,-22,250,44,'none',blue,1.6),z,-14)+
    p('M57 98L263 139L314 109L111 73Z',shade,blue,1.5)+
    p('M57 98V137L263 181L314 148V109L263 139Z',shade)+p('M263 139V181L314 148V109Z',dark)+poly([[57,98],[111,73],[314,109],[263,139]])+
    g('M57 137L314 148M111 112L263 181M111 73V112L314 148')+o(187,143)+a('M282 75Q316 86 320 120L325 106M320 120L310 111'),
    'The old footprint remains visible.|Both footprints share a marked centre.|The clockwise position rises into a complete solid.',
    'The long bench has a marked floor pivot.|The new seat faces the stage.|Old and new outlines stay on the same ground.');break
  }
  case 'I09':case 'J2':{
   const down=b&&id==='I09',station=id==='J2',v=[216,down?30:90],q=[216,down?128:15],left=[39,down?166:191],right=[317,down?166:191],u=mix(left,q,.71),r=mix(right,q,.71);
   let svg=g('M12 '+v[1]+'H350M216 12V145')+[left,right].map(x=>l([x,v],blue,1.4)+l([x,q],red,1.4)).join('')+o(...v,4,blue)+o(...q);
   if(station){
    svg+=l([left,u],ink,3)+l([right,r],ink,3)+rect(69,39,12,132,shade)+
     (b?rect(44,48,89,118,shade)+rect(62,69,53,44,ink,red,4):rect(42,42,87,18,shade)+rect(59,84,44,21,ink,red,3))+
     e(245,98,9,11)+p('M245 110V144L229 172M245 144L256 169M232 129L245 117L260 131','none',ink,5)+
     p('M21 203V144M119 203V158M16 157L142 176','none',ink,6);
    set(svg,'The two straight lift cables aim uphill.|A skier and the tall tower sit beyond the near barrier.|The sign is the strongest contrast.',
     'Both rails rise towards one point.|A fence overlaps the tall booth and a passenger stands nearby.|A dark window directs attention to the booth.')
   }else{
    svg+=(b?'':rect(u[0],19,r[0]-u[0],u[1]-19,shade))+
     poly([left,u,r,right],shade)+l([[39,left[1]-35],mix([39,left[1]-35],q,.71)],ink,3)+
     many(4,i=>{const z=1-1/(1+i*.77);return l([mix(left,q,z),mix([39,left[1]-35],q,z)])})+
     l([left,u,q],red,1.8)+l([right,r,q],red,1.8)+l([left,v],blue,1.5)+l([right,v],blue,1.5);
    set(svg,'Two projected level edges aim at eye level.|The surface rises to the doorway.|Both slopes and the rail aim above the level point.',
    'The far ramp edge lies below the level projection.|The rail follows the ramp incline.|The slope point lies directly below the level point.')
   }break
  }
  case 'I25':{
   set(e(252,74,55,49,shade)+p('M219 50Q195 15 192 67L211 94L229 63M282 47Q322 7 313 82L292 82Z',dark)+e(267,92,34,23)+o(272,83,7,ink)+o(247,64,4,ink)+o(285,64,4,ink)+
    p('M230 110L188 133L149 69L198 53',shade)+e(167,105,28,36,shade)+p('M153 71L76 95L119 167L183 136',paper)+e(104,131,38,43,shade)+
    (b?p('M91 97L26 98L58 122L12 135L62 150L31 185L111 174Q150 129 91 97Z',rose):p('M118 109Q45 110 29 131Q9 164 36 164Q43 176 65 170Q105 190 138 146Q146 123 118 109Z',rose)+p('M36 164Q30 148 60 136M65 170Q52 149 86 138'))+
    g('M99 137L167 105L213 81')+o(99,137)+o(167,105)+o(213,81),
    'Three centres locate the two limb sections.|Each nearer joint hides part of the section behind.|The enlarged paw turns sideways.',
    'The broad claw covers part of the wrist.|The wrist hides the forearm and the elbow hides the upper limb.|Three centres show the reach towards you.');break
  }

  case 'I33':{
   const scissor=ang=>put(172,105,p('M-135 -1Q-113 -13 -73 -10L55 -5V6L-70 7Z',shade)+e(85,0,40,25,shade)+e(85,0,26,14),1,ang);
   set(b?rect(45,166,245,15,shade)+p('M63 166L175 48L188 56L87 166Z',shade)+
    p('M186 26L236 147L252 141L258 155L225 166L174 31Z',paper)+
    g('M174 11L239 181M174 11V166M99 154L170 73L210 154Z')+a('M174 84A39 39 0 0 0 199 78')+e(188,58,10,10,rose)+o(188,58,3):
    poly([[170,105],[52,60],[52,151]],rose,blue,1.3)+scissor(23)+scissor(-23)+o(172,105,6)+
    g('M41 24V44M41 34H172M172 24V44M172 34H287M287 24V44M172 44V105')+a('M99 87Q94 106 99 124'),
    'The pivot separates blade and handle lengths.|The open gap matches the blade angle.|Both finger holes sit inside the handle ends.',
    'A stable base meets the support.|The hinge sits at the measured tilt.|The empty triangle agrees with the reference.');break
  }
  case 'I34':{
   const torch=(x,y,c)=>put(x,y,p('M0 -16H137L181 -34H221V34H181L137 16H0Z',shade,c)+e(221,0,13,34,paper,c)+
     p('M20 -16V16M134 -16V16','none',c,1.5)+rect(98,-23,26,7,rose,red),1,-4);
   const jug=(spout=true)=>p('M43 -17Q89 -22 70 14Q59 30 39 22',shade)+p('M-53 -34L-40 36Q0 53 40 36L53 -34',paper)+e(0,-34,53,12,shade)+
    (spout?p('M-45 17Q-74 14 -101 -43L-86 -48Q-75 -21 -50 -18',rose,red):'');
   set(b?put(87,55,p('M-41 -10Q0 -58 36 -10L43 28H-47Z',shade)+e(-2,-17,26,8)+p('M-39 17L-87 -27L-68 -30L-43 -13',rose,red),.73)+
    put(208,51,jug(false),.63)+g('M147 63H126M136 53V73M260 51L288 80L278 76M288 80V68')+put(209,150,jug(),1.09)+o(261,136)+o(153,148):
    torch(63,65,blue)+torch(63,161,ink)+g('M63 92V192M197 78V187M285 90V197M174 44V144M313 112V182M307 112H319M307 182H319')+a('M160 132H187'),
    'The model and memory drawings can be compared.|The lens width and grip length are checked against the first view.|The switch returns to the same part of the grip.',
    'The source spout and cup remain identifiable.|The spout starts on the body below the rim.|The handle joins twice without blocking the opening.');break
  }
  case 'I17':{
   const top=b?'M55 155V72Q55 31 93 31H111Q132 31 156 48L286 117Q307 128 307 156H286Q286 143 276 137L146 67Q127 51 108 51H94Q76 51 76 72V155Z':
    'M53 155V113Q53 70 95 70H259Q301 70 301 113V155H279V113Q279 92 259 92H95Q75 92 75 113V155Z';
   set(rect(13,127,333,67,shade)+rect(31,143,66,28,paper)+rect(257,143,66,28,paper)+
    (b?rect(119,117,65,45,dark)+p('M129 143L158 93L174 107L161 143Z',rose):'')+
    put(8,-7,p(top,dark))+p(top,paper)+(b?a('M76 99V72Q76 51 94 51H108Q127 51 146 67L276 137'):a('M75 126V113Q75 92 95 92H259Q279 92 279 113V126'))+
    o(42,159,3,ink)+o(311,159,3,ink),
    'Both feet land on visible plates.|Each shoulder turns smoothly at both edges.|The strip stays equally thick across the handle.',
    'The high bend sits to one side.|The lower edge follows the raised bend and slope.|The two pads support the guard clear of the switch.');break
  }
  case 'I18':{
   let back=p('M216 0Q247 -23 302 -21L303 29Q252 22 216 0Z',shade)+
    many(6,i=>l([[240+i*10,-9-i*1.9],[235+i*10,8+i*3]],ink,1.5));
   const strap=p('M10 -20Q119 -63 216 0Q119 7 10 33Z',paper)+back+a('M10 -14Q121 -55 216 0Q252 22 303 29')+
    g('M10 6Q114 -25 216 0L310 4');
   set(b?put(14,108,strap,1,3):group(strap,'translate(177,8) rotate(90) scale(.64,1.35)'),
    'The hanging strip turns once below its midpoint.|The border crosses to the opposite edge.|Hatching appears only on the back.',
    'The centre follows a shallow arc.|The two borders exchange sides away from the centre.|Repeated dark lines identify the reverse face.');break
  }
  case 'I19':{
   const fan=poly([[80,54],[242,30],[288,62],[130,89]],shade)+poly([[80,54],[130,89],[130,198],[80,154]],dark)+
    poly([[130,89],[288,62],[288,167],[130,198]],paper)+
    put(205,130,group(e(-7,-6,52,48,shade)+e(0,0,52,48,rose)+e(0,0,44,41,dark)+
    e(-6,-4,36,34,paper)+g('M-30 -19L32 20')+(b?e(-6,-4,14,12,rose,red):a('M-6 -4L15 -24')+o(-6,-4,6)),'skewY(-10)'));
   set(b?fan:group(fan,'translate(360,0) scale(-1,1)'),
    'A thick outer panel frames the gauge.|The offset inner face leaves a crescent of wall.|The needle turns around the deeper centre.',
    'Two walls and the top define an elevated view.|A raised rim surrounds a visible inner wall.|The small reflector sits centrally on the recessed face.');break
  }
  case 'I14':{
   const profile='M41 155V96Q41 60 79 60H227L268 95V155Z';
   set(put(44,-26,p(profile,shade))+p('M41 97Q41 74 55 63L99 37Q109 34 123 34H271L312 69V129L268 155Z',shade)+
    p('M227 60L271 34L312 69L268 95Z',dark)+p('M268 95L312 69V129L268 155Z',shade)+p(profile,paper)+
    (b?p('M81 58V31Q81 19 96 19H142Q157 19 157 31V58','none',ink,7)+e(243,93,6,5,red)+e(227,93,6,5,ink)+rect(73,85,120,49,shade,blue,1.5):'')+
    a('M41 109V96Q41 60 79 60M227 60L268 95')+g('M79 60L123 34M227 60L271 34M268 95L312 69'),
    'The left edge turns through a curve.|The right shoulder breaks along one flat cut.|Both profiles repeat in one depth direction.',
    'The handle attaches beside a rounded shoulder.|The control edge has a flat bevel.|Depth edges carry both features to the far profile.');break
  }
  case 'I15':{
   const slice=(x,w,h,r,c=blue,fill='none')=>'<rect x="'+(x-w)+'" y="'+(110-h)+'" width="'+2*w+'" height="'+2*h+'" rx="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2.4"/>';
   set(b?p('M62 43Q187 44 241 53Q274 59 289 83V137Q274 161 241 167Q187 176 62 177Z',shade)+
    slice(62,31,67,5,ink,paper)+slice(62,20,56,4,ink)+slice(154,30,65,8)+slice(228,23,57,19,red)+e(289,110,14,27)+e(289,110,8,19,shade):
    p('M67 43L292 62V158L67 177Z',shade)+e(67,110,37,67)+e(67,110,25,54,dark)+slice(181,32,57,24,red)+slice(292,24,48,2,ink,paper)+slice(292,16,40,1,ink,shade),
    'The inlet has a continuous round contour.|The middle section develops flats while retaining rounded corners.|A distinct rectangular rim closes the outlet.',
    'The broad slot has four clear sides.|Two slices show that most of the length stays broad.|The last section tapers rapidly to a small round outlet.');break
  }

  case 'I20':{
   const sign=b?1:-1,x=180,d=(q,y)=>q+sign*(y-91)*.52;
   const top=(y=0)=>b?[[35,89+y],[220,48+y],[324,90+y],[114,146+y]]:[[29,62+y],[259,62+y],[324,121+y],[94,121+y]];
   const head=top(),bottom=top(29);
   const rod=(y,Y)=>poly([[d(x-10,y),y],[d(x+10,y),y],[d(x+10,Y),Y],[d(x-10,Y),Y]],shade);
   set(rod(105,202)+poly(bottom,dark)+poly([head[3],head[2],bottom[2],bottom[3]],shade)+
    poly([head[0],head[3],bottom[3],bottom[0]],dark)+poly(head,paper)+e(x,91,21,10,dark)+rod(17,92)+e(d(x,17),17,10,5)+
    (b?'':p('M224 25L285 17L256 38L291 50L208 56Z',rose))+
    e(d(x,120),120,21,10,'none',blue,1.5)+g('M'+d(x,9)+' 9L'+d(x,209)+' 209')+o(180,91)+o(d(x,120),120),
    'One tilted axis passes through both openings.|The lower centre shifts across the bracket thickness.|The bracket hides the middle of the pole.',
    'Two panel edges show the roof thickness.|The opening sits obliquely in the upper plane.|The exposed end continues the hidden axis beneath the eaves.');break
  }
  case 'I13':{
   const wrap=(x,c)=>l([[x+50,46],[x,84],[x,158]],c,3);
   const chest=p('M41 84L91 46H325L275 84Z',shade)+rect(41,84,234,74)+p('M275 84L325 46V120L275 158Z',dark)+p('M41 110H275L325 72')+
    wrap(158,blue)+wrap(99.5,red);
   const box=p('M36 121Q36 66 76 66H281Q310 68 310 116Q311 153 269 153H66Q36 153 36 121Z',shade)+
    p('M36 121Q36 91 58 91H278Q247 111 269 153M58 91L76 66','none',blue,1.4)+
    [173,242].map((x,i)=>put(x,0,p('M17 66Q-18 96 0 153','none',i?red:blue,4))).join('');
   set((b?group(chest,'translate(360,0) scale(-1,1)'):box)+
    (b?g('M85 178H319M202 170V184M260 170V184M319 170V184')+t(202,201,'½')+t(260,201,'¼',red):
    g('M36 178H310M36 170V184M173 170V184M242 170V184')+t(173,201,'½')+t(242,201,'¾',red)),
    'Both measurements begin at the same end.|One band falls halfway along the long side and one at three quarters.|Each band wraps around the curved shoulder.',
    'A short end and two long planes are visible.|A quarter compartment and a halfway split use the same starting end.|The breaks continue across the lid and front.');break
  }
  case 'I22':{
   const contour=b?'M117 172Q68 105 137 68Q191 46 208 22Q259 12 256 59Q210 86 229 141Q247 194 180 196Q139 196 117 172Z':
     'M82 123Q96 85 150 76Q220 55 222 28Q273 18 281 63Q228 85 218 143Q192 213 123 189Q67 176 82 123Z';
   const dots=b?[[208,61],[173,111],[166,158]]:[[221,64],[165,108],[135,152]];
   set(p(contour,shade)+
    (b?g('M230 20Q231 44 208 61Q170 88 173 111Q166 136 166 158L175 195M162 58Q210 41 228 86M101 102Q155 85 226 136M108 156Q169 136 227 184'):
     g('M247 29Q243 52 221 64Q184 88 165 108Q135 133 135 152Q135 176 154 194M184 63Q223 46 250 86M116 85Q173 99 217 141M78 139Q136 140 198 176'))+
    dots.map(([x,y],i)=>e(x,y,10+i*2,7+i,rose,red)+(b?e(x,y-3,6,4,paper):'')).join(''),
    'An uneven silhouette turns from belly to neck.|A lengthwise seam follows that bend.|Three bumps sit along the seam on wrapping bands.',
    'The top bends back from the main body.|Cross guides respond to the changing direction.|Three valves follow the same turning axis.');break
  }
  case 'I35':{
   const rotor=(x,y)=>put(x,y,e(0,0,46,28,shade)+e(0,0,36,21)+p('M-33 0H33M0 -19V19','none',ink,4)+o(0,0,6,ink));
   set(b?p('M57 88H302','none',ink,17)+rotor(57,84)+rotor(303,84)+p('M98 75Q102 36 180 32Q258 36 262 75L235 137L125 137Z',shade)+
    rect(160,137,40,29,dark)+e(180,154,15,15,ink,red,4)+o(175,149,4,paper):
    rect(26,41,177,111,shade)+p('M203 70H271L321 117V152H203Z',paper)+p('M221 82H265L294 115H221Z',dark)+
    [80,260].map(x=>e(x,153,24,24,ink)+e(x,153,10,10,shade)).join('')+a('M26 32V21H203V32'),
    'The largest shape is the cargo body.|The cab fits below the cargo roof.|Small wheels share a ground line.',
    'The centre is larger than either housing.|Two rotor housings are clearly medium shapes.|One small camera has the strongest accent.');break
  }
  case 'I36':{
   const dial=put(b?116:180,b?95:110,e(0,0,61,61,shade)+e(0,0,46,46)+
    many(13,i=>put(0,0,p('M0 -47V-'+(i%3?54:59),'none',i===6?red:ink,i%3?1.4:3),1,-8+i*5))+
    a('M0 0L16 -41')+o(0,0,8,ink)+t(-7,-66,'1',ink)+t(23,-64,'2',red)+t(53,-45,'3',ink),b?.71:1);
   set((b?p('M36 149L57 65Q72 34 109 34H251Q288 34 303 65L324 149Q329 205 278 179L231 141H129L82 179Q31 205 36 149Z',shade)+e(247,92,25,25,paper,blue):
    rect(30,24,300,168,shade)+o(52,45,4,ink)+o(307,45,4,ink)+o(52,171,4,ink)+o(307,171,4,ink))+dial,
    'The panel reads before the dial.|The middle ring remains distinct.|Numbers and fine ticks cluster around a single setting.',
    'Both broad grips keep simple outlines.|One medium control is easy to find.|The tiny marks are grouped around that control.');break
  }
  case 'I16':{
   const handle=p('M24 108Q23 66 61 60Q101 48 149 60Q193 76 219 85L262 85L304 70L304 146L262 131L219 131Q193 140 149 156Q101 168 61 156Q23 150 24 108Z',shade)+
    e(305,108,18,38)+e(62,108,22,48,'none',blue,1.5)+e(150,108,20,48,'none',blue,1.5)+e(218,108,11,23,'none',blue,1.5)+
    e(248,108,13,31,rose,red)+e(257,108,13,31,shade)+g('M12 108H344');
   set(b?handle:
    p('M114 177L129 149Q167 127 158 86L201 86Q193 127 231 149L246 177Q180 215 114 177Z',shade)+
    e(180,53,34,34,paper)+e(180,88,39,10,rose,red)+a('M141 88V96Q180 119 219 96V88')+e(180,151,51,14,'none',blue,1.4)+
    g('M180 7V202M146 53H214M141 88H219M129 149H231M114 177H246')+
    [[34,53],[39,88],[51,149],[66,177]].map(([d,y])=>o(180-d,y,3)+o(180+d,y,3)).join(''),
    'Four measured spans are visible.|Each pair sits equally far from the upright axis.|A narrow elliptical collar wraps the neck.',
    'The horizontal axis runs through all section centres.|A broad grip narrows before the flared end.|The raised ring has two connected edges.');break
  }
  case 'I37':{
   const fan=(x,y,tilt)=>put(x,y,e(0,174-y,53,12,shade)+rect(-6,0,12,174-y,shade)+
    put(0,0,e(0,0,45,55)+e(0,0,35,46,shade,blue,1.4)+many(5,i=>put(0,0,p('M0 0Q17 -5 9 -29Q-8 -46 0 0Z',paper),1,i*72)),1,tilt)+o(0,0,7));
   const chair=(x,h)=>put(x,0,p('M-31 '+(118-h)+'L-16 112L24 180M-32 180L17 102H-16','none',ink,5)+
    p('M-42 '+(116-h)+'h21l7 37h-20Z',shade)+rect(-18,99,52,13)+o(-16,112,6));
   set(b?chair(78,66)+chair(187,95)+put(284,112,p('M-10 -93L-2 0L-11 69M8 68L-2 0L5 -57','none',ink,5)+rect(-20,-95,21,39,shade)+o(-2,0,6))+
    g('M39 112H312M36 181H315'):fan(94,109,0)+fan(250,65,-32)+g('M25 175H326M190 65H307M311 116V163M305 116H317M305 163H317'),
    'Two fan heads keep the same pivot.|The second support is taller.|The tilted head has space above the base.',
    'The new back extends past the original height.|The hinge stays at seat level.|The folded view shows where the longer back fits.');break
  }
  case 'J3':{
   const grille=e(7,-8,55,43,dark)+e(0,0,55,43,paper)+e(0,0,46,35,dark)+e(4,-4,39,29,shade)+
    (b?many(6,i=>put(4,-4,p('M-25 0H25','none',ink,1.5),1,i*30))+o(4,-4,6):e(4,-4,29,22,rose,red));
   set(p('M35 165L56 136H139L172 161V181L146 196H54L35 185Z',shade)+p('M35 165L55 177H144L172 161M55 177V196M144 177V196')+
    p('M105 147Q76 65 138 39Q171 22 217 62','none',ink,17)+p('M105 147Q76 65 138 39Q171 22 217 62','none',shade,11)+
    e(104,147,25,18,dark)+o(104,147,7)+put(253,88,grille,1,b?-15:32)+o(210,62,7),
    'The bevelled foot carries a round swivel.|A curved arm connects the swivel and the head joint.|The tilted head has an inset lens behind a rim.',
    'Both the bevelled base top and swivel are visible.|The support bends into a clear pivot.|The smaller grille sits behind the tilted lip.');break
  }

  case 'I21':{
   const body=b?p('M37 66Q65 41 105 45L173 13L185 76Q191 125 221 131Q245 142 296 104L342 53L321 109L345 143L298 126Q243 190 162 152L131 199L83 125Q66 102 37 100Z',shade)+
    e(61,78,25,20)+e(121,95,52,51,'none',blue,1.6)+e(205,142,28,21,'none',blue,1.6)+o(49,74,4,ink)+a('M26 89C104 4 139 141 206 143Q258 157 308 110'):
    p('M43 33Q50 62 84 80Q138 130 203 112Q229 108 248 74L260 43Q281 16 302 30L325 53Q337 78 308 82Q277 81 261 129Q235 190 158 183Q90 182 63 115Q38 77 43 33Z',shade)+
    p('M206 145Q234 183 261 150L228 126M116 121Q96 90 68 101L95 138',shade)+e(282,55,29,26,'none',blue,1.6)+
    e(211,138,54,37,'none',blue,1.6)+e(122,139,34,33,'none',blue,1.6)+o(296,49,4,ink)+o(321,57,5,ink)+
    a('M289 39Q263 55 245 109Q226 177 125 145Q65 119 43 33');
   set(body,'The small head and larger ribcage have separate centres.|The pelvis follows the low point of the dive.|The head, back and tapering tail share one continuous sweep.',
    'A small head leads a heavy chest.|The spine reverses curvature smoothly.|A long tail divides into two distinct tips.');break
  }
  case 'I38':{
   set(b?p('M19 39Q121 15 176 86L194 52L214 32L225 38L243 37L229 46L208 76L240 71L293 101L337 167L278 125L217 116L193 130L151 185L153 149L124 159L162 107Q119 54 19 39Z',ink)+
    a('M21 30Q118 10 175 76M242 62L300 96L342 156'):
    p('M18 112Q111 24 263 94L331 46L309 101L336 148L260 116L215 131L160 152Q76 163 18 112Z',ink)+
     o(60,105,5,paper)+a('M14 102Q109 14 262 85M159 162L219 141L259 126'),
    'The fish faces left.|One long curve gives the back direction.|The belly turns more abruptly before the tail.',
    'The two wings have different apparent lengths.|One wing sweeps smoothly into its tip.|The shorter wing changes direction sharply.');break
  }
  case 'I23':{
   const bend=b?p('M40 44L99 24L174 117Q183 130 193 117L280 35L323 87L228 178Q185 217 142 178Z',shade)+
    g('M84 96Q119 89 140 75M117 141Q139 130 161 102M144 181Q172 154 173 117M215 188Q198 153 196 115M268 140Q241 114 225 88M300 109Q265 87 259 55')+
    a('M166 107L153 141M193 117L210 144')+p('M116 141L142 178Q185 217 228 178L268 140','none',ink,3.7):
    p('M16 181L343 147M16 191L343 157','none',ink,4)+
    p('M39 178C45 82 92 31 157 33Q225 32 254 99Q267 118 303 113C351 109 341 155 306 154Q226 169 202 124Q172 68 133 104Q108 120 103 171Z',shade)+
    g('M46 127Q86 120 110 141M62 89Q106 82 120 117M98 50Q137 57 138 101M151 34Q169 71 156 95M204 43Q204 86 178 98M242 77Q231 111 199 120M268 110Q257 123 247 157')+
    a('M137 101L121 81M157 95L155 72')+o(310,126,5,ink);
   set(bend,'The body rests across the twig.|Bands crowd on the inside and spread on the outside.|Two short creases stop before the outer sweep.',
    'Two thick sections meet at the elbow.|Short creases pinch together inside the bend.|The outer edge stays smooth as the seams spread apart.');break
  }
  case 'I24':{
   const newShape=b?'M44 150Q16 107 80 100Q101 111 170 104Q241 43 288 102Q346 162 269 171H85Q63 166 44 150Z':
    'M32 149Q22 88 102 95Q183 121 258 95Q338 90 328 150Q312 171 240 171H121Q73 171 32 149Z';
   set((b?g('M17 175H344'):rect(12,169,336,17,shade))+e(b?145:180,170,114,12,ink,ink)+p(newShape,shade)+
    g('M70 166C54 111 88 42 174 47Q303 42 286 165')+
    (b?p('M57 89L77 40L141 29L188 78L160 107L77 108Z',dark)+a('M77 108L63 122M159 106L182 125M171 101L195 103'):
    p('M103 42H225V106H103Z',paper)+p('M225 42L260 24V88L225 106Z',dark)+p('M103 42L138 24H260L225 42Z',shade)+a('M104 107L77 128M222 106L241 131M226 103L257 110'))+
    p('M95 171H253','none',ink,5),
    'A blue outline records the cushion before loading.|The box sinks into the top and spreads the sides.|A flattened underside touches the bench.',
    'The stone sits off centre inside the former outline.|Unequal bulges and short folds respond to its weight.|A narrow dark shadow touches the ground.');break
  }
  case 'I39':{
   const trunk=b?'M21 147Q87 44 176 74Q255 111 305 34L297 63L343 42L323 75L342 70Q268 174 158 145Q105 117 47 189Z':
    'M20 138Q63 71 145 77L147 36L187 31L194 83Q244 102 316 47L339 108Q264 163 135 142Q81 140 47 185Z';
   set(p(trunk,shade)+
    (b?e(166,110,23,16,paper)+e(166,110,13,8,rose,red):
     e(167,35,20,9,paper)+p('M147 39Q158 96 128 106M187 31Q182 93 215 111'))+
    many(4,i=>put(0,i*9,p('M35 143Q69 83 119 88Q133 89 146 79M188 85Q247 118 305 67','none',ink,i===2?2:1.1)))+
    a('M56 153Q111 103 143 128Q171 148 207 131Q269 136 316 92')+
    (b?p('M88 101Q132 76 187 98Q231 113 272 93M120 109Q139 143 180 135'):p('M158 38Q171 99 137 113M177 40Q166 97 201 117')),
    'Grain follows the main curve of the branch.|Bark lines divide at the cut twig.|They return to the long direction beyond the junction.',
    'Several grain lines share a twisting direction.|The lines bend around the knot.|Narrow strokes lead into a broken tip.');break
  }
  case 'I40':{
   const cracks=p('M28 121L89 110L114 64L151 94L125 143L89 110M125 143L162 172L190 134L151 94M115 64L86 37','none',ink,4.5)+
    p('M29 120L23 97M70 112L62 142L83 158L98 197M84 157L51 174M151 94L198 66L195 32M198 66L240 77L265 62M190 134L219 147L256 132L280 149M161 173L188 193','none',ink,2)+
    p('M240 77L254 101L293 110L314 91M255 132L254 101M265 62L297 53L319 68M280 149L302 153L322 174','none',blue,1.1);
   const stone=p('M34 121L76 56L191 27L295 61L331 134L260 183L105 171Z',shade)+
    p('M34 121L76 56L132 98L236 133L260 183L105 171Z',dark,blue,1.5)+
    many(18,i=>{const z=i%6,r=Math.floor(i/6);return put(83+z*22+r*12,96+r*18+z*4,p('M-7 1L-4 -6L7 -4L9 1L1 5Z',ink),1.06-z*.13,i*31)})+
    g('M224 88L232 85M249 103L255 101M216 116L220 114');
   set(b?stone:cracks,'One concentrated group carries the thickest cracks.|Branches thin as they split.|An open area lets the marks fade.',
    'A broad light plane meets a darker turn.|Small dark pockets cluster by the turn.|The brighter plane carries fewer, lighter marks.');break
  }
  case 'I41':{
   const frog='M39 153Q28 111 79 89Q124 51 218 68Q241 36 257 73Q323 75 324 106L285 126L256 127L240 150L280 171L313 168L293 177L325 185L284 187L215 160L221 124L201 151L143 150L125 132L172 180L112 182L70 169L24 178L43 165L17 162Z';
   const squirrel='M70 183C-11 114 34 13 109 16C176 21 166 101 122 98C89 95 96 55 119 67C82 28 49 100 103 128Q126 150 170 148Q151 111 203 80L207 30L234 58Q260 49 284 82L258 100L232 101L222 129L262 125L278 111L284 121L265 140L212 147Q233 167 267 178L272 193H134Q95 195 70 183Z';
   set(p(b?squirrel:frog,ink)+(b?o(258,76,4,paper)+e(281,111,15,19,ink)+a('M250 114H240L236 123',2):o(242,72,4,paper)+a('M178 165H205L209 154',2)),
    'The shape reads as a squat frog at a glance.|The back leg folds beneath the body.|A clean gap separates both legs.',
    'The ear, nose and tail read clearly in silhouette.|The nut and paws project beyond the chest.|White space remains inside the tail curl.');break
  }
  case 'I27':{
   set(b?p('M24 144Q147 -5 313 48Q237 88 296 157Q164 209 24 144Z',shade)+
    many(5,i=>p('M29 144Q152 '+(20+27*i)+' 288 '+(53+21*i),'none',blue,1.55))+
    p('M310 48Q218 88 296 157Q270 170 246 153Q167 88 310 48Z',rose)+a('M311 48Q172 94 273 166'):
    p('M28 160Q102 -7 285 49Q339 56 299 136Q167 198 28 160Z',shade)+
    many(5,i=>p('M29 160Q163 '+(7+35*i)+' 299 '+(63+16*i),'none',blue,1.3))+
    p('M299 136Q339 74 285 49Q220 20 168 91Q222 141 299 136Z',paper)+
    many(4,i=>p('M174 91Q'+(247+i*11)+' '+(42+i*16)+' 299 132','none',blue,1.2))+p('M168 91Q222 141 299 136','none',ink,4.7),
    'The petal sweeps from a narrow base.|Fine surface lines change direction at the curl.|The near lip interrupts the far lines with a heavier edge.',
    'The supporting rays fan out from one root.|Parts of the rays disappear under the bend.|A narrow reverse face separates the folded edges.');break
  }
  case 'I26':{
   const stem=b?'M133 192Q148 132 109 108Q64 74 84 27Q99 91 154 95Q171 53 178 17Q199 36 197 103Q239 100 286 37Q277 117 218 131Q192 145 201 192Z':
    'M134 196Q158 136 96 112Q50 90 73 33Q94 19 107 40Q115 94 169 91Q218 89 233 61Q287 21 288 87Q280 138 227 137Q192 139 210 196Z';
   set(p(stem,shade)+p('M169 91Q169 133 210 142M136 124Q145 114 165 112','none',blue,1.7)+
    (b?p('M157 86Q161 129 207 138M189 116Q214 102 234 94')+g('M157 84Q177 99 197 81M165 59Q178 68 194 57M106 87Q99 92 97 98M255 75Q268 81 267 88'):
      e(249,89,39,38,rose)+e(90,37,18,10,shade)+g('M88 99Q100 78 125 80M208 80Q173 116 225 137'))+
    g('M140 151Q175 170 203 151M136 179Q167 199 206 178')+a('M165 94Q166 120 184 132'),
    'The rear branch narrows away from the viewer.|A wider near section overlaps the stem.|Both arms flow into one continuous stem.',
    'Three tips taper independently.|One branch interrupts another at the junction.|The cross contours turn from the stem into the offshoots.');break
  }
  case 'I28':{
   let svg=p(b?'M180 14Q300 108 241 182Q180 226 119 182Q60 108 180 14Z':'M180 17Q297 43 266 143Q249 184 194 191L194 206H166V191Q111 184 94 143Q63 43 180 17Z',shade);
   const rows=b?[[47,2,33],[75,3,48],[105,4,65],[137,5,68],[166,4,54]]:[[47,3,46],[87,5,79],[130,4,67]];
   rows.forEach(([y,count,w],j)=>{
    for(let i=0;i<count;i++){
     const u=(i+.5)*2/count-1,z=w/count;
     const x=180+w*u,h=y-14*u*u,c=j>=rows.length-2&&i===(b?count-1:1);
     svg+=put(x,h,p('M-17 13Q-17 -3 0 -21Q17 -3 17 13Q0 30 -17 13Z',c?rose:paper,c?red:ink,c?2.8:1.6)+
      (c?g('M0 -11V13M-6 0L0 8L6 0'):''),z/16,28*u)
    }
   });
   set(svg,'Three rows wrap around the central mass.|The nearer bracts overlap the lower edges of the farther row.|A small foreground group has stronger edges.',
    'The egg tapers from a broad base to a narrow tip.|Staggered rows shrink as they turn upward.|Extra marks gather along one edge.');break
  }
  case 'I29':{
   const legs=near=>many(3,i=>{
    const root=122+i*25,y=near?182:151,x=(b?48:32)+i*97+(near?-7:44);
    return l([[root,near?119:86],[x+12,near?91:41],[x,y-20],[x-14,y]],near?ink:blue,near?5:3)+
      (b&&i===0?put(x,y,p('M-8 -21L8 -12L6 3L-34 6L-27 -11Z',shade)):'')+o(root,near?119:86,3)
   });
   set(e(245,92,b?73:86,b?52:34,shade)+p('M190 75Q207 79 202 119M227 59Q249 94 228 123M270 59Q294 81 275 124','none',blue,2)+
    e(148,103,50,40,paper)+e(85,107,34,31,shade)+o(72,99,6,ink)+p('M70 84Q52 39 21 62M80 78Q81 39 46 37')+
    (b?a('M178 88Q242 64 317 88'):g('M108 107Q145 143 194 107'))+
    legs(false)+legs(true)+g('M123 87L122 119M147 86V119M172 86V119')+many(3,i=>o(122+25*i,86,3,blue)),
    'Three pairs start on the middle body mass.|The nearer joints overlap the underside.|Curved plate breaks divide the longer abdomen.',
    'All six legs begin on the thorax.|Two broad digging feet distinguish the front pair.|A curved seam turns across the divided rear shell.');break
  }
  case 'I30':{
   const design=turn=>put(turn?266:92,104,
    p('M0 31Q15 94 -23 86Q-33 80 -24 73','none',ink,4)+
    (b?p(turn?'M9 -18Q32 -62 69 -50L37 8Z':'M8 -18Q62 -78 66 -38L41 8Z',shade):
     p(turn?'M-10 18Q-47 -40 -9 -87Q47 -31 26 10Z':'M-13 12Q-62 -28 -25 -85Q13 -58 15 12Z',shade))+
    e(0,0,b?(turn?46:69):43,b?43:40,paper)+
    p(turn?'M-9 9Q-86 -45 -57 1Q-42 38 -9 9Z':'M16 11Q53 -43 63 -4Q76 23 16 11Z',rose)+
    (b?o(turn?-27:-48,-8,4,ink)+o(turn?16:-39,-8,3,ink):'')+
    g(turn?'M-28 -33Q-8 -9 -14 38':'M0 -43V37')+o(turn?-9:16,10)+o(0,37));
   set(g('M13 61H344M13 143H344')+design(false)+design(true),
    'One petal stays longer than its partner.|The smaller petal shifts around the bud in the second view.|A single root begins at the same lower landmark.',
    'The profile and turned body share one height.|The near and far fins retain their different lengths.|The lower feeler remains under the body.');break
  }
  case 'J4':{
   const ground=b?p('M13 192H345M131 188V151Q143 112 196 134L254 153V189Z',shade)+e(154,163,23,27,dark)+e(154,163,13,17,shade):
    p('M10 201L349 115','none',ink,2.6);
   const legs=near=>many(3,i=>{
    const x=77+i*68,y=b?(i===1?122:192):184-i*17,dx=near?0:24;
    return l([[x,109],[x-10+dx,123],[x+dx,y-6],[x+dx+18,y-6]],near?ink:blue,near?6:4)
   });
   set(ground+legs(false)+e(153,93,106,48,shade)+
    many(4,i=>put(69+i*43,59-6*Math.sin(i),p('M-21 49Q-31 10 18 -8Q44 13 36 41Q7 57 -21 49Z',i%2?shade:paper)))+
    legs(true)+e(255,83,44,34,shade)+
    (b?p('M266 57C279 -13 355 21 323 57C305 71 293 48 310 43','none',ink,4):p('M283 72Q306 75 316 96Q324 119 341 101L343 111Q322 134 304 103Q294 87 284 94Z',shade))+
    e(266,74,12,12,ink,red,4)+o(262,70,4,paper),
    'Overlapping plates follow the rising body.|Paired bent legs carry the weight on the slope.|A flexible snout leads from a strongly accented near eye.',
    'The raised support clears the log.|The overlapping shell follows the body turn.|A curling sensor leads back to the dark eye.');break
  }
  case 'J5':{
   const creature=mini=>e(18,87,34,24,mini?ink:shade)+
    p('M24 92Q41 -26 166 31Q205 57 189 103Q118 126 24 92Z',mini?ink:shade)+
    (b?p('M48 93L9 129L-13 119M86 101L40 159L19 154M152 104L120 166L88 168','none',ink,10)+
     rect(94,4,74,52,mini?ink:rose)+p('M116 5V56M140 5V56'):
     p('M182 82L228 52L215 97L233 136L182 101Z',mini?ink:shade)+
     p('M52 92Q46 143 16 145Q93 174 101 105Z',mini?ink:rose)+p('M122 109Q134 166 166 149L155 106Z',mini?ink:shade))+
    (mini?'':o(5,81,5,ink)+a('M26 91Q112 127 189 103')+many(12,i=>o(141+i%4*10,69+Math.floor(i/4)*10+(i%2)*4,3-i%4*.42,ink)));
   set(put(16,16,creature(true),.30)+put(16,122,group(creature(true),'scale(.83,1.26)'),.31)+
    g('M95 21V195')+(b?p('M105 125L121 140L148 151L151 170L188 181L195 182L212 177L245 173L345 202V214H105Z',shade,blue,2):'')+put(125,26,creature(false),.92,b?-5:0),
    'Two small silhouettes test different proportions.|One is enlarged with fins that turn under the shell rim.|A small texture patch leaves the rest quiet.',
    'Two silhouettes explore different proportions.|Bent legs end in gripping feet along the rock.|The load overlaps the back and rough skin appears in a small patch.');break
  }
  default:return null
  }
  return {art:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 216" width="100%" role="img" aria-label="Example construction. '+checks.split('|').join(' ')+'" stroke-linecap="round" stroke-linejoin="round"><rect width="360" height="216" fill="#fffefa"/>'+art+'</svg>',checks:checks.split('|')}
 }
 return model
})();

