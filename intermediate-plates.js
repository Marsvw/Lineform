// Original three-stage studies in perspective, design and living forms.
(() => {
  'use strict';
  const ink='#222722', red='#e9502d', blue='#6490b1', guide='#889994', type='#506057', paper='#fffcf5';
  const bone='#f2ead7', tan='#dcd8c6', sage='#b3c0b4', rose='#fbc3ab', fire='#f48761', none='none';
  const round=n=>Math.round(n*100)/100, xy=p=>p.map(round).join(' ');
  const shift=([x,y],a,b)=>[x+a,y+b], mix=([x,y],[u,v],t)=>[x+(u-x)*t,y+(v-y)*t];
  const atX=(p,q,x)=>mix(p,q,(x-p[0])/(q[0]-p[0]));
  const atY=(p,q,y)=>mix(p,q,(y-p[1])/(q[1]-p[1]));
  function cross([x,y],[u,v],[a,b],[c,d]){
    const t=((a-x)*(d-b)-(b-y)*(c-a))/((u-x)*(d-b)-(v-y)*(c-a));
    return [x+t*(u-x),y+t*(v-y)];
  }
  // The three weights set perspective depth along each world direction.
  // Orthographic verticals use a screen-space height instead of a third point.
  function project(origin,L,R,T=null) {
    return (a=0,b=0,c=0)=>origin.map((v,i)=>
      (v+a*L[i]+b*R[i]+(T?c*T[i]:-c*i))/(1+a+b+(T?c:0)));
  }
  window.intermediateDiagram=(id,step=3)=>{
    const n=Math.max(1,Math.min(3,Math.round(+step||3))), b=n>1,c=n===3;
    let svg='';
    const style=(f,s,w,dash)=>`fill="${f}" stroke="${s}" stroke-width="${w}"${dash?' stroke-dasharray="'+dash+'"':''}`;
    function path(d,f=none,s=ink,w=3,dash=''){
      svg+=`<path d="${d}" ${style(f,s,w,dash)}/>`;
    }
    const draw=(d,s=ink,w=3)=>path(d,none,s,w);
    const trace=d=>path(d,none,guide,2,'7 7');
    const poly=(p,f=paper,s=ink,w=3,dash='')=>path('M'+p.map(xy).join('L')+'Z',f,s,w,dash);
    const rect=(x,y,w,h,f=none,s=ink,t=3,d='')=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],f,s,t,d);
    const line=(p,q,s=ink,w=3,d='')=>path('M'+xy(p)+'L'+xy(q),none,s,w,d);
    const dash=(p,q,s=guide)=>line(p,q,s,2,'7 7');
    const seg=(pts,s=ink,w=3,d='')=>path('M'+pts.map(xy).join('L'),none,s,w,d);
    function oval(x,y,rx,ry,f=none,s=ink,w=3,d=''){
      svg+=`<ellipse cx="${round(x)}" cy="${round(y)}" rx="${round(rx)}" ry="${round(ry)}" ${style(f,s,w,d)}/>`;
    }
    const dot=(p,r=5,col=red)=>oval(...p,r,r,col,paper,1.5);
    function text(x,y,t,anchor='middle',col=type) {
      svg+=`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${col}" font-family="Arial, sans-serif" font-size="19" font-weight="600">${t}</text>`;
    }
    function group(tr,fn){svg+='<g transform="'+tr+'">';fn();svg+='</g>'}
    const rot=(x,y,d,fn)=>group('rotate('+d+' '+x+' '+y+')',fn);
    const frame=(x,y,k,fn)=>group('translate('+x+' '+y+') scale('+k+')',fn);
    function arrow(p,q,col=red){
      line(p,q,col,3);
      const a=Math.atan2(q[1]-p[1],q[0]-p[0]);
      for(const j of [-.47,.47])line(q,shift(q,-12*Math.cos(a+j),-12*Math.sin(a+j)),col,3);
    }
    function horizon(y,...xs) {
      line([28,y],[612,y],guide,1.8);
      xs.forEach(x=>dot([x,y],6));
    }
    // Planes of a projected solid, with optionally accented near edges.
    function solid(P,x,y,z,u,v,h,front=bone,side=tan,top=paper,w=3,low=false) {
      const a=P(x,y,z),l=P(x+u,y,z),r=P(x,y+v,z),f=P(x+u,y+v,z);
      const A=P(x,y,z+h),L=P(x+u,y,z+h),R=P(x,y+v,z+h),F=P(x+u,y+v,z+h);
      poly([a,l,L,A],front,ink,w);poly([a,r,R,A],side,ink,w);
      poly(low?[a,l,f,r]:[A,L,F,R],top,ink,w);
    }
    function tube(x,y,a,b,h,body=bone,cap=paper,d=b){
      path(`M${x-a} ${y}v${h}a${a} ${d} 0 0 0 ${a*2} 0v-${h}Z`,body);
      oval(x,y,a,b,cap);
    }
    function hull(pts,dx,dy,fill=bone) {
      const back=pts.map(p=>shift(p,dx,dy));
      pts.forEach((p,i)=>{const j=(i+1)%pts.length,q=pts[j];
        if((q[0]-p[0])*dy<(q[1]-p[1])*dx)poly([p,back[i],back[j],q],q[1]>p[1]?tan:paper);
      });
      poly(pts,fill);
    }
    // A standing figure. The origin is eye height. Feet sit 170 units below.
    function figure(x,y,k,body=bone){
      frame(x,y,k,()=>{
        path('M-19 79L-18 116L-28 162L-38 170H-14L2 107L17 170H38L29 161L18 81Z',sage);
        path('M-20 24L-34 33L-41 77L-32 101L-25 96L-31 73L-20 54L-19 86L19 86L20 49L27 72L23 99L32 99L39 70L34 34L18 24L8 20L7 11H-7L-9 20Z',body);
        oval(0,0,14,17,paper);line([-14,0],[14,0],red,2.6);
        draw('M-14 64Q3 70 17 64M1 27V67',guide,2);
      });
    }
    switch(id){
      case 'I01': {
        const v=[381,68],a=[78,289],z=[527,289],l=mix(v,a,.3),r=mix(v,z,.3);
        poly([a,z,r,l],bone);
        for(const t of [.36,.45,.61,.79])line(mix(v,a,t),mix(v,z,t),guide,2);
        if(b){
          horizon(v[1]);dash(l,v,blue);dash(r,v,blue);dot(v,6);text(64,52,'Eye level','start');
        }
        if(c)for(const [p,t] of [[a,.79],[z,.61]]){
          const [x,y]=mix(v,p,t);
          rect(x-11*t,68,22*t,y-68,tan);line([x,68],[x,y],guide,1.8);dot([x,68]);
        }
        break;
      }
      case 'I02': {
        const l=[36,56],r=[604,56],P=project([342,293],l,r);
        const a=P(),A=P(0,0,147),p=P(1.3),q=P(0,.75),u=P(1.3,0,147),v=P(0,.75,147);
        if(!b){line(a,A,ink,4);seg([p,a,q]);seg([u,A,v]);[p,q,u,v].forEach(t=>dot(t))}
        else {horizon(56);solid(P,0,0,0,1.3,.75,147)}
        if(c){for(const [end,x,y] of [[l,p,u],[r,q,v]]){
          dash(x,end,blue);dash(y,end,blue);dot(end,6);
        }line(A,a,ink,4);text(321,39,'Eye level')}
        break;
      }
      case 'I03': {
        const p=[102,43],q=[541,102],r=[541,243],t=[102,300],m=cross(p,r,q,t);
        const x=atX(p,q,m[0]),z=atX(t,r,m[0]);
        poly([p,q,r,t],bone);
        if(b){
          dash(p,r);dash(t,q);line(x,z,c?ink:red,4);dot(m);
        }
        if(c){
          const j=cross(x,r,q,z),u=atX(p,q,j[0]),v=atX(t,r,j[0]);
          poly([u,q,r,v],rose,ink);dash(x,r,red);dash(z,q,red);
          line(u,v,red,4);dot(j);dot([q[0]-16,183],4,ink);
        }break;
      }
      case 'I04': {
        const v=[586,56],p=[71,105],q=[71,301],a=atX(p,v,285),d=atX(q,v,285);
        horizon(56,586);line(p,v,guide,2.1);line(q,v,guide,2.1);
        const post=(t,z,col=ink)=>line(t,z,col,5);
        post(p,q);post(a,d);dot(mix(a,d,.5),6);
        const next=(x,y,z)=>{const e=cross(x,mix(y,z,.5),q,v),u=atX(p,v,e[0]);
          dash(x,e,red);post(u,e,red);dot(e,4);return [u,e]};
        if(b){const [u,e]=next(p,a,d);if(c){dot(mix(u,e,.5));next(a,u,e)}}
        break;
      }
      case 'I05': {
        horizon(62);text(327,45,'Eye level');
        // Both square bases share a world centre and camera before projection.
        function corners(theta,h){
          const C=Math.cos(theta),S=Math.sin(theta);
          return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{
            const k=409/(540+141*i*S+104*j*C);
            return [320+k*(141*i*C-104*j*S),62+k*(198-h)];
          });
        }
        const base=corners(-.35,0),p=corners(.64,0),t=corners(.64,72);
        const m=cross(base[0],base[2],base[3],base[1]);
        poly(base,b?none:bone,b?guide:ink,b?2:3,b?'7 6':'');
        dash(base[0],base[2]);dash(base[1],base[3]);dot(m,6);
        if(b){
          for(const [i,j,x] of [[0,1,590],[3,2,590],[0,3,49],[1,2,49]])
            dash(p[j],atX(p[i],p[j],x),guide);
          if(!c){poly(p,none,red,3.5);line(p[0],p[2],red,2);line(p[1],p[3],red,2);dot(m,6)}
          else {poly([p[0],p[3],t[3],t[0]],tan);poly([p[1],p[0],t[0],t[1]],bone);poly(t,paper);line(t[0],p[0],red,4)}
        }break;
      }
      case 'I06': {
        function cup(x,y,k,front=false){frame(x,y,k,()=>{
          path('M-96 0L-70 155A70 17 0 0 0 70 155L96 0',b?front?bone:paper:none,b?ink:guide,2.8);
          if(!b)trace('M-70 155a70 17 0 0 1 140 0');
          oval(0,0,96,25,b?paper:none,b?ink:guide,2.8);
          if(b)oval(0,0,87,19,front?tan:bone,guide,1.8);
          if(c){
            draw('M-61 164Q-3 183 61 164',ink,5);
            if(front)draw('M-90 -8Q-108 5 -52 20M-82 81L-74 131',red,6.5);
          }
        })}
        cup(239,72,.9);cup(386,119,1.04,true);
        if(b&&!c){dot([321,99],6);dot([303,212],6)}
        break;
      }
      case 'J1': {
        const v=[581,91],p=[86,36],q=[86,281];
        horizon(91,581);
        for(const h of [0,26])line(shift(p,0,h),v,guide,3);
        dash(q,v);
        for(const x of [86,271,365,415,447])line(atX(p,v,x),atX(q,v,x),ink,4.8);
        if(b){
          const P=project([417,248],[68,91],[798,91]);
          solid(P,0,0,0,.43,.52,74,rose,tan,paper);
          const Q=project([292,309],[-151,91],[563,91]);
          solid(Q,0,0,0,.51,.55,101);
          if(c){
            const a=Q(),l=Q(.51),A=Q(0,0,101),L=Q(.51,0,101);
            dash(a,L);dash(A,l);
            line(Q(.255),Q(.255,0,101),red,4);dot(cross(a,L,A,l));
            seg([A,Q(0,.55,101),Q(0,.55)],ink,5);line(A,a,ink,4.5);
          }
        }break;
      }
      case 'I07': {
        const l=[44,246],r=[593,246],v=[339,24],P=project([277,311],l,r,v);
        horizon(246,44,593);dot(v,6);dash(P(),v,red);dash(P(),l);dash(P(),r);
        if(!b){line(P(),P(0,0,2.7),ink,4);dot(P())}
        else {
          const panel=(y,z)=>P(0,y,z);
          poly([P(),P(.58),P(.58,0,2.7),P(0,0,2.7)],bone);poly([P(),P(0,.57),P(0,.57,2.7),P(0,0,2.7)],tan);
          dash(P(.58,0,2.7),v);dash(P(0,.57,2.7),v);
          if(c){
            for(const z of [.18,.69,2.14,2.35])seg([P(.58,0,z),P(0,0,z),P(0,.57,z)],ink,2);
            // Square construction on one receding plane, with its projected dial.
            const x=.285,y=1.30,a=.236,d=.43;
            poly([panel(x-a,y+d),panel(x+a,y+d),panel(x+a,y-d),panel(x-a,y-d)],rose,ink,2.5);
            const dial=t=>panel(x+a*.82*Math.cos(t),y+d*.82*Math.sin(t));
            poly(Array.from({length:48},(_,i)=>dial(i*Math.PI/24)),paper,ink,2);
            seg([mix(dial(2.7),panel(x,y),.2),panel(x,y),mix(dial(.7),panel(x,y),.37)],red,2.9);
            line(P(),P(0,0,2.7),ink,4);
          }
        }break;
      }
      case 'I08': {
        const l=[22,53],r=[618,53],v=[369,319],P=project([292,189],l,r,v);
        const u=1.06,w=.92;
        horizon(53,22,618);dash(P(),l);dash(P(),r);dot(v,6);
        for(const p of [P(),P(u),P(0,w)])dash(p,v);
        if(b){
          const z=1.35;
          poly([P(),P(u),P(u,0,z),P(0,0,z)],bone);
          poly([P(),P(0,w),P(0,w,z),P(0,0,z)],tan);
        }
        poly([P(),P(u),P(u,w),P(0,w)],paper);
        if(c){
          const t=[P(.12,.10),P(u-.18,.10),P(u-.18,w-.16),P(.12,w-.16)];
          poly(t,sage);
          const end=cross(t[2],v,t[3],t[0]);
          if(end[0]>t[0][0])poly([t[2],t[3],end],tan);
          else poly([t[2],t[1],cross(t[2],v,t[1],t[0])],tan);
          line(t[2],end,red,3.2);
          seg([t[1],t[0],t[3]],ink,4);
        }break;
      }
      case 'I09': {
        const v=[467,121],t=[467,31],x=[60,286],z=[304,286],u=mix(x,v,.62),w=mix(z,v,.62),
          a=mix(x,t,.62),d=mix(z,t,.62);
        horizon(121,467);dash(x,v);dash(z,v);dash(u,a);dash(w,d);
        poly([x,z,w,u],none,guide,2,'7 7');
        line(a,d,ink,4);line(x,z,ink,4);
        if(b){
          line(t,v,guide,2);dot(t,6);dash(a,t,red);dash(d,t,red);
          poly([d,w,z],tan);
          poly([x,z,d,a],bone);
          if(c){
            const j=shift(z,0,-18),k=mix(j,t,.62),m=shift(j,-18,0),h=mix(m,t,.62);
            poly([z,j,k,d],fire);poly([m,j,k,h],rose);
            poly([m,j,z,shift(z,-18,0)],tan);
            dash(z,w,blue);dash(u,w,blue);dash(x,u,blue);
            text(487,37,'Ramp','start');text(487,109,'Level','start');
          }
        }break;
      }
      case 'I10': {
        rot(327,170,-19,()=>{
          const vp=823,f=153,y=170,ratio=44/(vp-f);
          const x=t=>f+t*(vp-f),u=t=>x(t)+44*ratio*(1-t),r=t=>44*(1-t),
            h=t=>92*(1-t)*Math.sqrt(1-ratio*ratio);
          const band=(a,z,fill,cap=false)=>{
            path('M'+xy([u(a),y-h(a)])+'L'+xy([u(z),y-h(z)])+'A'+r(z)+' '+92*(1-z)+' 0 0 1 '+xy([u(z),y+h(z)])+'L'+xy([u(a),y+h(a)])+'A'+r(a)+' '+92*(1-a)+' 0 0 0 '+xy([u(a),y-h(a)])+'Z',fill);
            if(cap)oval(x(a),y,r(a),92*(1-a),paper);
          };
          const cd=.54;
          if(b)band(0,cd,bone,true);
          else {
            oval(x(0),y,44,92);oval(x(cd),y,r(cd),92*(1-cd));
            dash([66,y],[592,y],red);dot([x(0),y]);dot([x(cd),y]);
          }
          if(c){
            for(const i of [2,1]){
              const a=i*.39,z=a+.065;
              band(a/(1+a),z/(1+z),fire);
            }
            oval(f,y,36,82,sage);oval(f,y,30,75,ink);
            draw('M140 133Q147 99 162 121',paper,5);
          }
        });break;
      }
      case 'I11': {
        const v=[578,78],foot=[274,235];horizon(78,v[0]);text(36,52,'Eye level','start');
        if(b)dash(atX(foot,v,121),v);
        for(const x of (c?[462,274,122]:b?[462,274]:[274])){
          const t=atX(foot,v,x),k=(t[1]-78)/170;
          figure(x,78,k,x===274?rose:bone);
          line([x-23*k,78],[x+23*k,78],red,2);dot(t,4);
        }
        break;
      }
      case 'I12': {
        rect(50,21,554,297,none,guide,2);const v=[379,144],l=[64,303],r=[585,303];line([51,v[1]],[603,v[1]],guide,1.8);
        if(b){
          for(const [x,y,w] of [[243,54,55],[306,85,44],[360,104,66],[452,66,82]]){
            rect(x,y,w,168-y,paper,guide,1.9);draw('M'+x+' '+(y+12)+'h'+w,guide,1.5);
            for(let j=y+24;j<148;j+=22)line([x+9,j],[x+w-9,j],guide,2.3,'6 11');
          }
        }
        poly([l,r,v],bone,guide,2);
        line(l,v);line(r,v);
        for(const t of [.36,.49,.69])line(mix(v,l,t),mix(v,r,t),guide,1.5);
        poly([[69,34],[201,34],[201,242],[69,308]],tan);
        poly([[201,34],[253,70],[253,213],[201,242]],bone);
        if(b){
          poly([[378,125],[421,132],[421,203],[378,217]],tan);rect(421,132,109,71,bone);
          poly([[365,124],[392,92],[507,92],[543,132],[411,132]],rose);
          line([411,132],[392,92]);rect(437,147,75,39,c?ink:paper);
          if(c){
            rect(440,150,30,33,paper,none);rect(477,150,32,33,fire,none);
            rect(429,186,90,6,tan,ink,2.2);draw('M201 79V242L110 288',ink,6);
            draw('M389 133L420 140H502M419 202H520',ink,4);
          }
        }break;
      }
      case 'J2': {
        const v=[429,68],z=[429,233],a=[88,310],r=[334,310],t=[291,-410];
        horizon(z[1]);dot(v,6);dash(v,z);
        line(a,v);line(r,v);
        for(const n of [.08,.12,.17,.25,.36,.53,.79])line(mix(v,a,n),mix(v,r,n),guide,3);
        if(b){
          const p=[477,205],q=[497,200],A=mix(p,t,.275),B=mix(q,t,.275);
          poly([p,q,B,A],tan);line(atY(p,t,23),p,ink,3);
          line([328,248],[559,178],guide,2);figure(389,133,.57,rose);
          if(c){
            poly([[397,64],[491,45],[513,107],[411,126]],fire,ink,4);
            frame(450,85,.81,()=>{oval(0,0,30,30,paper,ink,4);rect(-13,-13,26,22,ink);rect(-9,-10,18,9,paper,none);
              draw('M-7 8L-12 15M7 8L12 15',ink,4)});
            line([42,204],[206,161],ink,7);line([64,197],[76,315],ink,7);
            line([166,171],[179,243],ink,6);
          }
        }break;
      }
      case 'I13': {
        const P=project([221,299],[-312,18],[836,18]),a=.265,m=.96,h=173;
        solid(P,0,0,0,a,m,h,tan,bone);
        const divide=(x,y,col)=>{
          const t=(x+y)/2;
          dash(P(0,x),P(0,y,h));dash(P(0,x,h),P(0,y));
          seg([P(0,t),P(0,t,h),P(a,t,h)],col,3.8);dot(P(0,t,h/2));
        };
        if(b)divide(0,m,c?ink:red);
        if(c)divide(0,m/2,red);
        break;
      }
      case 'I14': {
        if(!c)hull([[117,121],[440,121],[440,286],[117,286]],84,-63);
        const face='M117 286V166L211 121H369A71 71 0 0 1 440 192V286Z';
        if(b&&!c){
          poly([[117,121],[211,121],[117,166]],rose,none);
          path('M369 121H440V192A71 71 0 0 0 369 121Z',rose,none);
          draw('M117 166L211 121M369 121A71 71 0 0 1 440 192',red,4.5);
          dash([369,121],[369,192]);dash([440,192],[369,192]);dot([369,192]);
        }
        if(c){
          path('M117 166L201 103L295 58H453A71 71 0 0 1 524 129V223L440 286Z',tan);
          path('M211 121L295 58H453Q477 58 495 72L411 135Q395 121 369 121Z',paper,none);
          draw('M211 121L295 58H453Q477 58 495 72');
          poly([[117,166],[201,103],[295,58],[211,121]],rose);
          for(const t of [0,.42,.86,1.18,1.57]){
            const p=[369+71*Math.sin(t),192-71*Math.cos(t)];
            line(p,shift(p,84,-63),guide,1.6);
          }
          path(face,bone);
          draw('M117 166L211 121M369 121A71 71 0 0 1 440 192',red,4);
        }break;
      }
      case 'I15': {
        const q='M255 156Q255 110 301 110H370Q416 110 416 156V225Q416 271 370 271H301Q255 271 255 225Z';
        if(c){
          path('M91 115L426 53A68 68 0 0 1 519 143L282 306H91Z',bone,none);
        }
        dash([111,236],[544,97]);
        rect(91,115,191,191,c?paper:none,ink,3);
        rect(387,57,136,136,none,guide,2,'6 5');
        if(b){
          oval(455,125,68,68,paper,ink);
          group('translate(0 -26)',()=>path(q,none,c?guide:red,c?2:3,c?'6 6':''));
        }
        if(c){
          draw('M91 115Q234 86 446 58M282 306Q403 237 500 176',ink,3.7);
          draw('M282 115Q363 94 453 57M282 306Q303 297 323 280',guide,2);
          rect(105,129,163,163,bone,guide,2);
          draw('M255 115Q258 84 301 84H370Q416 84 416 130V199Q416 225 401 236',red,3.5);
          trace('M91 306L403 167');
          oval(455,125,68,68,none,ink);

        }else{dot([187,211]);dot([455,125])}
        break;
      }
      case 'I16': {
        const right='M320 39C397 39 418 115 360 157Q346 167 346 188V207L357 217V234Q361 249 387 266V288';
        const stations=[[39,0,0],[102,73,16],[157,40,10],[192,26,7],[217,37,9],[234,37,9],[266,67,13],[288,67,14]];
        if(!c){
          dash([320,18],[320,319]);
          for(const [y,x,r] of stations){
            line([308,y],[332,y],guide,2);dot([320+x,y],4);
            if(b&&r)oval(320,y,x,r,none,y===217?red:guide,2);
          }
          draw(right);if(b)group('translate(640 0) scale(-1 1)',()=>draw(right,red));
        }else{
          path(right+'A67 14 0 0 1 253 288V266Q279 249 283 234V217L294 207V188Q294 167 280 157C222 115 243 39 320 39Z',bone);
          path('M283 217A37 9 0 0 0 357 217V234A37 9 0 0 1 283 234Z',rose);
          draw('M283 217A37 9 0 0 0 357 217',red,4);draw('M248 102Q320 135 392 102M280 157Q320 171 360 157',guide,1.6);
          draw('M253 266A67 13 0 0 0 387 266M294 207A26 7 0 0 0 346 207',ink,2.5);
          draw('M271 107Q271 75 301 63',paper,8);
          draw('M343 52C386 80 382 120 352 150M336 181V199M349 248L368 264',tan,5);
        }break;
      }
      case 'I17': {
        if(!c){
          draw('M137 270V230A168 168 0 0 1 473 230V270',guide,2.2);
          for(let j=0;j<=6;j++){
            const a=j*Math.PI/6;
            const p=r=>[305-r*Math.cos(a),230-r*Math.sin(a)];
            line(p(143),p(193),red,2.5);
          }
          for(const x of [137,473])dot([x,270],6);
        }
        if(c){
          for(const x of [137,473])hull([[x-50,266],[x+41,266],[x+41,286],[x-50,286]],50,-25);
          path('M118 270V230A187 187 0 0 1 235 56L270 35A187 187 0 0 1 527 209V249L492 270L454 270V230A149 149 0 0 0 156 230V270Z',paper);
          path('M156 270L191 249V209A149 149 0 0 1 255 87Q147 105 144 230Z',tan);
          path('M492 270V230Q492 134 416 80L451 59Q527 115 527 209V249Z',tan,none);
          draw('M451 59Q527 115 527 209V249L492 270');
          line([492,230],[527,209],guide,1.8);
        }
        if(b){
          path('M118 270V230A187 187 0 0 1 492 230V270H454V230A149 149 0 0 0 156 230V270Z',c?bone:none);
          if(c)draw('M156 270V230A149 149 0 0 1 305 81',red,4);
        }break;
      }
      case 'I18': {
        dash([48,170],[592,170]);
        const end=()=>{for(const [x,o] of [[115,1],[320,0],[525,-1]]){
          const a=[x-14*o,170-96*o],z=[x+14*o,170+96*o];
          line(a,z,ink,3.6);if(o){dot(a,6);dot(z,5,sage)}else dot([320,170],5.5)}};
        if(c){
          path('M101 74C230 69 279 126 320 170C271 220 215 256 129 266Z',rose);
          path('M320 170C386 241 440 275 539 266L511 74C404 73 363 119 320 170Z',sage);
          path('M129 266C215 256 271 220 320 170C363 119 404 73 511 74L513 83C404 82 370 131 323 180C283 230 214 268 132 276Z',tan,ink,2.4);
          draw('M101 74C230 69 279 126 320 170C386 241 440 275 539 266',red,4);
        }else if(b){
          draw('M101 74C230 69 279 126 320 170C386 241 440 275 539 266',red,3.8);
          draw('M129 266C215 256 271 220 320 170C363 119 404 73 511 74',guide,3.8);
        }
        end();break;
      }
      case 'I19': {
        hull([[188,87],[395,87],[395,298],[188,298]],71,-49);
        const x=291,y=195,rx=79,ry=70,dx=25,dy=-17;
        if(!b)rect(x-rx,y-ry,rx*2,ry*2,none,guide,2,'6 5');
        oval(x,y,rx,ry,c?ink:paper);
        if(c)for(let i=0;i<21;i++){
          const a=1.18+.116*i;
          line([x+.94*rx*Math.cos(a),y+.94*ry*Math.sin(a)],[x+.39*rx*Math.cos(a)+6,y+.39*ry*Math.sin(a)-5],guide,1.8);
        }
        if(b){
          // Exact lens between two translated ellipses. Kept local to avoid clip IDs.
          const d=Math.hypot(dx/rx,dy/ry),f=Math.sqrt(1-d*d/4)/d;
          const p=[x+dx/2+rx*dy/ry*f,y+dy/2-ry*dx/rx*f];
          const q=[x+dx/2-rx*dy/ry*f,y+dy/2+ry*dx/rx*f];
          const arc='A'+rx+' '+ry+' 0 0 1 ';
          path('M'+xy(q)+arc+xy(p)+arc+xy(q)+'Z',c?sage:paper,c?ink:red,3.2);
          if(!c){dash([x,y],[x+dx*3,y+dy*3]);dot([x,y]);dot([x+dx,y+dy])}
          else{
            oval(x+25,y-17,42,37,tan);oval(x+25,y-17,25,22,fire);oval(x+25,y-17,12,10,ink);
            draw('M214 198Q218 247 274 264',ink,4);
            for(const j of [204,379])for(const k of [103,282])dot([j,k],4,guide);
          }
        }break;
      }
      case 'I20': {
        const base=[[105,224],[451,224],[535,119],[189,119]];
        const x=y=>325-.39*(y-166);
        const tubeSide=(a,z,f,s,w=3)=>{
          path('M'+xy([x(a)-36,a])+'L'+xy([x(z)-36,z])+'A36 14 0 0 0 '+xy([x(z)+36,z])+'L'+xy([x(a)+36,a])+'Z',f,s,w);
        };
        if(c){tubeSide(178,284,bone,ink);draw('M253 257L243 284A36 14 0 0 0 315 284',ink,3.5)}
        poly([[105,224],[451,224],[451,247],[105,247]],tan);
        poly([[451,224],[535,119],[535,142],[451,247]],sage);
        poly(base,c?paper:none);
        if(!c){
          dash([x(27),27],[x(313),313]);
          tubeSide(62,284,none,guide,2.6);
          if(b){
            oval(x(166),166,37,20,none,red,3.8);
            oval(x(189),189,37,20,none,guide,2,'6 6');
            for(const i of [-36,36])dash([x(166)+i,166],[x(247)+i,247],red);
          }
        }else {
          oval(x(166),166,44,22,tan);
          tubeSide(62,166,bone,ink);
          draw('M289 166A36 14 0 0 0 361 166',red,4);
          draw('M245 247H343',ink,5);
        }
        oval(x(62),62,36,14,paper);oval(x(62),62,27,9,b?tan:none,guide,2);break;
      }
      case 'J3': {
        hull([[126,274],[359,274],[373,288],[373,307],[112,307],[112,288]],79,-40);
        tube(278,236,51,14,20,tan,paper);
        oval(278,236,35,9,rose,guide,2);
        if(b){
          const arm='M278 236V202Q278 189 268 178L212 120Q199 104 223 102L403 113';
          draw(arm,ink,23);draw(arm,bone,16);
          for(const [x,y,r] of [[212,110,26],[404,113,22]]){
            oval(x,y,r,r,tan);oval(x,y,r*.61,r*.61,rose);dot([x,y],4,ink);
          }
        }
        if(c){
          rot(429,139,26,()=>{
            oval(421,139,78,111,tan);oval(432,139,78,111,rose);
            oval(432,139,66,99,paper);oval(437,140,60,95,sage,ink,2.5);
            draw('M394 149L451 77M396 173L462 90M433 193L473 141',paper,5);
            draw('M391 55Q367 76 366 139',red,4);
          });
          draw('M263 239Q277 246 292 239M209 136Q228 138 238 117',ink,4.5);
        }break;
      }
      case 'I21': {
        const spine='M125 91C180 105 147 173 251 196S430 255 553 170';
        if(!c){
          draw(spine,red,4);dot([125,91],6);dot([553,170],6);
          oval(137,92,51,48,none,b?ink:guide,2.8);
          if(b){
            rot(245,185,28,()=>oval(245,185,104,79));
            rot(391,220,-9,()=>oval(391,220,82,57));
            trace('M116 51Q158 76 115 128M87 82Q128 98 181 74');
          }else arrow([510,194],[545,174]);
        }else{
          path('M463 219Q511 120 576 128Q611 134 545 184L495 222Z',sage);
          path('M87 85C93 42 150 27 180 66C208 104 235 100 289 127C357 161 386 212 473 197L514 181Q527 186 516 203C484 242 445 272 343 276C245 280 153 259 140 186Q128 134 96 119Q64 108 87 85Z',bone);
          path('M483 207Q557 157 588 174Q580 213 508 222Q476 228 457 240',tan);
          draw('M512 212Q542 200 563 184M507 175Q520 159 541 148',guide,2);
          path('M185 162C208 145 235 185 249 226Q265 268 219 232L187 205',tan);
          path('M80 89Q72 99 89 111Q114 128 127 111Q136 99 113 90Z',paper,none);
          oval(121,76,7,8,ink);dot([123,73],2,paper);oval(84,91,8,5,ink);
          draw('M83 96Q91 111 105 99M100 103L71 120M103 107L79 128M108 109L94 134',ink,2);
          for(const [x,y,k] of [[151,89,4],[171,99,5],[181,110,3],[254,150,5],[277,162,7],[290,179,4],[300,161,4],[340,188,7],[355,196,3],[377,218,4],[418,222,6]])dot([x,y],k,guide);
          draw('M140 186Q155 259 256 270M471 233Q498 207 520 188',red,4);
        }break;
      }
      case 'I22': {
        path('M316 61C365 36 381 90 397 141C412 184 466 219 426 269C389 316 274 317 218 280C156 239 211 176 234 153C268 121 259 42 316 61Z',c?bone:paper);
        const lat='M259 105Q300 138 386 109M214 177Q294 243 416 179M200 252Q275 309 437 242';
        draw(lat,guide,2.4);
        if(!c)trace('M259 105Q312 82 386 109M214 177Q323 127 416 179M200 252Q298 198 437 242');
        if(b)draw('M316 61C347 93 378 165 375 213Q371 289 320 306',c?guide:red,3.3);
        if(c){
          draw('M293 53Q317 75 340 50',ink,3);
          path('M314 60Q312 33 338 16L347 21Q323 36 322 60Z',tan);
          path('M325 38Q370 12 399 46Q363 56 325 38Z',sage);
          draw('M333 39Q358 36 384 44',ink,1.8);
          for(const [x,y] of [[354,119],[375,199],[351,270]]){
            rot(x,y,18,()=>oval(x,y,8,10,fire,red,2));
          }
          draw('M215 227Q222 203 238 193',paper,7);
        }break;
      }
      case 'I23': {
        const left='M455 84L337 84A87 87 0 0 0 337 258L455 258';
        path('M455 37H337A134 134 0 0 0 337 305H455Q524 258 455 211H337A40 40 0 0 1 337 131H455Q524 84 455 37Z',c?bone:paper);
        if(!c)path(left,none,red,2.8,'8 7');
        if(b){
          for(let i=0;i<=6;i++){
            const t=30*i;
            rot(337,171,-t,()=>{
              draw('M337 37Q301 75 337 131',guide,2.3);
              if(!c)trace('M337 37Q370 84 337 131');
            });
          }
          draw('M404 37Q375 90 404 131M404 211Q375 257 404 305',guide,2.2);
        }
        if(c){
          draw('M311 141Q284 125 275 102M300 179Q260 186 253 150',red,3.6);
          draw('M307 40A134 134 0 0 0 212 218',ink,5);
        }break;
      }
      case 'I24': {
        line([76,276],[564,276],guide,2);
        if(!c){oval(320,158,135,118,none,guide,2,'7 6');arrow([320,23],[320,96])}
        if(c)oval(322,279,145,9,type,none);
        if(b){
          path('M192 276C126 266 106 224 132 191C154 163 185 161 202 140C222 95 269 120 320 133C387 132 393 93 452 154C541 187 560 260 452 276Z',bone);
          if(!c){arrow([163,229],[97,229]);arrow([477,229],[543,229]);line([192,276],[452,276],red,4)}
          else {
            draw('M167 250Q243 219 279 158M171 232Q216 221 248 182M473 256Q401 216 380 163M478 226Q428 210 421 188M301 255Q312 224 306 196',guide,2.3);
            draw('M220 165Q254 127 301 148T414 145',ink,2.6);
            draw('M165 268Q179 276 201 276H452Q483 270 489 264',red,4);
            draw('M221 139Q267 118 302 141T402 134',paper,6);
          }
        }
        break;
      }
      case 'I25': {
        const shoulder=[175,113],elbow=[272,185],paw=[410,184];
        if(!c)seg([shoulder,elbow,paw],guide,2,'7 6');
        if(b){
          path('M143 157Q186 222 261 226Q316 225 304 165L225 83Q163 83 143 157Z',c?bone:none,c?ink:guide);
          oval(175,113,62,65,c?bone:none,ink);
          path('M171 163C231 176 258 124 220 80',c?bone:none,c?bone:guide,c?6:2);
          draw('M185 200Q223 196 248 110',guide,2.3);
          path('M274 143Q350 126 402 111L397 272L267 226Q239 179 274 143Z',c?tan:none,ink,3);
          if(!c)oval(272,185,37,42,none,guide,2,'6 6');
          draw('M313 136C289 143 289 215 308 238M347 127C321 156 323 225 340 251',guide,2.5);
        }else {
          oval(...shoulder,62,65);oval(...elbow,37,42);
          dot(shoulder);dot(elbow);
        }
        if(c){
          path('M343 235C315 218 306 165 328 141Q316 108 344 98Q369 62 403 85Q434 61 466 93Q502 90 505 127C546 169 524 199 516 221C502 279 395 323 343 235Z',bone);
          path('M368 218Q367 195 388 188Q417 142 443 180Q481 181 476 215Q485 254 439 246Q358 276 368 218Z',rose);
          for(const [x,y,k] of [[349,147,-23],[390,123,-10],[438,120,7],[485,145,22]]){
            rot(x,y,k,()=>oval(x,y,17,25,fire));
          }
          draw('M324 149Q308 192 343 235Q363 259 399 270',red,4.6);
        }else {
          oval(...paw,106,104);
          if(b)trace('M314 141Q389 189 510 142M414 81Q383 181 414 285');
          dot(paw);
        }break;
      }
      case 'I26': {
        const trunk='M116 294Q156 188 280 177C375 165 458 122 540 38';
        const limbs='M187 211Q208 140 174 53M361 155Q386 116 376 37';
        if(!b){draw(trunk,ink,4);draw(limbs,red,3);dot([187,211]);dot([361,155])}
        else{
          path('M88 281Q105 232 142 207C185 177 190 123 170 43C201 80 210 142 204 165Q208 177 230 168C261 157 314 168 342 142Q376 104 376 30C395 51 395 101 387 119Q431 119 548 31Q452 151 365 171Q323 191 247 201C195 207 169 255 142 302Z',bone);
          rot(115,292,21,()=>oval(115,292,30,11,tan,ink,2.7));
          if(!c){path(trunk,none,guide,2,'7 7');path(limbs,none,guide,2,'7 7')}
          else {
            draw('M107 243Q147 272 159 259M130 217Q157 232 174 238M217 173Q234 186 225 207M260 162Q278 175 267 198M299 157Q324 166 312 187M392 118Q405 132 408 154M443 101Q455 117 453 130',guide,2.3);
            draw('M184 117Q199 125 204 115M174 165Q184 183 207 173M351 134Q380 134 384 109M373 94Q382 85 391 85',red,3.2);
            draw('M152 223Q180 200 188 187M327 174Q348 164 374 154',ink,2);
          }
        }break;
      }
      case 'I27': {
        const spine='M78 286C186 255 220 146 328 127Q427 106 506 138Q536 141 551 105';
        if(b){
          path('M337 126Q363 200 493 197Q551 157 551 105Q465 64 337 126Z',bone);
          path('M116 270C151 208 208 80 342 58Q488 37 551 105Q510 103 493 197Q414 144 364 207Q264 290 116 270Z',sage);
          path('M493 197Q532 168 551 105Q510 103 493 197Z',rose);
        }
        draw(spine,b?ink:red,3.6);
        const ribs=['M166 186Q218 231 232 267','M232 111Q282 145 298 245','M339 59Q387 109 367 205','M442 61Q476 90 443 168','M510 140Q523 155 536 146'];
        ribs.forEach((d,i)=>{if(!b||c)draw(d,b?type:guide,b?2.1:2.8)});
        if(c){
          draw('M140 225Q172 232 186 270M199 147Q250 161 263 260M290 78Q333 110 334 227M395 55Q440 100 407 176M480 76Q510 110 473 179',type,1.8);
          draw('M493 197Q510 103 551 105',red,4.7);
        }
        if(!b)dot([551,105]);break;
      }
      case 'I28': {
        rot(320,170,29,()=>{
          const egg='M320 33C381 33 414 131 414 205C414 264 381 298 320 298C259 298 226 264 226 205C226 131 259 33 320 33Z';
          path(egg,c?tan:paper);
          if(!c)dash([320,9],[320,322],red);
          const tiers=[[67,47],[97,66],[130,80],[166,90],[202,94],[238,88],[263,66]];
          if(!c)for(const [y,w] of tiers){
            draw('M'+(320-w)+' '+y+'q'+w+' 36 '+2*w+' 0',guide,2);
            trace('M'+(320-w)+' '+y+'q'+w+' -28 '+2*w+' 0');
          }
          if(b){
            for(let i=tiers.length-1;i>=0;i--){
              const [y,w]=tiers[i],k=w/94;
              for(let j=i%2?-1.5:-2;j<=2;j++){
                if(!c&&Math.abs(j)>1.6)continue;
                const m=Math.sin(j*.57),x=320+w*.84*m,r=(.65+.35*k)*(c?Math.cos(j*.57)*25:24),v=y+14*(1-m*m);
                const lit=c&&(i===3&&j===.5||i===2&&j===1||i===4&&j===1);
                const sw=lit?fire:Math.abs(j)>=1.5?tan:bone;
                const s=lit?red:ink;
                frame(x,v,.77+.24*k,()=>{
                  path('M0 -28Q'+(-r*1.34)+' -16 '+(-r)+' 10Q'+(-r*.65)+' 22 0 26Q'+(r*.65)+' 22 '+r+' 10Q'+r*1.34+' -16 0 -28Z',c?sw:paper,s,2.6);
                  draw('M'+(-r*.68)+' 9Q0 22 '+(r*.68)+' 9',lit?ink:guide,1.7);
                });
              }
            }
            if(c)path('M312 298L317 310L335 305L332 297',tan);
          }
        });
        break;
      }
      case 'I29': {
        rot(320,170,-16,()=>{
          const roots=[[271,101],[369,101],[254,127],[386,127],[264,149],[376,149]];
          const legs=[
            [[230,77],[231,41],[195,33]],[[409,65],[419,42],[455,48]],
            [[207,131],[185,89],[150,89]],[[447,124],[467,83],[489,67]],
            [[201,191],[217,245],[188,264]],[[439,181],[440,238],[469,253]]
          ];
          if(c){
            legs.forEach((points,i)=>{
              const [p,q,r]=points;
              seg([roots[i],p,q],ink,10);seg([roots[i],p,q],tan,5);line(q,r,ink,4);
              oval(...p,7,7,fire,ink,2);
              dot(r,3.8,ink);
            });
            draw('M304 59Q283 23 264 27M339 58Q354 21 385 22');
            dot([264,27],5,ink);dot([385,22],5,ink);
          }
          oval(320,76,40,28,c?tan:paper);
          path('M320 108C380 108 418 206 383 266Q331 329 263 268C213 213 256 108 320 108Z',c?sage:paper);
          path('M251 139Q252 86 300 86H340Q386 86 389 139Q321 162 251 139Z',c?bone:paper);
          if(!c)trace('M320 43C304 106 360 165 344 288');
          if(b&&!c)trace('M271 101Q320 115 369 101M254 127Q320 145 386 127M264 143Q320 154 376 143');
          if(b)draw('M329 151Q363 207 344 292',c?ink:red,3.5);
          if(c){
            for(const x of [290,350])oval(x,69,7,8,ink,none);
            for(const [x,y,r] of [[287,174,9],[271,216,11],[301,252,10],[374,175,7],[389,209,6],[372,250,9]])
              oval(x,y,r,r+3,ink,none);
            draw('M252 139Q330 164 389 139',red,4);
          }
          if(b)roots.forEach(p=>oval(...p,6.6,6.6,c?fire:rose,red,2));
        });
        break;
      }
      case 'I30': {
        line([40,290],[596,290],guide,2);
        function sprout(x,turn,finish){
          frame(x,0,1,()=>{
            if(finish)path(turn?'M-8 142Q-125 151 -77 76Q-46 68 -8 142Z':'M-8 142Q-135 124 -128 72Q-73 61 -8 142Z',rose);
            if(finish)path(turn?'M-18 229Q-68 263 -91 286Q-51 298 -13 280L32 245Z':'M-17 223Q-55 274 -105 285Q-31 299 -12 278L19 242Z',tan);
            path('M0 115C36 135 91 142 91 209C91 284 -90 287 -90 209C-90 140 -40 137 0 115Z',finish?bone:paper);
            if(!finish)trace('M-90 209Q-32 166 91 209M0 115Q-85 227 9 264');
            if(finish){
              path(turn?'M-10 120Q-17 14 122 37Q64 109 -10 120Z':'M-10 120Q-33 30 80 27Q88 106 -10 120Z',sage);
              draw(turn?'M-10 120Q41 53 97 47':'M-10 120Q5 78 48 46',guide,2);
              draw(turn?'M-20 136Q-52 86 -72 89':'M-20 136Q-72 92 -110 89',red,2.4);
              oval(turn?-65:-73,190,8,10,ink);
              if(turn)oval(0,191,9,10,ink);
              draw(turn?'M-49 211Q-35 225 -19 209':'M-89 209Q-76 222 -61 211',ink,3);
              draw('M-37 140Q-4 151 25 135',red,3);
            }
            if(!turn||!finish)path(turn?'M0 115Q-85 227 9 264':'M0 115Q-159 198 -23 261',none,guide,2,'6 6');
            if(turn&&!finish){
              dash([-90,174],[89,179]);dot([-65,190]);dot([0,191]);dot([-8,126]);dot([-24,254]);
            }
          });
        }
        sprout(b?164:320,false,true);
        if(b){sprout(456,true,c);arrow([283,163],[336,163]);text(164,322,'Side');text(456,322,'Turned')}
        break;
      }
      case 'J4': {
        const shell='M208 194C217 83 309 35 412 109C485 174 479 253 341 244Q203 253 208 194Z';
        const tentacle='M241 139C146 126 159 38 112 43C48 52 60 130 93 119C128 109 105 80 97 96';
        const limbs=[
          [[283,193],[202,196],[150,277],[121,281]],
          [[373,198],[450,176],[506,258],[536,258]],
          [[290,220],[214,251],[205,292],[163,292]],
          [[371,207],[434,232],[407,292],[451,292]]
        ];
        function leg(pts){
          const [a,p,q,w]=pts;
          seg(pts,ink,18);seg(pts,bone,12);
          oval(...p,13,13,rose);oval(...q,10,10,tan);
          line(q,w,ink,6);
        }
        if(b){
          line([74,293],[560,293],guide,2);leg(limbs[0]);leg(limbs[1]);
          draw(tentacle,ink,13);draw(tentacle,fire,7);
        }else {
          line([74,293],[560,293],guide,2);path(tentacle,none,guide,2,'7 6');
          limbs.forEach(p=>seg(p,guide,2,'7 6'));
        }
        path(shell,c?sage:bone);
        if(!c){draw('M326 81Q238 152 281 243',red,3.4);trace('M209 152Q305 229 451 161')}
        if(c){
          path('M208 175Q289 116 436 135Q461 141 459 178Q341 155 257 203L210 215Z',tan);
          path('M221 136Q304 82 414 109Q445 130 449 148Q349 112 207 176Z',bone);
          draw('M229 126Q270 106 320 106',paper,6);
          draw('M207 176Q349 112 449 148',ink,4);
          path('M208 191Q210 141 267 142Q308 145 298 211Q253 240 210 210Z',rose);
          oval(239,174,28,27,ink,ink,4);oval(238,171,17,18,fire,none);
          oval(234,171,10,12,ink,none);dot([231,165],5,paper);
          draw('M246 208Q258 218 272 207',ink,3);
        }
        if(b){leg(limbs[2]);leg(limbs[3])}
        if(c){
          for(const p of [limbs[2][0],limbs[3][0]]){
            oval(...p,18,18,bone);oval(...p,9,9,fire);
          }
          line([165,293],[215,293],ink,5);line([398,293],[453,293],ink,5);
          draw('M210 173Q212 149 234 146',red,5);
        }
        break;
      }
      default:return '';
    }
    const title=(window.INTERMEDIATE||[]).find(r=>r.id===id)?.title||'Intermediate drawing';
    const safe=title.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 640 340" role="img" aria-label="${safe}, step ${n} of 3" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>`;
  };
})();
