import zipfile,json,pathlib,re
z=zipfile.ZipFile(pathlib.Path.home()/'Desktop/Drawing-course-export.zip')
def get(name): return z.read('course/fundamentals/'+name).decode('utf-8-sig')
c=json.loads(get('curriculum.json')); o=json.loads(get('original-lessons.json'))
src=pathlib.Path('Drawing-course-foundation.txt').read_text(encoding='utf8')

import base64,xml.etree.ElementTree as ET
folder=pathlib.Path('Lineform/dist')
mapping={}
for line in pathlib.Path('lesson-links.txt').read_text().strip().splitlines():
    id,*nums=line.split(); mapping[id]=list(map(int,nums))
assert len(mapping)==90
for track in ['BW','IJ']:
    used=set(sum([v for k,v in mapping.items() if k[0] in track],[]))
    print(track,sorted(set(range(1,81))-used))
# Course materials are data. Convert diagrams only after checking elements and local references.
for k,x in o.items():
    svg=x.pop('svg')
    for e in ET.fromstring(svg).iter():
        assert e.tag.split('}')[-1] in 'clipPath radialGradient rect stop path text ellipse linearGradient svg g defs'.split()
        assert all(not name.lower().startswith('on') and 'href' not in name.lower() for name in e.attrib)
    assert not re.search('url\\((?!#)',svg)
    x['image']='data:image/svg+xml;base64,'+base64.b64encode(svg.encode('utf8')).decode()
    x['id']=k
    x['skills']=next(i for i in c['lessons'] if i['id']==k)['skills']
for item in c['skills']:
    for k in ('block_title','bridge','topic','course_page','next_id'):item.pop(k,None)
print('Lessons',len(o),'blocks',len(c['blocks']),'skill links',sum(len(x['needs']) for x in c['skills']))
data={k:c[k] for k in ('skills','terms','blocks','stages','topics','sources')}
data.update(examples=o,links=mapping)
assert not re.search('artwod',json.dumps(data),re.I)
(folder/'library-data.js').write_text('window.STUDY='+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';\n',encoding='utf8')

