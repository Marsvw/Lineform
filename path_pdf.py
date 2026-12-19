from practice_path import *
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
from reportlab.lib import colors
out=root/'output/pdf'
out.mkdir(exist_ok=True,parents=True)
dst=out/'Drawing-fundamentals-roadmap.pdf'
sys.path.insert(0,os.path.join(os.environ['TEMP'],'drawing_project_token_utils'))
import resvg_py
from functools import lru_cache
from reportlab.lib.utils import ImageReader
@lru_cache
def diagram(id):
    return ImageReader(io.BytesIO(resvg_py.svg_to_bytes(svg_string=examples[id]['svg'],width=1950,font_family='Arial')))
for k,n in [('reg','calibri'),('b','calibrib'),('book','georgia'),('it','georgiai'),('display','georgiab')]:
    fm.registerFont(TTFont(k,'C:/Windows/Fonts/'+n+'.ttf'))
c=canvas.Canvas(str(dst),pagesize=A4,pageCompression=1)
c.setTitle('Drawing fundamentals | 50 lessons')
c.setAuthor('Drawing course')
W,H=A4
M=37; R=W-M; w=R-M
ink='#183245'; muted='#435969'; teal='#076F66'; hot='#B83F1E'; faint='#ABC5BE'; paper='#FFFCF6'; blue='#E5F2EE'; orange='#E35B34'
def rgb(s):return HexColor(s)
def rect(x,y,width,h,co):
    c.setFillColor(rgb(co));c.rect(x,H-y-h,width,h,stroke=0,fill=1)
def line(x,y,x2,y2,co=faint,t=.65):
    c.setStrokeColor(rgb(co));c.setLineWidth(t);c.line(x,H-y,x2,H-y2)
def txt(x,y,s,size=12,f='reg',color=ink,align='l',maxw=None):
    if maxw is not None:assert fm.stringWidth(s,f,size)<maxw,(s,fm.stringWidth(s,f,size),maxw)
    c.setFillColor(rgb(color));c.setFont(f,size)
    {'l':c.drawString,'r':c.drawRightString,'c':c.drawCentredString}[align](x,H-y,s)
def para(x,y,s,width,size=12,step=15,f='reg',color=ink,lines=9):
    ll=simpleSplit(s,f,size,width)
    assert len(ll)<=lines,(ll,lines)
    for i,l in enumerate(ll):txt(x,y+i*step,l,size,f,color,maxw=width+.1)
    return y+len(ll)*step
def link(name,x,y,dx,dy):
    c.linkRect('',name,(x,H-y-dy,x+dx,H-y),relative=0,thickness=0)
def page(num,label,bookmark):
    c.bookmarkPage(str(num));c.addOutlineEntry(bookmark,str(num))
    rect(0,0,W,H,paper)
    txt(M,31,'DRAWING   /   FIELD GUIDE',10,'b',teal)
    txt(R,31,label,10,'b',teal,'r')
    line(M,42,R,42)
    line(M,H-42,R,H-42)
    txt(M,H-23,'OVERVIEW' if num!=1 else 'BEGINNER TO INTERMEDIATE',9.5,'b',teal)
    if num!=1:link('1',M,H-42,85,32)
    for idx in range(1,7):
        x=219+idx*22
        txt(x,H-23,str(idx),10.5,'b',hot if idx+1==num else teal,'c')
        link(str(idx+1),x-10,H-40,20,30)
    txt(R,H-23,('%02d   /   08'%num),9.5,'b',ink,'r')
def img(id,y,caption):
    h=w*240/900
    c.drawImage(diagram(id),M,H-y-h,width=w,height=h,mask='auto')
    txt(M,y+h+16,'EXAMPLE  '+id,9.2,'b',hot)
    txt(M+67,y+h+16,caption,10.4,'reg',muted,maxw=w-66)


page(1,'BEGINNER ROADMAP','Start here')
txt(M,89,'Drawing fundamentals',33,'display',maxw=w)
txt(M,119,'From a line on the page to a form you can turn',16,'it',teal)
rect(M,144,w,72,blue)
txt(M+13,163,'START WITH B01',10,'b',teal)
para(M+13,184,'Use one brush. Place two dots a thumb apart, rehearse the movement just above your tablet and connect them. Save your first attempt. A wobble is fine.',w-26,12.3,15,lines=2)
txt(M,244,'CHOOSE A SECTION',10,'b',teal)
txt(R,244,'LESSONS',10,'b',teal,'r')
for j,s in enumerate(sec):
    y=255+j*68
    line(M,y,R,y)
    txt(M,y+28,'%02d'%(j+1),16,'book',hot)
    txt(M+38,y+24,s['name'],15.4,'display',maxw=w-115)
    txt(R,y+24,s['span'],12.5,'b',teal,'r')
    para(M+38,y+42,s['goal'],w-65,11.7,14,'reg',muted,2)
    link(str(j+2),M,y,w,68)
line(M,663,R,663)
txt(M,693,'When to move on',15,'display')
para(M,716,'Finish the section workout. On another day change a size, angle or subject. Hide the solution and check the result yourself. If one relationship breaks, return to just that lesson.',w,12,15,lines=3)
txt(M,767,'After B50    /    Intermediate practice and subject choices    >',11,'b',teal)
link('8',M,750,365,25)
txt(M,788,'Independent adaptation of ArtWod’s public Intro to Drawing structure. See page 8 for sources.',9.8,'reg',muted)
c.showPage()
for j,s in enumerate(sec):
    page(j+2,'SECTION  %02d     /     LESSONS  '%(j+1)+s['span'],str(j+1)+'. '+s['name'])
    txt(M,80,s['name'],22.5,'display',maxw=w)
    img(s['ex'],98,s['cap'])
    line(M,267,R,267)
    txt(M,286,'TASK',9.5,'b',teal)
    txt(M+151,286,'DRAW',9.5,'b',teal)
    txt(M+367,286,'CHECK',9.5,'b',teal)
    def calc(rows):return sum(max(len(e[1]) for e in row) for row in rows)
    # Allow extra space for the longer lessons.
    def wrap(sc):
        cells=[]
        for v in s['items']:
            row=[]
            for x,t,width,size,f,col in [(M+29,v['title'],112,11.0,'b',ink),(M+151,v['task'],205,10.9,'reg',ink),(M+367,v['check'],w-367,10.9,'reg',muted)]:
                row.append((x,simpleSplit(t,f,size*sc,width),size*sc,f,col))
            cells.append(row)
        return cells
    target=673-294
    scale=1.08
    while True:
        rows=wrap(scale)
        leading=12.55*scale
        gap=(target-leading*calc(rows))/len(rows)
        if gap>=6.0:break
        scale-=.015
        assert scale>.77
    gap=min(18,gap)
    y=294
    print(j+1,round(scale*10.9,1),round(gap,1))
    for row,v in zip(rows,s['items']):
        line(M,y,R,y)
        yy=y+gap/2+.8*leading
        txt(M,yy,'B%02d'%v['n'],10.3*scale,'b',hot)
        for x,ll,size,f,col in row:
            for i,t in enumerate(ll):txt(x,yy+i*leading,t,size,f,col)
        y+=max(len(e[1]) for e in row)*leading+gap
    assert y<=674
    y+=8
    rect(M,y,w,88,blue)
    txt(M+11,y+18,'SECTION WORKOUT',9.8,'b',teal)
    ny=para(M+11,y+35,s['task'],w-23,11.6,13.6,'b',ink,2)
    para(M+11,ny+3,s['check'],w-23,11.3,13.2,'reg',muted,2)
    txt(M,y+104,('B02   /   Optional extra practice with your two Lines vs Planes puzzles.' if j==0 else notes[j+1]),10,'reg',muted,maxw=w)
    c.showPage()
page(8,'AFTER B50','Intermediate practice')
txt(M,84,'What comes next?',28,'display')
para(M,108,'Take one construction into a harder view, then choose a subject you care about. Use the codes below to look up related exercises in the Project file.',w,12.4,15,lines=2)
img('P3',151,'A turned head uses the same centre line and wrapping curves as a simple solid.')
entries=[
('01','Perspective by eye','Sketch two chairs at different angles. Extend their edges after the attempt. Try looking down from above.','P08, P11, P17-P20, T11'),
('02','Complex construction','Open a hinged tool and draw its hidden connection. Turn it and use line weight to clarify the overlap.','C09-C16, F13-F16, L09-L16'),
('03','Choose a subject','For a portrait, build the skull and jaw, then wrap the features around them. Try a second view of the same person.','Portraits R01-R16    /    Figures G01-G20    /    Animals A01-A16    /    Places W01-W16'),
('04','Light and material','Group the shadows of a familiar object under one lamp. Move the lamp. Predict what changes before checking.','V01-V20, E01-E16, H01-H16'),
('05','Independent work','Keep a study from life, a new subject, an invented variation and a revision. Show one problem you solved.','D01-D16, I01-I16, N13-N16')]
for j,(n,k,t,code) in enumerate(entries):
    y=323+j*76
    line(M,y,R,y)
    txt(M,y+20,n,11,'b',hot)
    txt(M+29,y+20,k,12.5,'b',teal)
    para(M+29,y+37,t,w-34,11.5,13,'reg',ink,2)
    txt(M+29,y+65,code,9.6,'b',muted,maxw=w-32)
line(M,707,R,707)
txt(M,730,'COURSE NOTES',10,'b',teal)
para(M,747,'The six sections and lesson counts follow ArtWod’s public outline. The tasks and checks are original. The drawings come from your existing course illustrations. The general skill bank and Foundation chapters remain available for extra practice.',w,10.7,12.4,'reg',muted,3)
txt(M,791,'ArtWod   /   Intro to Drawing   >',10,'b',teal)
c.linkURL(ref,(M,H-796,M+177,H-778),relative=0,thickness=0)
c.showPage()
c.save()
from pypdf import PdfReader
doc=PdfReader(dst)
assert len(doc.pages)==8
for i,s in enumerate(sec):
    text=doc.pages[i+1].extract_text()
    assert all('B%02d'%v['n'] in text for v in s['items'])
    assert len(doc.pages[i+1]['/Annots'])==7
print(dst)
