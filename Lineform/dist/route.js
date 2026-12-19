// Two open courses. IDs are durable sketchbook keys. Position and section are display data.
;(() => {
  'use strict';
  const beginner = [
    'B01 B02 B03 B04 B05 B06 B07* W1',
    'B08 B09 B10 B11 B12* B13 B14* B15 W2',
    'B16 B17 B18 B19 B20 B21 +B22 W7 B23 B24 B25 B26* B51 W3',
    'B27 B28 B29 B30 B31* B32 W4',
    'B33 B34 B35 B36 B37 +B38 W8 B39 B40 B41 B42* B43 B52 W5',
    'B44 B45 B46 B47 B48 B49 B50* W6'
  ];
  const intermediate = [
    'I01 I31 I10 I32 I02 +I03 +I04 I12* J1',
    'I06 I05 I07 I08 +I09 I11 I25* J2',
    'I33 I34 I17 +I18 I19 +I14 +I15 +I20 I13 +I22 I35 I36 +I16 I37* J3',
    'I21 I38 I23 I24 I39 I40 I41 I27 +I26 I28 +I29 I30* J4 J5'
  ];
  const references = {
    form: ['B04 B02 B05','form-and-construction lines-and-marks perspective'],
    life: ['B04 B12 B07','nature-animals-places form-and-construction gesture-and-figure'],
    view: ['B05 B04 B03','perspective form-and-construction observation-and-measuring'],
    object: ['B03 B13 G02','observation-and-measuring memory-and-imagination reference-and-lighting'],
    design: ['B10 B17 B13','composition line-art-and-ink memory-and-imagination'],
    surface: ['B11 B06 B17','still-life-and-textures light-and-value line-art-and-ink']
  };
  const additions = new Map();
  function teach(id,title,topic,blocks,concept,steps,exercises,checks,fix,depth,quiz){
    const [practice,independent,transfer]=exercises;
    const [explain,example,drill,check]=depth;
    const [refs,pages]=references[topic].map(keys=>keys.split(' '));
    const [q,right,a,b,why]=quiz;
    additions.set(id,{row:{id,title,concept,steps,practice,independent,transfer,checks,fix},
      question:{id,q,answers:[right,a,b],why},depth:{explain,example,drill,check,refs,pages}});
    window.STUDY.links[id]=blocks;
  }

  teach('W7','A bent shoehorn','form',[24,26,45],
    'Carry a broad rounded tip into a slim handle. The bend should change the direction of the whole strip.',
    ['Sweep a long shallow curve from a wide scoop into a handle. Curl the free end upwards.',
     'Mark a wide crossbar at the scoop, a narrow one on the handle and one across the bend. Round both ends.',
     'Join the bars smoothly. Give the lower edge a thin second line that follows the bend.'],
    ['Draw a shoehorn with a rounded scoop, a tapering handle and a curved hook. Show its thickness.',
     'Shape a salad spoon with a shallow bowl and a narrow handle that bends down at its end.',
     'Make a curved plastic visor with a broad rounded front and narrower ends. Show the thickness of the lip.'],
    ['The scoop rounds into straight stretches without a notch.','The handle narrows gradually before it curls.','A second edge follows the underside through the bend.'],
    'Cover the hook. If the handle suddenly widens, redraw just the crossbars and connect their ends.',
    ['A bend redirects the middle of the object. A taper changes the span across it. Judge these choices separately.',
     'Two outlines can converge even while the middle path turns up. Look for a narrow handle that still has room to turn.',
     'Design a smaller shoehorn. Move the bend closer to the scoop and use a thicker rim. Mark the start of the new bend.',
     'The bend starts earlier while the near edge still follows the scoop into the handle.'],
    ['The outside of a curved handle looks smooth but the inside is pinched. What should you check first?',
     'Compare widths measured across the local bend.','Keep all widths parallel to the bottom of the page.','Increase the tip radius only.',
     'Widths across the changing direction reveal a pinch even when the outer silhouette looks convincing.']);

  teach('B51','Show a turn with one seam','form',[25,26,7],
    'A seam that follows a rounded surface can describe its volume without shading.',
    ['Block in a long inflatable pool float with two round ends. Mark a dot above its middle for the valve.',
     'At the valve, sweep a seam round the visible side. Bow the middle towards the nearer end.',
     'Place a small valve on that seam. Remove the hidden arc and lighten the centre line.'],
    ['Draw a cylindrical pool float with one wrapping seam and a valve on it. Keep the far end partly hidden.',
     'Turn a long rescue buoy the other way. Curve one narrow seam around it and place a small patch on the seam.',
     'Draw an upright water tank from above. Give it one stripe near the top, curving like the front of the lid.'],
    ['The visible end hides the start of the long body.','The seam bends like the visible half of the near end and reaches both sides.','The valve sits on the seam and the hidden half stays out of sight.'],
    'Sketch a complete pale ellipse first. Ink only the half that faces you.',
    ['The rim tells you which way a parallel seam should bend. Check that cue before darkening either line.',
     'A straight divider across the float makes it look flat. Bow it towards the exposed end and it begins to wrap.',
     'Turn the float so its right end is nearer. Draw a pair of parallel seams in place of the valve.',
     'Both seams now bow to the right and vanish at the outline.'],
    ['A band around a round tube looks flat. Which line best predicts its visible arc?',
     'The front half of a circular end facing the same way.','The long centre line of the tube.','The far half of the nearest end.',
     'A band parallel to the rim repeats its turn on the visible side.']);

  teach('W8','A strapped clamp','form',[41,43,45],
    'Combine straight jaws, a round grip and a flexible fastening. Each contact tells the viewer how the clamp holds together.',
    ['Build a square bracket with a gap on the right. Keep the two jaws parallel.',
     'Fit a horizontal cylindrical grip through the upright on the left. Draw its near end and stop the far edge against the bracket.',
     'Wrap a narrow strap around the grip. Let it hide a short section of the top and bottom edges.'],
    ['Design a clamp with two box jaws, a round grip and a strap around it. Show the open gap and the mounting joint.',
     'Stand a clamp on its side. Place a cylindrical handle above its body and wrap a band low on the handle.',
     'Build a box torch with a round lens barrel. Wrap a strap around the barrel beside its mount.'],
    ['Two level jaws meet the same upright and leave an open gap.','The round grip ends at the bracket without a floating space.','The strap turns round the grip and hides its outline at both edges.'],
    'Draw the open bracket alone, then add the grip, then the strap. Stop the older lines behind each new part.',
    ['The two faces at a join need the same point of contact. Sketch the centre of a grip before its outside edges.',
     'If the handle looks glued to the page, show where its top and bottom stop at the support.',
     'Make a long-handled clamp with two narrow straps spaced apart. Leave a broad gap between the jaws.',
     'Both straps follow the grip and there is still open space between the jaws.'],
    ['A strap looks painted on a clamp handle. What would show that it sits above the handle?',
     'Interrupt the handle outline and let the strap project just beyond it.','Add an unbroken centre line down the grip.','Keep the strap flat and inside the outline.',
     'The small thickness and interruption identify the strap as the nearer piece.']);

  teach('B52','Turn a soft form over itself','life',[13,26,28],
    'One continuous outline at a crossing tells you which part of a soft body lies on top.',
    ['Plan a slug with a thick head and a long curling tail. Loop the tail across the body.',
     'Widen the head, narrow the tip and let the front loop interrupt the body behind it.',
     'Add two feelers and short wrapping curves near the crossing. Remove the hidden edges.'],
    ['Draw a slug whose tapered tail crosses its body once. Use a pair of curved surface marks to show the turn.',
     'Bend a caterpillar into a loop. Put the head in front of its middle and let a pair of rings turn around it.',
     'Loop a dragon’s long neck across itself. Use two short curved stripes to show which stretch comes forward.'],
    ['The tail tapers continuously into a free tip.','The front loop stays unbroken and the body stops behind it.','Two surface curves cross the local direction of the body and follow its turn.'],
    'Mark the two places where the hidden body would reappear. Join them in blue, then remove that section.',
    ['You can explain a crossing with two decisions. Choose which side is nearer and let the surface marks follow the body through its bend.',
     'When both outlines continue through a crossing, the body reads like a knot of wires. Remove just the hidden pair.',
     'Reverse the slug so it faces left. Use three short rings to show the change from thick body to thin tail.',
     'The rings shrink towards the tail while the nearer contour stays continuous.'],
    ['A tail crossing a body looks transparent. What would clarify which part is nearer?',
     'Stop the edges of the body where the near tail covers it.','Make every crossing equally dark.','Erase the middle of the near tail.',
     'An uninterrupted edge belongs to the part that covers its neighbour.']);

  teach('I31','Aim three edge families','view',[39,51,28],
    'A tilted view gives the uprights a vanishing point of their own. Keep the other two points on one eye level.',
    ['Draw a low horizon with points near both ends. Put a third point high between them. Mark a near lower corner above eye level.',
     'Aim two lower edges towards the side points. Run the three upright edges towards the high point.',
     'Stop the near upright. From its top, aim towards the two side points to locate the other top corners. Close the underside.'],
    ['Draw a parcel seen from below. Show both side faces and its underside. Leave three faint upright guides leading upwards.',
     'Look down on a tall tower. Mark a low third point, close the roof and let the three uprights converge below you.',
     'Sketch a cold store from high above one corner. Put a hatch on its roof and aim the outside walls towards a low point.'],
    ['The two sets of level edges head to different points on one horizon.','All three visible uprights narrow towards the same high point.','The bottom face closes above eye level and the top stays hidden.'],
    'Extend both outside uprights. Where they meet, draw a ray back through the near corner and rebuild the centre edge.',
    ['Give each family of parallel edges one target. The third target lies above the horizon when you tip your gaze up.',
     'If one wall leans out, check its top and bottom against the side point before changing the upright.',
     'Make a taller parcel and move its lowest corner to the right. Leave a narrow face on that side.',
     'Both side faces still share the same upward convergence.'],
    ['From below, a tower’s outside edges narrow upwards but its near corner leans away. What should guide that corner?',
     'The same high point as the two outside edges.','The nearer of the two horizon points.','A point below the horizon.',
     'In this view all three edges were vertical in the scene, so they share one vanishing point.']);

  teach('I32','Fit a cylinder into a tilted view','view',[44,51,25],
    'An upright cylinder follows the same perspective as a tower. Use the end planes to decide how much of each rim you can see.',
    ['Sketch a tall guide box seen from below. Extend the outside uprights towards one high point.',
     'Fit a round end inside each square plane. The end farther above eye level opens more. Run the axis between the two plane centres.',
     'Ink the near lower rim and the visible outside of the far rim. Join them with smooth sides that narrow upwards.'],
    ['Build a tall silo from below. Leave the guide box faint and show the underside, sloping sides and visible arc at the top.',
     'Draw a drum from above. Keep the near lid visible, project its sides downwards and hide the far half of the bottom.',
     'Design a tower tank from below. Place a band close to its upper rim and align two supports with the upright guides.'],
    ['The side outlines approach the same high point as the upright guides.','The two end curves fit the opposite planes of the guide box.','The lower face is visible and the hidden half of the upper rim is absent.'],
    'Build one end face at a time. Sketch both complete curves lightly before choosing what to hide.',
    ['The projected centre of a square comes from its diagonals. A circular rim touches the sides of that square without cutting the corners.',
     'A top arc that stays flat while the box turns will detach from the sides. Recover its end plane and check the tangencies.',
     'Build a shorter silo with two metal bands just above its base. Keep the view below the tank.',
     'The two bands follow the lower rim and the narrowing sides meet them without kinks.'],
    ['How do you keep a cylinder consistent with the tilted building next to it?',
     'Fit its rims into plane guides and share the building’s upright convergence.','Keep the sides parallel to the page edge.','Give each side its own point on the horizon.',
     'The cylinder and building stand upright together. Their vertical directions share a point.']);

  teach('I33','Read a reference in parts','object',[5,11,40],
    'A useful study records the size, angle and connection of the largest parts before the small details.',
    ['Look at a stapler from the side. Use its base as one unit. Mark the overall height and the end of the top arm.',
     'Draw the base, the raised arm and the gap between them. Mark the hinge centre at the back.',
     'Compare the gap and the arm angle with the object. Correct the first mismatch and leave the earlier line faint.'],
    ['Study a real stapler or the model shown. Mark its overall width and height, locate the hinge and check the open wedge between the parts.',
     'Study open scissors from above. Compare a blade with the handle length and mark the pivot and the open gap before the finger holes.',
     'Analyse a folding phone stand from the side. Show the base, support, hinge and open space. Check the tilt against your reference.'],
    ['The height compared to the base length matches the reference.','The arm and base share one hinge at the observed location.','The white gap opens at the same angle as the model.'],
    'Shade just the gap between the two arms. Check its width at the open end before changing the rest.',
    ['Measure the negative shape as well as the solid. A tiny change at a hinge becomes a large difference at the tip.',
     'If the hinge is right but the gap is too deep, pivot the arm back down instead of shortening it.',
     'Open the stapler farther. Draw the same base, then compare the new opening with your first wedge.',
     'The hinge and base stay fixed while the gap increases at the front.'],
    ['Your stapler hinge is correctly placed but the front gap is twice as tall. What should you compare first?',
     'The angle of the upper arm against the base.','The number of staples inside the tray.','The darkness of the floor shadow.',
     'The angle determines how far the two parts separate over the length of the arm.']);

  teach('I34','Build a visual library','object',[18,40,46],
    'A small record of shape and attachment is easier to reuse than a page of copied detail.',
    ['Study a kettle. Mark where the spout starts and where each end of the handle joins the body.',
     'Hide the reference or collapse the example. Draw the main body from memory, then add the spout and handle.',
     'Reveal the model. Circle one misplaced joint. Make a corrected thumbnail beside your recall drawing.'],
    ['Make a kettle study and a separate memory sketch. Compare the spout angle and handle joins. Mark what you would correct.',
     'Study a torch, hide it and rebuild it from memory. Check the lens width, grip length and switch position against the original.',
     'Study a kettle and cup, then put them away. Invent a watering jug with the kettle’s spout on the cup body. Check both connections.'],
    ['A separate recall sketch preserves the relative size of body and lid.','The spout starts on the observed side and rises in the observed direction.','Both handle joins can be checked and a difference or confirmed match is marked.'],
    'Reduce the kettle to one oval and three attachment dots. Recall the dots before making the second outline.',
    ['Memory drawings are most useful when you inspect what changed. Save the observed version and compare parts one at a time.',
     'A model with a low spout may become a high-spouted symbol in memory. Record the start height as a fraction of the body.',
     'Sketch the kettle again with a shorter spout and a higher handle. Keep the original body and place a dot at each handle joint.',
     'The new handle clears the lid and its two planned ends still meet the body.'],
    ['Which study gives the clearest evidence that you remember how the handle attaches?',
     'Hide the kettle, redraw the joints and compare their positions afterwards.','Trace it twice with a thinner line.','Darken the outline while looking at the kettle.',
     'A recall attempt followed by a comparison reveals which attachment relationships survived.']);

  teach('I35','Arrange large, medium and small shapes','design',[4,16,69],
    'Plan three sizes of shape before details. The largest establishes the object, the next changes its balance and the smallest draws attention.',
    ['Draw one wide box for a portable radio. Leave space above the box for a handle.',
     'Add a medium speaker disc on the left. Compare its width to the whole body.',
     'Place a small dial on the right. Fill one dark accent and check the size differences at a glance.'],
    ['Design a portable radio using a large case, a medium speaker and one small dial. Keep the remaining panel quiet.',
     'Build a side view of a delivery van from a large cargo body, a medium cab and small wheels. Check which shape dominates.',
     'Design a drone with a large centre, medium rotor housings and a small camera. Give one shape the strongest accent.'],
    ['The case remains the largest simple mass.','The speaker is clearly smaller than the case and larger than the dial.','The dial has breathing room and one clear accent.'],
    'Turn the three parts into solid patches. Change the size of the middle patch until all three sizes clearly differ.',
    ['Relative size is a design choice. It gives the eye a path through a simple object before texture appears.',
     'A dial as big as the speaker makes both compete. Shrink one and compare the result at thumbnail scale.',
     'Design a tall radio with its speaker above a small dial. Keep the three sizes easy to distinguish.',
     'The new arrangement changes the balance while preserving three clear sizes.'],
    ['A small radio has two equal discs and neither seems important. How could size help?',
     'Enlarge the main speaker and shrink the control.','Centre both discs and keep them equal.','Give both discs identical stripes.',
     'A clear size difference establishes a dominant part even before shading.']);

  teach('I36','Group detail around a focal point','design',[7,14,16],
    'Scale also works inside one small part. Use a broad panel, a thinner ring and a few tiny marks where the viewer needs to look.',
    ['Draw a large lens on a simple camera body. Reserve a wide plain area beside it.',
     'Inside the lens, fit a narrower control ring around the glass. Pick a short stretch of the rim.',
     'Put a small group of fine grip marks on that stretch. Keep the strongest dark against one light reflection.'],
    ['Draw a camera lens with a broad outer shape, a narrow ring and one cluster of fine grip marks. Leave the rest quiet.',
     'Design a dial panel. Put the smallest numbers and tick marks near one setting. Keep the broad panel and middle ring distinct.',
     'Plan a game controller. Group tiny markings around one medium thumb control and leave the broad grips simple.'],
    ['The body has a broad uninterrupted area.','The lens contains a narrower ring of even thickness.','Tiny grip marks gather on one section near a clear contrast change.'],
    'Cover half the marks. If the focus becomes clearer, leave that area quiet and keep the smaller cluster.',
    ['The distance between details matters as much as their number. A few small marks can imply a repeated texture.',
     'A ring filled with equal dark ticks draws attention all the way around. A cluster beside the indicator directs the eye.',
     'Move the grip marks to the opposite side of the lens. Put a tiny white indicator against the new dark cluster.',
     'The indicator and closely spaced marks now attract attention on the opposite side.'],
    ['A panel looks busy from edge to edge. How can fine detail guide attention?',
     'Concentrate short ticks around the important setting.','Use equal spacing across the entire panel.','Make every seam equally thick.',
     'Concentrated detail creates a local difference against a quieter area.']);

  teach('I37','Redesign from a reference','object',[18,46,73],
    'Change a single part while preserving the relationships that let the object work.',
    ['Study a desk lamp from the side. Sketch its base, pivot, straight arm and shade as simple shapes.',
     'Place a second base and pivot beside the first. Lengthen the arm, preserving its angle and the shade attachment.',
     'Compare both designs. Draw a short arc from the new shade to test where it moves about the pivot.'],
    ['Study a desk lamp or use the example. Draw the original beside a longer-reaching version. Mark the shared pivot and show the new shade’s travel.',
     'Study a table fan. Make a second design on a taller stand with the same head joint. Check that the head clears the base as it tilts.',
     'Redesign a folding chair from a reference. Lengthen the back while preserving its hinge. Include a small folded view to test the change.'],
    ['The first study shows how the original arm and base meet.','The second arm reaches farther from the same pivot location.','The shade stays attached and its travel follows an arc centred on the pivot.'],
    'Mark the pivot and draw a line to the moving joint. Swing that line without stretching it before adding the shade.',
    ['Use an observed mechanism as a constraint. An invented part needs enough clearance to move through its expected range.',
     'A shade that reaches farther may collide with a shelf. A short sweep of its outside corner helps predict where.',
     'Shorten the lamp arm and lower its angle. Compare the new position with the first lamp and show its range with a short arc.',
     'The end moves along a smaller arc around the same pivot.'],
    ['You lengthen a lamp arm while keeping the lower pivot. How should the far joint move?',
     'On a larger arc centred at the lower pivot.','On a straight vertical line.','On the old arc with an unchanged radius.',
     'The arm length sets the radius of the far joint’s path.']);

  teach('I38','Push a shape into motion','design',[4,14,17],
    'One long sweep and one shorter answering edge give a flat shape a clear direction.',
    ['Place a small front point high on the right and a tail point low on the left. Connect them with one long sweep.',
     'Add a shorter angled edge on the opposite side to close a windblown kite. Keep the widest point off centre.',
     'Trail a curved ribbon from the narrow end. Fill the silhouette and check which way it pulls.'],
    ['Draw a kite leaning into the wind. Use a long bowed edge, a shorter broken edge and a trailing ribbon.',
     'Invent a racing fish pointing left. Give its back one long sweep and its belly a shorter change of direction before the tail.',
     'Sketch a bird banking in silhouette. Stretch one wing into a long arc and shorten the other with a clear angular bend.'],
    ['The kite leans along a clear diagonal.','A single long curve opposes a shorter angled boundary.','The ribbon leaves the narrow end and trails away from the leading point.'],
    'Hide the ribbon. Shift the widest part closer to the leading point until the body suggests a direction on its own.',
    ['An asymmetrical contour can suggest wind or speed. Compare the directions at the two ends before adding internal lines.',
     'When both sides are identical, the kite can feel static. Move one corner and preserve the long curve opposite it.',
     'Reverse the kite’s pull and give it two short tails. Keep the long and angular sides distinct.',
     'The leading point has changed sides and both tails follow behind it.'],
    ['How can a flat shape suggest a stronger push to one side?',
     'Offset its widest point and contrast a long sweep with a short turn.','Make both sides the same and centre every corner.','Add a border of uniform width.',
     'A change in the rhythm of opposite edges can communicate direction without interior detail.']);

  teach('I39','Follow the grain','surface',[15,57,62],
    'Texture marks should follow the surface. A knot diverts nearby grain before it continues along the wood.',
    ['Draw a narrow plank and place an oval knot away from the centre. Mark the long direction of the board.',
     'Run a few uneven lines along the plank. Let the nearest ones split and curve round the knot.',
     'Add a dark crescent at one edge of the knot. Taper the shorter marks and leave quiet areas of bare wood.'],
    ['Draw the grain on a plank with one knot. Change the spacing and bend at least two lines around the knot.',
     'Wrap bark lines along a curved branch. Turn them around a small cut twig and let them continue along the branch.',
     'Draw a piece of twisted driftwood. Bend the grain round a knot and let it taper into a broken end.'],
    ['Most of the grain follows the length of the board.','Two or more lines bend round the knot and resume their earlier direction.','The darkest short marks gather near the knot with visible gaps elsewhere.'],
    'Draw two long paths without texture first. Split them around the knot, then add short marks beside those paths.',
    ['The longest marks explain the growth direction. The shortest give contrast and scale. Check the large flow first.',
     'A row of evenly spaced straight lines through a knot reads like printed stripes. Let them separate and rejoin.',
     'Make a short board with two knots at different heights. Carry a long thread of grain between them.',
     'The grain curves away from both knots and remains continuous between them.'],
    ['What helps a knot look embedded in the wood?',
     'Nearby grain curves round it before continuing.','Long lines go straight through its centre.','Every line stops at the nearest edge of the board.',
     'The changing flow relates the knot to the growth of the surrounding surface.']);

  teach('I40','Suggest texture with gaps','surface',[57,22,62],
    'A few dark gaps can suggest many small forms. Preserve the larger light and shadow shapes as the detail fades.',
    ['Draw a low patch of pebbles with an uneven outer edge. Put a small light arrow at the upper left.',
     'Group three or four larger stones. Place small wedges of dark where their lower edges meet.',
     'Add a few short broken arcs nearby. Leave the outer lit area mostly blank so the group fades into the ground.'],
    ['Suggest a bed of pebbles with dark gaps and broken edges. Finish one cluster and let the surrounding marks fade.',
     'Draw a patch of dry mud. Use thicker cracks in one group and taper the branches away into open ground.',
     'Show rough stone in sidelight. Place small dark pockets near one turning edge and fade the marks into the lit plane.'],
    ['The longest dark gaps touch the lower sides of the pebbles.','A few complete stones establish the size of the texture.','The surrounding marks become shorter and sparser towards open ground.'],
    'Remove every second outer outline. Keep the dark three-way gaps between stones and check the patch from a distance.',
    ['Texture can be implied by small shadows. Decide where two surfaces meet and place the darkest mark at that junction.',
     'A hard circle around every pebble makes a spotted pattern. A few incomplete boundaries let the pebbles share one patch of light.',
     'Shift the pebble cluster to the right. Light it from the upper right and move the strongest gaps to the lower left.',
     'The accents follow the changed light direction while the open area stays quiet.'],
    ['How can you imply more stones without drawing every outline?',
     'Repeat a few broken arcs and dark gaps beyond a detailed cluster.','Fill the ground with identical circles.','Give every stone a separate thick border.',
     'Partial cues can carry a texture beyond the area where its individual forms are fully described.']);

  teach('I41','Read a creature in silhouette','life',[4,9,69],
    'A clear gap between parts helps a viewer recognise the action before seeing any interior detail.',
    ['Block in a crab with a wide centre and raised claws. Leave strips of background between the claws and the body.',
     'Angle four pairs of legs towards the ground. Leave clear wedges of space between neighbouring legs.',
     'Fill the entire shape. Cut a notch into each pincer so its opening still reads without an outline.'],
    ['Make a solid crab silhouette. Separate its legs and show both open pincers without interior marks.',
     'Build a crouching frog in silhouette. Separate its folded back leg from the foreleg with a clean gap.',
     'Draw a squirrel holding a nut in silhouette. Keep the front paws distinct from the chest and show daylight inside the tail curl.'],
    ['The wide shell and two raised claws read in solid fill.','Light reaches between the leg shapes on each side.','Each pincer has a visible open notch.'],
    'Fill first, then use the eraser to cut gaps between parts. Recheck the shape at thumbnail size.',
    ['A silhouette tests the outside boundary and its holes. If two limbs merge, moving one can explain the action more clearly than adding a line.',
     'A claw that touches the shell becomes a bump. A strip of background between them restores the bent arm.',
     'Raise just the left claw of the crab. Lower the other beside the shell without closing either pincer.',
     'The two poses are clear in solid fill and both pincer openings survive.'],
    ['What would make two overlapping legs read in solid black?',
     'Shift their positions to leave a wedge of visible background.','Put a fine black line between them.','Darken the surrounding body.',
     'Open space can distinguish limbs even when no marks inside the silhouette are visible.']);

  teach('J5','The seed courier','design',[69,73,78,80],
    'Carry one design choice from a tiny silhouette into a larger drawing with weight, texture and a clear job.',
    ['Make two small courier silhouettes. Give one a low pouch and the other a high pouch. Choose the clearer one.',
     'Enlarge that pose beside the studies. Build a body, a rounded seed pouch and two feet supporting the load.',
     'Wrap a band around the pouch. Add a few seed marks near its opening and darken the contacts under the feet.'],
    ['Invent a seed courier. Draw two silhouette options and one larger version with a rounded pouch, planted feet and a small patch of texture.',
     'Invent a shell-backed swimmer. Compare two small silhouettes, then enlarge one with turning fins, a shell rim and a patch of texture.',
     'Design a cliff-climbing animal. Compare two silhouettes, then enlarge one with gripping feet, an overlapping load and a patch of rough skin.'],
    ['Two small silhouettes show different load placements and the large pose keeps one of them.','The feet support the combined body and pouch without a floating gap.','The band turns around the pouch and the small seed marks gather near its opening.'],
    'Cover the surface detail. If the pouch and feet merge into one mass, adjust the gap in the smaller silhouette first.',
    ['Small alternatives let you compare actions quickly. Enlarge the one with useful gaps, then add the construction that explains its balance.',
     'A pouch low enough to cover the feet hides the support. Lift the pouch or separate the stance before refining its surface.',
     'Give the courier a smaller side pouch. Compare two placements, then enlarge one with a longer stride and a visible strap.',
     'The larger sketch follows one thumbnail and the strap connects across the shoulder to the pouch.'],
    ['Your enlarged courier has lost the pose that made its thumbnail clear. What should you compare first?',
     'The outside shape and spaces around the load and legs.','The total number of texture marks.','The smoothness of the pouch stitching.',
     'The big shape and its gaps carry the action before small details become visible.']);

  function arrange(plan,rows,questions,depth){
    const byId=new Map(rows.map(row=>[row.id,row]));
    const bank=new Map(questions.map(q=>[q.id,q]));
    const ordered=[];
    plan.forEach((unit,index)=>unit.split(' ').forEach(token=>{
      const id=token.replace(/[+*]/g,'');
      const item=additions.get(id);
      if(item){
        byId.set(id,item.row);
        bank.set(id,item.question);
        depth[id]=item.depth;
      }
      const row=byId.get(id);
      row.section=index+1;
      if(token.startsWith('+'))row.extra=true;
      if(token.endsWith('*'))row.drillAfter=true;
      ordered.push(row);
    }));
    rows.splice(0,rows.length,...ordered);
    questions.splice(0,questions.length,...ordered.map(r=>bank.get(r.id)));
  }
  arrange(beginner,window.LESSONS,window.BEGINNER_TEST,window.BEGINNER_DEPTH);
  arrange(intermediate,window.INTERMEDIATE,window.INTERMEDIATE_TEST,window.INTERMEDIATE_DEPTH);
  // The guided checks describe the pictured task. The other two attempts have their own criteria.
  const rows=new Map([...window.LESSONS,...window.INTERMEDIATE].map(row=>[row.id,row]));
  function revise(id,changes){Object.assign(rows.get(id),changes)}
  revise('B01',{checks:[
    'There are exactly five pen strokes, one per pair, without erasing.',
    'At least four individual strokes begin and end on the correct pair of dots.',
    'At least four of those connections take a direct path without a large bow or detour.'
  ]});
  revise('B02',{checks:[
    'Each postcard closes at four corners without crossed sides.',
    'One card stands upright and the other two tilt in opposite directions.',
    'All three stamps fit inside their cards and turn with the edges.'
  ]});
  revise('B04',{checks:[
    'There are three stones with level front and back edges.',
    'Both sides of the row aim at the same point on the horizon.',
    'The distant stones look narrower and both grass gaps stay open.'
  ]});
  revise('B07',{checks:[
    'The two end centres and the narrow core share one axis.',
    'The lower oval opens a little more than the upper one and both have rounded ends.',
    'The sides join the rims smoothly and the far arcs are lighter or hidden.'
  ]});
  revise('B12',{checks:[
    'The base ellipse touches all four sides of the mounting patch without cutting its corners.',
    'The dial projects outwards along the depth direction of its support.',
    'The rims connect without a kink and the far edges disappear behind the nearer rim.'
  ]});
  revise('W3',{steps:[
    'Tilt the bell’s centre line a little. Mark the handle, narrow collar and broad opening across it.',
    'Build a rounded grip and flare the shell into a thick elliptical rim. Show the inside of the bell.',
    'Hang the clapper vertically from inside the bell. Compare the straight drop with the slanted handle.'
  ],checks:[
    'The shell flares from its narrow attachment and the handle shares its axis.',
    'The thick rim hides part of the interior but leaves an opening.',
    'The clapper hangs vertically under its support, even when the bell tilts.'
  ]});
  revise('B29',{checks:[
    'Three stripes span the chilli and the direction bars are still faintly visible.',
    'Each stripe turns across the local bend.',
    'The stripes narrow towards the tip without leaving the outline.'
  ]});
  revise('B40',{checks:[
    'The round hole sits inside the flat face of a square bead.',
    'The entrance and visible part of the exit follow one drilling direction.',
    'A strip of inner wall is visible between the front lip and the hole beyond.'
  ]});
  revise('B42',{checks:[
    'The upright sits on the round base with a curved contact.',
    'A visible pivot joins the tilted arm to the upright.',
    'The flared shade meets the end of the arm and interrupts its hidden edges.'
  ]});
  revise('B43',{
    title:'Trace a rigid support',
    concept:'A rigid rim keeps its curve behind a cable. Use a short band around the reel to establish the surface before you draw the cable over it.',
    practice:'Draw the stiff rim of a round reel from the side. Wind a loose cable over it and leave one end hanging below.',
    steps:['Build a long reel from two round ends joined by straight edges. Mark the centre axis.',
      'Mark the rigid front rim with a second curve. Draw a few turns of cable that follow the same direction round the reel.',
      'Let the last turn leave the reel and sag below it. Stop the rim where a nearer edge hides it.'],
    checks:['Both ends of the reel agree on one axis and the straight sides meet the rims smoothly.',
      'The cable follows the surface of the rigid reel before it drops free.',
      'A continuous near contour interrupts the farther turns of the cable.']
  });
  revise('B45',{steps:[
    'Draw an egg shape for a perched bird’s chest. Add a wedge for the tail and wrap one wing across the body.',
    'Place a small head above the chest. Attach a beak and mark its direction. Keep this outline faint.',
    'Keep the chest still. Set the head farther forwards, tilt the beak and draw the new neck into the same chest.'
  ],checks:['One chest and tail stay in place under both head positions.',
    'A faint first head and a second head show two distinct beak directions.',
    'The new neck and the folded wing join the chest without a gap.']});
  revise('B47',{checks:['Both views keep the same base and pivot position.',
    'The housing stays the same size and remains attached to its pivot.',
    'The face tilts up in one view and down in the other.']});
  revise('B48',{checks:['In both sketches the walls and aligned furniture aim at the same point within that view.',
    'The bench and footrest stay in the same arrangement.',
    'The higher viewpoint shows more of the bench and footrest tops.']});
  revise('B50',{steps:[
    'Study a torch from the side. Mark the lens, switch and grip. Keep the first view.',
    'Imagine a quarter turn with the lens facing you. Draw the end view in blue before turning the real torch.',
    'Turn the object. Ink a correction over the prediction and add a new grip or loop that attaches to the case.'
  ],checks:['The first view records a specific detail from the real object.',
    'A quarter-turn prediction and a correction based on the real end view are both visible.',
    'The redesigned grip joins the case while the original detail remains identifiable.']});
  revise('W6',{checks:['The original tool study and the shelter scene share a recognisable feature.',
    'The operator, equipment and shelter share a believable scale and ground.',
    'A visible before-and-after correction repairs a specific reach, contact or overlap.']});
  revise('I17',{title:'Carry thickness round a bend'});
  revise('I19',{title:'Raise a rim and carve a recess',
    concept:'Extrusion brings a shape out from a face. Carving takes it into the same face. Keep the two changes on one axis.',
    practice:'Draw a speaker cabinet. Raise a thin circular lip above the front panel and sink the cone behind it. Keep the axis in blue and shade the inside wall.',
    steps:['Build an angled cabinet. Fit the speaker mount inside a square on its front panel.',
      'Project a second matching rim a short distance out from the panel. Connect the outside edges to make a raised lip.',
      'Carry the same axis into the box. Recess the cone behind the opening and shade the exposed inner wall.'],
    checks:['The raised ring follows the panel and shows a narrow outside edge.',
      'The lip, opening and recessed cone share one centre axis in depth.',
      'The nearer lip covers part of the cone and shade marks describe the inner wall.']});
  revise('I13',{title:'Draw seams across a surface'});
  revise('I27',{title:'Turn a moving surface'});
  revise('I25',{title:'Extreme foreshortening'});
  revise('J1',{checks:['Three posts make two shrinking gaps and the rail and bins share one eye level.',
    'The bins turn differently and a seam passes through the crossing of a face’s diagonals.',
    'The near bin breaks the farther outline and has a short dark ground contact.']});

  // Every drawing is an inline, self-contained plate. No network assets or shared SVG IDs.
  const baseB=window.lessonDiagram,baseI=window.intermediateDiagram;
  const ink='#232b29',red='#db4a26',blue='#5d88a4',pale='#dae8ea',paper='#fffdf6',sand='#f2e7d4',
    tan='#d8cbb6',sage='#a8c4b8',peach='#fbc2a7',white='#ffffff',clear='none';
  const round=n=>Math.round(n*100)/100;
  const xy=p=>p.map(round).join(' ');
  const join=pts=>'M'+pts.map(xy).join('L');
  const lerp=(a,b,t)=>a.map((z,i)=>z+(b[i]-z)*t);
  const times=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  const inside=svg=>svg.slice(svg.indexOf('>')+1,svg.lastIndexOf('</svg>'));
  function plate(id,step=3,drill=false){
    const n=Math.max(1,Math.min(3,Math.round(+step||3))),b=n>=2,c=n===3;
    let art='';
    function path(d,f=clear,s=ink,w=3,dash=''){
      art+='<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
    }
    const poly=(points,f=paper,s=ink,w=3)=>path(join(points)+'Z',f,s,w);
    const draw=(d,s=ink,w=3)=>path(d,clear,s,w);
    const guide=d=>path(d,clear,blue,2,'7 6');
    const line=(a,z,s=ink,w=3)=>draw(join([a,z]),s,w);
    const box=(x,y,w,h,f=paper,s=ink,t=3,r=0)=>{
      art+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+t+'"/>';
    };
    const oval=(x,y,a,d=a,f=clear,s=ink,w=3)=>{
      art+='<ellipse cx="'+round(x)+'" cy="'+round(y)+'" rx="'+round(a)+'" ry="'+round(d)+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
    };
    const dot=(x,y,r=5,col=red)=>oval(x,y,r,r,col,clear,0);
    const group=(tr,fn)=>{art+='<g transform="'+tr+'">';fn();art+='</g>'};
    const place=(x,y,k,fn)=>group('translate('+x+' '+y+') scale('+k+')',fn);
    const label=(x,y,text,size=19,col=ink)=>{art+='<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+size+'" text-anchor="middle" font-weight="600" fill="'+col+'">'+esc(text)+'</text>'};
    const arrow=(a,z,col=red)=>{
      const theta=Math.atan2(z[1]-a[1],z[0]-a[0]);
      line(a,z,col,3);
      for(const q of [-.52,.52])line(z,[z[0]-12*Math.cos(theta+q),z[1]-12*Math.sin(theta+q)],col,3);
    };
    const darkLine=(d,f,w)=>{draw(d,ink,w+5);draw(d,f,w)};
    switch(id){
      case 'B02':
        for(const [x,y,angle] of [[119,175,-19],[320,151,0],[520,176,19]]){
          group('translate('+x+' '+y+') rotate('+angle+')',()=>{
            if(b)box(-74,-96,148,192,sand);
            else guide('M-74 -96H74V96H-74Z');
            if(c){
              box(21,-79,37,45,paper,red);
              oval(39,-56,10,11,peach,red,2);
              draw('M-41 9H41M-41 30H19M-41 51H37',blue,2);
            }
            if(!c)for(const i of [-74,74])for(const j of [-96,96])dot(i,j);
          });
        }break;
      case 'B04': {
        const v=[354,49],a=[96,291],d=[489,291];
        line([24,49],[616,49],blue,2);label(354,32,'Eye level');dot(...v);
        guide(join([a,v,d]));line(a,d,red,4);
        if(b)for(const [i,j] of (c?[[1,.67],[.60,.45],[.416,.335]]:[[1,.67]])){
          poly([lerp(v,a,i),lerp(v,d,i),lerp(v,d,j),lerp(v,a,j)],i===1?sand:paper);
          line(lerp(v,a,j),lerp(v,d,j),red);
        }
        label(293,320,'Near edge');
        break;
      }
      case 'W3': {
        // Keep world vertical independent from the tilted bell axis.
        group('rotate(14 295 251)',()=>{
          if(!c)guide('M295 10V296');
          if(!b){
            for(const [y,r] of [[46,24],[118,44],[250,128]]){
              line([295-r,y],[295+r,y],blue);dot(295-r,y);dot(295+r,y);
            }
            return;
          }
          path('M282 122L276 63C253 5 338 5 314 63L308 122Z',tan);
          path('M167 250C240 207 203 124 295 110Q354 106 369 169Q380 216 423 250Z',peach);
          oval(295,114,40,10,sand);
          draw('M209 199Q294 222 383 199',red,3);
          oval(295,250,128,34,paper);oval(295,250,115,26,tan);
        });
        if(c){
          draw('M312 231V283',ink,7);oval(312,290,19,19,sage);
          guide('M416 92L378 239');arrow([455,131],[455,215]);
          label(490,115,'Gravity');
        }
        break;
      }
      case 'B40':
        poly([[167,81],[253,32],[472,32],[386,81]]);
        poly([[386,81],[472,32],[472,251],[386,300]],tan);
        box(167,81,219,219,sand);
        if(!c){guide('M213 226L436 99');dot(276,190);dot(362,141)}
        if(b){
          oval(276,190,78,78,tan);
          if(c){
            // Visible opening is the overlap of the near and far circles.
            const p=[289.5,112.9],q=[348.5,218.1];
            path('M'+xy(p)+'A78 78 0 0 1 '+xy(q)+'A78 78 0 0 1 '+xy(p)+'Z',white,ink,2.7);
            draw('M'+xy(q)+'A78 78 0 0 1 '+xy(p),red,3.5);
          }else oval(362,141,78,78,clear,blue,2);
        }
        break;
      case 'B42':
        path('M84 256V281A114 29 0 0 0 312 281V256Z',tan);
        oval(198,256,114,29,sand);
        path('M180 250V86H216V250Q198 264 180 250Z',paper);
        oval(198,86,18,6,sand);
        draw('M180 250Q198 264 216 250',red,4);
        if(b){
          darkLine('M153 143L441 56',sage,23);
          oval(198,129,23,23,peach);dot(198,129,7,ink);
          if(c){
            box(421,43,40,47,tan,ink,3,12);
            path('M410 81Q441 70 472 81L548 216H334Z',peach);
            oval(441,216,107,31,paper);
            oval(441,216,92,21,sand);oval(441,215,22,15,white);
            draw('M410 81Q441 93 472 81',red,4);
          }else dot(441,56);
        }else guide('M153 143L441 56');
        break;
      case 'B43': {
        if(!c)guide('M56 145H576');
        path('M145 52H481A49 93 0 0 1 481 238H145Z',sand);
        oval(145,145,49,93,paper);
        if(!b){oval(481,145,49,93,clear,blue,2);break}
        oval(145,145,26,53,tan);
        draw('M173 52a49 93 0 0 1 0 186',red,3);
        for(const x of [223,260,297,334,371]){
          darkLine('M'+x+' 49C'+(x+61)+' 63 '+(x+73)+' 202 '+(x+17)+' 240',peach,15);
        }
        if(c){
          darkLine('M408 49C472 75 461 170 469 215C479 270 455 307 419 296Q394 288 380 295',peach,15);
          draw('M393 285L387 300',ink,2);
        }
        break;
      }
      case 'B45': {
        const bird='M160 215Q246 134 352 139Q407 143 405 189Q374 247 272 242Q223 229 160 215Z';
        path('M209 190L62 239L92 263L230 221Z',tan);
        path(bird,sand);
        draw('M239 238L227 288H251M303 242L313 288H337M91 293H479');
        if(b){
          oval(364,101,51,48,pale,blue,2.5);dot(380,87,5,blue);
          poly([[410,84],[456,63],[413,108]],pale,blue,2);
          if(c){
            path('M338 156Q376 142 410 124C472 67 521 144 488 180Q456 206 417 178L381 215',sand);
            poly([[496,148],[550,189],[486,173]],peach);
            dot(467,141,7,ink);draw('M417 178Q440 191 463 190',red,3);
            arrow([455,86],[492,110]);
          }
        }
        path('M336 160Q293 124 227 157L143 218Q272 244 336 160Z',sage);
        draw('M191 205Q256 206 288 177',ink,2);
        if(!b)guide('M135 224Q270 173 374 149');
        break;
      }
      case 'B47': {
        const fan=(x,angle)=>{
          oval(x,279,99,21,tan);box(x-12,144,24,132,sage);
          if(!b){guide('M'+(x-90)+' 144H'+(x+91));dot(x,144);return}
          group('translate('+x+' 144) rotate('+angle+')',()=>{
            path('M-32 -96H35V96H-32A32 96 0 0 1 -32 -96Z',sand);
            oval(35,0,32,96,paper);
            for(let j=0;j<3;j++)group('translate(35 0) scale(.32 1) rotate('+(j*120)+')',()=>{
              path('M0 0C-68 -33 -30 -98 24 -75Q61 -61 0 0Z',peach,ink,4);
            });
            oval(35,0,6,16,ink);
            if(c)arrow([76,0],[120,0]);
          });
          oval(x,144,15,15,white);dot(x,144,7);
        };
        if(c)guide('M155 144H460');
        fan(155,-24);if(c)fan(460,24);
        label(155,326,b?'Up':'Pivot');if(c)label(460,326,'Down');
        break;
      }
      case 'B48': {
        function alcove(x,h){
          place(x,10,1,()=>{
            const v=[141,h],p=(u,y,t)=>lerp(v,[u,y],t);
            const room=[[0,0],[282,0],[282,277],[0,277]];
            poly(room,white);
            poly(room.map(q=>lerp(v,q,.53)),sand);
            room.forEach(q=>line(q,lerp(v,q,.53),ink,2));
            guide('M0 '+h+'H282');dot(...v);
            function seat(l,r,y,a,z,col){
              const P=(u,t)=>p(u,y,t),Q=(u,t)=>p(u,277,t);
              poly([Q(l,a),Q(r,a),P(r,a),P(l,a)],col);
              const edge=l>141?l:r;
              poly([Q(edge,a),Q(edge,z),P(edge,z),P(edge,a)],tan);
              poly([P(l,a),P(r,a),P(r,z),P(l,z)],paper);
              line(P(l,a),P(r,a),red,3);
            }
            if(b){seat(16,122,185,.79,.55,sage);seat(165,251,232,.95,.74,peach)}
          });
        }
        alcove(23,152);label(164,317,'Lower eye level');
        if(c){alcove(335,72);label(476,317,'Higher eye level')}
        break;
      }
      case 'B50':
        place(1,0,.94,()=>{
          box(78,133,187,73,sand,ink,3,10);
          path('M34 106L105 134V204L34 232Z',peach);
          oval(34,169,16,63,paper);box(158,121,35,12,ink);
          draw('M229 134V204M243 134V204',ink,2);
          label(146,312,'Study');label(177,99,'Switch',17,red);
        });
        if(b){
          arrow([266,165],[300,165]);
          oval(365,165,54,73,pale,blue);
          oval(365,165,43,59,white,blue);
          box(355,82,20,10,blue,blue);label(365,293,'Predict');
        }
        if(c){
          path('M506 219Q465 266 530 268Q589 262 565 214',clear,ink,16);
          path('M506 219Q465 266 530 268Q589 262 565 214',clear,peach,10);
          oval(532,165,78,78,peach);oval(532,165,61,61,paper);
          oval(532,165,18,18,sand);box(519,78,26,10,ink);
          oval(532,165,54,73,clear,blue,2);arrow([585,165],[610,165]);
          label(532,293,'Check + grip');
        }break;
      case 'W6':
        label(117,38,'Tool study');
        box(39,73,148,59,sage,ink,3,9);
        oval(112,72,74,15,paper);oval(112,131,74,15,sage);
        draw('M112 72V51H166L179 59',ink,5);
        if(b){
          place(202,53,.68,()=>{art+=inside(baseB(id,3))});
          label(419,38,'Observation shelter');
          if(c){
            guide('M496 158L472 129L452 130');dot(452,130,4,blue);
            line([496,158],[468,149],red,4);dot(468,149);
            label(117,185,'Repair the reach',17);
            box(40,251,56,22,tan);
            draw('M67 251V224H95');
            guide('M181 256L140 227L119 208');dot(119,208,4,blue);
            draw('M181 256L139 234L95 224',red,5);dot(95,224,5);
            label(118,301,'Touch the grip',17);
          }
        }break;
      case 'J1': {
        const v=[581,91],top=[86,36],foot=[86,281];
        line([28,91],[612,91],blue,2);dot(...v);
        for(const edge of [top,[86,62]])line(edge,v,blue);
        guide(join([foot,v]));
        for(let i=0;i<3;i++){
          const t=1/(1+.58*i);
          line(lerp(v,top,t),lerp(v,foot,t),ink,5);
        }
        function bin(x,y,l,r,width,depth,h,front){
          const project=(a=0,d=0,z=0)=>[(x+a*l+d*r)/(1+a+d),(y+(a+d)*91-z)/(1+a+d)];
          const p=project(),q=project(width),u=project(0,depth),
            P=project(0,0,h),Q=project(width,0,h),U=project(0,depth,h),F=project(width,depth,h);
          poly([p,q,Q,P],front?sand:peach);poly([p,u,U,P],tan);
          poly([P,Q,F,U],paper);
          if(front&&c){
            guide(join([p,Q])+join([q,P]));
            line(project(width/2),project(width/2,0,h),red,3.4);
            dot(...project(width/2,0,h/2));
            draw(join([P,U,u]),ink,5);
            line(p,lerp(p,u,.25),ink,6);
          }
        }
        if(b){bin(407,244,68,798,.43,.52,74,false);bin(292,309,-151,563,.51,.62,101,true)}
        break;
      }
      case 'I19': {
        poly([[188,87],[259,38],[466,38],[395,87]]);
        poly([[395,87],[466,38],[466,249],[395,298]],tan);
        box(188,87,207,211,sand);
        if(!b){
          guide('M203 116H379V274H203ZM203 116L379 274M379 116L203 274');
          oval(291,195,88,79,clear);dot(291,195);break;
        }
        oval(291,195,88,79,tan);
        path('M238 131L227 139L332 264L343 256Z',tan,clear,0);
        oval(280,203,88,79,peach);
        oval(280,203,79,70,c?ink:paper);
        if(c){
          for(let j=0;j<19;j++){
            const a=1.23+.12*j,dx=Math.cos(a),dy=Math.sin(a);
            line([280+73*dx,203+65*dy],[305+69*dx,186+61*dy],sage,2);
          }
          // The back wall can only be seen through the front aperture.
          const f=Math.sqrt(1/((25/79)**2+(17/70)**2)-.25);
          const p=[292.5-79*17/70*f,194.5-70*25/79*f],
            q=[292.5+79*17/70*f,194.5+70*25/79*f];
          path('M'+xy(p)+'A79 70 0 0 1 '+xy(q)+'A79 70 0 0 1 '+xy(p)+'Z',sage);
          oval(305,186,42,37,tan);oval(305,186,25,22,peach);oval(305,186,12,10,ink);
          for(const x of [201,380])for(const y of [100,284])dot(x,y,3,blue);
        }
        guide('M260 217L332 168');dot(280,203,4);dot(c?305:291,c?186:195,4,blue);
        break;
      }
      case 'W7': {
        const bend=drill?-70:0;
        if(!c)guide('M88 229Q293 194 '+(460+bend)+' 149Q558 134 523 71');
        if(!b){dot(88,229);dot(523,71);arrow([464,146],[505,120]);break}
        const edge='M108 278Q213 259 '+(429+bend)+' 183Q539 154 552 112C563 70 522 34 498 73';
        if(c)group('translate(0 '+(drill?19:12)+')',()=>path(edge+'Q562 114 '+(425+bend)+' 160Q197 224 87 245Z',tan));
        path(edge+'Q525 119 '+(450+bend)+' 132Q262 166 168 177Q63 180 62 240Q60 279 108 278Z',sand);
        draw('M99 249Q127 198 287 184',red,3);
        if(!c)guide('M145 172L170 267M380 133L392 206M501 98L550 138');
        else{oval(523,84,9,8,paper);draw(edge,red,3);if(drill)dot(358,154)}
        break;
      }
      case 'B51': {
        group(drill?'translate(640 0) scale(-1 1)':'translate(0 0)',()=>{
          guide('M48 169H591');
          path('M143 83H504A42 86 0 0 1 504 255H143Z',sand);
          oval(143,169,45,86,paper);
          if(!c)guide('M137 169H560');
          if(b)for(const x of (drill?[300,389]:[345])){
            if(!c)oval(x,169,45,86,clear,blue,2);
            draw('M'+x+' 83a45 86 0 0 0 0 172',red,5);
          }
          if(!drill){
            dot(309,118);
            if(c){path('M297 119L291 99H319L323 118Q315 130 297 119Z',sage);oval(305,99,14,6,white)}
          }
        });break;
      }
      case 'W8': {
        const off=drill?58:0;
        place(off,0,1,()=>{
          path('M304 38H495V88H367V246H495V296H304Z',sand);
          path('M304 38L343 16H534L495 38Z',paper);
          path('M495 38L534 16V66L495 88Z',tan);
          path('M367 246V88H406V224Z',tan);
          path('M367 246L406 224H534L495 246Z',paper);
          path('M495 246L534 224V274L495 296Z',tan);
          if(b){
            const x=drill?38:92;
            path('M'+x+' 132H304V207H'+x+'Z',sage);
            oval(x,169.5,24,37.5,paper);
            if(!c)guide('M64 170H380');
            if(c)for(const v of (drill?[121,197]:[180])){
              path('M'+v+' 128a26 41.5 0 0 0 0 83h26a26 41.5 0 0 1 0 -83Z',peach);
              draw('M'+v+' 128a26 41.5 0 0 0 0 83',red,3);
            }
          }
        });break;
      }
      case 'B52':
        group(drill?'translate(640 0) scale(-1 1)':'translate(0 0)',()=>{
          const route='M548 179Q461 251 258 227C38 201 101 31 198 74Q266 100 314 239Q330 269 370 292';
          if(!b){guide(route);dot(548,179);arrow([334,258],[370,292]);return}
          path('M562 216C461 297 127 289 122 153C114 55 190 30 233 90L204 119C147 85 172 186 282 190Q433 208 497 141C551 92 613 164 562 216Z',sand);
          path('M159 67C228 11 302 156 325 241Q337 273 378 296Q320 301 286 248Q207 89 176 103L157 116',sand);
          if(c){
            darkLine('M514 149Q523 101 500 79',sand,8);darkLine('M550 148Q558 93 582 79',sand,8);
            dot(500,79,8,ink);dot(582,79,8,ink);
            draw('M501 204Q528 220 548 199',ink,2.6);
            draw('M249 175Q260 151 288 160M281 238Q300 216 319 223',red,4);
            if(drill)draw('M304 269Q312 253 333 257',red,4);
          }else guide(route);
        });break;
      case 'I31': {
        const origin=drill?[396,218]:[287,218],left=[84,286],right=[556,286],up=[320,24];
        const P=(x=0,y=0,z=0)=>origin.map((v,i)=>(v+x*left[i]+y*right[i]+z*up[i])/(1+x+y+z));
        const h=drill?1.64:1.08,u=drill?.9:.76,v=drill?.59:.83;
        const a=P(),d=P(u),f=P(0,v),g=P(u,v),A=P(0,0,h),D=P(u,0,h),F=P(0,v,h);
        if(c){poly([a,d,D,A],sand);poly([a,A,F,f],sage);poly([a,f,g,d],tan)}
        line(left,right,blue,2);guide(join([left,a,right]));dot(...left);dot(...right);dot(...up);
        label(319,315,'Eye level');
        if(b){
          for(const q of [a,d,f])guide(join([q,up]));
          line(a,d);line(a,f);line(a,A,red,4);
          if(c){guide(join([left,A,right]));line(d,D);line(f,F);dot(...A)}
        }else dot(...a);
        break;
      }
      case 'I32': {
        // Project circles on two square planes. The silhouette meets each ring at the tangent points.
        const zTop=drill?.16:.27;
        const P=(x,z,h)=>[320+121*x/(1+.22*z+h),(240+.22*z*291-483*h)/(1+.22*z+h)];
        const ring=(h,a)=>P(Math.cos(a),Math.sin(a),h);
        const arc=(h,start,end)=>times(49,i=>ring(h,start+(end-start)*i/48));
        for(const h of [0,zTop]){
          const f=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([x,z])=>P(x,z,h));
          guide(join(f));if(!c)guide(join([f[0],f[2]])+join([f[1],f[3]]));
        }
        for(const x of [-1,1])for(const z of [-1,1])guide(join([P(x,z,0),P(x,z,zTop)]));
        const front=h=>{const a=Math.asin(.22/(1+h));return arc(h,Math.PI+a,2*Math.PI-a)};
        if(b){
          if(c)poly([...front(zTop),...front(0).reverse()],sand);
          else{guide(join(arc(zTop,0,Math.PI*2)));guide(join([P(0,0,0),P(0,0,zTop)]))}
          poly(arc(0,0,Math.PI*2),c?tan:clear);
          draw(join(front(zTop)),red,3.4);
          if(drill)for(const h of [.033,.066])draw(join(front(h)),red,3);
        }
        line([39,291],[601,291],blue,2);label(320,318,'Eye level');
        if(!b)arrow([124,214],[153,94]);
        break;
      }
      case 'I33': {
        const stapler=(x,angle,model)=>{
          place(x,212,1,()=>{
            box(0,0,244,26,model?sand:paper,ink,3,6);
            if(b||model){
              box(8,-31,35,36,tan,ink,3,5);
              group('translate(26 -21) rotate('+angle+')',()=>{
                box(-15,-13,214,20,sage,ink,3,5);
                box(-20,-32,227,24,model?peach:paper,ink,3,8);
                if(model)draw('M25 -21H153',ink,2);
              });
              oval(26,-21,7,7,red);
            }
            if(!model){
              guide('M0 43H244M0 33V52M244 33V52');
              const y=drill?-153:-119;
              guide('M-14 25V'+y+'m-6 0h12M-20 25H-8');
              if(!c)guide('M0 '+y+'H206');
              if(c){
                guide('M26 -21L224 -49');
                arrow([220,-51],drill?[203,-115]:[213,-83]);
              }
            }
          });
        };
        stapler(41,drill?-32:-20,true);stapler(354,drill?-32:-20,false);
        label(160,297,'Model');label(476,297,c?'Check the gap':'Base length');
        break;
      }
      case 'I34': {
        const kettle=(x,y,k,memory,corrected)=>{
          place(x,y,k,()=>{
            const col=memory?blue:ink;
            path('M78 66C48 -26 211 -26 182 65L160 72C193 3 74 3 95 79Z',memory?pale:tan,col,4);
            path(memory?'M65 155L8 86L31 86L94 118Z':'M58 141L9 53L31 52L92 90Z',paper,col,4);
            path('M78 58H175Q230 128 194 164Q129 196 63 164Q31 130 78 58Z',memory?pale:sand,col,4);
            oval(126,58,51,13,paper,col,4);dot(126,45,8,col);
            if(corrected||!memory){dot(81,63);dot(173,63);dot(53,130)}
            if(memory&&c)oval(56,135,24,24,clear,red,4);
          });
        };
        if(drill){
          place(126,15,1.62,()=>{
            path('M76 68C75 -14 185 -22 181 65L161 68C159 24 100 26 97 66Z',tan);
            path('M58 141L25 79L43 79L92 101Z',paper);
            path('M78 58H175Q230 128 194 164Q129 196 63 164Q31 130 78 58Z',sand);
            oval(126,58,51,13,paper);dot(126,45,8,ink);dot(81,63);dot(173,63);
          });break;
        }
        kettle(13,64,.94,false,false);label(116,284,'Observe');
        if(b){kettle(222,64,.94,true,false);label(328,284,'Recall')}
        if(c){kettle(431,64,.94,false,true);label(535,284,'Repair')}
        break;
      }
      case 'I35': {
        const radio=(x,y,w,h,d)=>{
          box(x+w*.25,y-30,w*.5,48,paper,ink,5,10);
          box(x,y,w,h,sand,ink,4,14);
          const X=x+(d?w*.5:w*.345),Y=y+(d?95:h/2);
          if(b){oval(X,Y,74,74,sage);oval(X,Y,55,55,paper)}
          if(c){
            const a=x+(d?w*.5:w*.795),v=y+(d?227:h/2);
            oval(a,v,24,24,ink);line([a,v],[a+9,v-14],white,4);
            draw('M'+(a-32)+' '+(v-37)+'h64',red,4);
          }
        };
        if(drill)radio(217,52,206,266,true);else radio(115,76,410,218,false);
        break;
      }
      case 'I36': {
        box(83,82,474,219,sand,ink,3,18);box(143,61,58,20,tan);
        path('M228 82L254 39H387L416 82Z',tan);
        oval(310,187,117,117,white);
        if(b){oval(310,187,97,97,sage);oval(310,187,71,71,ink)}
        if(c){
          group('rotate('+(drill?180:0)+' 310 187)',()=>{
            oval(339,161,18,14,paper,clear);
            for(let j=0;j<9;j++)group('rotate('+(26+j*4)+' 310 187)',()=>draw('M310 74V87',j===4?red:ink,4));
            group('rotate(42 310 187)',()=>{
              box(299,89,22,15,ink,ink,2,2);path('M304 91L310 101L316 91Z',white,white,1);
            });
          });
          box(468,107,53,28,white,ink,2,6);
        }
        break;
      }
      case 'I37': {
        function lamp(x,r,angle,second){
          const pt=a=>[x+r*Math.cos(a),237+r*Math.sin(a)];
          const tip=pt(angle);
          box(x-47,245,94,24,tan,ink,3,7);box(x-20,224,40,25,sage);
          darkLine(join([[x,237],tip]),sand,16);
          oval(x,237,14,14,paper);dot(x,237);
          place(...tip,1,()=>{path('M-19 -7H19L49 49H-49Z',peach);oval(0,49,49,11,paper);dot(0,0,6,ink)});
          if(second&&c){
            const pts=times(25,j=>pt(angle+.48*j/24));
            draw(join(pts),red,3);
            guide(join([[x,237],pts.at(-1)]));dot(...pts.at(-1));
          }
        }
        lamp(93,145,-.76,false);label(152,306,'Study');
        if(b){lamp(345,drill?104:216,drill?-.55:-.76,true);label(448,306,drill?'Shorter reach':'Longer reach')}
        break;
      }
      case 'I38':
        group(drill?'translate(640 0) scale(-1 1)':'translate(0 0)',()=>{
          if(c){
            darkLine('M274 197Q213 190 215 238T155 273Q100 244 62 303',peach,7);
            if(drill)darkLine('M274 197Q234 243 183 234Q125 228 114 253',sage,7);
          }
          if(b)path('M274 197Q324 42 553 34L475 178L274 197Z',c?ink:sand);
          else{draw('M274 197Q324 42 553 34',red,4);dot(274,197);dot(553,34)}
          if(!c)guide('M193 247L553 34');
          if(c)draw('M295 158Q351 60 502 44',red,4);
        });break;
      case 'I39': {
        box(43,63,554,217,sand,ink,3,8);
        const knot=(x,y)=>{
          oval(x,y,53,25,paper);oval(x,y,32,14,peach,red,2);
          if(c){
            place(x,y,1,()=>path('M-21 1Q-7 -15 23 2Q0 1 -21 1Z',ink,ink,2));
            place(x,y,1,()=>draw('M-71 -6Q-38 -48 38 -25M-39 30Q-2 41 29 29',ink,3))}
        };
        if(!b)arrow([95,99],[289,99]);
        else if(drill){
          draw('M71 92Q177 98 208 90T392 97M90 134C158 120 164 79 284 115S399 179 538 125');
          draw('M62 158C132 124 147 215 254 173S369 179 444 154Q493 150 580 176',red);
          draw('M102 195Q195 199 278 190T405 237Q466 254 548 216M66 244Q172 225 314 246');
        }else{
          draw('M69 98C213 88 288 107 342 97S444 99 519 95M107 138Q213 144 290 117T479 131Q510 144 576 132');
          draw('M64 166C230 184 258 127 347 124S456 171 563 155M77 186C240 168 267 209 344 211S422 181 568 181',red);
          draw('M101 211Q212 197 300 225T498 211Q519 203 587 206M54 242Q153 244 207 239M436 242Q474 229 557 242');
        }
        if(drill){knot(206,138);knot(436,201)}else knot(355,168);
        break;
      }
      case 'I40': {
        group(drill?'translate(640 0) scale(-1 1)':'translate(0 0)',()=>{
          arrow([87,35],[161,101]);
          const border='M70 202Q58 155 152 138Q184 86 331 107Q415 116 484 151T548 239Q434 295 315 276Q157 295 70 202Z';
          if(!c)guide(border);
          if(b){
            path('M176 142L276 120L363 164L302 254L204 229L143 198Z',ink);
            const rock=(x,y,k,deg)=>{
              group('translate('+x+' '+y+') rotate('+deg+') scale('+k+')',()=>{
                path('M-46 0Q-34 -39 12 -32T51 2Q45 27 11 27Q-40 29 -46 0Z',sand,ink,2);
                draw('M-37 13Q-7 36 33 18',tan,7);
              });
            };
            rock(167,166,.97,19);rock(254,134,1.13,-11);rock(317,181,1.2,11);
            rock(220,203,1.12,-9);rock(152,218,.77,9);rock(287,244,.79,-17);
            if(c){
              draw('M329 244Q363 255 383 223M350 141Q386 119 404 161M391 175Q397 191 433 178M102 207Q94 223 119 229M231 260Q203 272 184 257',ink,3);
              draw('M428 213Q459 225 470 211M383 251l22 -4M486 155l17 3M113 136l10 -8M529 199l13 4M484 241l11 -5',blue,2);
              path('M289 153Q286 167 276 176L249 161Z',ink);
            }
          }
        });break;
      }
      case 'I41': {
        oval(320,171,124,63,c?ink:sand);
        for(const sign of [1,-1]){
          group('translate(320 175) scale('+sign+' 1)',()=>{
            if(b)for(let i=0;i<4;i++){
              const x=119+32*i,y=80-29*i;
              path('M'+(45+i*14)+' '+(40-i*13)+'L'+x+' '+y+'l23 67l-37 -52L38 23Z',c?ink:tan);
            }
            group(drill&&sign===1?'rotate(32 90 -30)':'translate(0 0)',()=>{
              darkLine('M90 -18L179 -41L186 -68',c?ink:peach,22);
              path('M156 -98Q159 -136 201 -145L190 -100L234 -137Q241 -79 197 -63Q153 -53 156 -98Z',c?ink:peach);
            });
            darkLine('M46 -39L41 -76',c?ink:sand,12);dot(41,-76,13,ink);
          });
        }break;
      }
      case 'J5': {
        function courier(x,y,k,high,finished){
          place(x,y,k,()=>{
            const body=finished?sage:ink,bag=finished?peach:ink;
            const load=high?5:72;
            draw('M-97 121H115',blue,2);
            darkLine('M24 56L51 106L81 106',body,22);
            darkLine('M-35 54L-60 107L-31 107',body,22);
            path('M-73 47Q-108 -38 -31 -66Q19 -95 57 -23Q85 57 16 71Q-56 81 -73 47Z',body);
            path('M4 -42Q-4 -102 48 -108L73 -124L67 -96Q99 -82 85 -55L114 -38L84 -31Q72 -13 37 -10Z',body);
            if(finished){dot(66,-69,6,ink);draw('M45 -36Q57 -27 71 -35',ink,2)}
            if(drill)draw('M-50 -53Q7 -3 39 51',ink,9);
            place(drill?(high?24:-51):-75,load,drill?.77:1,()=>{
              path('M-49 -33L47 -33Q82 38 0 39Q-77 35 -49 -33Z',bag);
              oval(0,-33,48,10,bag);
              if(finished&&c){
                draw('M-55 0Q-5 27 55 0',red,5);
                for(const p of [[-29,-35],[-15,-39],[0,-34],[19,-38],[30,-31]])oval(...p,6,9,paper,ink,2);
              }
            });
            if(finished&&c)draw('M-65 119H-31M45 119H85',ink,5);
          });
        }
        courier(129,83,.53,false,false);courier(129,245,.53,true,false);
        if(b)courier(425,165,1.16,true,true);
        if(c)arrow([213,231],[265,208]);
        break;
      }
      default:return (/^[IJ]/.test(id)?baseI:baseB)(id,n);
    }
    const title=rows.get(id)?.title||id;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" width="100%" role="img" aria-label="'+esc(title)+(drill?' application':' step '+n)+'" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>';
  }
  window.lessonDiagram=plate;
  window.intermediateDiagram=plate;
  const deck=window.PROMPT_PICTURES ||= {};
  for(const [id,item] of additions){
    deck['d'+id]={hint:item.depth.drill.split('. ')[0]+'.',art:plate(id,3,true)};
  }
})();
