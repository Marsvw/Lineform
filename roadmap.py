from build_course import *
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
from reportlab.lib import colors
out=root/'output/pdf'
out.mkdir(exist_ok=True,parents=True)
dst=out/'Drawing-roadmap.pdf'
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
c.setTitle('Learning to draw | A roadmap from beginner to intermediate')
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
def icon(i,x,y):
    c.saveState(); c.translate(x,H-y);c.setLineWidth(1.3);c.setLineCap(1);c.setLineJoin(1)
    def pen(co=ink):c.setStrokeColor(rgb(co))
    def fill(co=ink):c.setFillColor(rgb(co))
    def dot(x,y):fill(orange);c.circle(x,y,2.1,fill=1,stroke=0)
    def poly(pts,co,outline=1):
        path=c.beginPath();path.moveTo(*pts[0])
        for p in pts[1:]:path.lineTo(*p)
        path.close();fill(co);c.drawPath(path,fill=1,stroke=outline)
    pen()
    if i==0:
        c.bezier(0,-8,10,27,23,-27,37,8)
        dot(0,-8);dot(37,8)
        pen(teal);c.line(2,-15,36,-15)
    if i==1:
        pen(teal);c.line(2,-14,2,15)
        for yy in (-14,.5,15):c.line(0,yy,5,yy)
        pen();c.rect(11,-14,14,29)
        pen(hot);c.rect(30,-14,7,14.5)
    if i==2:
        fill(blue);c.ellipse(4,-16,34,-7,stroke=0,fill=1)
        c.rect(4,-12,30,24,stroke=0,fill=1)
        c.ellipse(4,8,34,16);c.line(4,12,4,-12);c.line(34,12,34,-12)
        c.bezier(4,-12,4,-18,34,-18,34,-12)
        pen(teal);c.bezier(4,0,4,-5.5,34,-5.5,34,0)
        c.setDash(2,2);pen(hot);c.line(19,20,19,-20)
    if i==3:
        pen();poly([(1,9),(17,5),(17,-17),(1,-10)],blue)
        poly([(17,5),(37,10),(37,-9),(17,-17)],'#A8D5C8')
        poly([(1,9),(17,5),(37,10),(20,13)],paper)
        pen(hot);c.line(-2,18,40,18)
    if i==4:
        fill('#B5CBC9');c.ellipse(6,-16,41,-9,fill=1,stroke=0)
        fill(ink);c.circle(16,0,14,stroke=0,fill=1)
        path=c.beginPath();path.circle(16,0,14);c.clipPath(path,stroke=0)
        fill(teal);c.circle(12,4,14,stroke=0,fill=1)
        fill('#9ACEC0');c.circle(10,6,11,stroke=0,fill=1)
        fill(paper);c.circle(10,7,3,stroke=0,fill=1)
    if i==5:
        fill('#E5F2EE');c.rect(0,-13,38,27,stroke=0,fill=1)
        fill(orange);c.circle(11,6,4,stroke=0,fill=1)
        poly([(0,-7),(10,1),(23,-9),(0,-13)],'#79B5A3',0)
        poly([(0,-13),(27,7),(38,-2),(38,-13)],teal,0)
        c.rect(0,-13,38,27)
    c.restoreState()
page(1,'THE ROADMAP','The roadmap')
txt(M,87,'Learning to draw',37,'display')
txt(M,115,'From your first marks to independent pictures',16.5,'it',teal)
rect(M,139,w,77,blue)
txt(M+14,159,'BEFORE THE FIRST LESSON    /    U01',10,'b',teal)
para(M+14,179,'Put a mug on a closed book and set a piece of fruit beside it. Draw what you see. Save the drawing and a photo of your view. Write down one thing you found hard. Any attempt counts.',w-30,12.5,15,'reg',ink,3)
txt(M,241,'SELECT A STAGE',9.5,'b',teal)
txt(R,241,'SKILL NUMBERS',9.5,'b',teal,'r')
shorts=[
'Place a line, close a curve and make an object recognisable from its outline and the gaps inside it.',
'Use one width to measure other sizes. Compare the angles and empty spaces before adding detail.',
'Build boxes, spheres and cylinders. Use them to turn a head, bend an arm or draw the hidden side of a cup.',
'Choose eye level. Make several objects share a room, then turn one of them while keeping the viewer still.',
'Separate light from shadow. Use edges and reflections to make cloth, metal and skin look different.',
'Plan a scene, invent a change and revise the picture so the intended action is clear.'
]
for i,s in enumerate(stages):
    y=250+72.5*i
    line(M,y,R,y);icon(i,M+6,y+35)
    txt(M+62,y+23,f'0{i+1}',12,'b',hot)
    txt(M+88,y+23,names[i],15.3,'display',ink,maxw=365)
    txt(R,y+23,range_id(s).replace('–','-'),11.4,'b',teal,'r')
    para(M+88,y+41,shorts[i],w-108,11.8,14,'reg',muted,2)
    link(str(i+2),M,y,w,72.5)
line(M,685,R,685)
txt(M,714,'When can I move on?',16,'display')
para(M,736,'Try the same decision on a different day with a new subject, angle or light. Keep the reference visible and hide the worked solution. If one thing fails, practise that part and try again.',w,12.2,15,'reg',ink,3)
txt(M,784,'See the final portfolio check on page 8  >',10.8,'b',teal);link('8',M,766,250,30)
c.showPage()
ids=['01','07','15','21','30','34']
caps=['Aim at the far dot, rehearse above the page, then make one stroke.','The bottle stays three widths tall even when the drawing gets smaller.','Keep the rims on one axis. Curve the label around the can.','For a level view, keep uprights vertical. Complete the far corner last.','Compare how the same surroundings appear on three surfaces.','Keep the working parts of the kettle while inventing a new shape.']
for i,s in enumerate(stages):
    page(i+2,'STAGE  0%d     /     SKILLS  '%(i+1)+range_id(s).replace('–','-'),str(i+1)+'. '+names[i])
    txt(M,81,names[i],26,'display',maxw=w)
    para(M,106,goals[i],w,12.4,15,'reg',ink,3)
    img(ids[i],151,caps[i])
    line(M,320,R,320)
    txt(M,342,'Practice order',15,'display')
    txt(R,341,f"Illustrated guide   /   pp. {s['page']}-{s['checkpoint']}",10.2,'b',teal,'r')
    txt(M,360,'Read down the left column first. Each row covers four skills. Use the codes to find exercises.',11,'reg',muted)
    bs=[b for b in blocks if b['stage']==s['number']]
    n=(len(bs)+1)//2
    a=269
    for j,b in enumerate(bs):
        x=M+a*(j//n);y=384+(j%n)*19
        txt(x,y,group_id(b).replace('–','-'),10,'b',teal,maxw=51)
        txt(x+53,y,b['title'],10.9,'reg',ink,maxw=202)
    base=384+(n-1)*19+17
    line(M,base,R,base);txt(M,base+18,'APPLY IT',9.8,'b',hot)
    para(M+58,base+18,applications[i],w-61,11.7,14,'reg',ink,3)
    yy=base+65
    rect(M,yy,w,143,blue)
    txt(M+13,yy+22,'Stage check',13.5,'display')
    txt(R-14,yy+22,f"All four criteria   /   guide p. {s['checkpoint']}",10.4,'b',teal,'r')
    for j,key in enumerate(('DRAW','CHANGE')):
        txt(M+13,yy+45+j*46,key,10,'b',teal)
        para(M+70,yy+45+j*46,checks[i][j],w-86,11.7,14,'reg',ink,3)
    txt(M,yy+164,'TABLET',9.7,'b',hot)
    para(M+54,yy+164,mag[i]+'.',w-54,11.3,13.2,'reg',ink,2)
    assert yy+178<797
    c.showPage()
page(8,'PORTFOLIO   /   N13-N16','Checking your progress')
txt(M,83,'What counts as intermediate?',25.2,'display',maxw=w)
para(M,110,'In a subject you know, you can plan a drawing, carry the skill to an unfamiliar example and correct a visible mistake yourself. Your figure drawing may be at a different level from your still life.',w,12.5,15,'reg',ink,3)
img('36',158,'Compare the touching contours with the clearer overlap after revision.')
line(M,325,R,325)
txt(M,353,'Keep four pieces of evidence',16,'display')
entries=[
('N13','Observe','Draw a bottle, cloth and keys under one lamp. Save a photo of the view, your first placement and the finished drawing.'),
('N14','Transfer','Switch to a chair, jacket and boots in a hallway. Check where the objects touch, which parts overlap and how the sizes compare.'),
('N15','Invent','Show someone leaving in a hurry. Open the door, shift a boot and add a hand reaching for the jacket. Use references for the new pose.'),
('N16','Revise','Name one problem. Fix it and save both versions. Ask someone to describe the action before you explain your intention.')]
for j,(code,k,v) in enumerate(entries):
    y=382+j*56
    txt(M,y,code,11,'b',hot);txt(M+37,y,k,12.3,'b',teal)
    para(M+109,y,v,w-111,11.9,14,'reg',ink,3)
line(M,595,R,595)
txt(M,623,'What still needs work?',15,'display')
para(M,644,'Check the drawing in this order. Does the whole subject fit? Do the proportions hold? Do the objects feel solid and share a viewpoint? Does the light agree? Can you see the action? Return to the first relationship that breaks.',w,11.9,14.5,'reg',ink,4)
para(M,700,'For a broader check, add a turned head, a balanced figure, your hand and a familiar object drawn from memory at a different angle. Keep a separate note for each subject.',w,11.9,14.5,'reg',ink,3)
txt(M,753,'SOURCES AND SCOPE',9.2,'b',teal)
para(M,768,'Stages and codes follow Drawing fundamentals. Examples come from the original lessons. See Drawing in order, pp. 18-20, How we learn to draw, pp. 3-6 and 16, and the Foundation stage ladder. The sequence is a teaching recommendation. The evidence sets no universal pass score or deadline.',w,9.4,11.3,'reg',muted,3)
c.showPage()
c.save()
from pypdf import PdfReader
pdf=PdfReader(dst)
assert len(pdf.pages)==8
assert all(group_id(b).replace('–','-') in pdf.pages[b['stage']].extract_text() for b in blocks)
assert sum(len(pg.get('/Annots',[])) for pg in pdf.pages)>=60
print(dst,dst.stat().st_size)

