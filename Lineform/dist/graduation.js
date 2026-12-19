'use strict';
// Each pair changes the subject but preserves the decisions the learner must demonstrate.
// The first two checks are essential. Every check has an individual practice destination.
const graduationDomains=[];
function graduationPair(name,briefA,briefB,method,links,criteria,repair){
 const i=graduationDomains.length, n=(i<10?11:31)+i%10;
 graduationDomains.push({name,n,repair,links:links.split(' '),criteria});
 [briefA,briefB].forEach(([title,subject],v)=>{
  const section=n+10*v;
  PRACTICALS.push({section,id:'T'+section,title,practice:subject+' '+method,checks:criteria,
    graduation:true,variant:v,domain:i,required:[0,1]})
 })
}
graduationPair('Measured still life',
 ['The kitchen shelf','Put a handled jug beside a pile of saucers. Lay a fork across the front.'],
 ['Desk by the window','Put a tall bottle beside a small stack of books. Lean a ruler across them.'],
 'Draw from life from one fixed seat. Mark the outside corners of the group. Use the tall object’s width to measure two heights. Leave the measuring ticks visible.',
 'O05 O14 O04 S10',
 ['The two height estimates match the ratios I measured from my seat.','At least two gaps match the widths and shapes I can see between objects.','The long slant agrees with the original when I hold my pen beside it.','The front edges interrupt only the contours they actually cover.'],
 'Hold your pen at a fixed distance. Transfer one width across the group and correct the first misplaced corner before refining anything.');
graduationPair('One light from life',
 ['Light on a pear','Put a pale pear beside a carton. Aim a lamp from the left.'],
 ['The last onion','Set an onion beside a small box. Aim a lamp from the right.'],
 'Dim the other lights. Squint and draw the big light and dark shapes first. Refine the round surface and the edges of its shadow.',
 'V10 V13 V09 E01',
 ['The turn into shadow follows the round surface and agrees with the lit face of the box.','The cast shadow starts at the contact and follows the direction and length I observed.','A middle tone softens the turn without splitting the dark side into patches.','I can point to a sharp edge and a softer edge that match the setup.'],
 'Cover the details. Compare the darkest area on the object with the shadow immediately underneath it. Place those two shapes first.');
graduationPair('Invented light',
 ['First light at the gate','Invent a stone arch with a ball in front of it. Put a high sun on the right.'],
 ['Last light in the yard','Invent two upright blocks with a ball between them. Put a low sun on the left.'],
 'Draw a small arrow showing the direction sunlight travels. Use three greys to shade the solids. Carry their shadows across level ground.',
 'V20 P22 V06 V14',
 ['The bright sides on both the stone and the ball face the indicated sun.','Both ground shadows travel away from the sun in a shared world direction.','Flat planes change tone at corners while light turns across the ball.','Each shadow touches the foot of its object with no white gap.'],
 'Mark where each object touches the ground. Draw a ray down from its highest point to locate the shadow tip.');
graduationPair('A scene in perspective',
 ['The waiting room','Draw a waiting room facing the back wall. Add a bench and two identical bins at different depths.'],
 ['A narrow greenhouse','Face the end wall of a greenhouse. Add a worktable and two identical plant pots at different depths.'],
 'Keep the floor level. Mark the horizon, show the floor seams and leave faint guides connecting the tops and bases of the repeated objects.',
 'P04 P11 P01 P13',
 ['The seams and all furniture edges running straight away from me converge at one eye-level point.','The top and bottom guides between the matching objects meet on the horizon.','The feet sit on the floor and the farther object occupies less height on the page.','The round rims face the viewer consistently with their height above or below eye level.'],
 'Start with one object. Extend the line between the two bases to the horizon. Connect that point back to the nearer top to check the farther height.');
graduationPair('Reconstruct an object',
 ['Turn a kitchen tool','Study a can opener or potato peeler. Mark three parts and their joins.'],
 ['Turn a desk tool','Study a tape dispenser or stapler. Mark three parts and their joins.'],
 'Draw its main solids. Hide the tool and predict a quarter turn beside the first view. Turn the real tool, then show one correction in a second colour.',
 'C16 C04 C01 I03',
 ['The predicted view keeps the main lengths and order of the three parts.','Each joint reaches the right face of its supporting solid after the turn.','The simpler solids describe the enclosing shape in both views.','A second colour identifies a mismatch or verifies a specific prediction against the real turn.'],
 'Locate the longest axis. Mark each joint as a fraction of that length before adding the outside contour.');
graduationPair('Gesture and figure',
 ['Reaching up','Find a full-length photo of someone reaching up with one foot forward.'],
 ['Lifting from below','Use a full-length reference of someone bending to pick up a light bag.'],
 'On the left, draw a quick line of action. On the right, rebuild the same pose with rib cage, pelvis, jointed limbs and visible feet.',
 'G01 G03 G02 G08',
 ['The main sweep and direction of the action survive in the built figure.','The weight falls over the planted feet as it does in the reference.','The shoulder and hip tilts match the pose independently.','Elbows and knees bend at the observed positions with no broken attachments.'],
 'Drop a line from the middle of the torso to the ground. Compare its distance from the planted foot with the photo.');
graduationPair('A head in space',
 ['Looking past the mirror','Use your reflection or a photo of your face turned partway to the left.'],
 ['A glance to the right','Use a different photo of a head turned partway to the right with a slight downward tilt.'],
 'Sketch the skull and jaw. Keep a centre line and cross-lines for brow, nose and mouth. Fit the features and neck to that construction.',
 'R02 R01 R09 R04',
 ['The centre line follows the turn and leaves a narrower far side.','The jaw joins a skull with believable space above the brows and behind the ear.','Brow-to-nose and nose-to-chin distances match the individual I observed.','The neck sits under the turned head and reaches the shoulders.'],
 'Cover the features. Rebuild just the skull, jaw and wrapping brow line. Check which cheek is narrower before replacing the eyes.');
graduationPair('Organic structure',
 ['The climbing stem','Observe a trailing plant with at least three leaves and one twisted leaf.'],
 ['The herb cutting','Observe a sprig of fresh herbs with at least three leaves. Turn it until a leaf shows its underside.'],
 'Trace the growth direction in the air. Draw the main sweep, mark each attachment and show how a leaf turns over. Add one line across that leaf to explain its turn.',
 'W01 W02 L06 S07',
 ['Every leaf joins the stem at a visible or inferable node.','The turning leaf reveals its underside through a change of overlap and cross-line direction.','The stem changes direction smoothly without losing its thickness.','Two gaps between leaves match the observed shapes.'],
 'Simplify a leaf to a paper ribbon. Mark the point where the near edge switches sides, then reconnect the stem.');
graduationPair('Original illustration',
 ['The escaped kite','Invent a scene in which someone catches a loose kite just before it hits a tree.'],
 ['The last delivery','Invent a scene in which a cyclist passes a parcel to a neighbour over a low gate.'],
 'Try two tiny arrangements. Develop one with three value groups. Ask a viewer to describe the action, or look again later with the title hidden. Record one change in your review.',
 'N02 D08 D04 D14',
 ['The interaction reads from the poses and the object between them without a caption.','The clearest light-dark contrast lands on the action.','The thumbnails change the placement or size of the main shapes.','Hands, props and background have readable gaps or deliberate overlaps.'],
 'Reduce the scene to three dark silhouettes. Separate the hand and the prop from the busiest part of the background.');
graduationPair('Delayed transfer',
 ['A new subject by the door','Find a shoe, a folded scarf and a small box you have never drawn together.'],
 ['A new subject at the sink','Find a brush, a cloth and a small bowl you have never drawn together.'],
 'Work from life under one lamp. Recommended timing is seven days after your previous studies. Make a measured sketch, hide the setup and invent a higher view beside it. Check the real view and mark one correction.',
 'N14 F15 V05 O12',
 ['The first view preserves two measured size relationships and a gap between objects.','The new view changes visible surfaces while preserving the objects and their contact points.','The lamp stays on the same side of the setup in both views.','One correction or verification mark identifies what the real higher view revealed.'],
 'Compare one overlap from the two seats. Rebuild only the pair of objects involved before retrying the whole group.');
graduationPair('Complex observation',
 ['An interrupted still life','Arrange a clear tumbler, a lidded tin, a folded towel and a long spoon so each overlaps something.'],
 ['Tools after work','Overlap a glass jar, a carton, a draped glove and a long brush in a compact group.'],
 'Work from life. Mark three plumb alignments and two negative spaces. Draw the group, including one object seen through glass. Move a little to one side and add a second small block-in.',
 'O09 O16 E11 O14',
 ['Three vertical alignments agree with the original view before I refine details.','The new block-in changes at least one overlap while retaining the relative dimensions.','An edge seen through glass shifts or softens as observed.','Two enclosing gaps agree with the reference in width and direction.'],
 'Check the closest and farthest landmarks against the same vertical. Recheck the gaps after moving your seat.');
graduationPair('Materials under one light',
 ['The breakfast tray','Light a matte bowl, a shiny spoon and a folded napkin with one lamp.'],
 ['The potting bench','Under one lamp, arrange a matte plant pot, a polished tool and a fabric glove.'],
 'Draw the three together in greyscale. Show a nearby object reflected in the metal and one cast shadow crossing a fold. Save sharp edges for selected places.',
 'E16 E10 V16 E14',
 ['All three surfaces share one believable light direction while staying distinguishable without labels.','The polished surface breaks up a reflected shape in a way that follows its curvature.','The shadow changes direction across the cloth fold and rejoins the next plane.','Fabric has broad folds and selective texture instead of an even outline around every fibre.'],
 'Draw only the largest reflected dark shape and the brightest highlight. Compare their edges with the diffuse half-tone on the matte surface.');
graduationPair('Three points and foreshortening',
 ['Looking down the shaft','Look steeply down into a lift shaft. A long maintenance tube points up towards you from the platform.'],
 ['Above the harbour','Look steeply down past a square tower. A long exhaust pipe points almost straight towards you from a lower roof.'],
 'Use three-point perspective. Leave short extensions on the three edge families. Draw both circular ends of the tube lightly, then resolve what the nearer end hides.',
 'P18 F13 F14 S10',
 ['The verticals converge below the view and the two level directions meet separate points on one horizon.','The projected tube is strongly shortened and the near end hides part of the far end.','The near rim is larger and the two rims share a convincing axis.','Final contours distinguish visible surfaces from the lightly drawn hidden parts.'],
 'Check vertical convergence alone. For the tube, place the two end centres much closer on the page than the real tube length suggests.');
graduationPair('Functional design in several views',
 ['A folding book support','Design a folding book support that holds a thick book and stows flat.'],
 ['A closing work light','Design a desk lamp that lights a page and folds into its base.'],
 'Make a side view, a front view and a three-quarter view. Draw the use and storage positions. Mark the pivot, path of travel and one clearance gap. Add the hand that operates it.',
 'C13 T04 C14 I11',
 ['The moving end follows an arc of constant radius around a fixed pivot.','Two characteristic proportions and the hinge location match across all views.','The two positions and the path between them leave space for adjoining parts.','A hand can reach the control without crossing a solid surface.'],
 'In the side view draw the swept arc before styling the object. Project the pivot height to the front view.');
graduationPair('Clothed figure and anatomy',
 ['Pulling a case','Use a full-body reference of a clothed adult pulling a wheeled case up a step.'],
 ['Raising a crate','Use a full-body reference of a clothed adult lifting a small crate onto a workbench.'],
 'Draw a structural study beside the clothed pose. Mark the spine, shoulder blades, pelvis and load-bearing foot. Resolve a gripping hand, a shoe and a compressed sleeve.',
 'G18 K16 G09 K11',
 ['The supporting foot, lean and direction of force explain the load.','Thumb, fingers and palm make opposing contacts with the handle or object.','The shoulder blade and upper arm move together under the garment.','Folds bunch inside the elbow and stretch towards an actual support.'],
 'Draw an arrow for the load. Check which foot opposes it. Mark the elbow underneath the fabric before replacing the sleeve.');
graduationPair('Portrait, likeness and expression',
 ['A suppressed laugh','Use two photos of the same person at a similar angle, relaxed and about to laugh.'],
 ['A moment of doubt','Use two photos of another sitter at a similar angle, relaxed and doubtful.'],
 'Make paired portraits under consistent light. Mark two individual landmarks, then show the change in eyelids, cheeks and mouth. Check the likeness with the lower face covered.',
 'R12 R11 R09 R14',
 ['The same sitter is recognisable in both views from stable skull shape and feature spacing.','The expression changes visibly around the eyes and cheeks even with the mouths hidden.','Two marked distances reflect this sitter’s proportions.','Shadow shapes follow the same light and respond to the changing planes.'],
 'Trace an imaginary triangle through the brow peaks and nose base. Keep its underlying proportions while changing the lids and cheeks.');
graduationPair('Locomotion and creature design',
 ['A marsh runner','Study two phases of a walking dog. Invent a long-backed marsh animal with wide feet.'],
 ['A ridge climber','Study two phases of a walking goat. Invent a compact cliff animal with gripping feet.'],
 'Sketch the observed phases side by side. Adapt both to your creature. Flag the same near foot in all four drawings. Show the ground and which limbs carry weight.',
 'A13 I15 A06 G03',
 ['The marked foot leaves or reaches the ground at a different phase while other legs support the body.','The invented animal preserves its proportions and attachment points across both phases.','Knee, hock and foot follow the source animal’s joint order.','The chest and hips shift convincingly above the changing supports.'],
 'Draw the ground first. Place only the planted feet, then suspend chest and hips over them before adding the swinging limbs.');
graduationPair('Environment and lighting',
 ['A station after rain','Invent a platform at dusk with a canopy, a distant signal and a lit ticket window.'],
 ['A street before dawn','Invent a sloping street with an awning, a distant tower and a lit bakery door.'],
 'Make a small daylight plan and a larger low-light scene from the same view. Keep the architecture fixed. Add one person for scale and show how a warm local light meets cool skylight.',
 'W13 V19 H12 W14',
 ['Near, middle and far groups remain distinct when the drawing is small.','Local light reaches an adjacent surface and fades into the broader skylight.','The colour and value changes preserve the architecture across both times.','The person stands at a believable size beside the nearest doorway or window.'],
 'Block the scene into three depth groups. Add the local light on one nearby plane and compare its strength to the distant skyline.');
graduationPair('Composition alternatives',
 ['The missed connection','Stage two people noticing each other just as a train starts to leave.'],
 ['The unexpected return','Stage someone spotting a missing pet among a moving crowd.'],
 'Draw three thumbnails with different viewpoints and value patterns. Select one and resolve it at a larger size. In your review, name the choice that made the action easier to read.',
 'D04 N03 D12 D16',
 ['Each option changes the camera position or staging enough to suggest a different reading.','The chosen frame shows the event and the reaction without captions.','Value grouping leads from a first focal point to a second relevant detail.','At least one layout uses a different frame shape and still supports the action.'],
 'Hide the details. Find the two shapes that tell the story. Change their relative size or the gap between them in the next thumbnail.');
graduationPair('Cohesive portfolio and revision',
 ['Three views of care','Build a set about caring for something. Begin with an observed object, then place it in an invented interaction and a wider scene.'],
 ['Three views of departure','Build a set about leaving home. Begin with a different observed object, then place it in an invented interaction and a wider scene.'],
 'Arrange the three works or studies together. Keep one repeated shape and a consistent light idea. Preserve an earlier version beside a revision. In your review name the criticism, change, sources and any help.',
 'N16 N11 I08 N12',
 ['Three distinct works communicate a shared intention through a recurring shape and lighting decision.','The earlier and revised versions make one named correction visible.','The observed object stays structurally convincing when reused in the new settings.','At the intended viewing size the sequence, focal points and final edges read clearly.'],
 'Set the pieces side by side at thumbnail size. Identify the weakest transition, change just that one decision and keep both versions.');
PRACTICALS.sort((a,b)=>a.section-b.section);


// Two readings of each drawing. A later sitting changes the question, keeping the figure for comparison.
const visualTests=(()=>{
 const forms=[[],[]],ink='#253331',rust='#bc4825',light='#fdf9ef',grey='#adbbb5',dark='#566764',sand='#edcbaa';
 const shape=(d,f='none',s=ink,w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const oval=(x,y,rx,ry=rx,f=light,s=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>';
 const rect=(x,y,w,h,f=light,s=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>';
 const label=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-family="DM, sans-serif" text-anchor="middle" font-size="13" font-weight="600" fill="'+ink+'">'+s+'</text>';
 const guide=d=>'<g stroke-dasharray="4 5">'+shape(d,'none',rust,1.8)+'</g>';
 const move=(x,y,s,art)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+art+'</g>';
 const panels=(a,b,aa='A',bb='B')=>a+move(200,0,1,b)+shape('M200 9V148','none','#dfd8ca',1)+label(100,151,aa)+label(300,151,bb);
 function item(alt,art,a,b){
  const i=forms[0].length;
  const svg='<svg class="diagnostic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 160" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="'+alt+'">'+art+'</svg>';
  [a,b].forEach(([q,correct,d1,d2,why],v)=>forms[v].push({id:'V'+(i+1),q,answers:[correct,d1,d2],why,svg,domain:i}));
 }
 function still(h){return rect(42,22,55,100,grey)+rect(113,122-h,48,h,sand)+guide('M30 72H172 M30 122H172')}
 item('Two stacks with a dashed half-height line. The short stack meets the line on the left and rises above it on the right.',
  panels(still(50),still(68),'Setup','Sketch'),
  ['Both bases are level. What changed in the sketch?','The shorter stack grew relative to the tall stack.','The gap between the two stacks doubled.','The taller stack now tilts to the right.','In the setup, the top touches the halfway guide. In the sketch it rises above it.'],
  ['Which correction preserves the group’s limits and baseline?','Lower the short top to the guide.','Move both stacks closer together.','Raise the short base to the guide.','Keep the shared ground and the tallest point. Restore the shorter height against those anchors.']);
 function roll(right){return oval(right?121:79,115,64,11,dark,dark)+shape('M76 31V108C76 122 124 122 124 108V31Z',grey)+shape('M77 32V109Q81 115 99 117V36Z',light,'none')+oval(100,31,24,8)+oval(40,21,9,9,sand,rust)+shape('M52 29L69 44M58 42L69 44L65 34','none',rust)}
 item('A lamp at top left illuminates two upright rolls. The floor shadow runs right in A and left in B.',
  panels(roll(true),roll(false)),
  ['Which shadow agrees with the lamp in the upper left?','A, the floor shadow runs away to the right.','B, the shadow extends towards the lamp.','Both, the floor shadow depends only on the roll.','The roll blocks rays heading down and right. Its cast shadow starts at the base and extends beyond it.'],
  ['Move the lamp directly above the roll in A. What changes first?','The floor shadow contracts under the roll.','The shadow stretches farther towards the right.','The shaded side becomes a black outline.','As a compact light moves directly overhead, less of the surrounding floor is shielded.']);
 const stone=shape('M64 48L116 31L153 43L101 64Z',light)+shape('M64 48V111L101 128V64Z',sand)+shape('M101 64L153 43V108L101 128Z',dark);
 item('A block with a bright top and left face. A ball to its right has a bright crescent on its right. Rays enter from upper left.',
  shape('M23 12L55 39M43 37L55 39L53 27 M192 15L224 42M212 40L224 42L222 30','none',rust,3)+stone+oval(276,90,45,45,dark)+shape('M276 45A45 45 0 0 1 276 135Q326 93 276 45Z',light,'none'),
  ['One distant light follows the arrows. Which surface contradicts it?','The bright right edge of the ball.','The lighter top of the block.','The dark right face of the block.','The ball needs light on its upper left, in agreement with the block.'],
  ['Keep the shapes still. How can you make their light agree with the arrows?','Turn the ball’s bright area towards the upper left.','Move the lightest area closer to the ball’s lower right edge.','Darken the left of the block and leave the ball.','Both objects receive light from above left. Move the value pattern around the ball without moving its contour.']);
 const floor=shape('M26 40H374 M65 137L200 40L335 137 M125 137L200 40','none',ink)+oval(200,40,4,4,rust,rust)+shape('M248 137L293 40','none',rust,3)+label(281,128,'X');
 item('Three dark floor seams extend to one dot on a horizontal line. The orange seam X extends to a different point.',
  floor,
  ['These are parallel seams in a one-point room. Which line needs repair?','The orange seam X.','The leftmost dark seam.','The horizontal eye-level line.','Only X misses the shared vanishing point for that real-world direction.'],
  ['Keep the near end of X. Where should its far end go?','To the dot on the horizon.','Straight up above the near end.','To the nearest dark seam below eye level.','A parallel floor seam belongs to the same family. Extend it to the dot before trimming the drawing.']);
 const lever=shape('M25 75L113 75L124 56L165 56L165 94L124 94L113 83L25 83Z',sand)+oval(116,79,5);
 item('An intact tool has a pin at the narrow neck joining a large head. In the exploded view the pin has moved far down the handle.',
  panels(lever,shape('M25 75H114V83H25Z',sand)+shape('M140 57H180V94H140L129 78Z',grey)+oval(59,79,5,5,rust)+guide('M116 41V116'),'Assembled','Parts'),
  ['The parts separate along the long axis. What fails to register?','The pin sits much too far down the narrow handle.','The main handle now points up at a steep angle.','The wide head has changed ends.','The pin belongs next to the neck. Sliding the head away should leave that attachment at the handle tip.'],
  ['Which landmark should you project first to restore the joint?','The centre of the original pin.','The left edge of the grip texture.','The outermost corner of the wide head.','A shared pivot locates the joint. The separated head can then slide back into position.']);
 function pose(x){return shape('M30 130H170','none',grey)+oval(99,27,12,12,sand)+shape('M99 41L100 82 M72 51L99 45L130 54 M100 82L'+x+' 127h14 M100 82L127 99L149 89','none',ink,7)+guide('M100 9V136')}
 item('Two static one-foot balances with a dashed weight line. A lands on the standing foot, B falls outside it.',
  panels(pose(95),pose(54)),
  ['The dashed line marks the centre of mass. Which figure could hold still unaided?','A, the line falls inside the foot.','B, more space separates the legs.','Both, their shoulders tilt equally.','With only one supporting foot, the vertical projection needs to fall within that support.'],
  ['Keep the trunk of B in place. Which change creates a stable base?','Shift the planted foot under the dashed line.','Turn the raised toe farther outward.','Lengthen the neck along the dashed vertical line.','Moving the support under the weight line corrects the balance while preserving the trunk.']);
 function head(offset){return oval(100,67,43,54,sand)+shape('M57 62Q95 69 143 62','none',dark)+shape('M103 14Q'+(94+2*offset)+' 55 '+(100+offset)+' 88L100 121','none',rust)+oval(83+offset/2,64,8,3)+oval(117+offset/2,64,8-offset/7,3)}
 item('Two head constructions. The centre line runs down the middle in A and bows to the right in B, leaving less space on the right.',
  panels(head(0),head(26)),
  ['Which construction indicates a turn to our right?','B, the visible far cheek narrows.','A, the eye spaces are equal.','Neither, the skull is still oval.','The bowed centre line and narrower eye space on the right describe a turn around the skull.'],
  ['If B turns farther right, which gap normally shrinks first?','The space from the far eye to the far contour.','The space from the near ear to the crown.','The two sockets shrink by exactly the same amount.','Turning away hides more of the far side. Compare each socket to the silhouette.']);
 const twig=shape('M74 128Q81 81 114 24','none',dark,5)+shape('M93 65Q50 61 36 22Q84 18 93 65Z',grey);
 item('A twig with two leaves. The right leaf on B stops short of the twig. The branch continues through both drawings.',
  panels(twig+shape('M80 102Q105 58 157 72Q132 109 80 102Z',sand),twig+shape('M100 102Q118 58 157 72Q132 109 100 102Z',sand)),
  ['Which drawing has a structural gap?','B, the lower leaf has no attachment.','A, the lower leaf crosses the stem.','Both, the main stem bends away from the upper leaf.','The lower leaf of B ends in empty space. Follow its base back to the branch.'],
  ['How can you keep the B silhouette and make growth convincing?','Join the leaf base to a node with a stalk.','Draw a darker outline around the empty space.','Continue every vein through the branch.','A short stalk can bridge the gap without making the entire blade wider.']);
 function focus(left){return rect(17,24,166,101,grey,grey)+shape('M17 97H183V125H17Z',dark,dark)+rect(40,53,29,59,left?ink:dark,'none')+oval(55,43,11,11,left?light:'#83938c','none')+rect(130,53,29,59,left?dark:ink,'none')+oval(145,43,11,11,left?'#83938c':light,'none')}
 item('Two identical frames with two figures. The brightest head touches a dark body on the left in A and the right in B.',
  panels(focus(true),focus(false)),
  ['You want the left character to attract attention first. Which frame gives it the strongest local contrast?','A, light touches the darkest body on the left.','B, the brightest head sits opposite the left figure.','Both, the figures are the same size.','The location of the strongest light-dark jump changes even though the silhouettes stay put.'],
  ['Keep the positions. How could B shift emphasis back to the left?','Mute the right contrast and brighten the left head.','Add matching bright borders to both figures.','Sharpen the darkest edge on the right.','Contrast is relative. Lowering the rival accent makes the new emphasis easier to see.']);
 item('The first view shows a small top opening on a vessel. The second view shows a much wider opening with the same rim width.',
  panels(oval(100,97,41,9,grey)+shape('M59 48V97M141 48V97')+oval(100,48,41,8,sand),oval(100,96,41,22,grey)+shape('M59 48V96M141 48V96')+oval(100,48,41,23,sand),'First view','Second view'),
  ['The vessel is upright. What changed in the second view?','We look more steeply down into the opening.','Our eye moved closer to rim height.','The vessel rotated around its vertical axis.','The more open ellipse indicates a greater viewing angle to the rim plane.'],
  ['Transfer this relationship to a level plate seen from higher up. What should change?','The short axis grows compared with the width.','The plate turns into a pointed oval.','Its short axis shrinks towards a line.','The same change applies to a flat circular plate. A view straight down approaches a circle.']);


 const shelf=x=>rect(24,18,151,107,'#f5ebd9',grey)+rect(100,37,45,65,dark)+rect(x,64,51,61,sand)+guide('M100 20V134');
 item('A foreground carton moves left in the second view. A gap opens between it and the dark rear container. The rear left edge is marked vertically.',
  panels(shelf(63),shelf(37),'Seat one','Seat two'),
  ['The rear left edge is aligned in both frames. What changed beyond simple rescaling?','A gap opens beside the carton.','The rear container grew wider.','The front carton became taller.','The right edge of the foreground carton crosses the vertical reference in only one view. The overlap has changed to a gap.'],
  ['Which measurement best captures the change between seats?','The gap or overlap at the marked vertical guide.','The total height of the dark container.','The ratio between the two frame heights.','The gap switches from overlap to separation. Track that change before refining the foreground contour.']);
 const cup=shape('M54 31Q100 16 146 31L135 112Q100 126 65 112Z',grey);
 item('A vessel with broad light and dark areas beside one with broken dark and bright vertical reflections that curve with the wall.',
  panels(cup+shape('M102 25Q130 27 146 31L135 112Q122 118 102 119Z',dark,'none')+oval(100,31,46,8),cup+shape('M66 32Q79 73 78 114L91 118Q77 65 81 31Z M111 30Q103 69 114 117L132 111Q119 83 141 32Z',ink,'none')+shape('M93 41L88 66L97 72L101 96L105 40Z M116 76L130 45L127 70Z',light,'none')+oval(100,31,46,8)),
  ['Both vessels sit under the same lamp. Which better suggests polished metal?','B, reflected shapes compress and reverse value.','A, light changes gradually across the whole surface.','Both, their outer contours match.','Metal often reflects compressed patches of its surroundings. A broader uninterrupted turn reads as more matte.'],
  ['A striped screen moves beside B. What is most likely to change?','The reflected stripes shift and distort.','The rim ellipse becomes visibly more open.','The vessel’s actual silhouette gains sharp ridges.','A moving reflection can cross a fixed form. Preserve the perspective of the vessel.']);
 const tower=shape('M48 40L104 16L168 43L107 69Z',light)+shape('M48 40L71 118L105 135L107 69Z',sand)+shape('M107 69L105 135L139 117L168 43Z',grey);
 item('A tower has vertical edges narrowing below. A strongly shortened tube shows a large near rim obscuring most of a smaller far rim.',
  panels(tower,oval(114,62,31,29,grey)+shape('M65 45L98 37 M103 120L136 83')+oval(87,80,47,44,sand)+oval(87,80,36,33,grey),'Tower','Tube'),
  ['Which pair of observations explains this steep view?','Verticals narrow below and the near rim hides the far rim.','Verticals meet above and the far rim covers the near rim.','The verticals stay parallel and both rims are identical.','In a downward three-point view the verticals converge below. Looking nearly along the tube compresses its length.'],
  ['Rotate only the tube towards a side view. What should happen?','More of its length appears and the ends overlap less.','The tower’s vertical vanishing point moves closer to the horizon.','The far rim grows until it covers the nearer rim.','Rotation of one object changes its projection while the camera and the tower stay fixed.']);
 const hinge=shape('M51 109H144M51 109L51 18','none',ink,6)+guide('M51 18A91 91 0 0 1 142 109')+oval(51,109,6,6,sand);
 item('Two diagrams of a hinged arm. An orange tip touches a dashed circular arc in A and ends short of the same arc in B.',
  panels(hinge+shape('M51 109L115 45','none',rust,5)+oval(115,45,5),hinge+shape('M51 109L97 63','none',rust,5)+oval(97,63,5)),
  ['The arm is rigid and the pivot stays fixed. Which intermediate position works?','A, the moving tip remains on the arc.','B, the arm shortens halfway through its swing.','Both, the arm points in the same direction.','A rigid arm keeps a constant distance from its pivot. The intermediate tip must lie on the same arc.'],
  ['A handle sticks out beyond the arm. How should you test clearance?','Sweep the outermost handle point around the pivot.','Check how far the outermost point extends in each end position only.','Shift the pivot to the arm’s halfway position.','The farthest projection may hit the casing partway through travel even when both end positions fit.']);
 const sleeve=shape('M38 20H73V77H159V112H54Q38 112 38 93Z',sand);
 item('Two right-angled sleeves. Short crease lines gather inside the elbow of A and along the outer bend of B.',
  panels(sleeve+shape('M68 54L55 77L81 81L62 93L93 85'),sleeve+shape('M38 66L51 88L39 84L57 110L61 97L75 110')),
  ['The forearm bends towards the upper arm. Which creases best explain fabric compression?','A, folds collect at the inner elbow.','B, compressed fabric piles up outside the bend.','Both, folds are independent of the joint.','The inner path shortens. Spare cloth gathers there while the outer path stretches over the elbow.'],
  ['What happens as this elbow straightens?','The inner folds begin to open and relax.','The inside of the sleeve must bunch more.','The shoulder seam moves down to the hand.','Straightening lengthens the inside path. Closely spaced folds can relax as the distance between supports grows.']);
 function face(variant){
  return oval(100,70,46,57,sand)+shape('M57 60Q66 18 102 24Q129 14 144 56Q142 11 100 12Q57 12 57 60Z',dark)+oval(81,65,8,variant?7:3)+oval(119,65,8,variant?7:3)+shape('M98 69L94 82L103 82')+shape(variant?'M69 49Q80 38 93 47 M107 47Q119 38 131 49':'M69 54L93 54 M107 54L131 54','none',ink,3)+(variant?oval(100,99,9,10,dark):shape('M85 99Q100 102 115 99'))
 }
 item('Same jaw, hairline and eye centres. The second face has raised brows, wider lids and an open mouth.',
  panels(face(false),face(true),'Study one','Study two'),
  ['Which change supports surprise without sacrificing the underlying likeness?','The eyes open wider and both brows lift.','The skull enlarges between studies.','The eye centres move far apart.','The brow shapes and visible eye openings change around stable landmarks.'],
  ['Cover the mouths. Which comparison still distinguishes the expressions?','The arch of the brows and the visible eye openings.','Overall width of the jaw at its widest point.','The horizontal distance between the two eye centres.','Brow height and curvature alter the expression even when the lower face is hidden.']);
 function beast(step){
  return shape('M37 62L14 33 M136 49L155 30','none',ink,6)+oval(160,32,15,11,sand)+oval(84,61,57,24,grey)+shape('M44 71L58 93L48 121H60 M76 79L61 106L84 123H94 M114 68L112 98L126 123H136','none',dark,5)+shape(step?'M131 68L151 94L171 123H181':'M131 68L132 94L99 103H109','none',rust,6)+shape('M20 126H184','none',ink)
 }
 item('The marked foreleg of a four-legged animal swings clear of the ground in A. In B it reaches forward to meet the ground.',
  panels(beast(false),beast(true)),
  ['What tells you the marked limb changes function?','The paw moves from a suspended swing to ground contact.','The shoulder moves from the near side to the far side of the torso.','The animal grows taller relative to the ground line.','The marked paw passes forward and reaches the ground. This is a change in the support pattern.'],
  ['If the animal advances after B without slipping, what happens during the planted phase?','The paw stays on its ground point while the body advances.','The planted paw slides ahead at the speed of the head.','The leg must remain locked at its first angle.','The body moves relative to a stationary contact. The joints accommodate that movement.']);
 function city(clear){
  return rect(15,15,170,113,'#efe8d8','none')+shape('M15 103V36H38V57H85V31H97V42H143V22H165V67H185V121Z',clear?'#c8ccc4':ink,'none')+shape('M15 114V55H61V76H112V62H140V128H15Z','#81958f','none')+shape('M15 128V86H82V128Z',ink,'none')+rect(44,98,20,30,'#ffd08c','none')
 }
 item('The same city appears twice. Distant buildings are pale in A and dark against a bright sky in B. Both have a warm doorway in front.',
  panels(city(true),city(false)),
  ['Which skyline better suggests distant haze under the same bright sky?','A, the skyline is close in value to the sky.','B, the skyline has the strongest dark contrast.','Both, the buildings are the same size.','Reduced contrast between far buildings and sky separates distant air from the sharper foreground.'],
  ['Keep A’s doorway as the main light at dusk. Which addition best grounds it?','A warm patch spilling onto the pavement by its threshold.','A matching band of warm light on every distant roof in the skyline.','A continuous black stripe across the doorway.','Local light should reach nearby receiving surfaces. A restrained spill relates the doorway to its surroundings.']);
 function pass(x){
  return rect(11,17,178,111,grey,'none')+rect(25,35,41,93,dark,'none')+shape('M112 126V73H131V126 M122 84L'+(x+4)+' 72','none',ink,7)+oval(121,56,12,12,ink)+shape('M35 126V81H50V126 M47 89L'+(x-4)+' 72','none',ink,7)+oval(42,62,12,12,ink)+rect(x-9,59,18,20,sand)
 }
 item('A parcel overlaps a doorway edge in A. In B it sits clear of the doorway, in the open area between two figures.',
  panels(pass(57),pass(86)),
  ['Which framing separates the parcel from the doorway most clearly?','B, a strip of background separates the two.','A, the parcel edge coincides with the door.','Both, the parcel colour stays fixed.','B separates the contours. The viewer can read the handover without first untangling the architecture.'],
  ['Which comparison isolates the staging change between A and B?','Compare the gap beside the parcel to the door.','Compare the two background colours only.','Compare the distances between the two heads.','The background and scale stay fixed. The contact between the parcel and doorway changes.']);
 const scene=(x)=>rect(15,28,170,96,light,grey)+shape('M15 109H185','none',dark)+oval(65,83,25,25,grey)+shape('M'+x+' 108v-47h35v47Z',sand);
 item('In the first picture the ball and box touch at a single point. In the second picture the box partly covers the ball.',
  panels(scene(90),scene(74),'Original','Revision'),
  ['The critique was “I cannot tell what is nearer.” What evidence shows a repair?','The box edge interrupts the ball’s contour.','The frame becomes wider.','The ball gains a new highlight.','A point contact gave no reliable depth order. An uninterrupted box edge now establishes overlap.'],
  ['Which revision note best identifies the decision and visible result?','“I moved the box left so it covers part of the ball.”','“I tried to introduce a little more energy to this arrangement.”','“I spent another half hour on the edges of both shapes.”','The useful note identifies a location, change and consequence another person can verify.']);
 return forms
})();
