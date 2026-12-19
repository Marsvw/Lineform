'use strict';
// The sheet travels with its strokes through drafts, saved attempts and JSON backups.
// Each edit replaces the stroke array. Undo snapshots share all untouched points.
const StudioTools=(()=>{
 const maxLayers=6, clamp=(n,min,max)=>Math.min(max,Math.max(min,n)), radians=n=>n*Math.PI/180;
 const baseLayer=id=>({id,name:'Layer '+id,opacity:1,hidden:false,clip:false});
 const meta=list=>list.at(-1)?.tool==='sheet'?list.at(-1):null;
 const body=list=>meta(list)?list.slice(0,-1):list;
 const layers=list=>meta(list)?.layers||[baseLayer(1)];
 const reference=list=>meta(list)?.ref||null;
 // Use the same visibility rules for assessment and rendering. The construction
 // layer is separate and can stay visible when every ink layer is hidden.
 function visibleLayers(list){
  const ids=new Set();
  let below=false;
  for(const l of layers(list)){
   below=!l.hidden&&l.opacity>0&&(!l.clip||below);
   if(below)ids.add(l.id)
  }
  return ids
 }
 function marks(list){
  const ids=visibleLayers(list),guides=!list.at(-1)?.hideGuides;
  return list.filter(x=>!x.mask&&(x.tool==='ink'&&ids.has(x.layer??1)||x.tool==='guide'&&guides))
 }
 function hasImage(list){
  const ids=visibleLayers(list);
  return list.some(x=>x.tool==='image'&&ids.has(x.layer??1))
 }
 const imageURL=v=>typeof v==='string'&&v.length<10000000&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(v);
 const num=(n,a,b)=>Number.isFinite(n)&&n>=a&&n<=b, bool=v=>typeof v==='boolean';
 function valid(list){
  if(!Array.isArray(list))return false;
  const info=meta(list),ls=layers(list);
  if(!Array.isArray(ls)||!ls.length||ls.length>maxLayers||!ls.every((l,j)=>
   l&&Number.isSafeInteger(l.id)&&l.id>0&&typeof l.name==='string'&&l.name.length<=40&&num(l.opacity,0,1)&&bool(l.hidden)&&bool(l.clip)&&(j||!l.clip)))return false;
  const ids=new Set(ls.map(l=>l.id));
  if(ids.size!==ls.length||info&&(!ids.has(info.active)||info.ref!=null&&!imageURL(info.ref)))return false;
  return body(list).every(s=>{
   if(!s||typeof s!=='object'||s.tool!=='guide'&&!(s.tool==='eraser'&&s.guideOnly===true)&&!ids.has(s.layer??1))return false;
   if(s.guideOnly!==undefined&&(s.tool!=='eraser'||!bool(s.guideOnly)))return false;
   if(s.tool==='image')return imageURL(s.src);
   if(s.tool==='move')return num(s.x,0,CW)&&num(s.y,0,CH)&&num(s.w,1,CW-s.x)&&num(s.h,1,CH-s.y)&&num(s.dx,-CW,CW)&&num(s.dy,-CH,CH)&&num(s.angle,-180,180)&&num(s.scale,.1,4);
   return ['ink','guide','eraser'].includes(s.tool)&&(!s.col||typeof s.col==='string'&&/^#[0-9a-f]{6}$/i.test(s.col))&&
    (s.alpha===undefined||num(s.alpha,.01,1))&&(s.soft===undefined||bool(s.soft))&&(!s.mask||['hide','show'].includes(s.mask))&&
    num(s.size,.01,300)&&Array.isArray(s.pts)&&s.pts.length>0&&s.pts.every(p=>Array.isArray(p)&&p.length===3&&num(p[0],0,CW)&&num(p[1],0,CH)&&num(p[2],0,1))
  })
 }
 function readSheet(s){
  const info=meta(s.strokes);
  s.layers=layers(s.strokes);s.active=info?.active||1;s.ref=reference(s.strokes);
  s.hideGuides=!!s.strokes.at(-1)?.hideGuides
 }
 function init(s){
  Object.assign(s,{undo:[],mode:'draw',tab:'',mask:'',opacity:1,soft:false,zoom:1,panX:0,panY:0,angle:0,sel:null});
  readSheet(s);syncReference()
 }
 function documentList(s,list){
  const needsSheet=s.ref||s.layers.length!==1||JSON.stringify(s.layers[0])!==JSON.stringify(baseLayer(1));
  if(needsSheet)return [...list,{tool:'sheet',layers:s.layers,active:s.active,ref:s.ref,hideGuides:s.hideGuides}];
  if(list.length&&!!list.at(-1).hideGuides!==s.hideGuides)return [...list.slice(0,-1),{...list.at(-1),hideGuides:s.hideGuides}];
  return list
 }
 function persist(){
  const s=studio;s.strokes=documentList(s,body(s.strokes));
   if(s.compared&&!s.help){rememberHelp('Edited after comparing');toast('Edits after seeing the example count as supported practice.')}
  if(s.strokes.length)state.drafts[s.k]=s.strokes;else delete state.drafts[s.k];
  save();refresh()
 }
 function commit(list=body(studio.strokes),repaint=true){
  const s=studio;s.undo.push(s.strokes);if(s.undo.length>100)s.undo.shift();
  s.redo=[];s.strokes=documentList(s,list);
  if(repaint)redraw();persist()
 }
 function history(redo){
  const s=studio,from=redo?s.redo:s.undo,to=redo?s.undo:s.redo;
  // A pending transform is still a preview. Undo it before changing saved ink.
  if(s.sel){s.sel=null;previewMove(s);refresh();return}
  if(!from.length){
   if(redo||!body(s.strokes).length)return;
   to.push(s.strokes);s.strokes=documentList(s,body(s.strokes).slice(0,-1))
  }else{to.push(s.strokes);s.strokes=from.pop()}
  readSheet(s);s.mask='';s.sel=null;s.mode=s.tab==='select'?'select':'draw';
  if(s.hideGuides&&s.tool==='guide')s.tool='ink';
  syncReference();redraw();persist()
 }

 // Draw every stroke in isolation when opacity or softness is requested. Applying
 // alpha at each sampled point would leave dark seams in a slow pen stroke.
 function surface(w=CW,h=CH){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 const ctx=c=>c.getContext('2d');
 function clear(c){const g=ctx(c);g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);return g}
 function buffer(pool,key,w,h){
  const c=pool[key]||(pool[key]=surface(w,h));clear(c);return c
 }
 function trace(g,s){
  g.save();lineStyle(g,s);g.globalCompositeOperation='source-over';
  for(let i=0;i<s.pts.length;i++)segment(g,s,i);
  g.restore()
 }
 function stroke(c,s,pool){
  const g=ctx(c),w=c.width,h=c.height,op=(s.mask?s.mask==='hide':s.tool==='eraser')?'destination-out':'source-over';
  g.save();g.globalCompositeOperation=op;
  if(s.soft||s.alpha<1){
   const tmp=buffer(pool,'stroke',w,h),x=ctx(tmp);
   x.save();x.scale(w/CW,h/CH);trace(x,s);x.restore();
   g.globalAlpha=s.alpha??1;
   const blur=s.soft?Math.max(.7,s.size*.26*w/CW):0;
   if(blur)g.filter='blur('+blur+'px)';
   const spread=s.size*w/CW+blur*4+2;
   let l=w,r=0,t=h,b=0;
   for(let p of s.pts){l=Math.min(l,p[0]*w/CW);r=Math.max(r,p[0]*w/CW);t=Math.min(t,p[1]*h/CH);b=Math.max(b,p[1]*h/CH)}
   const X=Math.max(0,Math.floor(l-spread)),Y=Math.max(0,Math.floor(t-spread)),W=Math.min(w,Math.ceil(r+spread))-X,H=Math.min(h,Math.ceil(b+spread))-Y;
   g.drawImage(tmp,X,Y,W,H,X,Y,W,H)
  }else{
   g.scale(w/CW,h/CH);lineStyle(g,s);g.globalCompositeOperation=op;
   for(let i=0;i<s.pts.length;i++)segment(g,s,i)
  }
  g.restore()
 }
 function move(c,m,pool){
  const w=c.width,h=c.height,a=w/CW,b=h/CH,g=ctx(c);
  const piece=buffer(pool,'piece',w,h),x=m.x*a,y=m.y*b,W=m.w*a,H=m.h*b;
  ctx(piece).drawImage(c,x,y,W,H,x,y,W,H);
  g.save();g.clearRect(x,y,W,H);
  g.translate(x+W/2+m.dx*a,y+H/2+m.dy*b);g.rotate(radians(m.angle));g.scale(m.scale,m.scale);
  g.translate(-x-W/2,-y-H/2);g.drawImage(piece,0,0);g.restore()
 }
 const images=new Map();
 function image(src){
  if(!images.has(src)){
   const im=new Image();im.src=src;images.set(src,im);
   if(images.size>18)images.delete(images.keys().next().value)
  }
  return images.get(src)
 }
 function waitFor(c,list,id,action){
  const pending=[sheetImage(id),...list.filter(x=>x.tool==='image').map(x=>image(x.src))].find(i=>i&&!i.complete);
  if(!pending)return false;
  const key={};c.waiting=key;
  const done=()=>{if(c.waiting===key)action()};
  pending.addEventListener('load',done,{once:true});pending.addEventListener('error',done,{once:true});
  return true
 }
 function apply(c,s,pool){
  if(s.tool==='move')return move(c,s,pool);
  if(s.tool==='image'){
   const im=image(s.src);if(!im.naturalWidth)return;
   const z=Math.min(c.width/im.naturalWidth,c.height/im.naturalHeight),w=im.naturalWidth*z,h=im.naturalHeight*z;
   ctx(c).drawImage(im,(c.width-w)/2,(c.height-h)/2,w,h);return
  }
  stroke(c,s,pool)
 }
 // Layer pixels are cached only for the active sheet. Gallery previews use
 // smaller buffers at their own resolution and release them after composition.
 function compose(c,list,ls,pool,preview){
  const g=clear(c),w=c.width,h=c.height;
  let below=null;
  for(const l of ls){
   if(l.hidden||!l.opacity){below=null;continue}
   if(l.clip&&!below)continue;
   const tag='L'+l.id,maskTag='M'+l.id;
   let pixels=pool[tag],mask=pool[maskTag];
   if(!pixels){
    pixels=pool[tag]=surface(w,h);
    for(const s of list){
     if(s.tool==='sheet'||s.tool==='guide'||s.guideOnly||(s.layer??1)!==l.id)continue;
     if(s.mask&&!mask){mask=pool[maskTag]=surface(w,h);ctx(mask).fillRect(0,0,w,h)}
     apply(s.mask?mask:pixels,s,pool)
    }
   }
   if(preview?.layer===l.id){
    const copy=buffer(pool,'preview',w,h),x=ctx(copy);
    if(preview.mask){
     if(mask)x.drawImage(mask,0,0);else x.fillRect(0,0,w,h);mask=copy
    }else{x.drawImage(pixels,0,0);pixels=copy}
    apply(copy,preview,pool)
   }
   if(mask||l.clip||l.opacity!==1){
    const temp=buffer(pool,below===pool.mergedA?'mergedB':'mergedA',w,h),x=ctx(temp);
    x.save();x.globalAlpha=l.opacity;x.drawImage(pixels,0,0);x.globalAlpha=1;
    x.globalCompositeOperation='destination-in';if(mask)x.drawImage(mask,0,0);if(l.clip)x.drawImage(below,0,0);
    x.restore();pixels=temp
   }
   g.drawImage(pixels,0,0);below=pixels
  }
 }
 function guides(c,list,pool){clear(c);for(const s of list)if(guideStroke(s))stroke(c,s,pool)}
 function paint(c,list,id,level){
  const download=c.id==='saved'&&c.isConnected?dlg.querySelector('[data-act^="png:"]'):null;
  if(waitFor(c,list,id,()=>paint(c,list,id,level))){
   if(download)download.disabled=true;
   return
  }
  paper(c,id,level);
  const pool={},overlay=surface(c.width,c.height),hidden=studio&&list===studio.strokes?studio.hideGuides:list.at(-1)?.hideGuides;
  if(!hidden&&list.some(x=>x.tool==='guide')){guides(overlay,list,pool);ctx(c).drawImage(overlay,0,0)}
  compose(overlay,list,layers(list),pool);ctx(c).drawImage(overlay,0,0);
  for(const x of [...Object.values(pool),overlay])x.width=x.height=1
  if(download)download.disabled=false
 }
 function redraw(){
  const s=studio,c=$('pad');
  if(!c)return;
  paper($('base'),s.id,s.level,s.grid);
  s.loading=waitFor(c,s.strokes,s.id,()=>{if(s===studio){redraw();refresh()}});
  if(s.pool)for(const x of Object.values(s.pool))x.width=x.height=1;
  s.pool={};guides($('guides'),s.strokes,s.pool);compose(c,s.strokes,s.layers,s.pool,s.sel);selectionBox()
 }

 const btn=(a,t,i='',attrs='')=>B('art:'+a,t,i,'artBtn',attrs);
 const icon=(a,i,t,attrs='')=>ib('art:'+a,i,t,attrs);
 const on=v=>'aria-pressed="'+!!v+'"',off=v=>v?'disabled':'';
 const range=(a,label,value,min,max,unit='%')=>'<label class="artRange">'+label+'<output>'+value+unit+'</output><input type="range" min="'+min+'" max="'+max+'" value="'+value+'" data-art-range="'+a+'" aria-label="'+label+'"></label>';
 const tabs=[['brush','paintbrush','Brush'],['layers','layers','Layers'],['view','hand','View'],['select','mouse-pointer-2','Select'],['photo','image','Image']];
 function easel(s){
  return '<div class="easel"><div class="toolbox" role="toolbar" aria-label="Drawing tools">'+
   ib('tool:ink','pencil','Ink (B)')+B('palette','<span id="tone"></span>','','iconbtn','aria-label="Ink colour and greyscale" title="Ink colour and greyscale"')+
   ib('tool:guide','pen-line','Blue construction pen (G)')+ib('hideguides','eye','Show or hide construction layer')+ib('tool:eraser','eraser','Eraser (E)')+
   '<input id="width" type="range" min="1" max="110" aria-label="Stroke width"><output for="width" id="weight"></output><span class="vr"></span>'+
   ib('undo','undo-2','Undo (Ctrl Z)')+ib('redo','redo-2','Redo (Ctrl Y)')+'<span class="vr"></span>'+
   btn('brush','Tools','settings-2','id="artToggle" aria-controls="artPanel"')+icon('layers','layers','Layers')+icon('view','hand','Pan, zoom and rotate')+
   (!s.free?ib('focus','maximize-2','Focus on drawing (F)'):'')+'</div>'+
   '<div class="workZone"><aside id="referencePane" hidden><button data-act="art:inspect" aria-label="Enlarge reference"><img alt="Your reference"></button>'+icon('removeRef','x','Remove reference')+'</aside>'+
   '<div id="viewport"><div class="paper"><canvas id="base" aria-hidden="true" width="1600" height="1000"></canvas><canvas width="1600" height="1000" id="guides" aria-hidden="true"></canvas><canvas width="1600" height="1000" id="pad" aria-label="Drawing surface"></canvas><div id="selectionBox" hidden></div></div></div>'+
   '<aside id="artPanel" aria-label="Studio tools" hidden><div class="artTabs">'+tabs.map(([id,i,t])=>btn(id,t,i)).join('')+'</div><div id="artDetails"></div></aside></div>'+
   '<div class="sheetfoot between"><span id="signal"></span><div class="flex">'+btn('reset','100%','','id="viewRead" title="Reset view"')+B('export','Save PNG','download','help')+'</div></div></div>'
 }
 const active=s=>s.layers.find(x=>x.id===s.active);
 function details(s){
  const l=active(s),j=s.layers.indexOf(l),m=s.sel;
  switch(s.tab){
   case 'brush':return '<div class="artRow">'+btn('hard','Solid','pencil',on(!s.soft))+btn('soft','Soft','paintbrush',on(s.soft))+'</div>'+
    range('opacity','Opacity',Math.round(s.opacity*100),1,100)+
    '<div class="artRow">'+B('grid','Grid','grid-3x3','artBtn',on(s.grid))+B('penonly','Pen only','touchpad-off','artBtn',on(state.opts.pen))+'</div>'+
    '<p>Ink and eraser use this opacity. Blue guides stay on a separate layer.</p>'+B('clear','Clear page','trash-2','artBtn danger',off(!s.strokes.length));
   case 'layers':return '<div class="artRow">'+btn('newLayer','Add','plus',off(s.layers.length>=maxLayers))+icon('raise','chevron-up','Raise layer',off(j===s.layers.length-1))+icon('lower','chevron-down','Lower layer',off(!j))+icon('delete','trash-2','Delete layer',off(s.layers.length===1))+'</div>'+
    '<div class="layerList">'+[...s.layers].reverse().map(x=>'<div class="layerRow">'+icon('eye-'+x.id,x.hidden?'eye-off':'eye',(x.hidden?'Show ':'Hide ')+'layer '+x.id)+btn('pick-'+x.id,(x.clip?'↳ ':'')+esc(x.name),'',on(l.id===x.id))+'</div>').join('')+'</div>'+
    range('layerOpacity','Layer opacity',Math.round(l.opacity*100),0,100)+
    '<div class="artRow">'+btn('rename','Rename')+btn('clip','Clip below','',on(l.clip)+' '+off(!j))+'</div>'+
    '<div class="artRow">Mask '+btn('hide','Hide','',on(s.mask==='hide'))+btn('show','Reveal','',on(s.mask==='show'))+'</div>'+
    '<p>'+(s.mask?'Paint to '+(s.mask==='hide'?'hide areas':'restore hidden areas')+'. Tap Ink to finish.':'Clip keeps paint inside the layer below. Masks hide marks without erasing them.')+'</p>';
   case 'view':return '<div class="artRow">'+btn('pan',s.mode==='pan'?'Drawing mode':'Pan','hand',on(s.mode==='pan'))+btn('reset','Reset','rotate-ccw')+'</div>'+
    range('zoom','Zoom',Math.round(s.zoom*100),25,800)+range('angle','Rotation',Math.round(s.angle),-180,180,'°')+
    '<div class="artRow">'+btn('out','Zoom out','zoom-out')+btn('in','Zoom in','zoom-in')+'</div>'+
    '<p>Pinch and twist with two fingers. Use the wheel to zoom or hold Space and drag to pan. Your PNG keeps its original orientation.</p>';
   case 'select':return m?'<div class="artRow">'+btn('apply','Apply','check')+btn('cancel','Cancel','x')+'</div>'+
    range('scale','Scale',Math.round(m.scale*100),10,400)+range('turn','Rotate',Math.round(m.angle),-180,180,'°')+
    '<p>Drag to move the selected pixels. Anything outside the page is cropped.</p>':
    '<div class="artRow">'+btn('selectAll','Whole layer','layers')+btn('cancel','Cancel')+'</div><p>Drag a box around part of '+esc(l.name)+'. Then drag to move it, or adjust its scale and angle. The mask stays in place.</p>';
   case 'photo':return btn('importRef',s.ref?'Replace reference':'Add reference','image')+
    '<p>Keep an image beside the canvas. It stays in your local drawing and backup, outside the exported PNG.</p>'+
    btn('importArt','Import as artwork','upload',off(s.layers.length>=maxLayers))+
    '<p>Add your drawing as an editable layer. Included in the saved picture and PNG.</p>'+
    (s.ref?btn('removeRef','Remove reference','x'):'')+'<p>PNG, JPEG or WebP · Up to 20 MB</p>';
   default:return ''
  }
 }
 function panel(s){
  const p=$('artPanel'),tab=s.tab;
  p.hidden=!tab;$('artToggle').setAttribute('aria-expanded',String(!!tab));
  if(tab){
   const title=tabs.find(t=>t[0]===tab)[2];
   $('artDetails').innerHTML='<div class="between"><b>'+title+'</b>'+icon('close','x','Close tools')+'</div>'+details(s);
   p.querySelectorAll('.artTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.act==='art:'+tab))
  }
  app.querySelectorAll('.toolbox [data-act^="art:"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.act==='art:'+tab));
  app.querySelector('.workZone').classList.toggle('withPanel',!!tab);
  $('viewport').classList.toggle('panning',s.mode==='pan');
  $('viewport').classList.toggle('selecting',s.mode==='select')
 }
 function refresh(){
  const s=studio;if(!s||!$('pad'))return;
  const width=s.widths[s.tool],set=(a,k,v)=>app.querySelector('[data-act="'+a+'"]')?.setAttribute(k,v);
  for(const tool of Object.keys(s.widths))set('tool:'+tool,'aria-pressed',s.tool===tool&&s.mode==='draw'&&!s.mask);
  set('grid','aria-pressed',s.grid);set('penonly','aria-pressed',state.opts.pen);set('focus','aria-pressed',s.focus);
  $('tone').style.background=s.col;$('guides').hidden=s.hideGuides;app.querySelector('.paper').style.filter=s.grey?'grayscale(1)':'';
  set('hideguides','aria-pressed',s.hideGuides);
  app.querySelector('[data-act="hideguides"]').innerHTML=I(s.hideGuides?'eye-off':'eye');
  $('width').max=s.tool==='eraser'?180:s.tool==='ink'?220:22;$('width').value=width;$('weight').textContent=width;
  app.querySelector('[data-act="undo"]').disabled=!(s.sel||s.undo.length||body(s.strokes).length);
  app.querySelector('[data-act="redo"]').disabled=!!s.sel||!s.redo.length;
  const mark=s.mode==='pan'?'Pan':s.mode==='select'?'Select':s.mask?'Mask · '+(s.mask==='hide'?'Hide':'Reveal'):s.tool==='guide'?'Guides':s.layers.length>1?esc(active(s).name):s.soft?'Soft brush':'';
  $('signal').innerHTML=I(unsafe?'triangle-alert':state.opts.pen?'pen-tool':'hard-drive',16)+(state.opts.pen?'Pen only · ':'')+
   (unsafe?'Storage unavailable':s.loading?'Opening image…':mark?mark+(s.opacity<1?' · '+Math.round(s.opacity*100)+'%':''):s.strokes.length?'Autosave on':'Ready to draw');
  $('pad').classList.toggle('erase',s.tool==='eraser');panel(s)
 }
 function syncReference(){
  const el=$('referencePane'),im=el.querySelector('img');
  el.hidden=!studio.ref;
  if(studio.ref)im.src=studio.ref;else im.removeAttribute('src')
 }
 function editLayer(props){
  const s=studio;s.layers=s.layers.map(l=>l.id===s.active?{...l,...props}:l)
 }
 function addLayer(source){
  const s=studio;if(s.layers.length>=maxLayers){toast('Up to six layers per drawing.');return}
  const id=Math.max(...s.layers.map(l=>l.id))+1,l=baseLayer(id);
  if(source)l.name='Artwork';
  const index=s.layers.indexOf(active(s))+1;
  s.layers=s.layers.slice();s.layers.splice(index,0,l);s.active=id;s.mask='';s.tool='ink';
  const list=body(s.strokes).slice();
  if(source)list.push({tool:'image',src:source,layer:id});
  commit(list)
 }
 function importImage(ref){
  const s=studio,input=document.createElement('input');
  input.type='file';input.accept='image/png,image/jpeg,image/webp';
  input.onchange=async()=>{
   const file=input.files?.[0];if(!file)return;
   if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>20*1024*1024){toast('Choose a PNG, JPEG or WebP up to 20 MB.');return}
   const im=new Image(),url=URL.createObjectURL(file);
   try{
    im.src=url;await im.decode();
    if(s!==studio||s.pointer!=null)return;
    const z=Math.min(1,CW/im.naturalWidth,CH/im.naturalHeight),c=surface(Math.max(1,Math.round(z*im.naturalWidth)),Math.max(1,Math.round(z*im.naturalHeight)));
    ctx(c).drawImage(im,0,0,c.width,c.height);
    const src=c.toDataURL(file.type==='image/jpeg'?'image/jpeg':'image/png',.94);
    if(!imageURL(src))throw Error();
    if(ref){s.ref=src;syncReference();s.tab='';commit(body(s.strokes),false)}
    else{s.tab='layers';addLayer(src)}
   }catch{toast('Could not open that image. Try a smaller PNG or JPEG.')}
   finally{URL.revokeObjectURL(url)}
  };
  input.click()
 }

 function selectionBox(){
  const el=$('selectionBox'),m=studio.sel;
  if(!el)return;el.hidden=!m;
  if(m)Object.assign(el.style,{left:(m.x+m.dx)/CW*100+'%',top:(m.y+m.dy)/CH*100+'%',width:m.w/CW*100+'%',height:m.h/CH*100+'%',transform:'rotate('+m.angle+'deg) scale('+m.scale+')'})
 }
 const selection=(s,x,y,w,h)=>({tool:'move',layer:s.active,x,y,w,h,dx:0,dy:0,scale:1,angle:0});
 function previewMove(s){
  compose($('pad'),s.strokes,s.layers,s.pool,s.sel);selectionBox()
 }
 function leaveMode(s){
  s.mode='draw';
  if(s.sel){s.sel=null;previewMove(s)}
 }
 function back(){
  const s=studio;if(!s||(!s.tab&&s.mode==='draw'&&!s.mask))return false;
  leaveMode(s);s.tab='';s.mask='';refresh();return true
 }
 function view(s){
  const el=app.querySelector('.paper'),v=$('viewport');
  s.zoom=clamp(s.zoom,.25,8);s.angle=((s.angle+540)%360)-180;
  // Keep the artwork within reach after window, sidebar and orientation changes.
  const cs=Math.abs(Math.cos(radians(s.angle))),sn=Math.abs(Math.sin(radians(s.angle)));
  const mx=Math.max(0,v.clientWidth/2+s.zoom*(cs*el.offsetWidth+sn*el.offsetHeight)/2-32);
  const my=Math.max(0,v.clientHeight/2+s.zoom*(sn*el.offsetWidth+cs*el.offsetHeight)/2-32);
  s.panX=clamp(s.panX,-mx,mx);s.panY=clamp(s.panY,-my,my);
  el.style.transform='translate('+s.panX+'px,'+s.panY+'px) rotate('+s.angle+'deg) scale('+s.zoom+')';
  $('viewRead').textContent=Math.round(s.zoom*100)+'%'+(Math.abs(s.angle)>.5?' · '+Math.round(s.angle)+'°':'');
  if(s.tab==='view')for(const [name,value,unit] of [['angle',s.angle,'°'],['zoom',s.zoom*100,'%']]){
   const e=$('artDetails').querySelector('[data-art-range="'+name+'"]');if(!e)continue;
   e.value=Math.round(value);e.previousElementSibling.textContent=Math.round(value)+unit
  }
 }
 function reset(s){s.zoom=1;s.panX=s.panY=s.angle=0;view(s)}
 function action(a,b){
  const s=studio;
  if(a==='tool'||a==='palette'){leaveMode(s);s.mask='';if(s.tab==='select')s.tab='';return false}
  if(a==='undo'||a==='redo'){history(a==='redo');return true}
  if(a==='wipe'){
   close();s.layers=[baseLayer(1)];s.active=1;s.mask='';s.ref=null;s.sel=null;s.mode='draw';s.hideGuides=false;
   syncReference();commit([]);return true
  }
  if((a==='review'||a==='export')&&(s.loading||s.sel)){
   toast(s.loading?'Wait for the image to open.':'Apply or cancel the selection first.');return true
  }
  if(a!=='art')return false;
  const l=active(s),i=s.layers.indexOf(l);
  if(tabs.some(t=>t[0]===b)){
   if(s.tab!==b)leaveMode(s);
   const same=s.tab===b;
   if(same&&s.mode==='select')leaveMode(s);
   s.tab=same?'':b;
   if(s.tab==='select'){s.mode='select';s.mask=''}
   refresh();return true
  }
  if(b.startsWith('pick-')||b.startsWith('eye-')){
   const id=+b.split('-')[1];s.mask='';
   if(b.startsWith('eye-')){s.layers=s.layers.map(x=>x.id===id?{...x,hidden:!x.hidden}:x);commit()}
   else{s.active=id;s.tool='ink';persist()}
   return true
  }
  switch(b){
   case 'close':case 'cancel':if(s.mode==='select')leaveMode(s);s.tab='';break;
   case 'hard':case 'soft':s.soft=b==='soft';if(s.tool==='guide')s.tool='ink';break;
   case 'pan':s.mode=s.mode==='pan'?'draw':'pan';break;
   case 'reset':reset(s);if(s.mode==='pan')s.mode='draw';break;
   case 'in':case 'out':s.zoom*=b==='in'?1.25:.8;view(s);break;
   case 'apply':if(s.sel){const m=s.sel;s.sel=null;s.mode='draw';s.tab='';commit([...body(s.strokes),m])}return true;
   case 'selectAll':s.sel=selection(s,0,0,CW,CH);previewMove(s);break;
   case 'newLayer':addLayer();return true;
   case 'rename':{
    modal('<h2>Layer name</h2><input id="layerName" aria-label="Layer name" maxlength="32">'+btn('renamed','Save name','check'));
    const input=$('layerName');input.value=l.name;input.select();
    input.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')action('art','renamed')};return true
   }
   case 'renamed':{const name=$('layerName').value.trim();if(name)editLayer({name});close();commit();return true}
   case 'delete':modal('<h2>Delete '+esc(l.name)+'?</h2><p>This removes its marks and mask. You can undo this edit.</p><div class="row">'+B('close','Cancel')+btn('deleted','Delete layer','trash-2')+'</div>');return true;
   case 'deleted':case 'raise':case 'lower':{
    const ls=s.layers.slice();ls.splice(i,1);
    if(b==='deleted'){close();s.active=ls[Math.max(0,i-1)].id;s.mask=''}
    else ls.splice(i+(b==='raise'?1:-1),0,l);
    ls[0]={...ls[0],clip:false};s.layers=ls;
    if(b==='deleted'){
     const keep=[];
     for(const x of body(s.strokes)){
      if(x.tool==='guide'||(x.layer??1)!==l.id)keep.push(x);
      else if(guideStroke(x))keep.push({...x,guideOnly:true})
     }
     commit(keep)
    }else commit();
    return true
   }
   case 'clip':if(i){editLayer({clip:!l.clip});commit()}return true;
   case 'hide':case 'show':s.mask=s.mask===b?'':b;s.tool='ink';break;
   case 'importRef':case 'importArt':importImage(b==='importRef');return true;
   case 'removeRef':s.ref=null;syncReference();commit(body(s.strokes),false);return true;
   case 'inspect':modal('<h2>Reference</h2><img id="refZoom" alt="Your reference">');$('refZoom').src=s.ref;return true;
  }
  refresh();return true
 }

 function bind(){
  const s=studio,p=$('pad'),v=$('viewport'),el=app.querySelector('.paper');
  const touches=new Map();
  let current=null,lastPen=-Infinity,drag=null,pinch=null,frame=0,fast=false;
  const art=$('artPanel');
  art.oninput=e=>{
   const t=e.target,k=t.dataset.artRange,n=+t.value;
   if(!k)return;
   t.previousElementSibling.textContent=n+(['turn','angle'].includes(k)?'°':'%');
   if(k==='layerOpacity'){editLayer({opacity:n/100});previewMove(s)}
   if(k==='opacity')s.opacity=n/100;
   if(s.sel&&(k==='scale'||k==='turn')){s.sel[k==='scale'?'scale':'angle']=k==='scale'?n/100:n;previewMove(s)}
   if(k==='angle'||k==='zoom'){s[k]=k==='angle'?n:n/100;view(s)}
  };
  art.onchange=e=>{if(e.target.dataset.artRange==='layerOpacity')commit(body(s.strokes),false)};
  const ro=new ResizeObserver(()=>{if(s===studio&&v.isConnected)view(s);else ro.disconnect()});ro.observe(v);
  function measure(){
   const r=v.getBoundingClientRect(),style=getComputedStyle(el);
   return {x:r.left+r.width/2,y:r.top+r.height/2,k:parseFloat(style.width)/CW}
  }
  function local(e,b){
   const a=radians(s.angle),x=(e.clientX-b.x-s.panX)/(b.k*s.zoom),y=(e.clientY-b.y-s.panY)/(b.k*s.zoom);
   return [CW/2+x*Math.cos(a)+y*Math.sin(a),CH/2+y*Math.cos(a)-x*Math.sin(a)]
  }
  function anchor(b,pt,x,y,z,angle){
   const a=radians(angle),dx=pt[0]-CW/2,dy=pt[1]-CH/2;
   s.zoom=clamp(z,.25,8);s.angle=angle;
   s.panX=x-b.x-(dx*Math.cos(a)-dy*Math.sin(a))*b.k*s.zoom;
   s.panY=y-b.y-(dx*Math.sin(a)+dy*Math.cos(a))*b.k*s.zoom;
   view(s)
  }
  v.onwheel=e=>{
   e.preventDefault();if(s.pointer!=null)return;
   const b=measure();anchor(b,local(e,b),e.clientX,e.clientY,s.zoom*Math.exp(clamp(-e.deltaY*(e.deltaMode ? .05 : .0015),-1,1)),s.angle)
  };
  function preview(){
   frame=0;if(!current||s!==studio)return;
   if(current.tool!=='guide')compose(p,s.strokes,s.layers,s.pool,current);
   if(guideStroke(current)){
    const c=$('guides');guides(c,s.strokes,s.pool);stroke(c,current,s.pool)
   }
  }
  function append(e,up=false){
   const q=local(e,drag.b),x=clamp(Math.round(10*q[0])/10,0,CW),y=clamp(Math.round(10*q[1])/10,0,CH);
   const pts=current.pts,prev=pts.at(-1);
   if(prev&&x===prev[0]&&y===prev[1])return;
   const pressure=e.pointerType==='pen'&&state.opts.pressure&&current.tool!=='eraser'?(up?prev?.[2]??1:Math.round(Math.max(.05,e.pressure)*100)/100):1;
   pts.push([x,y,pressure]);
   if(fast)segment(ctx(current.tool==='guide'?$('guides'):p),current,pts.length-1);
   else if(!frame)frame=requestAnimationFrame(preview)
  }
  function cancel(){
   if(frame)cancelAnimationFrame(frame);frame=0;
   if(current){current=null;redraw()}
   if(drag?.kind==='box')s.sel=null;
   if(drag?.kind==='move')s.sel=drag.copy;
   drag=null;s.pointer=null;
   if(s.mode==='select')previewMove(s)
  }
  function fingers(){
   const [a,b]=touches.values(),dx=b.clientX-a.clientX,dy=b.clientY-a.clientY;
   return {clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2,d:Math.max(1,Math.hypot(dx,dy)),angle:Math.atan2(dy,dx)*180/Math.PI}
  }
  v.oncontextmenu=e=>e.preventDefault();
  v.onpointerdown=e=>{
   const pen=e.pointerType==='pen',touch=e.pointerType==='touch',pan=e.button===1||s.mode==='pan'||space;
   if(e.button!==0&&!pan&&!(pen&&e.button===5)||!pen&&state.opts.pen||touch&&performance.now()-lastPen<600)return;
   if(touch){
    if(s.pointer!=null&&s.isPen)return;
    touches.set(e.pointerId,e);v.setPointerCapture(e.pointerId);
    if(touches.size>=2){
     if(touches.size===2){
      cancel();const f=fingers(),b=measure();pinch={f,b,anchor:local(f,b),zoom:s.zoom,angle:s.angle}
     }
     return
    }
   }
   if(s.pointer!=null){if(!pen||s.isPen)return;cancel()}
   if(pen){lastPen=performance.now();touches.clear();pinch=null}
   const b=measure(),[x,y]=local(e,b);
   if(!pan&&(x<0||y<0||x>CW||y>CH||s.loading))return;
   e.preventDefault();v.setPointerCapture(e.pointerId);s.pointer=e.pointerId;s.isPen=pen;
   drag={x,y,b,start:e,kind:'drawing'};
   if(pan){Object.assign(drag,{kind:'pan',px:s.panX,py:s.panY});return}
   if(s.mode==='select'){drag.kind=s.sel?'move':'box';drag.copy=s.sel;return}
   const tool=pen&&(e.button===5||e.buttons===32)?'eraser':s.tool,guide=tool==='guide',l=active(s);
   if(!guide&&(l.hidden||!l.opacity)){toast('Show the active layer and increase its opacity to draw.');cancel();return}
   current={tool,size:s.widths[tool],pts:[],col:s.col,inkOnly:s.hideGuides||s.layers.length>1||!!s.mask};
   if(!guide){current.layer=s.active;current.alpha=s.opacity;current.soft=s.soft;if(s.mask)current.mask=s.mask}
   fast=guide||(!s.mask&&!s.soft&&s.opacity===1&&s.layers.length===1&&l.opacity===1&&!s.pool['M'+l.id]&&!guideStroke(current));
   if(fast)lineStyle(ctx(guide?$('guides'):p),current);
   append(e)
  };
  function updateDrag(e){
   if(drag.kind==='pan'){s.panX=drag.px+e.clientX-drag.start.clientX;s.panY=drag.py+e.clientY-drag.start.clientY;view(s);return}
   const [x,y]=local(e,drag.b);
   if(drag.kind==='box'){
    const X=clamp(x,0,CW),Y=clamp(y,0,CH),left=Math.floor(Math.min(X,drag.x)),top=Math.floor(Math.min(Y,drag.y));
    s.sel=selection(s,left,top,Math.ceil(Math.max(X,drag.x))-left,Math.ceil(Math.max(Y,drag.y))-top);selectionBox()
   }else if(drag.kind==='move'){
    s.sel={...drag.copy,dx:clamp(Math.round(drag.copy.dx+x-drag.x),-CW,CW),dy:clamp(Math.round(drag.copy.dy+y-drag.y),-CH,CH)};previewMove(s)
   }
  }
  v.onpointermove=e=>{
   if(e.pointerType==='pen')lastPen=performance.now();
   if(touches.has(e.pointerId)){
    touches.set(e.pointerId,e);
    if(pinch&&touches.size>=2){
     const f=fingers();anchor(pinch.b,pinch.anchor,f.clientX,f.clientY,pinch.zoom*f.d/pinch.f.d,pinch.angle+f.angle-pinch.f.angle);
     return
    }
   }
   if(s.pointer!==e.pointerId||!drag)return;
   if(current){
    const events=e.getCoalescedEvents?.();if(events?.length)for(const pt of events)append(pt);else append(e);
    return
   }
   updateDrag(e)
  };
  function end(e){
   if(touches.delete(e.pointerId)&&touches.size<2)pinch=null;
   if(s.pointer!==e.pointerId||!drag||studio!==s)return;
   if(e.type==='pointercancel'){cancel();return}
   if(!current&&e.type==='pointerup')updateDrag(e);
   if(frame)cancelAnimationFrame(frame);frame=0;
   if(current){
    if(e.type==='pointerup')append(e,true);
    if(frame)cancelAnimationFrame(frame);frame=0;
    const done=current;current=null;
    if(done.tool!=='guide'){
     const tag=(done.mask?'M':'L')+done.layer;
     if(!s.pool[tag]){s.pool[tag]=surface();if(done.mask)ctx(s.pool[tag]).fillRect(0,0,CW,CH)}
     stroke(s.pool[tag],done,s.pool);
     if(!fast)compose(p,s.strokes,s.layers,s.pool)
    }
    if(!fast&&guideStroke(done)){guides($('guides'),s.strokes,s.pool);stroke($('guides'),done,s.pool)}
    commit([...body(s.strokes),done],false)
   }else if(drag.kind==='box'||drag.kind==='move'){
    if(s.sel&&(s.sel.w<2||s.sel.h<2))s.sel=null;
    previewMove(s);refresh()
   }
   drag=null;s.pointer=null
  }
  v.onpointerup=v.onpointercancel=v.onlostpointercapture=end
 }
 let space=false;
 document.addEventListener('keydown',e=>{if(studio&&!dlg.open&&e.code==='Space'&&!e.target.closest('input,button')){space=true;e.preventDefault()}});
 document.addEventListener('keyup',e=>{if(e.code==='Space')space=false});
 window.addEventListener('blur',()=>{space=false});
 return {init,valid,marks,reference,hasImage,easel,bind,paint,redraw,refresh,persist,action,back}
})();

