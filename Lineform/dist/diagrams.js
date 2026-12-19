// Original three-frame teaching plates. All coordinates are in a 640 x 340 view.
// Each call is independent so a page can show multiple plates side by side.
(() => {
  'use strict';
  const ink='#222722', accent='#eb5937', ghost='#879892', note='#515e57';
  const white='#fffcf4', cream='#f2ead7', sand='#dedac9', slate='#b7c0b4';
  const pink='#fbc3ab', coral='#f58761', none='none';
  const r=x=>Math.round(x*100)/100, pt=p=>p.map(r).join(',');
  const move=([x,y],dx,dy)=>[x+dx,y+dy];
  const mix=([x,y],[u,v],t)=>[x+t*(u-x),y+t*(v-y)];
  const at=(p,q,x)=>mix(p,q,(x-p[0])/(q[0]-p[0]));
  function cross(a,b,c,d){
    const [u,v]=[b[0]-a[0],b[1]-a[1]], [x,y]=[d[0]-c[0],d[1]-c[1]];
    return mix(a,b,((c[0]-a[0])*y-(c[1]-a[1])*x)/(u*y-v*x));
  }
  window.lessonDiagram = (id,step=3) => {
    const n=Math.min(3,Math.max(1,Math.round(+step||3))), b=n>=2, c=n===3;
    let svg='';
    const sty=(f,s,w,d)=>`fill="${f}" stroke="${s}" stroke-width="${w}"${d?' stroke-dasharray="'+d+'"':''}`;
    function path(d,f=none,s=ink,w=3,dash=''){
      svg+=`<path d="${d}" ${sty(f,s,w,dash)}/>`;
    }
    const line=(p,q,s=ink,w=3,dash='')=>path('M'+pt(p)+'L'+pt(q),none,s,w,dash);
    const guide=(p,q)=>line(p,q,ghost,1.9,'7 7');
    const draw=(d,s=ink,w=3)=>path(d,none,s,w);
    const trace=d=>path(d,none,ghost,2,'7 7');
    const poly=(pts,f=white,s=ink,w=3,d='')=>path('M'+pts.map(pt).join('L')+'Z',f,s,w,d);
    const rect=(x,y,w,h,f=none,s=ink,t=3,d='')=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],f,s,t,d);
    function oval(x,y,rx,ry,f=none,s=ink,w=3,dash=''){
      svg+=`<ellipse cx="${r(x)}" cy="${r(y)}" rx="${r(rx)}" ry="${r(ry)}" ${sty(f,s,w,dash)}/>`;
    }
    const dot=(x,y,rad=5,color=accent)=>oval(x,y,rad,rad,color,white,1.6);
    function label(x,y,t,a='middle',col=note){
      svg+=`<text x="${x}" y="${y}" fill="${col}" font-family="Arial, sans-serif" font-size="19.5" font-weight="600" text-anchor="${a}">${t}</text>`;
    }
    function group(tr,f){svg+='<g transform="'+tr+'">';f();svg+='</g>'}
    const rotate=(x,y,deg,f)=>group('rotate('+deg+' '+x+' '+y+')',f);
    const frame=(x,y,k,f)=>group('translate('+x+' '+y+') scale('+k+')',f);
    function arrow(p,q,col=accent){
      line(p,q,col,2.7);
      const theta=Math.atan2(q[1]-p[1],q[0]-p[0]);
      for(const a of [-.47,.47]) line(q,move(q,-11*Math.cos(theta+a),-11*Math.sin(theta+a)),col,2.7);
    }
    function horizon(y,...xs){
      line([26,y],[614,y],ghost,1.7);
      xs.forEach(x=>dot(x,y,6));
    }
    // Parallelepiped specified by the upper left corner of its front face.
    function block(x,y,w,h,u=45,v=-25,fill=cream,side=sand,top=white){
      poly([[x,y],[x+u,y+v],[x+w+u,y+v],[x+w,y]],top);
      poly([[x+w,y],[x+w+u,y+v],[x+w+u,y+h+v],[x+w,y+h]],side);
      rect(x,y,w,h,fill);
    }
    // Turned box. Project the back corner by intersecting the two far edges.
    function cornerBox(x,y,h,l,rr,L,R,front=cream,end=sand,top=white){
      const a=[x,y],p=at(a,L,l),q=at(a,R,rr),f=cross(p,R,q,L);
      const a2=[x,y+h],p2=at(a2,L,l),q2=at(a2,R,rr);
      poly([a,p,p2,a2],front);poly([a,q,q2,a2],end);poly([a,p,f,q],top);
    }
    function tube(x,y,rx,ry,h,f=cream,cap=white,bottom=ry){
      path(`M${x-rx} ${y}v${h}a${rx} ${bottom} 0 0 0 ${rx*2} 0v-${h}Z`,f);
      oval(x,y,rx,ry,cap);
    }
    function axle(x,y,rx,ry,l,f=cream,cap=white) {
      path(`M${x} ${y-ry}h${l}a${rx} ${ry} 0 0 1 0 ${ry*2}h-${l}Z`,f);
      oval(x,y,rx,ry,cap);
    }
    function extrude(points,u=66,v=-33,front=cream){
      const back=points.map(q=>move(q,u,v));
      for(let i=0;i<points.length;i++){
        const j=(i+1)%points.length;
        const dx=points[j][0]-points[i][0],dy=points[j][1]-points[i][1];
        if(dx*v<dy*u)poly([points[i],back[i],back[j],points[j]],dy>0?sand:white);
      }
      poly(points,front);
    }
    function lathe(list,color=cream){
      const body=list.map(([y,rx,lift=0])=>[320+(+rx),+y,lift]);
      const p=(x,y)=>r(x)+' '+r(y);
      let d='M'+p(...body[0]);
      for(let i=1;i<body.length;i++){
        const [x,y,lift]=body[i], [u,v]=body[i-1],m=(y-v)*lift;
        d+='C'+p(u,v+m)+' '+p(x,y-m)+' '+p(x,y);
      }
      const [x,y]=body[body.length-1];
      d+='A'+p(x-320,(x-320)*.27)+' 0 0 1 '+p(640-x,y);
      for(let i=body.length-1;i>0;i--){
        const [x,y,lift]=body[i], [u,v]=body[i-1],m=(y-v)*lift;
        d+='C'+p(640-x,y-m)+' '+p(640-u,v+m)+' '+p(640-u,v);
      }
      path(d+'Z',color);
      oval(320,body[0][1],body[0][0]-320,(body[0][0]-320)*.23,white);
    }
    switch(id){
      case 'B01': {
        label(102,33,'Start');label(400,33,'Finish');
        for(let i=0;i<5;i++){
          const [x,y,X,Y]=pairs[0][i],p=[x*.4,y*.34],q=[X*.4,Y*.34];
          label(p[0]-24,p[1]+6,String(i+1));
          if(!c)guide(p,q);
          if(b&&!c)arrow(move(p,17,0),mix(p,q,.8));
          if(c)line(p,q,ink,3.4);
          dot(...p,6.5);dot(...q,6.5);
        }
        break;
      }
      case 'B02': {
        const pts=[[130,104],[475,34],[514,234],[169,304]];
        if(c)poly(pts,cream);
        if(b&&!c){
          for(let i=1;i<4;i++)line(pts[i-1],pts[i]);
          guide(pts[3],pts[0]);arrow([161,282],[148,216]);
        }
        if(c)rotate(130,104,-11.46,()=>{
          rect(401,126,50,57,white,accent,2.5);oval(426,154,15,15,pink,accent,2);
          draw('M306 143V264M335 218h110m-110 22h110m-110 22h83',ghost,2);
        });
        pts.forEach(p=>dot(...p,6));break;
      }
      case 'B03': {
        horizon(83,365);label(365,53,'Vanishing point');label(39,66,'Eye level','start');
        for(const x of [46,225,402,582]){
          if(c) guide([365,83],[x,304]);
          if(c) line(mix([365,83],[x,304],.24),[x,304]);
          if(b)dot(x,304,4.5);
        }
        if(c)draw('M46 304H582M167 220H507M227 179H459',ghost,1.9);
        break;
      }
      case 'B04': {
        horizon(49,354);label(354,31,'Eye level');
        const a=[96,291],q=[489,291],v=[354,49];
        guide(a,v);guide(q,v);
        if(b){
          poly([a,q,mix(v,q,.625),mix(v,a,.625)],cream);
          line(mix(v,q,.625),mix(v,a,.625),accent,4);
        }
        if(c)for(const [m,k] of [[.56,.42],[.38,.31],[.289,.245]])
          poly([mix(v,a,m),mix(v,q,m),mix(v,q,k),mix(v,a,k)],white);
        line(a,q,ink,4);label(292,322,'Near edge');
        break;
      }
      case 'B05': {
        const v=[557,51],p=[[88,140],[319,140],[319,291],[88,291]],q=p.map(a=>mix(a,v,.32));
        horizon(51,557);for(let i=0;i<3;i++)guide(p[i],v);
        if(b){poly([p[0],q[0],q[1],p[1]],white);poly([p[1],q[1],q[2],p[2]],sand)}
        poly(p,cream);
        if(c){
          rect(126,178,155,15,ink);line([126,178],[281,178],accent,4);
          rect(177,220,52,35,white,ghost,2);
          draw('M177 220l26 19 26-19',ghost,2);
        }else p.forEach(t=>dot(...t));
        break;
      }
      case 'B06': {
        [65,42,16].forEach((ry,i)=>{
          const x=120+200*i;
          guide([x-92,159],[x+92,159]);guide([x,74],[x,242]);
          if(c)oval(x,159,78,ry,cream);
          if(c){
            oval(x,159,65,ry*.8,white,ghost,1.8);
            draw(`M${x-78} 159v10a78 ${ry} 0 0 0 156 0v-10`,ink,2.7);
            draw(`M${x-78} 159a78 ${ry} 0 0 0 156 0`,accent,3.2);
          }else{dot(x-78,159);dot(x+78,159);if(b){dot(x,159-ry);dot(x,159+ry)}}
        });
        label(120,285,'Open');arrow([183,279],[454,279]);label(520,285,'Narrow');break;
      }
      case 'B07': {
        guide([320,15],[320,328]);
        if(!c){
          guide([200,78],[200,250]);guide([440,78],[440,250]);
          oval(320,78,120,33,white);oval(320,250,120,49,none,b?ink:ghost,2.6,b?'':'6 6');
          if(b)draw('M200 78V250M440 78V250',accent);
        }else{
          tube(320,244,120,47,16,sand,cream,49);
          tube(320,87,91,26,155,pink,white,35);
          for(let i=0;i<7;i++)draw(`M229 ${114+i*19}a91 ${29+i} 0 0 0 182 0`,accent,2);
          tube(320,78,120,33,16,sand,white,34);
          oval(320,78,37,10,slate);
        }
        label(35,79,'Axis','start');guide([89,72],[320,72]);dot(320,78);
        break;
      }
      case 'W1': {
        horizon(39,483);const v=[483,39],a=[44,277],d=[574,277];
        guide(a,v);guide(d,v);
        poly([a,d,mix(d,v,.33),mix(a,v,.33)],cream);
        rect(44,277,530,20,sand);
        if(b){
          const p=[[152,148],[324,148],[324,252],[152,252]],q=p.map(a=>mix(a,v,.21));
          poly([p[0],q[0],q[1],p[1]],white);poly([p[1],q[1],q[2],p[2]],slate);poly(p,pink);
          draw('M221 251V148L276 125M246 251V148L296 125',accent,2.8);
          guide(q[1],v);
        }
        if(c){tube(444,117,61,14,120,white,cream,26);draw('M383 186a61 22 0 0 0 122 0',accent,5)}
        break;
      }
      case 'B08': case 'B09': case 'B10': {
        const L=[44,54],R=[596,54],a=[284,292],k=id==='B09'?251:292;
        a[1]=k;const p=at(a,L,108),q=at(a,R,483),z=cross(p,R,q,L);
        horizon(54,44,596);label(44,36,'L');label(596,36,'R');
        guide(a,L);guide(a,R);dot(...a);
        if(id==='B08'){
          line(a,[284,153],accent,4);if(b){line(a,p,ink,4);line(a,q,ink,4)}
          if(c){
            const t=[284,153];guide(t,L);guide(t,R);
            line(a,t,accent,4);line(t,at(t,L,108));line(t,at(t,R,483));
          }
          label(284,322,'Near corner');
        }else if(id==='B09'){
          line(a,p);line(a,q);
          if(b){guide(p,R);guide(q,L);dot(...p);dot(...q)}
          if(c){poly([a,p,z,q],cream);line(p,z,accent);line(q,z,accent);dot(...z)}
        }else{
          const t=[284,183],pl=at(t,L,108),pr=at(t,R,483);
          if(!c)poly([a,p,z,q],none,ghost,2,'6 6');
          line(a,t,accent,4);
          if(b){
            guide(t,L);guide(t,R);poly([t,pl,p,a],cream);poly([t,pr,q,a],sand);
            if(c){
              guide(pl,R);guide(pr,L);
              poly([t,pl,cross(pl,R,pr,L),pr],white);line(a,t,accent,4);
            }
          }
        }break;
      }
      case 'B11': {
        horizon(46,30,193,485,610);label(320,30,'Same eye level');
        const a=[194,228],p=[459,263],l=[30,46],r=[485,46],l2=[193,46],r2=[610,46];
        guide(a,l);guide(a,r);
        cornerBox(...a,37,107,316,l,r);
        if(b){
          guide(p,l2);guide(p,r2);
          cornerBox(...p,33,344,522,l2,r2,pink,coral,cream);
        }
        if(c){
          for(const [t,u,left,right,hh] of [[a,l,107,r,37],[p,l2,344,r2,33]]){
            const j=move(t,0,hh*.19),k=move(t,0,hh*.81);
            const l3=left+6;
            poly([at(j,u,l3),j,k,at(k,u,l3)],white,ink,1.8);
            line(move(t,0,hh*.5),at(move(t,0,hh*.5),u,l3),ghost,1);
          }
          arrow([316,227],[365,258]);
        }
        break;
      }
      case 'B12': {
        // Front ellipse basis on a receding surface, with the knob projected left.
        const face='M212 115L497 49V240L212 306Z';
        path(face,cream);
        if(b) {
          path('M212 115L174 89 459 23 497 49Z',white);
          path('M174 89L212 115V306L174 280Z',sand);
        }
        trace('M212 115L497 240M212 306L497 49');
        group('matrix(1 -.231 0 1 352 178)',()=>{
          rect(-77,-77,154,154,none,ghost,1.8,'5 6');
          if(b)oval(0,0,77,77,none,ink);
        });
        if(c){
          poly([[352,73],[404,109],[300,247],[248,211]],sand,none);
          group('matrix(1 -.231 0 1 352 178)',()=>{
            path('M52 -57A77 77 0 0 1 -52 57',sand,ink);
          });
          line([352,73],[404,109]);line([248,211],[300,247]);
          group('matrix(1 -.231 0 1 300 142)',()=>{
            oval(0,0,77,77,white);oval(0,0,57,57,pink,accent,1.7);
            line([0,-25],[0,-66],ink,6);
          });
          guide([237,99],[401,212]);
        }
        dot(352,178);if(c)dot(300,142);break;
      }
      case 'B13': {
        rotate(320,170,-15,()=>{
          guide([76,170],[564,170]);
          if(!c){
            line([148,96],[492,96]);line([148,244],[492,244]);
            [148,492].forEach(x=>oval(x,170,34,74,none,ghost,2,'7 6'));
          }
          if(c)axle(148,170,34,74,344,cream,white);
          if(b)for(const x of [244,347,450]) {
            if(!c)draw(`M${x} 96a34 74 0 0 0 0 148`,accent,3);
            path(`M${x} 96a34 74 0 0 1 0 148`,none,c?accent:ghost,c?4:2,c?'':'6 6');
          }
          if(c)oval(148,170,22,55,sand);
        });
        break;
      }
      case 'B14': {
        [175,465].forEach((x,i)=>{
          oval(x,170,112,112,cream);
          const u=i?-1:1, v=i?-1:1;
          if(b){
            draw(`M${x-112} 170a112 44 0 0 ${i} 224 0`,accent,3.2);
            if(!c)path(`M${x-112} 170a112 44 0 0 ${1-i} 224 0`,none,ghost,2,'6 6');
          }
          if(c)draw(`M${x} 58a55 112 0 0 ${1-i} 0 224`);
          const off=112*Math.sqrt((112*112-44*44)/(112**4-44**2*55**2));
          dot(x+u*55*off,170+v*44*Math.sqrt(1-(55*off/112)**2),6);
        });break;
      }
      case 'B15': {
        if(!b){guide([353,41],[353,290]);oval(229,199,86,86,none,ghost,2,'6 6')}
        if(b){rect(335,22,36,64,pink)}
        tube(353,90,101,34,149,cream,white,46);
        if(c)draw('M252 156a101 40 0 0 0 202 0',accent,4);
        oval(229,199,86,86,white);
        if(c){
          rotate(229,199,-29,()=>draw('M143 199a86 34 0 0 0 172 0',accent,4));
          draw('M252 116A86 86 0 0 1 270 275',ink,5);
          draw('M109 294Q147 284 173 293M333 297Q431 285 504 293',ghost,2.2);
        }
        break;
      }
      case 'W2': {
        const l=[36,57],rr=[604,57];
        horizon(57,36,604);guide([301,274],l);guide([301,274],rr);
        cornerBox(301,274,45,120,516,l,rr);
        if(b){
          tube(322,136,90,28,39,sand,white,33);
          path('M232 136A90 90 0 0 1 412 136A90 28 0 0 1 232 136Z',white);
        }
        if(c){
          path('M300 49Q371 66 370 159L345 163Q344 70 286 54Z',pink,accent);
          rotate(367,103,148,()=>{axle(236,103,12,21,134,cream,slate);oval(236,103,7,15,ink)});
          draw('M232 141a90 28 0 0 0 180 0',ink,2);
        }break;
      }
      case 'B16': {
        if(!c)trace('M124 96L188 53H510L446 96H124V281H446L510 238V53M446 96V281');
        if(b)block(124,96,322,185,64,-43);
        if(c){
          rect(150,126,178,126,sand,ink,2.7);
          for(let i=0;i<10;i++)line([166+16*i,141],[166+16*i,236],ghost,2.2);
          rect(351,126,69,36,white);
          line([364,145],[408,145],ink,1.6);line([386,130],[386,157],accent);
          oval(385,212,31,31,pink);line([385,197],[385,181]);
          draw('M218 77V46H348V77',ink,10);
        }else{
          label(284,323,'Enclosing box');dot(124,96);dot(446,281);
        }break;
      }
      case 'B17': {
        guide([89,146],[572,146]);guide([89,282],[572,282]);
        rect(110,146,223,136,cream);
        if(b){
          guide([110,39],[110,283]);guide([333,39],[333,283]);
          rect(110,35,223,66,white);rect(418,146,66,136,sand);
        }
        if(c){
          draw('M191 146v-21h61v21M191 76V58h61v18H191',ink,5);
          draw('M163 146V282M282 146V282M163 35v66M282 35v66M451 146V282',accent,6);
          rect(441,129,20,17,pink);
          label(221,317,'Front');label(451,317,'Side');label(395,75,'Top');
        }else{
          line([110,299],[333,299],accent,2);label(221,325,'Shared width');
        }break;
      }
      case 'B18':case 'B19':{
        const all=id==='B19';
        if(!c&&!all)trace('M122 127L214 72H519V210L427 265H122V127H427V265M427 127L519 72');
        if(!b&&all){rect(122,76,396,135,white);dot(152,76);dot(122,106);dot(518,106);dot(488,76);dot(488,211);dot(518,181);dot(122,181);dot(152,211);break;}
        if(!b){dot(361,127);dot(427,193)}
        if(b){
          if(all){
            if(c){path('M122 155V225Q122 251 150 251H490Q518 251 518 225V155Z',sand)}
            path('M122 155V106Q122 76 152 76H488Q518 76 518 106V181Q518 211 488 211H152Q122 211 122 181Z',cream);
            if(c)draw('M122 181Q122 211 152 211H488Q518 211 518 181',accent);
            else draw('M122 106Q122 76 152 76H488Q518 76 518 106',accent);
            break;
          }
          if(c){
            path('M122 127L214 72H453Q519 72 519 138V210L427 265Z',sand);
            path('M122 127L214 72H453L361 127Z',white);
            line([427,193],[519,138],ghost,2);
          }
          path('M361 127Q427 127 427 193V265H122V127Z',cream);
          draw('M361 127Q427 127 427 193',accent,4);
        }break;
      }
      case 'B20': {
        guide([320,19],[320,320]);
        oval(320,78,135,42,none,ghost,2,'7 6');
        oval(320,264,85,28,none,ghost,2,'7 6');
        if(b){
          lathe([[78,135],[264,85]],pink);
          if(c){
            tube(320,72,145,42,25,coral,cream);
            oval(320,72,124,33,sand);
            draw('M233 254Q320 305 407 254',accent,2.5);
          }
        }else{dot(185,78);dot(455,78);dot(235,264);dot(405,264)}
        break;
      }
      case 'B21': {
        trace('M56 211Q162 -61 271 211M464 263V54');
        if(b){
          path('M43 185Q155 -55 282 185L262 240Q167 22 66 240Z',cream);
          draw('M43 185L66 240M282 185L262 240',accent,4);
          draw('M51 204Q159 -29 275 204',accent,3.1);
          for(const [y,r] of [[65,76],[125,44],[170,4],[215,44],[275,76]]){
            if(!c)line([464-r,y],[464+r,y],ink,2.6);
          }
        }
        if(c){
          path('M388 65H540Q509 144 464 170Q419 144 388 65Z',pink);
          path('M464 170Q509 196 540 275H388Q419 196 464 170Z',cream);
          draw('M420 65Q437 132 464 170',accent,4);
        }
        label(165,298,'Bend');label(512,298,'Twist');break;
      }
      case 'B22': {
        rotate(320,170,-16,()=>{
          guide([38,170],[606,170]);
          if(!b){rect(71,124,112,92,none,ghost,1.8,'6 5');rect(183,132,81,76,none,ghost,1.8,'6 5');guide([264,133],[561,160]);guide([264,207],[561,180])}
          if(b){
            path('M249 136L559 159Q584 170 559 181L249 204Z',pink);
            path('M71 119L184 130Q193 170 184 210L71 221Z',sand);
            path('M180 130L261 135Q279 170 261 205L180 210Q193 170 180 130Z',white);
          }
          if(c){
            draw('M192 131Q205 170 192 209M249 134Q267 170 249 206',accent,4);
            for(let i=0;i<6;i++)line([71,131+14*i],[139-i%3*11,139+11*i],ghost,2);
            oval(532,170,8,6,white,ink,2);
          }
        });break;
      }
      case 'B23': {
        if(!c)trace('M149 112L231 65H501V235L419 282H149V112H419V282M419 112L501 65');
        if(b){
          if(c)extrude([[149,112],[293,112],[293,200],[419,200],[419,282],[149,282]],82,-47);
          else poly([[293,112],[419,112],[419,200],[293,200]],pink,accent);
          draw('M293 112V200H419M293 200L375 153',accent,3.5);
        }else{dot(293,112);dot(419,200)}
        break;
      }
      case 'B24': {
        guide([320,35],[320,310]);
        oval(320,122,142,67,cream);
        if(b)oval(320,122,100,47,sand,accent,3);
        if(c){
          path('M178 122A142 67 0 0 0 462 122V213A142 67 0 0 1 178 213Z',cream);
          path('M221 128C237 183 403 183 419 128C397 98 243 98 221 128Z',white,ink);
          oval(320,122,100,47,none,accent,3.3);
        }else{
          guide([178,122],[178,213]);guide([462,122],[462,213]);
          oval(320,213,142,67,none,ghost,2,'7 6');
        }break;
      }
      case 'B25':case 'B26':case 'W3': {
        const pawn=id==='B26',bell=id==='W3';
        const parts=pawn?[[109,44],[121,57,.55],[136,44,.55],[153,29,.5],[223,76,.48],[235,71,.5],[249,95,.5],[272,96]]:
          bell?[[60,18],[97,13,.3],[135,26,.5],[150,62,.55],[206,84,.5],[265,133,.56],[274,132]]:
          [[59,51],[85,37,.45],[137,37],[226,117,.43],[282,66,.53]];
        guide([320,16],[320,328]);
        if(!c){
          for(const [y,rx] of parts.filter((p,i)=>!i||i%2===0||i===parts.length-1)){
            if(b)oval(320,y,rx,rx*.23,none,ghost,1.8,'6 6');
            else {guide([320-rx,y],[320+rx,y]);dot(320+rx,y);dot(320-rx,y)}
          }
          if(b){let d='';parts.forEach(([y,x],i)=>d+=(i?'L':'M')+(320+x)+' '+y);draw(d,accent,3)}
        }else{
          lathe(parts,pawn?cream:bell?pink:cream);
          if(pawn)draw('M226 253a94 24 0 0 0 188 0M277 136a43 11 0 0 0 86 0',accent,3);
          if(bell){
            draw('M235 212a85 24 0 0 0 170 0M202 262a118 36 0 0 0 236 0',accent,3);
            oval(320,274,132,35,cream);oval(320,274,118,27,sand);line([320,250],[320,296],ink,5);oval(320,294,19,19,white);
          }
          if(!bell&&!pawn){
            oval(320,59,39,7,sand,ink,2);
            draw('M208 207Q320 260 432 207M203 226Q320 286 437 226',accent,4);
          }
        }
        if(pawn||bell)oval(320,pawn?72:44,pawn?43:21,pawn?43:21,c?white:none,c?ink:ghost,2.8,c?'':'6 6');break;
      }
      case 'B27':{
        const spine='M93 92Q222 292 507 119';
        if(b){
          path('M87 80C171 100 163 164 328 137S461 98 534 99C455 261 174 319 87 80Z',cream);
          if(c)path('M79 71Q102 94 137 89L117 102L150 121Q85 114 72 88Z',slate);
        }
        if(c){
          draw('M146 122Q206 211 326 197Q444 182 505 119',ink,2.4);
          draw('M206 171Q214 147 249 157M273 173Q291 151 316 156M344 150Q366 126 391 140',ghost,1.9);
        }
        path(spine,none,accent,c?2.3:4,c?'6 5':'');
        if(!b){dot(93,92);dot(507,119);guide([93,92],[507,119]);label(316,234,'Sweep')}
        break;
      }
      case 'B28':{
        const blobs=[[156,182,79,74],[332,212,109,44],[514,146,48,110]];
        line([37,256],[604,256],ghost,1.7);
        blobs.forEach(([x,y,rx,ry],i)=>{
          if(n<=i)return;
          path(`M${x-rx} ${y}C${x-rx} ${y-1.4*ry} ${x+rx} ${y-1.3*ry} ${x+rx} ${y}Q${x+rx} 256 ${x+rx*.55} 256H${x-rx*.6}Q${x-rx} 256 ${x-rx} ${y}Z`,i===0?cream:pink);
          draw(`M${x-rx} ${y}Q${x} ${y+.72*ry} ${x+rx} ${y}`,accent,2.4);
          oval(x+4,y-ry*.68,7,5,accent,none);label(x,294,['Rest','Squash','Stretch'][i]);
          if(i===1){arrow([x,84],[x,148]);arrow([x-62,134],[x-62,156]);arrow([x+62,134],[x+62,156])}
          if(i===2){arrow([x,y+28],[x,y-52])}
        });break;
      }
      case 'B29':{
        const sp='M142 116C262 206 295 299 545 98';
        if(b)path('M123 87C207 23 228 166 318 169C393 177 470 142 545 98C441 262 266 307 161 201Q63 130 123 87Z',pink);
        if(!c)path(sp,none,b?ghost:accent,b?2:4,b?'7 6':'');
        if(b&&!c)trace('M222 110L157 195M293 164L264 253M400 153L448 195');
        if(c){
          path('M165 76Q114 57 86 118L60 86Q135 19 190 90Q148 75 129 114Z',slate);
          draw('M226 111C173 108 154 159 165 204M403 153Q403 194 450 195',ink,2.7);
          draw('M293 165C261 174 245 229 264 253',accent,4);
        }break;
      }
      case 'B30':{
        const spine='M95 266C99 82 356 189 368 102C380 8 205 87 268 194S540 323 536 82';
        if(!b)draw(spine,accent,4);
        else{
          const tubePath=(d,w)=>{
            draw(d,ink,w+5);draw(d,cream,w);
          };
          tubePath('M95 266C99 82 356 189 368 102C380 8 205 87 268 194S540 323 536 82',48);
          tubePath('M248 127Q246 223 347 251',67);
          if(!c){
            path(spine,none,ghost,2,'6 6');
            oval(95,266,24,9,pink);oval(536,82,24,9,pink);
            rotate(266,190,-38,()=>oval(266,190,35,23,pink));
          }else{
            draw('M72 266Q95 275 118 266M513 82Q536 91 560 82M130 178Q149 178 158 215M248 221Q294 218 294 184M436 300Q462 274 427 253',accent,3.1);
          }
        }break;
      }
      case 'B31':{
        if(!c){
          guide([315,35],[315,301]);
          oval(315,157,159,49,none,ghost,2,'6 5');
          oval(314,275,55,19,none,ghost,2,'6 5');
        }
        if(b){
          path('M156 153C193 7 416 2 474 153Z',pink);
          oval(315,153,159,48,cream);
          if(c)for(let i=0;i<=14;i++){
            const a=i*2*Math.PI/15;
            line([315,153],[315+157*Math.cos(a),153+46*Math.sin(a)],ghost,1.5);
          }
        }
        path('M273 148Q310 155 352 148C332 211 365 221 369 271C373 304 250 304 257 270Q286 176 273 148Z',white);
        if(c){
          draw('M269 224Q287 242 354 223',accent,3);
          draw('M243 89Q261 67 284 70M215 121Q228 106 237 108M363 75L378 88',white,5);
        }
        break;
      }
      case 'B32':{
        const shell='M290 170C263 157 248 181 275 199C321 230 377 182 329 130C268 63 161 147 209 223C245 286 334 274 405 189';
        if(!c)trace('M147 230Q130 77 253 64Q481 13 508 245L259 293Z');
        if(b)path('M146 228C101 57 340 -12 426 120Q514 143 518 240Q457 264 360 250Q202 337 146 228Z',cream);
        path(shell,none,c?ink:accent,b?3:3.7);
        if(c){
          draw('M426 120Q380 180 415 255',ink,3);
          draw('M459 143Q431 211 486 243',accent,3);
        }break;
      }
      case 'W4':{
        const arm=(d,w)=>{
          draw(d,ink,w+5);draw(d,cream,w);
        };
        if(!b){
          draw('M297 281Q280 202 351 59M274 223Q166 201 143 129M329 173Q461 185 478 96',accent,4);
          oval(296,273,50,22,none,ghost,2,'6 6');
        }else{
          arm('M280 238Q181 205 147 120',57);
          arm('M327 184Q452 208 481 87',69);
          arm('M293 271Q295 184 350 71',87);
          for(const [x,y,r] of [[147,106,28.5],[481,79,34.5],[350,56,43.5]]){
            oval(x,y,r,r*.45,pink);
            if(c)oval(x,y,r*.68,r*.28,note,ink,2);
          }
          if(c){
            draw('M156 186Q187 196 197 155M255 230Q298 246 338 230M265 140Q303 159 352 161M417 196Q397 181 396 144M505 129Q474 133 439 104',accent,3.2);
            path('M152 268Q198 234 256 273Q288 310 335 268Q421 229 480 281Q314 360 152 268Z',slate);
          }
        }break;
      }
      case 'B33': {
        const square=(x,y,f)=>block(x,y,65,65,24,-16,f);
        [62,258,454].forEach((x,i)=>{
          if(i>=n)return;
          square(x+58,132,sand);
          square(x,i===0?225:i===1?213:175,cream);
          if(i===1)line([x+58,197],[x+89,197],accent,4);
          if(i===2)draw(`M${x+58} 175h7l24-16v38`,accent,4);
          label(x+74,316,['Gap','Contact','Overlap'][i]);
        });break;
      }
      case 'B34':{
        block(119,223,335,69,80,-43);
        const p=[[156,215],[323,215],[380,184],[213,184]];
        if(!b)poly(p,pink,accent,2.5,'6 5');
        if(b)block(156,124,167,91,57,-31,pink,coral);
        if(c){
          block(169,79,78,42,36,-20);
          draw('M156 215H323L380 184M169 121H247L283 101',accent,3.6);
        }break;
      }
      case 'B35':{
        tube(277,67,76,23,209,cream,white,32);
        const branch='M321 153L458 56L503 116L362 219Q302 190 321 153Z';
        if(b){
          path(branch,pink);
          rotate(481,86,-35,()=>oval(481,86,20,38,white));
          if(c){
            rotate(481,86,-35,()=>oval(481,86,12,27,sand));
            path('M321 153L362 219H350L310 170Z',pink,none);
            draw('M321 153Q302 190 362 219',accent,3.5);
            line([353,219],[353,276]);
          }else{
            trace('M321 153L269 190L310 254L362 219M353 131V225');
          }
        }
        if(!c){guide([278,232],[480,87]);guide([277,50],[277,288]);dot(277,232)}
        break;
      }
      case 'B36':{
        // A housing seen in oblique projection with a drum on its vertical face.
        block(244,72,203,200,94,-56);
        if(!c){
          rect(268,94,156,156,none,ghost,2,'6 5');
          trace('M268 94L424 250M424 94L268 250');
          if(b)oval(346,172,78,78,white);
          guide([346,172],[160,283]);dot(346,172);
        }
        if(c){
          const x=241,y=235;
          path('M306 105A78 78 0 0 1 386 239L281 302L201 168Z',sand);
          oval(x,y,78,78,white);oval(x,y,61,61,pink);
          oval(x,y,27,27,cream);dot(x,y);
          line([275,200],[207,270],accent,3);
        }break;
      }
      case 'B37':{
        axle(170,169,59,109,289,cream,white);
        if(!b)trace('M307 60a59 109 0 0 1 0 218M363 60a59 109 0 0 1 0 218');
        if(b)path('M307 60A59 109 0 0 1 307 278H363A59 109 0 0 0 363 60Z',pink);
        if(c){
          draw('M170 169C203 146 172 112 147 138C95 190 206 251 207 167C214 74 109 85 112 169',ghost,2.5);
          rect(358,142,72,54,cream,ink,3);rect(370,154,48,30,coral);line([380,169],[397,169]);
          draw('M307 60A59 109 0 0 1 307 278',accent);
        }
        break;
      }
      case 'B38':case 'W5':{
        const toy=id==='W5';
        const wheel=(x,y)=>{
          axle(x,y,45,52,27,note,slate);
          oval(x,y,24,28,cream);oval(x,y,10,12,coral);
        };
        if(!b){
          for(const x of [210,388]){guide([x,239],[x+90,188]);oval(x,239,45,52,none,ghost,2,'7 6');oval(x+90,188,45,52,none,ghost,2,'7 6')}
        }
        if(b){wheel(285,197);wheel(463,197)}
        block(145,168,311,68,74,-42,cream,sand);
        if(!toy&&b){
          block(223,90,170,77,66,-38,pink,coral);
          rect(238,103,68,41,white);rect(319,103,58,41,white);
          if(c){
            draw('M425 190L489 154M425 202L489 166',ink,2);
            draw('M147 201L186 201',accent,5);
            line([346,71],[321,32],ink,3);dot(321,32,7);
          }
        }
        if(toy&&b){
          tube(290,153,98,26,9,slate);
          path('M192 153A98 92 0 0 1 388 153A98 26 0 0 1 192 153Z',pink);
          oval(223,132,18,24,white);oval(277,135,18,24,white);
          oval(218,134,7,10,ink);oval(272,136,7,10,ink);
          if(c){
            draw('M447 176L458 121V71',ink,10);oval(447,176,11,11,white);
            oval(435,53,24,19,none,ink,9);oval(481,53,24,19,none,ink,9);
            path('M145 184L79 207L145 223Z',coral);draw('M380 136Q417 120 389 54',ink,5);dot(389,54,10);
          }
        }
        if(b){wheel(210,239);wheel(388,239)}
        break;
      }
      case 'B39':{
        if(!b){block(143,100,278,184,76,-44);rect(221,169,119,115,none,accent,3,'6 6')}
        else{
          extrude([[143,100],[421,100],[421,284],[340,284],[340,169],[221,169],[221,284],[143,284]],76,-44);
          if(c)draw('M221 284V169H340V284M221 284L297 240',accent,4);
        }break;
      }
      case 'B40':{
        oval(314,170,128,128,cream);
        if(!c)guide([119,112],[524,230]);
        if(b){
          rotate(314,170,17,()=>{
            oval(230,170,31,44,sand);
            if(c){
              path('M243 131C268 143 268 197 243 209Q215 170 243 131Z',white);
              draw('M230 126A31 44 0 0 1 230 214',accent,3);
            }else oval(398,170,31,44,none,ghost,2,'6 6');
          });
        }else dot(224,143);break;
      }
      case 'B41':{
        if(!b){
          block(139,137,288,148,93,-62);
          draw('M221 137A62 62 0 0 0 345 137',accent,3.5);
        }else{
          poly([[139,137],[232,75],[314,75],[221,137]],white);
          poly([[345,137],[438,75],[520,75],[427,137]],white);
          poly([[427,137],[520,75],[520,223],[427,285]],sand);
          path('M221 137L314 75A62 62 0 0 0 352 132L345 137A62 62 0 0 1 221 137Z',sand);
          if(!c)trace('M352 132A62 62 0 0 0 438 75');
          path('M139 137H221A62 62 0 0 0 345 137H427V285H139Z',cream);
          if(c){
            draw('M221 137A62 62 0 0 0 345 137',accent,4);
            draw('M268 106A62 62 0 0 0 326 168',ghost,2);
          }
        }break;
      }
      case 'B42':{
        block(141,241,173,59,73,-41);
        oval(263,219,29,11,sand);
        const arm='M263 219V134Q263 49 363 87L410 107';
        if(!b)trace(arm);
        else{
          draw(arm,ink,28);draw(arm,cream,22);
          rotate(428,146,-26,()=>{
            path('M407 96L449 96L510 197H346Z',coral);
            oval(428,197,82,21,cream);oval(428,197,20,15,white);
            if(c){
              path('M383 136Q427 162 473 136L480 147Q427 174 376 147Z',sand);
              draw('M407 96Q428 111 449 96',accent,3.4);
            }
          });
        }break;
      }
      case 'B43':{
        axle(186,143,54,88,253,cream,white);
        if(b){
          for(let i=0;i<5;i++)draw(`M${228+i*32} 55a54 88 0 0 1 0 176`,accent,14);
          if(c){
            draw('M356 231C423 294 597 210 541 275S261 260 137 298',ink,17);
            draw('M356 231C423 294 597 210 541 275S261 260 137 298',coral,12);
            oval(186,143,22,42,sand);
          }
        }else guide([86,143],[558,143]);
        break;
      }
      case 'B44':{
        // A flask broken down into a body, collar and lid.
        if(!c){
          [54,112,286].forEach(y=>guide([80,y],[558,y]));
          guide([320,20],[320,319]);
        }
        const shift=b&&!c?29:0;
        tube(320,138+shift,77,18,140-shift,cream,white,27);
        if(b){
          path(`M243 ${138+shift}L278 ${99+shift}H362L397 ${138+shift}Q320 ${176+shift} 243 ${138+shift}Z`,cream);
          tube(320,82+shift,42,12,20,pink);
          tube(320,52-shift*.4,52,13,32,coral,white);
        }else {
          trace('M278 82V102L243 138M362 82V102L397 138M268 82V52H372V82Z');
          [243,397].forEach(x=>dot(x,138));
        }
        if(c){draw('M243 218Q320 253 397 218',accent,4);draw('M285 60V88M302 64V92M319 65V93M336 64V92M353 61V88',ink,2)}
        break;
      }
      case 'B45':{
        const s='M152 226Q230 227 368 137Q438 73 513 116';
        if(!c)path(s,none,accent,3);
        if(b){
          if(!c){
            rotate(314,184,-20,()=>oval(314,184,107,66,none,ghost,2,'7 6'));
            oval(414,114,52,52,none,ghost,2,'7 6');
          }else{
            path('M183 210C253 159 325 162 358 106C391 21 489 69 465 142C455 218 376 254 300 249Q252 246 183 210Z',cream);
            path('M243 176Q334 192 360 153C336 224 211 257 125 246Z',sand);
          }
          path('M467 103L510 123L461 134Z',pink);
          draw('M297 248L297 281L326 281M341 248L365 281L389 281',ink,4);
          if(c){oval(431,100,7,7,ink);draw('M387 140Q417 157 460 143',accent,3)}
        }else{dot(189,225);dot(330,159);dot(432,106)}
        break;
      }
      case 'B46':{
        path('M249 196H391L371 287Q320 304 269 287Z',cream);
        tube(320,192,77,20,24,sand,white);oval(320,192,62,14,note);
        draw('M320 190Q351 120 305 51',ink,4);
        const stems=[[323,94,283,54,166,74],[327,125,391,60,501,79],[323,186,265,125,170,155]];
        for(const [sx,sy,cx,cy,x,y] of stems){
          const d=`M${sx} ${sy}Q${cx} ${cy} ${x} ${y}`;
          path(d,none,b?ink:ghost,b?3:2,b?'':'7 6');
          if(!b)dot(x,y);
          if(b){
            const angle=Math.atan2(y-cy,x-cx)*180/Math.PI;
            rotate(x,y,angle,()=>{
              path(`M${x} ${y}q-37 -44 -99 10q60 38 99 -10Z`,c?slate:white);
              if(c)draw(`M${x} ${y}q-48 9 -99 10`,accent,2.7);
            });
          }
        }break;
      }
      case 'B47':{
        tube(320,281,107,17,13,sand,cream);
        if(!c)guide([320,29],[320,312]);
        path('M300 282L310 150H330L340 282Q320 290 300 282Z',cream);
        if(!b){oval(320,139,107,107,none,ghost,2,'7 5');dot(320,139)}
        if(b){
          oval(320,139,107,107,white);
          oval(320,139,97,97,none,ghost,1.9);
          for(const a of [0,120,240])rotate(320,139,a,()=>path('M313 139Q240 68 306 56C370 45 319 114 327 139Z',pink));
          if(c){
            for(let i=0;i<8;i++)rotate(320,139,i*22.5,()=>line([320,34],[320,244],ghost,1.6));
            oval(320,139,61,61,none,ghost,1.6);
            oval(379,284,8,4,accent,ink,2);
          }
          oval(320,139,26,26,c?coral:white);
        }break;
      }
      case 'B48': {
        const v=[323,148];rect(73,34,494,269,white);rect(208,96,226,123,cream);
        if(!c)for(const p of [[73,34],[567,34],[567,303],[73,303]])guide(p,v);
        if(!c){horizon(148,323);dot(323,148)}
        draw('M73 34L208 96M567 34L434 96M73 303L208 219M567 303L434 219');
        if(b){
          poly([[216,178],[298,178],[291,187],[185,187]],sand);
          poly([[185,187],[291,187],[291,240],[185,240]],cream);
          poly([[291,187],[298,178],[298,219],[291,240]],slate);
          const base=[[355,263],[488,263],[443,232],[347,232]];
          if(c){
            poly([[355,235],[488,235],[443,212],[347,212]],pink);
            poly([[347,212],[355,235],[355,263],[347,232]],sand);
            rect(355,235,133,28,cream);
            arrow([322,186],[322,270]);
          }else poly(base,none,ghost,2,'7 6');
        }break;
      }
      case 'B49':{
        poly([[151,305],[459,305],[488,274],[194,274]],cream);rect(151,305,308,16,sand);poly([[459,305],[488,274],[488,290],[459,321]],slate);
        dot(305,291);dot(411,291);
        if(!c){
          guide([314,32],[314,291]);draw('M309 46Q263 120 316 174L305 291',accent,4);
          line([253,101],[350,79]);line([271,174],[343,187]);dot(305,291);
        }
        if(b){
          const limb=(d,t)=>{draw(d,ink,t+5);draw(d,cream,t)};
          limb('M324 186L390 222L409 282',20);
          limb('M292 189L302 230L304 281',23);
          limb('M269 102L220 139L160 112',14);
          limb('M337 93L372 147L427 126',14);
          limb('M303 61L303 83',15);
          path('M254 98L347 80L329 148L278 146Z',cream);
          path('M279 146L328 148L345 191L272 183Z',sand);
          oval(307,48,22,27,white);
          draw('M305 281L328 286M407 283L430 287',ink,9);
          if(c){guide([307,24],[307,291]);line([271,168],[336,175],accent,4);line([254,98],[347,80],accent,4);dot(308,290)}
        }break;
      }
      case 'B50':{
        // Preserve the cap, switch and rim while turning a torch.
        const torch=(x,y,k)=>{
          frame(x,y,k,()=>{
            axle(60,64,15,29,126,sand,white);
            path('M22 11L71 35A15 29 0 0 1 71 93L22 117Z',coral);
            oval(22,64,24,53,cream);oval(22,64,17,41,white);
            rect(98,27,34,8,ink);
            if(c)draw('M160 35a15 29 0 0 1 0 58',accent,3);
          });
        };
        torch(85,98,1.1);
        if(b){
          arrow([314,168],[354,168]);
          group('translate(582 98) scale(-1.1 1.1)',()=>torch(0,0,1));
        }
        if(c){label(188,277,'Study');label(472,277,'Turn');
          draw('M423 200V236H468V200',accent,8);
        }
        break;
      }
      case 'W6':{
        const L=[35,94],R=[610,94];
        if(!c){horizon(94,35,610);guide([307,286],L);guide([307,286],R)}
        cornerBox(307,286,17,104,540,L,R);
        if(b){
          for(const [x,y,u] of [[173,193,73],[411,184,69],[287,248,49]]){
            rect(x-5,u,10,y-u,sand);
          }
          cornerBox(285,35,14,150,435,L,R,pink,coral,cream);
          poly([[285,49],[150,73],[283,84],[435,70]],sand);
          tube(353,158,37,10,69,cream,white,15);
          draw('M353 156V134H386L390 143',accent,5);
          draw('M318 181Q353 198 389 181',ink,2.6);
        }
        if(c){
          const stem=(d,t)=>{draw(d,ink,t+4);draw(d,cream,t)};
          stem('M472 209L466 169L430 130',12);
          stem('M432 155L408 140L390 138',8);
          stem('M441 177L411 214',12);
          oval(424,115,14,17,cream);
          draw('M470 214H487M411 214H397',ink,6);
          path('M172 201Q132 192 133 141Q165 155 172 201Q174 146 198 146Q197 194 172 201',slate);
          tube(173,198,23,7,19,pink,cream);
        }break;
      }
      default:return '';
    }
    const title = (window.LESSONS || []).find(v=>v.id===id)?.title || 'Drawing study';
    const safe = title.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 640 340" role="img" aria-label="${safe}, step ${n} of 3" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>`;
  };
})();

