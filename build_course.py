from pathlib import Path
import re,io,json,os,sys,hashlib
from zipfile import ZipFile
root=Path(__file__).resolve().parent
archive=Path.home()/'Desktop/Drawing-course-export.zip'
z=ZipFile(archive)
def read(name):
    return z.read(name).decode('utf-8-sig').replace('\r\n','\n')
def save_copy(path,data):
    path.parent.mkdir(exist_ok=True,parents=True)
    if path.exists():
        if path.read_bytes()!=data:raise FileExistsError(path)
    else:
        path.write_bytes(data)
    assert path.read_bytes()==data

course=(root/'Drawing-course-foundation.txt').read_text(encoding='utf8')
text=read('Drawing-course-project.txt')
cur=json.loads(read('course/fundamentals/curriculum.json'))
examples=json.loads(read('course/fundamentals/original-lessons.json'))
stages=cur['stages']
blocks=cur['blocks']
skills=cur['skills']
names=['First marks and simple shapes','Observation and proportion','Three-dimensional form','Perspective and construction','Light, colour and materials','Independent pictures']
goals=[
'Get a whole subject onto the page. Control where a stroke starts and stops, see the outline and the holes inside it, and group the dark shapes. Try a quick line that captures a moving pose.',
'Compare one size with another. Check tilts, alignments and the spaces between objects. See which edge stops at an overlap. Start measuring before you commit to details.',
'Turn a flat shape into a solid. Draw boxes, spheres and cylinders. Use a centre line and a curved band to show which way a form turns. Apply that to a head, a limb and a tree.',
'Choose eye level. Use one and two vanishing points, join solids and place them on a shared floor. Learn to turn one object without rotating the whole room.',
'Separate light from shadow. Use a few tones before blending. Show different surfaces with hard, soft and disappearing edges, reflections and a limited set of colours.',
'Choose what the viewer should notice. Try small arrangements, change a familiar subject, build a scene and make a visible revision. Explain which decision improved the picture.'
]
checks=[
('Draw a cup and spoon on a folded napkin. Try two crops and add a single connected shadow.','Reverse the spoon and switch page shape. Can you still read the cup, handle gap, spoon and overlap when the drawing is small?'),
('Draw a shoe, bottle and cloth. Use one height as a measuring unit. Mark the outer limits, two angles and the gaps.','Enlarge the drawing, then move your seat. Do the proportions hold at the new scale? Do angles, overlaps and gaps match the new view?'),
('Draw a mug, orange and carton. Show the rim, the carton’s faces and a band curving around the fruit.','Predict the view from higher up, then draw it. Check the rim and visible faces. Show the same sense of turn on a bent arm or an animal.'),
('Draw a room with a cabinet, two equal doors, a round knob, a turned book and a person. Fix your eye level.','Move the person back, open a door and turn the book. Do the feet stay on the floor? Do the cabinet edges, door widths and knob still make sense?'),
('Put pale ceramic, dark cloth and a reflective spoon under one lamp. Start with three tones, then add colour.','Move only the lamp. Predict a shadow, reflection and lit patch, then check. Can you still tell the surfaces apart and see the focus?'),
('Draw a bottle, folded cloth and keys. Transfer those decisions to a chair, jacket and boots. Change the hallway into a scene of someone rushing out.','Revise one weak relationship. Can someone see the action without a caption? Show how scale, contact and lighting hold up across the changes.')
]
evidence=[
'The drawing fits the frame and the objects read from their outlines, gaps and dark shapes.',
'The proportions survive a size change, and you notice which angles and gaps changed when you moved.',
'The rim belongs to the mug and the visible faces change when you look from higher up.',
'The cabinet closes, the book turns independently and the smaller, more distant person stands on the floor.',
'The light changes, but the ceramic, fabric and metal remain distinct and the focus stays clear.',
'You can show what failed, why you changed it and where the revision solved it.'
]
applications=[
'Start figures with the sweep of a pose and the foot carrying the weight. Leave muscles for later.',
'Return to the first drawing at O13. Use the mug’s width to place the whole group. Rearrange it and repeat.',
'For portraits, build a skull and jaw before placing features. Turn the head and check the width of the far side.',
'Place someone on a box. Establish the top plane first. Mark both soles on it and check the weight over the supporting foot.',
'For a portrait, group hair, light and shadow into large shapes before adding individual hairs or skin texture.',
'Try one new angle or action from memory. Then check references, repair a specific mistake and save both versions.'
]
mag=[
'Magma 01 strokes, 02 silhouette and 07 gesture',
'Magma 02 silhouette, repeated at a new size',
'Magma 03 ellipses, then 07 gesture with solid masses',
'Magma 04 one-point, 05 two-point and the layered bakery exercise',
'Magma 06 values, first in greyscale and then with colour',
'Magma 08 composition and a second arrangement of your own'
]
# Foundation lookup by four-skill group. Links are teaching suggestions.
pairs=[
'stage-0 0.2','stage-1 1.2','stage-1 1.3','stage-1 1.7','stage-2 2.2','stage-5 5.1','stage-5 5.9','stage-4 4.4','stage-2 2.4','stage-1 1.8',
'stage-2 2.3','stage-2 2.1','stage-2 2.4','stage-1 1.5','stage-1 1.4','stage-5 5.1','stage-6 6.6','stage-7 7.2','stage-5 5.4','kit-tablet','stage-2 2.2','stage-4 4.7','stage-4 4.5',
'stage-3 3.2','stage-3 3.3','stage-3 3.5','stage-3 3.7','form-and-construction','stage-6 6.4','stage-6 6.5','stage-6 6.2','stage-6 6.5','stage-6 6.6','stage-6 6.4b','stage-5 5.4','stage-4 4.3','stage-4 4.2',
'stage-3 3.1','stage-3 3.2','stage-3 3.6','stage-3 3.5','stage-3 3.4','stage-3 3.6','stage-3 3.3','stage-3 3.5','form-and-construction','perspective','stage-6 6.2','stage-3 3.4','stage-6 6.3','perspective','stage-5 5.5','stage-6 6.6',
'stage-4 4.3','perspective','light-and-value','stage-5 5.3','still-life-and-textures','colour-as-value','colour-as-value','stage-6 6.8','stage-5 5.3','nature-animals-places','stage-6 6.8','stage-6 6.4b','stage-7 7.1b','stage-6 6.6','composition',
'line-art-and-ink','composition','stage-5 5.1','stage-5 5.7','stage-7 7.3','line-art-and-ink','stage-5 5.4','composition','memory-and-imagination','process-and-self-critique','stage-7 7.5','stage-7 7.5']
assert len(pairs)==len(blocks)==80
def bridge(b):
    k,*u=pairs[b['number']-1].split()
    assert '# LESSON ['+k+']' in course
    if u:assert '• '+u[0]+' ' in course
    return '['+k+']'+(' unit '+u[0] if u else '')
def group_id(b):return b['ids'][0]+'–'+b['ids'][-1]
def range_id(s):return f"{s['first']:03}–{s['last']:03}"
if __name__=='__main__':
    assert z.testzip()==None
    co=root/'Course companions'
    for fname in z.namelist():
        if re.fullmatch(r'Drawing-fundamentals\.(pdf|html)|Drawing-skills\.xlsx|Reference/[\w-]+\.pdf|Magma/Two-point-perspective\.psd',fname):
            save_copy(co/fname,z.read(fname))
    mz=ZipFile(io.BytesIO(z.read('Magma/Magma-sheets.zip')))
    assert mz.testzip()==None
    for fname in mz.namelist():
        if re.fullmatch(r'(?:(?:PSD|PNG)/[\w-]+\.(?:png|psd)|START-HERE\.txt)',fname):
            save_copy(co/'Magma'/fname,mz.read(fname))
    assert len(list((co/'Magma/PSD').glob('*.psd')))==8
    top="""# Learning to draw  |  Beginner to intermediate
A practical course for tablet or paper

START HERE
If you have never drawn before, begin with 001 U01. Put a mug on a closed book and set a piece of fruit beside it. Look at the real arrangement and draw it as best you can. If the group is too much, just draw the mug. Save the picture and a photo of the view. Add the date, time spent and one thing that was difficult. Any attempt counts. Save it before opening a worked solution. Use the same view again at 081 O13.

Try asking “Teach me U01 on my Wacom. Give me one task at a time. Let me try before you show an example. When I send a drawing, explain one thing that works and one thing to change.”

ONE ORDER FOR THE WHOLE COURSE
Use the six numbered stages below for day-to-day work. They match the illustrated guide, the interactive guide and the tracker. The 320 numbers count decisions to practise. Several can fit into one drawing. A skill can also take more than one session.

Part I contains all 320 exercises in order, with links to deeper lessons at each group of four. It also includes six stage projects, 19 subject projects, 60 worked examples and a glossary.
Part II is the Foundation library. Its 55 chapters develop each subject, explain measurements and offer longer exercises. A reference such as Foundation [stage-3] unit 3.3 means the cylinder lesson in that library. These are reference addresses. Keep your current position in Part I.
Part III contains the evidence and teaching decisions behind the Foundation library. Consult it for sources, limitations and disagreements.

A WACOM SESSION
Use one plain brush. Keep the subject visible for observation. Put guides on a separate layer. Switch off smoothing for freehand control drills if practical. Save your own attempt before checking against an overlay. In Magma use the top drawing layer and leave the answer hidden until you have predicted an error. If a task calls for a guide, record that help. Keep accessibility aids in place.

During a normal study session, choose one weak point, practise it briefly, then put it into a drawing you care about. A short session might start with two curved strokes and then draw the handle of a cup. After the baseline, a possible hour is 5 minutes of warm-up, 20 of focused work, a 3-minute break, 30 of drawing for yourself and 2 to log. Adjust to the time available.

HOW TO CHECK PROGRESS
1. Try the task and predict the largest error. Compare one visible relationship. If your cup is too tall, check height against width before changing the rim.
2. If you needed help, mark Practising. Make one correction, then a fresh attempt. If the problem repeats, follow the relevant earlier skill. Keep other work moving.
3. Mark an independent success Recheck and continue. On a later day try a changed subject, view, light or size with the demonstration hidden. Mark Ready once you can explain the evidence and correct a slip yourself. U01 is ready when saved.
4. For each stage, do the project and changed version. Check all four criteria where they apply. Revisit the specific skill named beside a miss. Leave already demonstrated skills in place.
5. A progress note can read “Date | stage | skill ID | reference | help used | visible evidence | correction | status | changed example | next skill”. Keep your actual drawings. The text, browser and spreadsheet do not synchronise.

TEACHING AND FEEDBACK
Use the learner’s last saved checkpoint. Give one task and define unfamiliar words. When a learner sends a drawing, separate what is visible from an inference about how they drew it. Ask for the source view only if it is needed to make the comparison. Show one success, point to one discrepancy and give a concrete repair. Offer the worked example after the first attempt, or earlier if requested. Give a different example for the independent check. Finish with a short copyable progress note. Do not invent completion, measurements or progress.

THE SIX STAGES"""
    plan=[]
    for i,s in enumerate(stages):
        plan.append(f"{i+1}. {names[i]}  |  {range_id(s)}  |  Guide pp. {s['page']}–{s['checkpoint']}\n{goals[i]}\n{applications[i]}\nPractice sheets • {mag[i]}\nProject • {checks[i][0]}\nChange • {checks[i][1]}\nReadiness • {evidence[i]}")
    middle="""WHERE A SUBJECT FITS

• People. G01–04 find the action and support. G05–12 build the torso, joints and proportions. K01–08 add hands and feet. G13–20 connect the pose to depth and objects. K09–16 fit clothing to the figure.
• Portraits. Use O01–12 to place the outer head shape and compare feature positions. R01–04 turn the skull and jaw, R05–08 attach features, R09–12 test likeness across views and R13–16 handle hair, light, colour and context. Earlier sketches of people are welcome.
• Perspective. P01–04 establish depth and eye level. P05 is skill 153 on guide p. 50. P05–08 draw and turn a two-point box. P09–12 place repeated parts and transfer scale. P13–16 fit circles to turned planes. P17–24 explore changes of view, slopes, shadows and reflections.
• The box and person problem. Establish eye level from the viewer. Build the box and locate the feet on its supporting face, accounting for any part hidden by a nearer edge. For a level view, keep the verticals upright. The horizon can cross the person at different heights as the platform height changes. A head should land on the horizon only if it is at the viewer’s eye height. See P02, P05–08, P11–12, G03 and G17.
• Colour. Observe light and dark masses from V01. Learn the properties of colour in H01–04. Return to colour mixing, changing light and mood in H05–16. For a monochrome route assess value separately and leave colour untested.
• The broad route samples vehicles, animals, landscapes and sequences. If you choose a narrower subject, use those examples as alternate ways to test a skill. Leave skipped areas unassessed. A link to another subject can show a useful idea without requiring mastery of that entire subject.

WHAT INTERMEDIATE LOOKS LIKE

For an area of drawing, keep an observational study, another drawing using the same skills on a different subject, a deliberate invention and a before-and-after revision. Use N13–N16. Check the big proportions, solid form, common viewpoint, contact, light and clarity of the intended idea. Show which decision you changed and the result. If you want a broader test, add a head turned away from the front, a balanced figure, a hand and an object drawn from memory at a new angle. Record strengths separately.

An artist can be independent with still life and need guidance with figures. The stage order is a useful teaching sequence. The supplied research does not establish a universal pass score, a fixed number of hours or a single best order. Drawing-science.pdf pp. 3–6 and 16 distinguishes performance with help, a delayed repeat and applying an idea to a fresh subject. Drawing-in-order.pdf pp. 1, 18–20 explains the order and its limits. Foundation notes C02, C05, G04, G05 and G06 add context about learning, assessment and transfer.

COMPANION MATERIAL

Drawing-fundamentals.pdf has the six project checks on pp. 16, 31, 47, 65, 82 and 96. Its topic projects start on p. 101. Guide page references below refer to this PDF. Original lesson references point to Reference/Drawing-course.pdf. A code with a leading zero such as P01 is a skill. Original lesson P1 is a different identifier. Search for the full label. The matching HTML and Excel tracker are optional.
Reference/Still-life.pdf p. 1 provides an alternative reference for U01. For print practice, use Reference/Practice-sheets.pdf pp. 1–8, then compare with pp. 9–16. In Magma, import the matching PSD from Magma/PSD or draw over a copy of the corresponding sheet in Magma/PNG. Check the answer after drawing. For P05–08, use Magma/Two-point-perspective.psd with Reference/Two-point-perspective.pdf. Try the box, the above/below comparison and the corner shop on pp. 2–4. Check with pp. 5–8. The plate generator and formal test sheets named by the Foundation library belong to the earlier website and are separate from these drills.

# Part I  |  The practice course
Search for a three-digit number and skill ID, for example 005 L01, or for a stage checkpoint. Each Foundation pointer offers optional detail on a related concept. The additional examples in the library can introduce later skills. Take only what you need for the current question."""
    src=text[text.index('# Stage index'):]
    for b in blocks:
        hit=f"## Group {b['number']:02}  /  "
        assert src.count(hit)==1
        marker=src.index('\n',src.index(hit))
        src=src[:marker]+f"\n{group_id(b)}   •   Further practice in Foundation {bridge(b)}"+src[marker:]
    divider="""# Part II  |  Foundation library
Reference edition of the earlier eight-stage curriculum

The lessons below retain their original numbering, plans, benchmarks and test criteria. Use these for an explanation, alternative exercise or structured assessment. Where a chapter describes its own schedule, follow the six-stage practice course above by default. The seven baseline drawings and formal gates belong to the separate assessment system. They are optional here. Some require untouched pre-instruction work. Label any later starting samples accurately. The original gates use paper plus a tablet comparison. Mark an all-digital version as an adaptation.

Foundation stage 0 covers setup. Stages 1 and 2 support the first two practice stages. Foundation stage 3 supplies both solids and perspective for practice stages 3–4. Foundation stages 4 and 5 expand lighting, objects, materials and places. Stage 6 is a reference for people and animals throughout. Stage 7 offers longer independent tasks. These eight stage labels apply only within the library.

Use LESSON followed by the bracketed key to locate a chapter. The research IDs point to Part III. For {C01:12} find “Sources  [C01]” and then source 12. Website references in these chapters describe the original local course."""
    library=course[course.index('# Unit directory'):]
    library=re.sub(r'(?m)^(# LESSON \[stage-[0-7]\] +)(Stage )',r'\1Foundation \2',library)
    library=library.replace('# Research directory',"""# Part III  |  Research and course design
This library includes all 63 research cards, selected findings, caveats and source lists from the five original research volumes, reconciliation R01 and the design decision table. Editorial logs, repeated inventories and some supplemental material were omitted. Evidence grades and the original verification notes reflect the supplied research. The blueprints discuss alternatives. Use the released exercises to resolve practical questions.

# Research directory""")
    out='\n\n'.join([top,*plan,middle,src.strip(),divider,library.strip()])+'\n'
    dest=root/'Drawing-course-project-merged.txt'
    assert re.findall(r'^### (\d{3} \w+) ·',out,re.M)==[f"{s['number']:03} {s['id']}" for s in skills]
    assert all(s['practice'] in out and s['ready'] in out and s['repair'] in out for s in skills)
    assert all(t in out for s in stages for t in s['criteria'])
    assert len(re.findall('^## Original lesson ',out,re.M))==len(examples)==60
    assert len(re.findall('^## Topic challenge ',out,re.M))==19
    assert len(re.findall('^# LESSON ',out,re.M))==55
    assert len(re.findall('^## Sources  ',out,re.M))==63
    assert all(s['next_id']==skills[i+1]['id'] for i,s in enumerate(skills[:-1]))
    assert out.count('Further practice in Foundation')==80
    sys.path.insert(0,os.path.join(os.environ['TEMP'],'drawing_project_token_utils'))
    import tiktoken
    print('validated',len(out),'characters',len(out.split()),'words')
    for tokenizer in ['o200k_base','cl100k_base']:
        n=len(tiktoken.get_encoding(tokenizer).encode_ordinary(out))
        print(tokenizer,n)
        assert n<1950000
    dest.write_text(out,encoding='utf8',newline='\n')
    assert dest.read_text(encoding='utf8')==out
    print('saved',dest)

