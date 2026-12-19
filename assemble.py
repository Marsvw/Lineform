from pathlib import Path
import re, os, sys
p=Path.home()/'Desktop/Claude/drawing-course/export'
files=sorted(p.glob('*.md'))
assert len(files)==9
f=[x.read_text(encoding="utf8").strip() for x in files]
sections=re.split(r'(?m)^# ',f[1])[1:]
toc=sections.pop(0)
slugs=re.findall(r'^- .+ \(([\w-]+)\)$',toc,re.M)
assert len(slugs)==len(sections)==55
guide=dict(zip(slugs,sections))
chapters=[]
units=[]
def link(m):
    label,dest,anchor=m.groups()
    if dest and dest.startswith('research/'):
        dest=dest.split('/')[1].upper()
        if dest=='INDEX':dest='Research directory'
    else: assert not dest or dest in guide, dest
    return label+' ['+(dest or '')+((' / ' if dest else '')+anchor.replace('-',' ') if anchor else '')+']'
for key,page in guide.items():
    title,body=page.split('\n',1)
    body=body.replace('<a class="btn" href="stage-0.html">Start Day One</a>','Start Day One [stage-0]')
    body=re.sub(r'\[([^\]\n]+)\]\((?:([\w/-]+)\.html)?(?:#([\w-]+))?\)',link,body)
    body=re.sub(r'^:::(\w+) *(.*)$',lambda m:'**'+m[1].title()+' • '+m[2].strip()+'**',body,flags=re.M)
    body=re.sub(r'^:::$','',body,flags=re.M)
    body=body.replace('[Draw-by-lot button on the website]','[Draw lots using numbered slips or a random number generator.]')
    body=re.sub(r'\n{3,}','\n\n',body).strip()
    chapters.append(f'# LESSON [{key}]   {title}\n\n'+body)
    if key.startswith('stage-'):
        ids=re.findall(r'^#{2,4} (?:Unit )?(\d\.\d+b? .+)$',body,re.M)
        units.append('## '+title+'   ['+key+']\n'+'\n'.join('• '+x for x in ids))
assert len(units)==8
chapters='\n\n'.join(chapters)
notes={}
for part in f[3:8]:
    for name,content in re.findall(r'<!-- file: (.*?) -->\s*(.*?)(?=<!-- file:|\Z)',part,re.S):
        k=name.split('-')[0].upper()
        assert k not in notes
        notes[k]=content.strip().removesuffix('---').strip()
assert len(notes)==64
cards={m[1]:m[0].strip() for m in re.finditer(r'^## (\w+) - .*?(?=^## |\Z)',f[2],re.M|re.S)}
assert set(cards)==set(notes)-{'R01'}
assert not set(re.findall(r'\{([A-Z]\d\d[Bb]?)[:}]',chapters.upper()))-set(notes)
refs=[]
for id,card in cards.items():
    s=notes[id]
    title=card.split('\n',1)[0][3:]
    blocks=re.split(r'(?m)^## ',s)
    keep=[]
    for item in blocks[1:]:
        header=item.splitlines()[0].strip()
        if header=='Fact-check log':
            if '### Reconciliation pass' in item:keep.append('### Reconciliation pass'+item.split('### Reconciliation pass',1)[1])
            continue
        if header in ['Skills and concepts inventory','Stage and level evidence','Summary']:continue
        if header=='Special deliverables' and id not in ['C08','G01','G03','G04','G08','C05','D09']:continue
        if header=='Exercises' and id.startswith(('A','D')):continue
        keep.append('## '+header+'  ['+id+']\n'+item.split('\n',1)[1].strip())
    assert any(v.startswith('## Sources  [') for v in keep),id
    refs.append('# RESEARCH ['+id+']   '+title+'\n\n'+card.split('\n',1)[1]+'\n\n'+'\n\n'.join(keep))
directory='\n'.join(card.splitlines()[0][3:] for card in cards.values())
design=f[8].split('# 7. Appendix: Design decisions')[1].split('# Appendix: Critique log')[0].strip()
intro="""# Drawing from day one
A self-study course for a ChatGPT Project  |  Foundation edition

## Start a session

Try asking “I’m using a Wacom tablet. Walk me through the first step and wait for my drawing.” If you’ve already started, give the latest unit number and show the page you’re working on.

For a first session, set up a drawing space and save an untouched baseline before studying technique. The first line lesson comes in 1.1. If you have no practice history, there’s nothing to catch up on.

## Teaching guide

• Start at the latest recorded checkpoint. If there is none, open [stage-0] and use the time available. Ask about the drawing app only when its controls matter.
• Give one task at a time. Say what to put on the canvas, how long to spend and what to save. Define each unfamiliar term when it first appears. Keep the deeper explanation available on request.
• Protect the first baseline. Before B1–B7, explain setup and timing only. Save the original attempt before offering technique, corrections, overlays or demonstrations. Follow the stage schedule for the eye-line experiment.
• During instruction, show one worked example, then let the learner try a fresh subject. For a visual question, mark the relevant points on a diagram or give exact positions to compare. Keep test references unseen until the test.
• For critique, ask the learner to predict the biggest error first. Compare the attempt with its reference. Name one visible success, point to one change and give a way to check it. If scale, reference or test conditions are missing, say what remains unmeasured. Avoid invented scores.
• For progress, use the current stage’s criteria. Stage 0 has a completion checklist. Stages 1–7 use pass tests. Count mock results separately for each test item. Keep unscored exploration separate from assessed work.
• End with a short record that the learner can copy into the next chat. Use only reported results and visible evidence.

Date | Stage and unit | Medium | Minutes | Attempt or file | Predicted error | Observed result | Next action
For a test, add the item ID, criteria met, critical faults and dated results of the last three mocks. Mark missing evidence as unknown.

## Tablet practice

The source course uses Sketchbook on Android alongside paper. For a Wacom in another app, match the purpose of the tool. Start with a plain round brush, a blank canvas and stroke smoothing off for freehand practice. Keep the original drawing on its own layer and add a check layer only after the attempt. Save an unmarked copy. Leave tracing, snapping, rulers and shape correction off unless the exercise calls for them.

The original pass tests specify paper and separate tablet comparisons. For tablet-only study, keep the exercise, time limit and scoring method wherever possible, and label the result “digital adaptation”. If a measurement depends on physical size, use a calibrated scale or leave it unscored. Keep each medium’s results separate.

## First week at a glance

The sample week in [stage-0] uses about an hour on each practice day. See [your-plan] for shorter sessions. Keep the order when splitting the work.

1. Set up the space and tablet. Select the standing figure and two face references as instructed in 0.3 and 0.4. Save them without studying them.
2. Draw B1, a mirror self-portrait, for 30 minutes and B2, your non-drawing hand, for 15. Save both before checking B1.
3. Set up and photograph three objects under one lamp. Draw them for 30 minutes (B3). Draw a window or room corner for 20 minutes (B5).
4. Copy the B4 outline on paper for 30 minutes. Check B3.
5. Draw the B6 figure for 10 minutes and the B7 turned cube from imagination for 2. Record the cube score. Run the eye-line experiment in 0.4.
6. Set the practice cue in 0.5. Repeat B4 on the tablet for 30 minutes and compare the copies.
7. Rest. Before moving to Stage 1, check the six completion items in [stage-0].

## Find the right lesson

• A line wobbles or misses its endpoint → 1.1–1.2, then [lines-and-marks].
• An object looks too tall or too wide → 2.2–2.4 and [self-check-toolkit].
• A box looks twisted or a person floats above it → 3.1–3.2 and [perspective]. Check the supporting plane and foot contacts before drawing details. For body balance add 6.3.
• A shaded object still looks flat → 4.2–4.4 and [light-and-value].
• A portrait loses the likeness → 6.4 and 6.4b, then [head-and-portrait]. Check the head envelope and landmark positions before features.
• A practice score stalls → [mistakes], [troubleshooting] and the “If you fail” section for the current stage.

## How to search this file

Look for LESSON followed by the page key in brackets. The page directory lists all keys. A reference such as [stage-3 / boxes] points to the boxes section of that page. Research references use the original IDs. For {C01:12}, find “Sources  [C01]” and read entry 12. Distinguish the course’s own thresholds [S] from published findings. For conflicting claims check R01 and use the released lesson for the exercise rules.

This edition combines the nine supplied source files from the earlier course. It keeps the 55 teaching and reference pages, 63 research cards, selected text and numbered sources from all five research volumes, reconciliation note R01 and the blueprint’s decision table. Research serves as background. Its alternative exercises and historical routines are optional. Editorial logs, repeated inventories and some supplementary material are omitted. Evidence grades and verification notes come from the source authors.

This text file cannot run website tools, print the original plates or store browser progress. Where an original sheet is needed, use the named sheet from the companion site. A substitute is useful for practice. Record any differences before comparing results.
"""
out='\n\n'.join([intro,'# Unit directory','\n\n'.join(units),'# Page directory\n\n'+toc.split('## Contents')[1].strip(),'# Course text',chapters,'# Research directory\n\n'+directory+'\nR01 - Corrections and reconciliation',f[0].split('Evidence marks used throughout: ')[1].split('\n')[0],notes['R01'],'# Blueprint decisions\n\n'+design,'\n\n'.join(refs)])+'\n'
dest=Path('Drawing-course-foundation.txt')
dest.write_text(out,encoding='utf8',newline='\n')
print(len(out),len(out.split()),len(slugs),len(cards),len(re.findall(r'^• \d\.\d',out,re.M)))
print([x[:110] for x in chapters.splitlines() if '.html)' in x and 'http' not in x][:5])

