const sharp=require('sharp'),fs=require('fs');
const items={};
async function put(k,file){
const b=await sharp(file).resize({width:1800,height:1800,fit:'inside',withoutEnlargement:true}).webp({quality:89}).toBuffer();
items[k]='data:image/webp;base64,'+b.toString('base64')
}
(async()=>{
const sheetFolder="Course companions/Magma/PNG/";
for(let f of fs.readdirSync(sheetFolder).filter(f=>f.endsWith('.png'))){await put((f.includes('-sheet')?'sheet':'answer')+Number(f.slice(0,2)),sheetFolder+f)}
for(let f of fs.readdirSync('tmp/pdfs/').filter(f=>/^lf(still|point)-[0-9]+\.png$/.test(f))){
const m=f.match(/^lf(still|point)-([0-9]+)\.png$/);await put(m[1]+Number(m[2]),'tmp/pdfs/'+f)}
if(Object.keys(items).length!==30)throw Error('Expected 30 reference pages');
fs.writeFileSync('Lineform/dist/study-plates.js','window.PLATES='+JSON.stringify(items)+';\n');
console.log('30 plates',fs.statSync('Lineform/dist/study-plates.js').size)
})();
