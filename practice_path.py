from build_course import *
from collections import defaultdict
from html import escape
import base64
ref='https://artwod.com/app/learn/overview/66b1f942dae42c095db15612'
raw="""@One-point perspective|20|Give lines a purpose by building flat surfaces, boxes and round objects in a simple room.|Follow the room edges back to one point at eye level.|Draw a book and tin on a shelf below eye level. Then put the shelf above eye level.|The shelf switches from showing its top to showing its underside. Its depth edges still aim at one point.
Your first stroke|U02 U03 L01|Choose one plain brush. Place two dots a thumb apart. Hover between them, then join them in one stroke. Try five pairs.|You can tell where each line starts and ends, even if it wobbles.
From line to plane|L04 F02|Draw two dots and join them. Add two more and join the four corners in order. Turn this flat surface into a tabletop.|The edges meet at the corners without crossing each other.
Where lines meet|P02 P03|Draw a horizontal line at the height of your eyes in the scene. Put one dot on it. Aim three floor seams at that dot.|The seams meet at a single vanishing point when extended.
A floor tile|P04 O04|Draw a horizontal edge below the horizon. Aim its ends at the dot. Close the tile with a shorter horizontal edge.|The far edge is narrower. The two side edges aim at the dot.
A box on the floor|F02 F15|Draw a front rectangle below eye level and off to one side. Send its corners to the dot. Close the back with horizontal and upright edges.|The top is visible. Hidden corners fit when drawn lightly.
An oval in a plane|F06 P14|Fit a circle in a square. Redraw both at half the height. The circle now looks like a flat oval.|The curve touches each edge once and has no pointed ends.
Build a cylinder|F05 F07|Draw a vertical centre line below eye level. Centre two horizontal ovals on it. Open the lower oval slightly more and join their sides.|The ends share an axis and the sides meet the curves smoothly.
@Two-point perspective|21|Turn objects independently while the viewer stays in one place.|The two sets of receding edges go to different points on one horizon.|Draw a side table with a rotated book, a cup and an orange. Move just the book.|The table stays fixed. The book has its own directions, and every object sits on the surface.
Two directions|P02 P05|Look at a book from a corner. Draw eye level and put a dot near each end. Mark the closest corner below the line.|The two edges leaving that corner climb towards different dots.
Turn a flat surface|P05 P06|From a near corner draw towards both dots. Choose a point on each ray and connect each to the opposite dot.|The new lines meet at one far corner and close the tabletop.
Give the plane depth|P06 P07|Drop uprights from the corners. Choose a thickness at the nearest upright. Aim its base at both dots to finish a box.|Top and bottom edges of each face converge to the same dot.
Rotate a second box|P08 T04|Draw a second book turned on the table. Give it a new pair of vanishing points on the same horizon. Extend the edges to check.|The book changes direction while the viewer’s eye level stays fixed.
Mount a wheel|P13 P15|On a box face draw a smaller square in perspective. Fit an oval inside. Project the centre out from the face and add a second rim.|The wheel projects from its support and both rims follow one axle.
Wrap a line|F11 F12|Add three stripes around a tube. Draw the hidden half of one stripe lightly. Hide that half and compare the result.|The stripes turn with the surface and meet the sides smoothly.
Turn a ball|F03 F11|Draw three circles. Give each a curved equator and a crossing seam like a beach ball. Turn the seams while keeping the outline.|The front of each ball points in a different direction.
Show volume with fewer marks|L11 L12|Sketch a ball beside a tin. Keep just the outline, a short turning line and a darker mark at the overlap.|The two forms still look round when the guides are hidden.
@Reshaping solids|17|Change a solid while keeping track of its centre, thickness and hidden side.|Line up the large parts first. The handle has two attachments and an opening.|Turn a box and cylinder into a small torch with a tapered grip and recessed lens. Draw it from the side and from above.|The lens is set inside a rim. Its diameter, handle length and joins agree across views.
Keep the original solid|C01 U04|Draw a box and cylinder faintly. On a second layer change one corner of each. Toggle the guides.|You can identify the original solid and the exact change.
Front, top and side|O09 C03|Sketch a small sharpener straight on, from above and from the side. Align the widths and heights across these flat views.|Each feature stays the same distance from the corresponding end.
Round one edge|C05 F04|Mark equal cutbacks around one corner of a box end. Connect them with a curve. Repeat at the far end and join the ends.|The round runs along one edge without changing the other corners.
Round several edges|C05 F04|Turn a block into a soap bar. Round the corners on both ends and carry the curves through the depth.|The ends share the same design and the bar still has thickness.
Taper towards a tip|F09 F10|Keep one end of a tube wide and make the other narrow. Draw a second version ending at a point.|The smaller end or tip stays centred on the intended axis.
Bend and twist|C11 C12|Arc the centre of a tube. Then twist a rectangular strip by rotating successive cross-sections along its length.|A bend redirects the centre. A twist turns the faces around it.
Build a mallet|C03 C04|Use a block for the head and a tapered handle. Mark the socket first. Turn the tool and find the socket again.|The handle enters the same part of the head in both views.
Carve a block|C05 C06|Remove a step from one corner of a box. Draw the new floor and the upright wall of the cut.|Each exposed face follows the appropriate box edges.
Hollow a tube|F08 C07|Draw a thick pipe. Fit a smaller opening inside the near rim and show the inner wall.|The rim has believable thickness all the way around.
Change the sections|F12 C10|Draw a grip with a round end, a flattened middle and a round collar. Connect three cross-sections.|The surface narrows and widens without breaks in the centre line.
Design the side profile|C16 F09|Draw half the outline of a bottle beside its axis. Mirror it, then turn the bottle by adding elliptical sections at key widths.|The neck, shoulder and base remain centred and distinct.
@Organic forms|16|Use a flowing centre line and changing cross-sections to give soft forms weight and movement.|Follow the centre path and compare the widths before connecting the sections.|Draw a curled root or squash from life. Hide it and bend it the other way.|The new bend keeps the taper and thickness. The inner side compresses and the outer side stretches.
Find the main sweep|G01 F01|Choose a banana or curled leaf. Draw its direction with one long stroke. Add just the widest part.|The stroke describes the whole gesture before the outline.
Stretch and compress|S13 F12|Draw one bean upright, squashed and stretched. Make the compressed version broader and the extended one thinner.|All three feel like the same amount of soft material.
Turn the surface|F11 C11|Draw a curved pod and place three bands across it. Check the direction of each band against the local centre line.|The bands turn as the pod bends.
Vary a curved tube|C10 F13|Build a root that bulges, narrows and turns towards you. Draw the hidden continuation lightly.|Foreshortening shortens the visible length without flattening the end.
Find forms in life|W01 W02|Observe a real sprig. Draw the stem as a tapering tube and leaves as folded ribbons. Change one leaf’s direction.|Each leaf still grows from the stem at a clear attachment.
Simplify the contour|L13 L16|Redraw the sprig with half the marks. Keep the strongest bends, overlaps and one surface line.|The turn of each leaf reads without a network of guides.
@Joining and cutting forms|W6|Decide where two solids touch, merge or pass through each other.|A lens needs both a supporting plane and a direction away from that plane.|Build a tiny delivery vehicle from a cab, cargo box and wheels. Change it into a mobile workshop.|The axles run through the wheels, the openings have depth and new parts attach to real surfaces.
Contact or overlap|S10 F15|Draw two blocks separated, touching and overlapping. Lightly continue the hidden edges before cleaning the sketch.|The viewer can tell which block is nearer in each arrangement.
Join two blocks|C02 C04|Put a small box on a larger box. Draw its footprint on the supporting face. Shift it sideways and redraw.|The footprint rests on the top plane in both positions.
Join two tubes|C09 C10|Attach a thin pipe to a thicker pipe at an angle. Draw the near half of the curved join first, then the hidden half.|The seam follows both curved surfaces.
Mount a cylinder|P15 C04|Build a camera lens on a box. Locate the centre of the supporting face and project the barrel out from it.|The lens axis passes through its mounting point.
Wrap one form around another|C08 S12|Fit a strap around a rolled blanket. Mark where it disappears and emerges before drawing its thickness.|The strap hugs the roll and continues behind it.
Build a wheeled toy|T05 T07|Set two axles in a low box. Add paired wheels and a smaller cab. Keep construction lines until all four wheels fit.|Opposite wheels share an axle and sit on the same ground.
Cut a rectangular opening|T02 C06|Remove a square from the cab wall. Show the sill, the inner side and the far edge where visible.|The window reads as a hole through a thick wall.
Bore a round opening|C07 P14|Draw a round socket in a block. Project the inner rim backwards along the drilling direction.|The rim and visible inner wall describe one continuous bore.
Cut a slot across a tube|C07 C09|Draw a rectangular notch across a thick cylinder. Locate both cuts on the curved skin and join them across the exposed floor.|The floor stays flat while the outer edges follow the cylinder.
Resolve a complex join|C09 F15|Draw a bent outlet entering a tank partly hidden by a rail. Solve one pair of surfaces at a time, then remove hidden lines.|Every visible seam belongs to two surfaces and stops at an overlap.
Separate hard and soft edges|L11 F11|Drape a flexible hose over the cab. Use straight edges for the body and short curved bands on the hose.|The hose touches the roof, then bends free of it.
@Drawing from observation and imagination|34|Find the large forms in a reference, rebuild them, then invent a change that still works.|Change the silhouette while keeping enough working parts to recognise the object.|Choose an unfamiliar subject. Save the reference study, a new view, an invented version and one correction.|Another viewer can recognise the subject and the change. You can show how the correction improved it.
Take a subject apart|C01 C02|Choose a kitchen tool. Reduce it to three solids and mark how they meet. Put the reference aside and rebuild it.|The silhouette and main connections survive without surface details.
An animal in motion|A01 A05|Draw a moving animal as a sweep, rib cage, pelvis and head. Change the direction of its gaze.|The head turns while the neck still connects to the body.
A growing plant|W04 W05|Break a plant into stems and leaf groups. Keep the branching pattern and invent a heavier crown.|The new growth has visible support.
A working mechanism|C13 C14|Study a desk lamp. Mark its base, arms, pivot points and shade. Draw it folded lower.|The arms keep their lengths and turn at their actual joints.
A small environment|T09 P12|Build a corner of a room from boxes. Place a chair and a low platform. Move your viewpoint higher.|More top surfaces appear and furniture still shares one floor.
A figure with weight|G03 G06|Place a simple figure on the platform. Mark the feet first, then add pelvis, rib cage and head. Shift the weight onto one leg.|The supporting foot touches the platform and the body balances over it.
Observe, turn, redesign|O13 C16 I04|Choose an object you have not practised. Draw it from life, predict another view, then check against the object. Change one feature.|You can point to a prediction you corrected and a deliberate design change."""
sec=[]
by={x['id']:x for x in skills}
n=0
for line in raw.splitlines():
    if line.startswith('@'):
        name,ex,goal,cap,task,check=line[1:].split('|')
        sec.append(dict(name=name,ex=ex,goal=goal,cap=cap,task=task,check=check,items=[]))
    else:
        title,codes,task,check=line.split('|')
        n+=1
        sec[-1]['items'].append(dict(n=n,title=title,ids=codes.split(),task=task,check=check))
        assert all(c in by for c in codes.split())
assert [len(s['items']) for s in sec]==[7,8,11,6,11,7]
for i,s in enumerate(sec):
    s['span']=f"{s['items'][0]['n']:02}-{s['items'][-1]['n']:02}"
    s['no']=i+1
pack=next((Path.home()/'Downloads').glob('artwod-Intro-to-Drawing-s01-l02-Lines-vs-Planes-exercises*.zip'),None)
if pack:
    with ZipFile(pack) as zi:
        for i in (1,2):
            nm=f'00{i}-S1L0-Puzzle.png'
            save_copy(root/'Course companions'/'Lines vs Planes'/nm,zi.read(nm))
start="""# Drawing fundamentals   /   From lines to invented objects
50 beginner lessons in six sections, followed by intermediate practice

Start with B01. If you are already working on ArtWod’s Lines vs Planes, open B02. The B numbers below set the learning order. A three-character code like P05 or F07 opens an optional exercise in the skill library. Its old number is a lookup key. Foundation stage numbers apply within the research library only.

For the tutor
Give the learner one B task at a time. Explain the idea in everyday words, ask for the attempt, then pause. When a drawing arrives, point to one successful decision and one specific correction. Check it against the B lesson criterion. Keep help brief. Offer the linked skill or a worked example when useful. If a linked exercise is harder than the current task, teach only the part needed. Never require all 320 exercises first.
After the last lesson of each section give the section workout. Try it again on another day with one changed view, size or shape. Keep the reference visible for observation and hide the worked answer. If one relationship breaks, repeat just that lesson. Keep a short record of lesson, date, assistance, evidence, one fix and next task. Do not infer progress from a page number.

For the learner
Try “Teach me B01 on my Wacom. Give me one drawing task, wait for my attempt and show me how to check it.” Use a plain brush on a new layer, with a second layer for checking. Keep the first drawing before making changes. Optional baseline U01 is available if you want a before-and-after comparison.

In a level view, eye level is the horizon. A vanishing point is where parallel edges that recede in the same direction appear to meet. A plane is a flat surface. An axis is a centre line. A cross-contour is a line that wraps across the surface, like a stripe on a sock. A section is the shape you would see if you sliced through a solid.

This independent adaptation follows the six public topic groups and lesson counts in ArtWod’s Intro to Drawing. Its practice tasks and checks are original and use the learner’s course library. The numbers here identify this adaptation. They do not promise exact correspondence to individual videos.
"""+ref
after="""# After B50   /   Intermediate drawing
Apply the same method to new subjects. The original skill IDs below refer to the exercise bank. A range includes the IDs between its ends. Pick the area you want to develop after the first two steps.

1. Perspective by eye. Sketch two differently turned chairs before plotting guides. Extend the edges afterwards. Try a steep view with a third vanishing point. Use P08, P11, P17–P20 and T11.
2. Complex construction. Draw a hinged or sliding object, open it and show the hidden connection. Redraw from a more extreme angle. Keep overlaps clear through line weight. Use C09–C16, F13–F16 and L09–L16.
3. Choose a subject. For portraits, measure the head first, turn the skull and jaw, attach features, then test likeness and expression across views (O05–O12, R01–R16). For figures use G01–G20 and K01–K16. For animals use A01–A16. For objects, buildings and environments use T01–T16 and W01–W16.
4. Light and material. Put a familiar construction under one lamp. Group the shadows before rendering detail. Move the light and predict what changes. Use V01–V20, E01–E16, H01–H16.
5. Independent pictures. Plan three arrangements. Take one from reference to revision. Use D01–D16, I01–I16 and N01–N16. Finish with the N13–N16 portfolio. Keep an observation, a transfer to a different subject, an invention and a visible revision.

# Practice library   /   320 skills
These are optional exercises, organised by code. Match codes to the earlier interactive guide or workbook. Guide page numbers refer to Drawing-fundamentals.pdf. Original lessons refer to Drawing-course.pdf. Use the B sequence to decide what comes next. Earlier skills below are support when a specific task proves difficult.
"""
outline='\n'.join(f"{s['no']}. {s['name']}   /   {s['span']}" for s in sec)
chap=[start,outline]
notes={1:'Magma sheet 01 for strokes, 04 for a room and 03 for ellipses.',2:'Magma sheet 05 and the two-point perspective workshop. Draw the corner before opening the worked solution.',3:'Try changing the bottle in original lesson 17. Keep a copy of the bounding solids.',4:'Try the wrapping lines from original lesson 16 and the flowing movement in Magma 07.',5:'See original lesson W6 for how a round lens sits on a box.',6:'Try the invention exercise in original lesson 34. Use Magma 08 to compare arrangements.'}
for s in sec:
    chap.extend([f"# Section {s['no']}   /   {s['name']}\n{s['goal']}\n{notes[s['no']]}"])
    for v in s['items']:
        extra='\nOptional B02 practice. Your local Lines vs Planes download has two puzzles. Work on a new layer over each PNG. First aim at both ends of each missing edge, then enclose the four corners of the table in order. If unavailable, use the four-dot task above.' if v['n']==2 else ''
        chap.append(f"## B{v['n']:02}   {v['title']}\nDraw   {v['task']}\nCheck   {v['check']}\nRelated practice   {' / '.join(v['ids'])}"+extra)
    chap.append(f"## Section {s['no']} workout\n{s['task']}\nCheck   {s['check']}")
chap.append(after)
old=(root/'Drawing-course-project-merged.txt').read_text(encoding='utf8')
for t in cur['topics']:
    chap.append(f"## {t['code']}   {t['name']}\n{t['goal']}")
    for v in sorted([v for v in skills if v['code']==t['code']],key=lambda x:x['id']):
        chap.append(f"### {v['id']}   {v['title']}   /   Guide p. {v['page']}\nPurpose   {v['why']}\nPractise   {v['practice']}\nCheck   {v['ready']}\nRepair   {v['repair']}\nSupport   {', '.join(v['needs']) or 'Start here'}   /   Original lesson {v['lesson']}   /   Foundation {bridge(blocks[v['block']-1])}")
chap.append('# Optional assessment bank   /   Original course projects\nThese six projects use the earlier guide’s numbering. Use them as additional practice by subject, separate from the six beginner workouts.')
for k in range(1,7):
    part=old.split(f'## Stage {k} checkpoint')[1].split('\n# ')[0]
    chap.append(f"## Original guide project {k}"+part.strip('\n'))
chap.append('# Topic challenges'+old.split('# Topic challenges')[1].split('# Part II')[0])
chap.append('# Foundation library   /   Reference only\nThese chapters preserve the original website and paper-test numbering. Look up a specific exercise here when useful. For your main route follow B01–B50 and then the intermediate plan.\n\n# Unit directory'+old.split('# Unit directory')[1])
outtext='\n\n'.join(chap)
assert len(re.findall(r'^## B\d\d ',outtext,re.M))==50
assert len(re.findall(r'^### [A-Z]\d\d   ',outtext,re.M))==320
assert all(x['practice'] in outtext for x in skills)
assert len(re.findall('^# LESSON ',outtext,re.M))==55
assert outtext.count('## Original lesson ')==60
assert outtext.count('## Topic challenge ')==19
assert 'six-stage practice course above' not in outtext
print([len(t) for t in chap if t.startswith('## Original guide')],len(outtext))
(root/'Drawing-fundamentals-project.txt').write_text(outtext,encoding='utf8')

demo='01 01 20 20 13 14 15 21 21 21 23 W6 16 13 05 13 07 17 17 15 16 17 17 15 16 17 W1 16 16 18 W1 05 17 13 17 W6 16 W6 21 15 17 17 16 34 W2 W1 17 20 P1 34'.split()
assert len(demo)==50
pages=[]
for s in sec:
    for v in s['items']:
        pages.append(dict(**v,label=f"B{v['n']:02}",section=s['no'],example=demo[v['n']-1]))
    pages.append(dict(label=f"W{s['no']}",title='Section workout',section=s['no'],example=s['ex'],task=s['task'],check=s['check'],ids=[]))
data=dict(pages=pages,sections=[s['name'] for s in sec],examples={k:{p:examples[k][p] for p in ['svg','title','alt']}for k in set(demo+[s['ex'] for s in sec])},skills={k:{f:by[k][f] for f in ('title','repair','practice')} for k in by},puzzles=['data:image/png;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((root/'Course companions'/'Lines vs Planes').glob('*Puzzle.png'))])
view=(root/'studio.template').read_text(encoding='utf8')
(root/'Drawing-studio.html').write_text(view.replace('/*MODEL*/',json.dumps(data,ensure_ascii=False).replace('</','<\\/')),encoding='utf8')

