/* Under the Ginkgo: how to do each activity, written like a cookbook.
   B = base recipes (the earliest match in the activity name wins).
   X, S, P = add-ons for the toys, songs and yoga poses an activity names.
   CARDS = full recipe cards. Plain data: edit freely. */
(function(){
const B=[
/* ---------- sensory ---------- */
{k:'ice',a:'sensory outdoor table',re:/\bice\b|frozen|freez/,n:'Giant ice play',g:'2 to 4 children',p:'5 min, plus freezing overnight',m:'15 to 30 min',
 need:['Ice blocks: water frozen overnight in clean milk cartons, yogurt tubs or paper cups','Small toys, leaves or plants to freeze inside (optional)','A tray or the empty water table','Cups of warm water, spoons or droppers','Towels'],
 prep:['The day before, fill the containers with water, drop in toys or leaves, and freeze overnight. Freeze in two layers if you want toys in the middle.','Run warm water over the outside to pop the blocks out.','Set the ice in a tray or the empty water table.'],
 do:['Touch the ice first and make a face: “Brrr! Cold!” Let them decide when to touch.','Pour a little warm water on top and watch it melt and crack.','Rub, push and slide the blocks. Notice what is frozen inside and wonder how to get it out.','Name what you see: cold, wet, slippery, melting, drip drip.','When hands get too cold, offer a warm cloth and a break. Come back later to see how much melted.'],
 say:['Brrr, cold!','It is melting!','Slippery!','Can you see the duck inside?'],es:[['ice','hielo'],['cold','frío'],['water','agua']],
 safe:['Use big blocks only. Small chips and cubes are a choking risk for babies.','Watch for very cold, red fingers and give breaks with a warm cloth.','Meltwater is still water: stay close and drain the tray after.'],
 baby:'Set one block in a shallow tray on the floor and let them pat it for a few seconds at a time.',tod:'Give droppers or squeeze bottles of warm water to melt a path to the toy. Guess which one gets out first.',tidy:'Let the ice melt in the sink or outside. Dry the toys before putting them away.'},

{k:'oobleck',a:'sensory table',re:/oobleck|corn ?starch/,n:'Oobleck',g:'2 to 4 children',p:'5 min',m:'15 to 30 min',
 need:['Looser, for babies and toddlers: 1 1/2 cups cornstarch to 1 cup water','Firmer, for big squeezes: 2 cups cornstarch to 1 cup water','A few drops of food coloring (optional)','A tub, trays or the sensory table','Smocks, towels and a wet cloth'],
 prep:['Pour the cornstarch into the tub. Add water a little at a time and mix gently with your hands. Stirring hard makes it stiffen.','Stop when it feels hard when you squeeze it and runs like syrup when you let go. Too runny? Add cornstarch. Too crumbly? Add water.','Lay a shower curtain or towels under the table, or take it outside on a tarp.'],
 do:['Push your hand in slowly, then tap the top quickly. Show them it acts solid, then melts.','Scoop a handful, squeeze it into a ball, then open your hand and let it drip.','Let them explore with hands first, then offer the tools.','Narrate: “Squeeze... it is hard! Let go... it is melting!”','When interest fades, wash hands in a tub of warm water. That is part of the fun.'],
 say:['Squeeze!','Drip, drip','Hard... soft!','Gooey'],es:[['sticky','pegajoso'],['soft','suave']],
 safe:['Cornstarch is non-toxic, but keep it out of eyes and noses. A wet cloth helps.','Drips make the floor slippery: wipe as you go.'],
 baby:'Make a small bowl for one baby at a high chair tray. Let them pat and smear.',tod:'Hide animals or people in it to rescue, or drip in two colors and watch them swirl.',tidy:'Never pour oobleck down a drain: it clogs. Let it dry, then scrape it into the trash. Dried oobleck brushes off clothes.'},

{k:'cloud',a:'sensory table',re:/flour|cloud dough/,n:'Cloud dough',g:'2 to 4 children',p:'10 min',m:'20 to 30 min',
 need:['8 cups flour','1 cup vegetable oil','A big bin or the sensory table','Cups, scoops and molds','A sheet or shower curtain under the table'],
 prep:['If children may taste it, heat-treat the flour: microwave in 30-second bursts, stirring, until hot all the way through (165°F), then cool.','Mix flour and oil with your hands until it holds together when squeezed but crumbles easily.','Spread a sheet under the table to catch spills.'],
 do:['Squeeze a handful into a shape, then let it crumble. Show the magic both ways.','Pack it into a cup and flip it over to make a little cake.','Let them dig, pour and squeeze. Join in at their level.','Talk about how it feels: soft, smooth, crumbly, cool.','Leave it out a second day: it keeps well.'],
 say:['Squeeze it','It crumbled!','So soft','Pat, pat, pat'],es:[['soft','suave'],['flour','harina']],
 safe:['Raw flour can carry germs: heat-treat it if anyone mouths it.','Check for wheat allergies. Rice flour or cornstarch works too.','Keep the dust low and gentle so it stays out of eyes.'],
 baby:'Offer a small amount in a tray with one cup. Use vegetable oil, not baby oil, for mouthers.',tod:'Add cookie cutters, or press toy cars in to make tracks.',tidy:'Store in a sealed tub for a week or two. Sweep spills before mopping: water makes it pasty.'},

{k:'mud',a:'sensory outdoor',re:/clean mud|soap mud|toilet paper/,n:'Clean mud',g:'2 to 3 children',p:'15 min',m:'20 to 30 min',
 need:['1 roll of toilet paper, torn into small pieces','1 bar of mild or scented soap, grated','Warm water, added a cup at a time','A tub or one tray per child','Toys to wash or drive (optional)'],
 prep:['Grate the soap into the torn toilet paper.','Add warm water slowly and squish until it feels like soft mud.','Divide it into trays if each twin gets their own.'],
 do:['Squish your hands in and show how it smells and sticks.','Let them squish, pat and squeeze it through their fingers.','Make little piles and smoosh them flat: “Squish!”','Name the smell and how it feels: soft, squishy, wet, clean.','Rinse hands in a tub of warm water at the end.'],
 say:['Squish!','It smells like flowers','Mushy','Pat it flat'],es:[['mud','lodo'],['soap','jabón']],
 safe:['Use mild, tear-free soap and keep a clean wet cloth ready for eyes.','Babies will taste it: stay close.'],
 baby:'Give a very small amount on a tray and let them pat it with flat hands.',tod:'Bury cars or animals, then give them a bath.',tidy:'Clean mud keeps 2 to 3 days covered. Throw it in the trash, not the drain.'},

{k:'coir',a:'sensory outdoor',re:/coconut/,n:'Coconut fiber bin',g:'2 to 4 children',p:'10 min, plus 30 min soaking',m:'20 to 30 min',
 need:['1 brick of coconut fiber (coir), from a garden store','A bucket of warm water','The sensory table or a big bin','Scoops, cups or toys to bury'],
 prep:['Soak the brick in warm water for 15 to 30 minutes. It grows many times bigger.','Fluff it apart with your hands. Damp coir is much less dusty than dry.','Fill the table and add the toys.'],
 do:['Grab a handful and let it fall: soft, scratchy, earthy.','Dig, scoop and pour. Bury a toy and dig it back up.','Talk about how it feels and smells: like dirt, but light.','Follow their play: some love burying, some love pouring.','Pick a spot to “plant” things and pretend to grow a garden.'],
 say:['Dig, dig, dig','It smells like dirt','Scratchy','Where did it go?'],es:[['dirt','tierra'],['dig','cava']],
 safe:['Keep it damp to cut down on dust.','Babies will taste it. It is not toxic, but stay close and wipe mouths.'],
 baby:'Offer a small tray of damp coir on the floor to grab and drop.',tod:'Add small pots and fake flowers to plant, water and pick.',tidy:'Let it dry, then store it in a lidded bin. It keeps for months. Sweep before you mop.'},

{k:'flax',a:'sensory table',re:/flax/,n:'Flax seed bin',g:'2 to 3 children',p:'5 min',m:'15 to 20 min',
 need:['A few pounds of whole flax seed','The sensory table or a bin','Scoops, cups and toys','A sheet or shower curtain under the table'],
 prep:['Pour 1 to 2 inches of seeds into the bin.','Lay a sheet underneath: seeds roll everywhere.'],
 do:['Run your fingers through and let the seeds pour from your hand. Listen to the sound.','Hide toys and dig to find them.','Fill and pour: the seeds flow like water.','Talk about how they feel: smooth, slippery, tickly.'],
 say:['Smooth','Pour it','It sounds like rain','Where is it?'],es:[['seeds','semillas']],
 safe:['Seeds can end up in noses and ears: stay close and keep play low.','Flax is edible, but keep tastes small.','Spilled seeds make floors slippery: sweep right away.'],
 baby:'Best for older babies who are done mouthing everything. Younger babies can squish a sealed bag of seeds.',tod:'Add funnels and tubes, or a scale to fill and balance.',tidy:'Sweep onto the sheet and pour back into the bin. Store in a sealed tub.'},

{k:'bottle',a:'sensory table',re:/sensory bottles?|gallon jug/,n:'Sensory bottles',g:'1 to 4 children',p:'20 min',m:'10 to 15 min',
 need:['Clear plastic bottles with smooth sides','Water, plus a little clear glue or baby oil for slow motion','Fillers: food coloring, pom poms, beads, seeds, shiny paper','Hot glue or strong tape for the lids'],
 prep:['Fill each bottle with water and fillers. Leave a little air so things move.','Glue the lids shut and tape over them.','Check every bottle for leaks before children use it.'],
 do:['Roll a bottle to a baby on the floor, or turn one upside down and watch together.','Shake, roll and tip. Name what moves: “Up... down... slow!”','Set bottles on the light table so they glow.','Trade bottles and notice what is different.'],
 say:['Shake, shake','Watch it fall','Slow... slow...','Roll it to me'],es:[['bottle','botella'],['shake','agita']],
 safe:['Glue every lid shut and check daily for cracks or leaks.','Hard plastic only, never glass.'],
 baby:'Great for tummy time: roll a bottle just out of reach to invite reaching.',tod:'Make I-spy bottles with small toys sealed inside and look for each one.',tidy:'Wipe the bottles and store them upright. Retire any bottle with a crack.'},

{k:'bag',a:'sensory art table',re:/sensory bags?|ziploc|zip ?lock|between (2 pieces of |the )?contact|in between contact|inside (the |2 pieces of )?contact|contact paper sandwich|sandwiched contact|paint (added )?inside|under contact paper|mess[- ]?free/,n:'Mess-free squish bags',g:'1 to 4 children',p:'10 min',m:'10 to 20 min',
 need:['Gallon zip bags, or two sheets of contact paper','A few spoonfuls of paint, hair gel or colored water','Strong tape (packing or duct tape)','Small shapes to seal inside (optional)'],
 prep:['Spoon paint or gel into the bag, push out the air and zip it.','Double-bag it, then tape all four sides to the table or floor.','For contact paper: lay one sheet sticky side up, dot paint in the middle, press the second sheet on top, and tape the edges.'],
 do:['Press a finger in and drag it: watch the line appear and disappear.','Let them pat, push and squish with their whole hand.','Name the colors as they mix: “Blue and yellow... green!”','Try driving cars or rolling a ball over it.'],
 say:['Squish!','Push it','Where did it go?','The colors mixed'],es:[['paint','pintura'],['push','empuja']],
 safe:['Double-bag and tape every edge. Never leave loose zip bags out. Check for leaks and remove torn bags right away.','No baby oil in bags around chewers: it is dangerous if swallowed.'],
 baby:'Tape a bag to the floor for tummy time. Babies love patting the cool, squishy surface.',tod:'Seal a few shapes inside and push them around to find each one.',tidy:'Throw bags out at the end of the week, or sooner if punctured.'},

{k:'pumpkin',a:'sensory table art',re:/pumpkin/,n:'Pumpkin exploration',g:'2 to 4 children',p:'10 min',m:'15 to 20 min',
 need:['One big pumpkin, plus small ones if you have them','A knife for the grown-up','Zip bags and tape for the insides','Infant-safe washable paint and brushes (for painting days)'],
 prep:['For the outside: wash the pumpkin and set it on a towel.','For the inside: cut it open and scoop the seeds and pulp into zip bags. Double-bag and tape them shut.','For painting: lay paper underneath and pour a little paint into cups.'],
 do:['Pat the pumpkin and knock on it: “Knock knock! Bumpy, smooth, heavy.”','Feel the stem: rough and prickly. Compare big and small pumpkins.','Squish the bag of seeds and pulp and talk about slimy and cold.','On painting days, let them dab and brush. Every pumpkin turns out different.','Roll a small pumpkin and see if it rolls straight or wobbles.'],
 say:['Knock knock','Heavy!','Slimy','Orange'],es:[['pumpkin','calabaza'],['orange','anaranjado']],
 safe:['Seeds and pulp are choking risks for babies: keep them sealed in bags.','Use infant-safe, washable paint.'],
 baby:'Lay a small pumpkin next to a baby on the floor to pat and push.',tod:'Older toddlers can scoop the insides with spoons, outside the bag, with close help.',tidy:'Toss opened pumpkins within a day. Painted pumpkins last about a week indoors.'},

{k:'light',a:'',re:/light table|colou?r paddles?|colou?r wands?/,n:'Light table glow',g:'2 to 3 children',p:'10 min',m:'15 to 20 min',
 need:['A light table or light pad (or a clear bin with lights under it)','See-through things: color paddles, tissue paper, magnatiles, sensory bottles','A dim room'],
 prep:['Dim the room lights so the table glows.','Set out only a few items. Fewer things means more looking.'],
 do:['Lay one see-through thing on the light and gasp: “Ooh!”','Stack two colors and watch a new color appear.','Let them slide, layer and lift. Notice light and shadow.','Hold a color paddle up to your eye and peek at them through it.','Keep the play quiet and slow.'],
 say:['It glows!','Red and yellow... orange!','Look through it','Light... dark'],es:[['light','luz'],['color','color']],
 safe:['Keep water away from plug-in light tables.','Tuck the cord away from pulling hands.'],
 baby:'Sit with a baby at the low edge and let them pat the glowing surface.',tod:'Add a basket of clear and solid things to sort: does the light go through?',tidy:'Wipe the top with a damp cloth once it is unplugged and cool.'},

{k:'flash',a:'sensory table blocks pretend',re:/flashlights?/,n:'Flashlight play',g:'2 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Sturdy toddler flashlights with screw-shut battery doors','A dim room or a tent of blankets','Shiny bowls, window blocks or pictures to light up'],
 prep:['Check each flashlight works and the battery door is screwed tight.','Dim the lights.'],
 do:['Shine the light on the wall and move it slowly. Babies track it with their eyes.','Land the light on a picture, a face, a block: “There’s the light!”','Let toddlers hold their own flashlight and shine it into shiny bowls or through window blocks.','Play on and off: light on, light off, with a big surprise each time.'],
 say:['Where is the light?','On! Off!','It’s shining on you','Bright'],es:[['light','luz']],
 safe:['Battery doors must be screwed shut: button batteries are an emergency if swallowed.','Keep lights out of eyes.'],
 baby:'Lie babies on their backs and move the light slowly across the ceiling for them to follow.',tod:'Make shadows with animal toys and guess who it is.',tidy:'Turn them off and collect them in one basket so the batteries last.'},

{k:'paper',a:'sensory art table outdoor',re:/shred|crinkle paper|tissue paper .*(touch|chunks)|chunks of white tissue|paper to (touch|tear|crumble|shred)|types of paper|textured paper (on the floor|to)|torn cardboard|what can (you|we) do with|grab and squeeze paper|\b(tear|crumple|crumble)\b|paper on the floor to move|paper play/,n:'Paper to tear and crumple',g:'2 to 5 children',p:'5 min',m:'15 to 20 min',
 need:['Paper with different feels: tissue, newspaper, crinkly paper, shredded paper, cardboard','A bin, the sensory table, or a big sheet on the floor'],
 prep:['Pile the paper in the table or spread a big sheet on the floor.','Tear a few strips to get started. Some children need to see the first rip.'],
 do:['Crumple a sheet slowly near your ear and listen to the crunch.','Rip a strip and let it float down. Hand one over.','Let them scrunch it, toss it up and let it rain down. Hide things in it and find them again.','Name what they do: rip, crumple, toss, crunch.','Bury a toy or a photo and find it together.'],
 say:['Riiiip!','Crunch','So loud!','Throw it up!'],es:[['paper','papel'],['tear','rompe']],
 safe:['Babies will taste paper: keep pieces big and take out soggy bits.','Skip glossy or heavily printed paper with mouthers.'],
 baby:'Hand over one sheet of tissue paper during tummy time to grab and crumple.',tod:'Tear paper into a bucket to make “snow” or “soup,” then dump it all out.',tidy:'Scoop the paper into a bag and save it for collage or the next paper day.'},

{k:'smell',a:'sensory outdoor table music',re:/smell|herbs?|\bmint\b|lavender, measuring|lavender \+/,n:'Smelling bowls',g:'2 to 4 children',p:'10 min',m:'10 to 15 min',
 need:['3 or 4 small bowls','Fresh edible herbs: basil, mint, parsley, rosemary, lavender','Scoops or measuring spoons (optional)'],
 prep:['Rub or tear a few leaves so the scent comes out.','Put one herb in each bowl.'],
 do:['Bring a bowl close and take a big sniff: “Mmmm.” Let your face show it.','Offer one bowl at a time. Some babies sniff, some grab, some taste.','Name each herb: “This is mint. It smells fresh.”','Crush a leaf between your fingers and smell your hands together.'],
 say:['Mmm, smell','Sniff, sniff','Mint!','Do you like it?'],es:[['smell','huele'],['flower','flor']],
 safe:['Edible herbs and non-toxic flowers only. Check allergies.','Skip essential oils with babies: use the real plant.'],
 baby:'Hold a sprig near their nose and watch their face. Let them hold a basil leaf.',tod:'Scoop herbs into cups to make “tea” for the bears.',tidy:'Compost the herbs or move them to the play kitchen.'},

{k:'nature',a:'sensory outdoor table',re:/nature|\blea(f|ves)\b|\bgrass\b|\bbark\b|pine (brush|cones?)|outdoor found|bugs? and flowers|flowers and boas|petals|\bsticks?\b/,n:'Nature bin',g:'2 to 4 children',p:'15 min',m:'15 to 20 min',
 need:['Leaves, grass, bark, flowers, pine cones or sticks from outside','The sensory table or a shallow bin','Bowls and spoons for “nature soup” (optional)','Water, for soup (optional)'],
 prep:['Collect the nature with the twins if you can. That is half the fun.','Shake off bugs and dirt and check that every plant is non-toxic.','Fill the bin. For nature soup, add an inch of water.'],
 do:['Hold up one thing at a time and explore it together: crunch, smell, rub.','Let them grab, drop, crunch and sort.','Compare: big leaf, little leaf, rough bark, smooth stick.','Stir it into nature soup and serve it to the teddy bears.','Name the colors and textures as they come.'],
 say:['Crunch!','Rough... smooth','A big leaf','Let’s make soup'],es:[['leaf','hoja'],['tree','árbol'],['flower','flor']],
 safe:['Check every plant is non-toxic. Skip mushrooms, berries and seeds.','Take out anything small enough to choke on, including pine needles and pebbles.'],
 baby:'Hand a big leaf to a baby during tummy time to crumple.',tod:'Sort nature into bowls: leaves here, sticks there.',tidy:'Return the nature outside or to the compost. Wipe out the bin.'},

{k:'touch',a:'sensory outdoor table art',re:/textur|to touch|to feel|feel (different|the|leaves|textures)|touch (textur|the)|bumpy|crinkle|metal (bowls?|disk)|types of fabric|five senses|5 senses/,n:'Touch and feel',g:'1 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['A few things with very different feels: bumpy bark, crinkly paper, a smooth metal bowl, soft fabric, rough sandpaper','A basket or tray'],
 prep:['Pick three or four textures. Fewer is better for babies.','Tape paper textures to the floor or table if you want feet to explore too.'],
 do:['Touch one thing yourself and say how it feels in a warm, slow voice.','Offer it to their hands, then cheeks or feet if they like it.','Name each texture: bumpy, smooth, soft, scratchy, cold.','Watch their face and follow their interest. Linger where they linger.'],
 say:['Bumpy','Smooth','So soft','Cold metal'],es:[['soft','suave'],['rough','áspero']],
 safe:['Check bark, sticks and metal for sharp edges.','Some babies are sensitive to textures: go slow and let them pull away.'],
 baby:'Lay textures on the floor during tummy time, or brush them gently on feet.',tod:'Close your eyes and guess: soft or bumpy?',tidy:'Shake out and wipe the textures. Keep a texture basket for quiet times.'},

{k:'sticky',a:'sensory outdoor',re:/sticky side up|contact paper (on|sticky)/,n:'Sticky contact paper',g:'2 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Clear contact paper','Painter’s tape','Light things to stick: tissue squares, leaves, paper scraps'],
 prep:['Tape contact paper sticky side up on the table, the light table or low on a wall. Tape every edge well.','Set the light things in a basket beside it.'],
 do:['Press a hand on it and pull it off slowly: “Stuck!”','Let them pat it, press things on and peel them off. Hands are enough.','Toss on paper scraps or leaves and pull them off.','Notice the sounds: crinkle, rip, pop.'],
 say:['Sticky!','Stuck','Pull it off','Pat, pat'],es:[['sticky','pegajoso']],
 safe:['Tape every edge so it can’t wrap around hands or faces.','Keep loose pieces too big to choke on.'],
 baby:'Sit with a baby at a low table or tray with a small sticky square to pat. Hand them one tissue square at a time.',tod:'Press shredded paper or tissue on, then hold it up to the light or the window together.',tidy:'Peel and roll it up, or hang it on the wall if they made a collage.'},

{k:'wrap',a:'sensory art table outdoor',re:/bubble ?wrapp?/,n:'Bubble wrap road',g:'2 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Bubble wrap','Painter’s tape','Cars or trucks (optional)','Paint and brushes (for art days)'],
 prep:['Tape bubble wrap flat over the table, the floor or the easel.'],
 do:['Press a bubble until it pops: big surprise face!','Drive cars over the bumpy road and listen.','Let them pat and press it with their hands. If it is taped to the floor, stomping in shoes is fun too.','On art days, paint on it, then press paper on top for a bubbly print.'],
 say:['Pop!','Bumpy road','Stomp, stomp','Pop, pop, pop'],es:[['bumpy','con bultos']],
 safe:['Watch for chewing: bubble wrap tears into small pieces of plastic.','Take it away once it starts to rip.'],
 baby:'Tape a square to the floor for tummy time patting.',tod:'Paint on it and press paper on top to make a print.',tidy:'Recycle it once it is popped flat.'},

{k:'drops',a:'sensory table art',re:/(eye ?)?droppers?|food colou?ring/,n:'Color drops',g:'2 to 3 children',p:'10 min',m:'15 to 20 min',
 need:['Jumbo droppers or pipettes','Cups of water with food coloring or liquid watercolor (2 or 3 colors)','Something to drip onto: an ice cube tray, coffee filters or cotton balls','Towels'],
 prep:['Mix each color in its own cup.','Set the tray or filters on a towel.'],
 do:['Show slowly: squeeze, dip, let go, then squeeze over the tray. “Drip, drip!”','Hand them a dropper. Babies may just squeeze and suck up water, and that is the skill.','Watch the colors spread on filters or cotton balls.','Drop two colors in one spot and see a new color.'],
 say:['Squeeze','Drip, drip','Blue and yellow make green','Look, it spread!'],es:[['blue','azul'],['yellow','amarillo'],['green','verde']],
 safe:['Food coloring stains hands and clothes for a day. Smocks help.','Keep the water shallow and stay close.'],
 baby:'Hold the dropper with them and squeeze together over a cotton ball.',tod:'Fill each cup of an ice tray with a different color, or paint coffee filters to hang in the window.',tidy:'Dry the filters for art. Rinse droppers by squeezing clean water through.'},

{k:'tongs',a:'',re:/\btongs?\b|tweezers?|pom ?-?poms? (and|sorted)|scoop the balls/,n:'Tongs and tweezers',g:'1 to 3 children',p:'5 min',m:'10 to 15 min',
 need:['Child-size tongs or jumbo tweezers','Big pom poms, paper balls or toys to pick up','Two containers: one full, one empty (an ice tray, bowl or bucket)'],
 prep:['Put the items in one container and set the empty one beside it.'],
 do:['Show slowly: open, close, lift, drop. Say each word.','Hand over the tongs and let them try their way. Hands count too!','Cheer every drop into the bowl: “In!”','When everything has moved, dump it out and start again.'],
 say:['Open, close','Got it!','In the bowl','One more'],es:[['in','adentro'],['one more','uno más']],
 safe:['Pom poms and balls must be bigger than a toilet paper tube opening.','Watch for poking with tweezers.'],
 baby:'Skip the tongs. Let babies pick up big pom poms with their fingers and drop them in a bowl.',tod:'Sort by color into an ice tray or muffin tin.',tidy:'Count the pieces back into the basket together.'},

{k:'magnet',a:'',re:/magnets?\b(?! tiles)|magnetic pieces|metal balls|pie pan and magnets/,n:'Magnet play',g:'1 to 3 children',p:'5 min',m:'10 to 15 min',
 need:['Large magnets sealed inside toys, or wand magnets','A metal tray, pie pan or cookie sheet','Things that stick and things that don’t'],
 prep:['Check that every magnet is sealed inside its toy and too big to swallow. Count them.','Put a few things on the metal tray.'],
 do:['Stick a magnet to the pan and pull it off: “Click! Stuck!”','Let them pull pieces off and stick them back on.','Try something that won’t stick: “No click. It fell!”','Slide a magnet under the pan to make things move on top.'],
 say:['Click!','Stuck','Pull it off','It fell!'],es:[['stuck','pegado'],['pull','jala']],
 safe:['Loose small magnets are an emergency if swallowed: two can pull together inside the body. Use only large, sealed magnets and count them in and out.'],
 baby:'Hold a cookie sheet upright on your lap and let babies pull big magnet pieces off.',tod:'Build a body or an animal from magnet pieces, or go fishing with a wand magnet.',tidy:'Count every magnet back into the basket.'},

{k:'bath',a:'sensory outdoor',re:/(bab(y|ies)|dolls?)[^.]*(soap|bubble|bath|wash)|(soap|bubbles?|wash ?cl\w*)[^.]*(bab(y|ies)|dolls?)|water[^.]*(bab(y|ies)|dolls?)|(bab(y|ies)|dolls?)[^.]*water|bubble bath/,n:'Baby doll bath',g:'2 to 4 children',p:'10 min',m:'15 to 30 min',
 need:['Washable plastic baby dolls (no cloth bodies)','Warm water, 2 to 3 inches deep, in the table or small tubs','A little tear-free baby soap','Washcloths, cups and towels'],
 prep:['Fill the table, or one tub per child, with a few inches of warm water.','Add a squirt of baby soap and swish up some bubbles.','Lay towels nearby for drying babies.'],
 do:['Model it gently: “Baby needs a bath. Let’s wash her hair.”','Pour water with a cup: “Don’t get soap in baby’s eyes!”','Name body parts as they wash: tummy, feet, hands, hair.','Wrap the baby in a towel and rock her when she is clean.','Sing while you wash: “This is the way we wash the baby.”'],
 say:['Wash, wash','Gentle hands','Baby’s feet','All clean!'],es:[['baby','bebé'],['water','agua'],['soap','jabón']],
 safe:['Babies and toddlers can drown in an inch or two of water. Stay within arm’s reach the whole time.','Fill it right before play and empty it after every session. Sanitize with bleach solution mixed fresh each day, at the strength your bleach label gives.','A child with open cuts or sores can wash a doll in their own tub.'],
 baby:'Give each baby a small tray of warm water and one little doll to pat and splash.',tod:'Add washcloths, then dry, diaper and dress the baby after the bath.',tidy:'Drain the water right away. Stand dolls upside down to drain and dry overnight.'},

{k:'carwash',a:'sensory outdoor',re:/(trucks?|cars?)[^.]*(soap|wash|sponge)/,n:'Car wash',g:'2 to 4 children',p:'10 min',m:'15 to 30 min',
 need:['Plastic cars and trucks','Warm soapy water, a few inches deep','Sponges, washcloths and scrub brushes','Towels for drying'],
 prep:['Fill the table with warm water and a little tear-free soap.','Set out sponges and a towel “drying station.”'],
 do:['Drive a dirty car in: “Beep beep! My truck is so dirty!”','Scrub, rinse and dry. Name each step.','Let them run the car wash their own way.','Drive the clean cars out: “Vroom! All clean!”'],
 say:['Scrub, scrub','Squeeze the sponge','All clean!','Beep beep'],es:[['car','coche'],['wash','lava'],['water','agua']],
 safe:['Stay within arm’s reach whenever there is water.','Fill it right before play and empty it after every session, then sanitize the table.'],
 baby:'Hand a baby a wet sponge and a car in a small tray of water.',tod:'Make the cars muddy first with brown paint or oobleck, then wash it off.',tidy:'Drain the water, dry the cars on a towel and squeeze out the sponges.'},

{k:'water',a:'sensory outdoor table art pretend',re:/water|bubbles? to pat|water ?wheel/,n:'Water table',g:'2 to 4 children',p:'5 min',m:'15 to 30 min',
 need:['A water table or wide tubs','Warm water, 2 to 3 inches deep','Towels, a mop and smocks'],
 prep:['Lay towels or a mat under the table.','Fill with 2 to 3 inches of warm (not hot) water.','Add the toys before the twins come over.'],
 do:['Touch the water first and show your delight: “Ooh, warm!”','Let them splash, pat and pour. Stay at their level.','Name what they do: pour, splash, drip, float, sink.','Follow their lead, and add one new idea when they slow down.','Give a two-minute warning before it is time to dry hands.'],
 say:['Splash!','Pour','Wet','Float... sink!'],es:[['water','agua'],['wet','mojado']],
 safe:['Babies and toddlers can drown in an inch or two of water. Stay within arm’s reach the whole time.','Fill it right before play and empty it after every session. Sanitize with bleach solution mixed fresh each day, at the strength your bleach label gives.','Wipe the floor often so no one slips.'],
 baby:'Give each sitting baby a small tray with a little warm water to pat and splash.',tod:'Add things that float and sink, and guess before dropping each one in.',tidy:'Drain the water right away, dry the toys on a towel and sanitize the table.'},

{k:'sand',a:'sensory table',re:/\bsand(?! ?paper)\b/,n:'Sand table',g:'2 to 4 children',p:'5 min',m:'15 to 30 min',
 need:['Clean play sand, 2 to 3 inches deep','The sand table or a big bin','A bucket or bin under the table for pourers'],
 prep:['Rake the sand smooth and check for anything sharp.','Mist it lightly with water if you want it to hold shapes.','Bury or set out the toys.'],
 do:['Run your hands through the sand and let it pour through your fingers.','Let them dig, pat, scoop and pour. Join in, then step back.','Name what they do: dig, pour, pat, bury, find.','Bury a toy while they watch and dig it out together: “There it is!”','Give a two-minute warning and help brush off hands.'],
 say:['Dig, dig','Pour it','Bumpy... smooth','Where did it go?'],es:[['sand','arena'],['dig','cava']],
 safe:['Keep the sand below the rim, and brush hands before they rub eyes.','Babies will taste sand: stay close and redirect gently.','Use washed play sand, not building sand.'],
 baby:'Offer a small tray of sand and one cup to a sitting baby.',tod:'Wet one side and compare: wet sand sticks, dry sand pours.',tidy:'Sweep spills right away. Cover the table so it stays clean, and sift out lost toys.'},

{k:'garden',a:'sensory outdoor',re:/garden|\bdig\b|\bdirt\b|soil|worms?|plant seeds|shovels? (for|to)/,n:'Dig and garden',g:'2 to 4 children',p:'10 min',m:'15 to 30 min',
 need:['Plain garden soil or a garden bed','Small shovels, pots and cups','Big seeds to hold (beans, peas, sunflower) or small plants','A watering can'],
 prep:['Fill a bin or choose a patch of garden for digging.','Wet the soil a little so it is less dusty.'],
 do:['Dig in with your hands first: “It is cool and soft!”','Scoop soil into a pot and pat it down.','Push a seed in with one finger, cover it and water it.','Look for worms and bugs. Hold one gently and watch it wiggle.','Check on the plants every day and notice what changes.'],
 say:['Dig, dig','Pat it down','Water the seed','A worm! Wiggle wiggle'],es:[['dirt','tierra'],['seed','semilla'],['worm','gusano']],
 safe:['Wash hands after. Skip potting mix with added fertilizer.','Seeds are a choking risk for babies: grown-ups hold the seeds.','Be gentle with worms and put them back.'],
 baby:'Let babies pat damp soil in a tray, or feel the grass while you garden nearby.',tod:'Give each twin a pot with their name and photo to water every day.',tidy:'Rinse the tools, wash hands and set the pots in the sun.'},

{k:'brushfind',a:'sensory table art',re:/(paint ?)?brush(es)?[^.]*find|dusting/,n:'Brush to find hidden pictures',g:'2 to 3 children',p:'10 min',m:'10 to 15 min',
 need:['Photos of children or animals, taped down and covered with contact paper','A thin layer of sand or cornstarch','Wide, soft paintbrushes'],
 prep:['Tape the photos to the bottom of the table or trays and cover them with contact paper.','Sprinkle a thin layer of sand or cornstarch on top.'],
 do:['Brush slowly and wonder out loud: “I see an ear... who is it?”','Hand them a brush. Sweep, sweep, sweep.','Cheer when a face appears: say the name and wave.','Cover it back up and find it again.'],
 say:['Sweep, sweep','Who is it?','There you are!','Hello!'],es:[['brush','cepillo'],['find','encuentra']],
 safe:['Keep the layer thin so dust stays low. Brush hands before eyes.'],
 baby:'Use a dry washcloth instead of a brush and wipe together.',tod:'Use animal photos and make each animal’s sound when it appears.',tidy:'Brush the sand or cornstarch into a bin to use again.'},

{k:'foam',a:'sensory table',re:/foam\b(?! blocks)|shaving cream|aquafaba/,n:'Cloud foam',g:'2 to 4 children',p:'10 min',m:'15 to 20 min',
 need:['Tear-free baby wash and water (about 1/4 cup wash to 1/2 cup water per batch)','Or, taste-safe for mouthers: the liquid drained from 2 cans of chickpeas (aquafaba) and 1/4 teaspoon cream of tartar','Food coloring or liquid watercolor, or a drop of orange or vanilla extract (optional)','A mixer','A towel or rug under the table'],
 prep:['Whip the baby wash and water on high for 2 to 3 minutes, until stiff peaks form. Make a few batches.','For taste-safe foam, pour the chickpea liquid into a big bowl, add the cream of tartar, and whip on high about 4 minutes, until soft peaks form. Add color and whip a few seconds more.','Pile it into the table.'],
 do:['Scoop up a handful, clap it, and watch the foam fly.','Let them squish, smear and dig. Hide a toy and find it.','Swirl in a drop of color and watch it spread.','Notice how the foam slowly turns back into water.'],
 say:['So soft!','Squish','Where is it hiding?','It’s melting'],es:[['foam','espuma'],['soft','suave']],
 safe:['Skip aerosol shaving cream with babies and toddlers: it stings eyes and should not be eaten. Use tear-free foam or aquafaba.','Foam makes floors slippery: keep a towel underneath.'],
 baby:'Use the aquafaba foam with babies who mouth. Offer a small tray on a high chair.',tod:'Hide waterproof light-up toys under the foam and dig to find the glow.',tidy:'Rinse foam down the drain with plenty of water. Wipe the table.'},

{k:'feather',a:'sensory table art',re:/feathers?/,n:'Feather play',g:'2 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Lots of craft feathers','Bowls, tongs or loop scissors (see the activity)'],
 prep:['Fill a dry bin with feathers, sorted by color if you like.'],
 do:['Blow a feather off your hand and watch it float down.','Let them grab, toss and stroke the feathers on their cheeks and arms.','Blow on them together: big breath, little breath.','Sort them by color into bowls.'],
 say:['Float!','So soft','Blow!','Purple feather'],es:[['feather','pluma'],['soft','suave']],
 safe:['Feathers go in mouths: stay close with babies and remove loose fluff.'],
 baby:'Brush a feather gently on their hand or cheek and watch their face.',tod:'Snip feathers with loop scissors, or pick them up with tweezers.',tidy:'Feathers fly: close the bin with a lid at the end.'},

/* ---------- art ---------- */
{k:'collage',a:'art table',re:/collage|contact paper|sticky side|cut ?outs?|^add\b|add (to the|another|more|blue|green|purple|yellow|red|brown|white|circles|squares|triangles|hearts|stars|felt|fabric|children|colou?r child|flowers)|felt (squares|pieces)/,n:'Sticky collage',g:'2 to 4 children',p:'15 min',m:'15 to 20 min',
 need:['Clear contact paper','Painter’s tape','Collage pieces: tissue squares, paper shapes, photos, fabric or nature','A low basket or tray for the pieces'],
 prep:['Tape contact paper to the easel or table, sticky side out. Tape every edge.','Cut pieces big enough to grab and too big to swallow.','Put the pieces in a low basket within reach.'],
 do:['Press one piece on and pat it: “Stick!” Peel it off again: “Rrrip!”','Let them stick, pull and re-stick. There is no wrong way.','Name what they choose: colors, shapes, faces.','Leave it up all week and add something new each day.','Show the collage to the rest of the family at dinner.'],
 say:['Stick it on','Pull it off','You chose yellow','Pat, pat'],es:[['sticky','pegajoso'],['paper','papel']],
 safe:['Pieces should be bigger than a toilet paper tube opening.','Laminate or cover photos so they stand up to mouths and fingers.'],
 baby:'Sit babies on the floor in front of the easel and hand them one piece at a time. Pulling off counts!',tod:'Ask them to find something: “Can you find the blue circle?”',tidy:'Cover the finished collage with a second sheet of contact paper and hang it up.'},

{k:'waterpaint',a:'art outdoor table',re:/water (painting|to paint|to use as paint|and (short |large )?(paint ?)?brush|with paint ?brush|in paint cups)|paint(ing)? with water|water painting|(tissue|news ?)paper and water|and water and (short )?paint|wet paint ?brush|little water in (them|paint cups)|paint the side of the building|paper and water/,n:'Painting with water',g:'2 to 4 children',p:'5 min',m:'10 to 20 min',
 need:['Cups with a little water','Chunky paintbrushes','Something water changes: black paper, newspaper, tissue paper, foil, or a wall or fence outside'],
 prep:['Tape the paper to the easel or table.','Pour about an inch of water into each cup so spills stay small.'],
 do:['Paint a line with water and watch it appear: “Look! A dark line!”','Watch it fade as it dries: “Where did it go?”','Let them paint big strokes with their whole arm.','On tissue paper, watch the colors bleed and mix.','Paint the same spot again. Water paint never runs out!'],
 say:['Swish, swish','It disappeared!','Wet... dry','Big lines'],es:[['water','agua'],['paint','pinta'],['brush','pincel']],
 safe:['Only a little water in each cup. Wipe drips so no one slips.'],
 baby:'Wet a washcloth and let babies smear water on black paper on the floor.',tod:'Paint the fence, sidewalk or building outside with a bucket and big brushes.',tidy:'Let the paper dry. It is ready for crayons or paint tomorrow.'},

{k:'watercolor',a:'art table outdoor',re:/coffee filters?|water ?colou?rs?|snow ?flakes taped/,n:'Watercolor magic',g:'2 to 4 children',p:'10 min',m:'15 to 20 min',
 need:['Coffee filters or thick paper','Liquid watercolor or watercolor paints','Small cups and brushes or droppers','A tray or towel underneath'],
 prep:['Tape the filters flat to the easel, or lay them on a tray.','Pour a little color into each cup.'],
 do:['Touch a wet brush to the filter and watch the color spread: “It is growing!”','Let them dab, brush or drip.','Name the colors as they mix on the filter.','Hang them in a window to dry so the light shines through.'],
 say:['It spread!','Dab, dab','Pink and blue','Look at the window'],es:[['color','color'],['blue','azul']],
 safe:['Watercolor stains clothes and hands. Smocks help.'],
 baby:'Hold the brush with them, or use a dropper on a filter lying flat.',tod:'Fold a filter before painting, open it after, and find the pattern.',tidy:'Dry the filters flat, then hang them or save them for collage.'},

{k:'finger',a:'art table',re:/finger ?paints?|mirror (sheets|paper)|jar rings/,n:'Finger painting',g:'2 to 3 children',p:'10 min',m:'10 to 20 min',
 need:['Non-toxic, washable finger paint (look for the AP seal)','Paper, cardboard, foil or a mirror sheet, taped down','Smocks','Wet cloths and a tub of warm water'],
 prep:['Tape the surface down on all sides.','Put a small blob of paint on it. Less is more with babies.'],
 do:['Touch the paint with one finger and show your delight.','Let them poke, smear and pat. Some children need time to just watch.','Name what their hands do: swirl, pat, slide.','Add a second color later and watch it mix.','Wash hands together in warm water. More sensory fun!'],
 say:['Squish','Swirl it around','Your hands are blue!','Slide'],es:[['hands','manos'],['fingers','dedos'],['paint','pintura']],
 safe:['Use non-toxic paint made for children. Babies will taste it.','Never force touching. Offer a brush or a sealed bag of paint if they are unsure.'],
 baby:'Seal a little paint in a zip bag taped to the tray so they can squish with no mess.',tod:'Paint on a mirror and draw on your own reflection.',tidy:'Dry flat. Wipe mirrors and foil with a wet cloth.'},

{k:'kwik',a:'art table',re:/kwik ?stix|paint sticks?/,n:'Paint sticks',g:'2 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Solid paint sticks (like Kwik Stix)','Paper, cardboard, sandpaper or blocks to color on','Painter’s tape'],
 prep:['Tape the paper down. Take the caps off and keep them in your pocket.'],
 do:['Draw a big line and say the color.','Hand over a stick and let them make marks their way.','Try different surfaces: smooth paper, bumpy sandpaper, black paper.','Notice how fast it dries.'],
 say:['Zoom!','A long line','Round and round','Red'],es:[['red','rojo'],['line','línea']],
 safe:['The caps are small enough to choke on: keep them with you.'],
 baby:'Hold the stick together with them and make big marks.',tod:'Color on wooden blocks or cardboard boxes.',tidy:'Cap every stick tightly so it doesn’t dry out.'},

{k:'chalk',a:'art table',re:/chalk/,n:'Chalk on black paper',g:'2 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Chunky chalk or egg chalk','Black paper or cardboard, taped down','A wet cloth for hands'],
 prep:['Tape black paper to the easel or table.','Dip some chalk in water first for bright, less dusty lines.'],
 do:['Draw a big line and gasp at how bright it is.','Hand over the chalk. Let them scribble, tap and smudge.','Rub a line with your finger and watch it blur.','Name the marks and colors: dots, lines, circles.'],
 say:['So bright!','Dots','Smudge it','White on black'],es:[['chalk','tiza'],['black','negro'],['white','blanco']],
 safe:['Use chunky chalk and pick up crumbs before babies find them.','Wet chalk keeps dust out of eyes.'],
 baby:'White chalk on black paper is easy for young eyes to see. Let babies hold egg chalk and tap.',tod:'Draw a road and drive cars on it.',tidy:'Shake the paper outside. Wipe hands and the easel with a damp cloth.'},

{k:'crayon',a:'art table sensory',re:/crayons?|markers?|pencils?|clipboards?/,n:'Big paper drawing',g:'2 to 5 children',p:'5 min',m:'10 to 20 min',
 need:['A big sheet of paper, or paper covering the table','Chunky or egg crayons','Painter’s tape'],
 prep:['Tape the paper down on all sides so it doesn’t slide.','Put out a few crayons in a bowl. Two or three colors are plenty.'],
 do:['Make a big mark yourself and say what you did: “Zig zag!”','Hand over a crayon. Any scribble is right: dots, lines, tapping.','Describe their marks, not what they “are”: “Long lines! Round and round!”','Draw next to them and copy their marks.','Leave the paper up for another day and add a new color.'],
 say:['Round and round','Up and down','Tap, tap, tap','You chose blue'],es:[['crayon','crayón'],['paper','papel']],
 safe:['Use chunky crayons and remove broken bits that could be swallowed.'],
 baby:'Tape paper to the floor so they can sit or lie on it. Holding and tapping the crayon is the skill.',tod:'Tape three crayons together for rainbow lines, or play music and draw to the beat.',tidy:'Toss broken nubs and date the drawing for your documentation.'},

{k:'tape',a:'art table',re:/painters? tape|strips of (painters )?tape|tape (off|strips|in strips)|stickers?|tape and child/,n:'Tape and stickers',g:'2 to 4 children',p:'10 min',m:'10 to 15 min',
 need:['Painter’s tape or masking tape, cut into strips','Large stickers (optional)','Paper on the easel or table'],
 prep:['Cut strips and stick one end of each to the edge of the easel or table so they are easy to grab.','Tape up a sheet of paper as the canvas.'],
 do:['Peel a strip slowly and stick it on the paper: “Stick!”','Let them peel and stick. Pulling off is just as good.','Name where the tape goes: up, down, across.','Paint over the tape, then peel it off the next day to find white lines.'],
 say:['Peel it','Stick it','Pull!','Across'],es:[['tape','cinta'],['sticky','pegajoso']],
 safe:['Tape and stickers end up in mouths: use big pieces and stay close.'],
 baby:'Stick a strip lightly on the table and let them work to pull it off.',tod:'Make a road with tape and drive cars on it.',tidy:'Peel leftover tape off surfaces at the end of the day so it doesn’t leave a mark.'},

{k:'stencil',a:'art table',re:/stencils?/,n:'Stencils',g:'2 to 3 children',p:'5 min',m:'10 to 15 min',
 need:['Large, simple stencils (circle, star, animal)','Crayons, or paint and sponges','Paper and tape'],
 prep:['Tape the stencil on top of the paper so it doesn’t slide.'],
 do:['Color or dab paint inside the stencil.','Lift it together: “Ta-da! A star!”','Let them color anywhere. Staying inside is not the goal.','Name the shape.'],
 say:['Ta-da!','A star','Dab, dab','Lift it up'],es:[['star','estrella'],['circle','círculo']],
 safe:['Check stencils for sharp plastic edges.'],
 baby:'Better for toddlers. Babies can tap paint with a sponge on taped paper.',tod:'Move the stencil and make a pattern of shapes.',tidy:'Wash the stencils and dry them flat.'},

{k:'glue',a:'art table',re:/glue|paste/,n:'Glue collage',g:'2 to 3 children',p:'10 min',m:'10 to 15 min',
 need:['Glue sticks, or glue in a cup with a brush','Or flour paste: 1/2 cup flour plus water until it is like thick yogurt','Paper scraps, photos or leaves','Heavy paper or cardboard as the base'],
 prep:['If using paste, stir water into the flour a little at a time.','Put the collage pieces in a basket.'],
 do:['Brush glue on and press a piece down: “Pat, pat, stuck!”','Let them brush glue anywhere. Smearing is the fun part.','Name what they add: “A leaf! A picture of Mama!”','Dry it flat and hang it up.'],
 say:['Brush, brush','Pat it down','Sticky','Stuck!'],es:[['glue','pegamento'],['sticky','pegajoso']],
 safe:['Use washable school glue or flour paste. Check for wheat allergies with paste.'],
 baby:'Use sticky contact paper instead of glue for babies.',tod:'Make a face collage with each twin’s photos from the start and end of the year.',tidy:'Cap the glue sticks. Flour paste keeps one day in the fridge.'},

{k:'carpaint',a:'sensory art table',re:/car (paint|colou?r)|paint[^.]*\bcars\b|\bcars\b[^.]*paint|crayons? taped (on)?to cars?|taped to car/,n:'Car painting',g:'2 to 3 children',p:'10 min',m:'15 to 20 min',
 need:['Paper lining the table or a tray','A few spoonfuls of washable paint','Plastic cars and trucks with good wheels','A tub of soapy water for a car wash after'],
 prep:['Tape paper inside the table or tray on all sides.','Pour small puddles of paint near the edges.'],
 do:['Drive a car through the paint and across the paper: “Look at the tracks!”','Hand over the cars. Let them drive, push and crash.','Compare tracks: big truck, little car.','Finish with a car wash in soapy water.'],
 say:['Vroom!','Look at the tracks','Beep beep','Car wash time!'],es:[['car','coche'],['paint','pintura']],
 safe:['Use washable, non-toxic paint. Cars go in mouths, so wash them after.'],
 baby:'Seal paint in a zip bag and let babies push a car over it.',tod:'Tape a crayon to a car and let the car draw as it drives.',tidy:'Wash the cars in soapy water and dry them on a towel.'},

{k:'paint',a:'art table outdoor',re:/paint/,n:'Easel painting',g:'2 to 3 children',p:'10 min',m:'10 to 20 min',
 need:['Non-toxic, washable tempera (look for the AP seal)','Chunky brushes with jumbo handles','Paper taped to the easel, or the surface in the activity','Smocks and wet cloths'],
 prep:['Tape the paper on all four sides.','Pour about half an inch of paint into each cup.','Put on smocks and roll up sleeves.'],
 do:['Dip, wipe and make one big stroke. Say the color.','Hand over a brush and let them explore: dab, swish, tap.','Describe their painting: “You made a long, blue line!”','Partway through, add a second color or a little white and notice the change.','Let them decide when it is done.'],
 say:['Dip and swish','Up and down','Blue!','You made a big line'],es:[['paint','pintura'],['brush','pincel']],
 safe:['Use non-toxic paint made for children. Babies will taste it.','Wipe drips on the floor right away.'],
 baby:'Use a low easel or tape paper to the floor. Hold the brush together, or let them pat with their hands.',tod:'Offer two shades of one color and compare: light blue and dark blue.',tidy:'Dry paintings flat. Rinse brushes in warm water and stand them bristles up.'},

{k:'dough',a:'',re:/play-? ?do(ugh|h)|\bdough\b|\bclay\b/,n:'Homemade playdough',g:'2 to 4 children',p:'15 min',m:'15 to 30 min',
 need:['2 cups flour','1 cup salt','2 tablespoons cream of tartar','2 tablespoons cooking oil','1 cup water','1 tablespoon food coloring','Tools from the activity: tongs, animals, cars, buttons or cutters'],
 prep:['Mix everything in a saucepan.','Cook over low to medium heat, stirring the whole time, until it forms a ball.','Turn it out onto a board, let it cool enough to touch, and knead 2 to 3 minutes until smooth.','Only a grown-up checks that it is cool enough before children touch it.'],
 do:['Squeeze and roll a ball, then smash it flat: “Squish!”','Give each twin a ball of their own.','Poke, pinch, roll, and press toys in to make prints.','Sing while you roll: “Roll, roll, roll the dough.”','Let them lead. Breaking it into tiny bits is real work for small hands.'],
 say:['Squish','Roll, roll','Poke it','A big ball, a little ball'],es:[['ball','bola'],['big','grande'],['little','pequeño']],
 safe:['Homemade dough is very salty: a taste is fine, eating it is not. Stay close with mouthers.','Check for wheat allergies. Gluten-free flour works.','Tools and pressed-in items must be too big to swallow.'],
 baby:'Give older babies a small ball and watch closely. Patting and squeezing is plenty.',tod:'Add a scent like orange peel or cinnamon, or make a rainbow of colors.',tidy:'Store it in a rigid airtight container, not a zip bag. It keeps a few weeks. Toss it if it gets moldy or sticky.'},

/* ---------- table toys and blocks ---------- */
{k:'puzzle',a:'table blocks',re:/puzzles?/,n:'Puzzles',g:'1 to 3 children',p:'5 min',m:'10 to 15 min',
 need:['2 or 3 puzzles at the right level: 1 to 3 pieces with big knobs for babies, up to 5 jumbo pieces for toddlers','A tray for each puzzle so pieces stay together'],
 prep:['Put each puzzle in its own tray.','Take one piece out of each and lay it beside the hole, so it is ready to try.'],
 do:['Lift a piece out slowly and look under it: “What’s under here? The cow!”','Hand them the piece and let them try. Turning and pushing is the work.','Help a little: guide their hand or turn the piece, then let them push it in.','Cheer the click: “It fits!”','Dump them out and do it again. Repeats build confidence.'],
 say:['It fits!','Turn it','Push','Where does it go?'],es:[['in','adentro'],['out','afuera']],
 safe:['Check for loose knobs: they are a choking risk. Retire broken puzzles.'],
 baby:'Offer a single piece with a big knob. Pulling pieces out comes before putting them in, and both count.',tod:'Tape family photos under the pieces so they find someone they love each time.',tidy:'Count the pieces back into each tray so none go missing.'},

{k:'drop',a:'table blocks pretend',re:/drop(ping)? (blocks |items? |it )?in|button drop|ball drop|slit|coffee cans?|drop in (toys|boxes|slots)|shape[- ]?sorters?|in a small opening|socks in a box|scarf in a tissue box/,n:'Drop it in',g:'1 to 3 children',p:'10 min',m:'10 to 15 min',
 need:['Containers with a hole: a coffee can or shoe box with a slit, a shape sorter, or a tissue box','Things that just fit through: jumbo buttons, canning jar lids, blocks, balls or socks'],
 prep:['Cut a slit or hole in the lid just big enough for the objects. Tape over sharp edges.','Put the objects in a basket next to the container.'],
 do:['Drop one in slowly and listen: “Plink! Where did it go?”','Open the lid and find it: “There it is!”','Hand them a piece and let them try. Turning it to fit is the skill.','Name in and out each time.','When all are in, open it up and start again.'],
 say:['In!','Plink','Where did it go?','There it is!'],es:[['in','adentro'],['out','afuera'],['gone','se fue']],
 safe:['Every object must be bigger than a toilet paper tube opening.','Tape over cut edges on cans and boxes.'],
 baby:'Use a big hole and big balls. Finding the ball again is the magic: it is still there even when hidden.',tod:'Use a thin slit and flat objects, or a shape sorter with two or three shapes.',tidy:'Shake everything out and count it back into the basket.'},

{k:'fit',a:'table blocks',re:/muffin (pans?|tins?)|just (right|fit|able|big enough)|nesting (cups|eggs)/,n:'Just-right fit',g:'1 to 3 children',p:'10 min',m:'10 to 15 min',
 need:['A muffin pan, ice tray or nesting cups','Objects that just fit each cup: balls, small blocks, jar rings, pom poms'],
 prep:['Test the objects: each should fit one cup snugly.','Put the objects in a bowl next to the pan.'],
 do:['Drop one in a cup and pat it: “It fits!”','Let them fill the cups any way they like.','Try one that is too big: “Hmm, too big!”','Dump it all out and start again.'],
 say:['It fits','Too big!','One in each','All full!'],es:[['big','grande'],['little','pequeño']],
 safe:['Objects must be bigger than a toilet paper tube opening.'],
 baby:'Use a pan with just a few big balls. Taking them out is the first step.',tod:'Sort by color into the cups, or count as you fill: one, two, three.',tidy:'Count the pieces back into the bowl.'},

{k:'treasure',a:'table blocks sensory pretend',re:/treasure|basket (of|with) (different |fun )?(text|loose|sensory|items)|sensory items in a basket|textured items in a basket|loose parts|one colou?r item|red (objects|items)|items to pull out|things in (a )?basket to pull out/,n:'Treasure basket',g:'1 to 2 children',p:'10 min',m:'10 to 20 min',
 need:['A low, sturdy basket','6 to 10 everyday objects with different feels: a wooden spoon, metal cup, soft brush, fabric square, jar lid, big shell, ribbon (short)'],
 prep:['Check every object: clean, smooth, too big to swallow, nothing sharp or breakable.','Fill the basket and set it on the floor with space around it.'],
 do:['Sit nearby and stay quiet at first. Let the child choose.','Watch what they pick up. Name it once, softly: “Metal. Cold.”','Wait. Babies need time to mouth, bang, drop and compare.','Offer a matching object if they want to bang two together.','Follow their lead. This is their discovery time.'],
 say:['You found the spoon','Cold metal','Bang, bang','Soft'],es:[['soft','suave'],['hard','duro']],
 safe:['Use the toilet paper tube test for every object.','Strings and ribbons under 12 inches.','Wash mouthed objects after play.'],
 baby:'Perfect for sitting babies. Put the basket close and let them explore with mouth and hands.',tod:'Make a one-color basket, or add containers with lids to open and close.',tidy:'Wash the objects and rotate in a few new ones each week.'},

{k:'dump',a:'table blocks sensory outdoor pretend',re:/fill and dump|to dump|dump out|in and out|taking out|putting things back|take .* in and out|carry/,n:'Fill and dump',g:'1 to 4 children',p:'5 min',m:'10 to 20 min',
 need:['Containers with handles: baskets, buckets, bags or boxes','Lots of things to fill them with: blocks, balls, rings, leaves or wood circles'],
 prep:['Put the containers out, some full and some empty.','Spread out a few extra pieces to invite picking up.'],
 do:['Dump a bucket and say it big: “Dump!”','Pick pieces up one at a time: “In... in... in.”','Let them dump, fill and carry. Carrying around is the work too.','Name in and out, full and empty.','Repeat as long as they like. Dumping comes before filling, and both are learning.'],
 say:['Dump!','In, in, in','Full','Empty'],es:[['in','adentro'],['out','afuera'],['full','lleno']],
 safe:['Pieces bigger than a toilet paper tube opening.','Keep handles short, and watch carrying on stairs or risers.'],
 baby:'Babies dump first. Give a basket with a few things and let them pull everything out.',tod:'Fill the basket and carry it across the room to “deliver” it to their twin or to you.',tidy:'Make clean-up the last fill: “Let’s fill the basket!”'},

{k:'mirror',a:'',re:/mirrors?/,n:'Mirror play',g:'1 to 3 children',p:'5 min',m:'10 to 15 min',
 need:['Unbreakable, child-safe mirrors','Scarves or fabric (optional)'],
 prep:['Set the mirrors at child height, on the floor for babies.'],
 do:['Sit beside the child and look in together: “Who is that? It’s you!”','Make faces: big smile, surprised face, sad face. Name each one.','Touch your nose in the mirror, then theirs.','Cover the mirror with a scarf and pull it away: “Peek-a-boo!”'],
 say:['Who is that?','It’s you!','Big smile','Where’s your nose?'],es:[['mirror','espejo'],['face','cara'],['eyes','ojos']],
 safe:['Use only unbreakable mirrors and check edges for cracks.'],
 baby:'Lay a mirror flat during tummy time, or prop it beside them.',tod:'Name feelings in the mirror: “Show me a happy face. A sad face.”',tidy:'Wipe mirrors with a soft cloth and stand them up.'},

{k:'peek',a:'',re:/peek|hide (and|&) (seek|find)|hide-and-|hidden|lift and find|flaps?|windows|under (the )?(scarves|scarf|boxes|a scarf|a small|blocks|paper)|scarves (over|hiding)|cover and find|hide familiar/,n:'Peek-a-boo',g:'1 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Scarves, a small blanket or file-folder flaps','Things to hide: toys, animals or laminated family photos'],
 prep:['Hide one thing under a scarf while they watch.','If you are making flaps, tape photos inside file folders and cut a little door.'],
 do:['Ask in a sing-song voice: “Where did it go?”','Pause and wait. Let them reach for the scarf.','Pull it off with delight: “Peek-a-boo! There it is!”','Hide it again, sometimes in a new spot.','Hide yourself too: babies love finding a grown-up face.'],
 say:['Where did it go?','Peek-a-boo!','There you are!','Gone... back!'],es:[['where is it?','¿dónde está?'],['here it is','aquí está'],['peek-a-boo','¿dónde está? ¡aquí está!']],
 safe:['Use light, see-through scarves near faces.','Laminate photos so they hold up to mouths.'],
 baby:'Hide a toy halfway first so they can see a bit of it. Full hiding comes later.',tod:'Hide three things under three scarves and ask: “Which one has the duck?”',tidy:'Fold the scarves into a basket for next time.'},

{k:'scarfpull',a:'',re:/scarves? (in|from) (a |the )?(tubes?|box|paper rolls?|tissue)|pull scarves|scarves inside|scarves to pull/,n:'Pull the scarves',g:'1 to 3 children',p:'10 min',m:'10 to 15 min',
 need:['A tissue box, paper towel tube or oatmeal can','Several thin scarves, tied end to end or loose'],
 prep:['Stuff the scarves into the box or tube, leaving one corner sticking out.'],
 do:['Tug the corner slowly: “What’s this?”','Let them pull and pull. Gasp as each one comes out.','Wave the scarf in the air and let it float down.','Stuff them back in together and start again.'],
 say:['Pull!','More!','Where’s the end?','It floats'],es:[['pull','jala'],['more','más']],
 safe:['Use thin scarves, and stay close so they don’t end up around necks.'],
 baby:'Hold the box steady while they pull.',tod:'Count each scarf as it comes out, and name the colors.',tidy:'Stuff the scarves back in the box for next time.'},

{k:'stack',a:'table blocks',re:/stack|go up by|knock|how high|tree blocks|box blocks|small blocks|soft (cube )?blocks|wooden blocks|hand size blocks|bristle blocks|legos?|plastic blocks|foam blocks|blocks? (to touch|and|with|go)|stack and blocks|color.shape blocks|window blocks|build it/,n:'Build it up, knock it down',g:'1 to 4 children',p:'5 min',m:'10 to 20 min',
 need:['Blocks at the right size: soft blocks for babies, hand-size wooden or plastic blocks for toddlers','A clear spot on the rug'],
 prep:['Put out a small pile of blocks: enough to stack, not so many it feels crowded.','Build a short tower of 2 or 3 to invite play.'],
 do:['Stack slowly and count: “One... two... three!”','Wait with a big face. Who will knock it down?','“Crash!” Celebrate the fall as much as the build.','Hand them a block and let them try. Two stacked is a big success.','Line blocks up sideways too: “A long road!”'],
 say:['Up, up, up','Crash!','One more','So tall!'],es:[['block','bloque'],['up','arriba'],['down','abajo']],
 safe:['Keep towers low around crawlers, and use soft blocks near babies.','Leave space so falling blocks don’t land on their twin.'],
 baby:'Babies knock down first. Build for them and let them crash it.',tod:'Ask “How high?” and count together, or make a road and drive cars on it.',tidy:'Sing a clean-up song and stack the blocks back on the shelf.'},

{k:'magna',a:'table blocks',re:/magna ?-?tiles?|magnet tiles/,n:'Magnet tiles',g:'1 to 3 children',p:'5 min',m:'10 to 20 min',
 need:['Magnet tiles','A metal tray, cookie sheet or pie pan (optional)'],
 prep:['Check every tile for cracks: the magnets inside must stay sealed.','Put a few tiles on a tray or the floor.'],
 do:['Click two tiles together: “Click! Stuck!”','Pull them apart and stick them again.','Build a flat path, a wall or a little box.','Stick tiles to a metal tray and slide them around.','On a light table or window, watch the colors glow.'],
 say:['Click!','Stuck','Pull it apart','A square'],es:[['square','cuadrado'],['triangle','triángulo']],
 safe:['Throw out cracked tiles right away: loose magnets are an emergency if swallowed.'],
 baby:'Stick a few tiles to a cookie sheet and let babies pull them off.',tod:'Build a house for the animals or people, or sort tiles by color.',tidy:'Stack tiles by shape so they click into the bin.'},

{k:'ramp',a:'table blocks outdoor',re:/ramps?|ball (tube|tunnel|shoot|run|drop)|bead run|pvc|things that roll|roll (different )?things|roll(ing)? cars|cardboard (tubes|rolls) to roll|down shoot|roll cars down|rolling and retrieving/,n:'Ramps and rolling',g:'2 to 4 children',p:'10 min',m:'10 to 20 min',
 need:['A ramp: a board, a cardboard tube, a pool noodle cut in half, or a ball run','Things that roll: balls, cars, spools, and something that doesn’t roll'],
 prep:['Prop the ramp on a block or the edge of a shelf.','Put the rolling things in a basket at the top.'],
 do:['Hold a ball at the top and wait: “Ready... set... go!”','Watch it roll and cheer when it lands.','Let them send things down. Babies may just push from the bottom, and that is fine.','Try something that won’t roll: “It’s stuck! Why?”','Make the ramp steeper or flatter and watch what changes.'],
 say:['Ready, set, go!','Fast!','Slow...','It rolled away'],es:[['ball','pelota'],['fast','rápido'],['slow','lento']],
 safe:['Use balls bigger than a toilet paper tube opening.','Keep ramps low and steady.'],
 baby:'Roll a ball down a short ramp toward a sitting baby.',tod:'Race two cars: which one wins?',tidy:'Gather everything that rolled away, then lay the ramp flat.'},

{k:'road',a:'table blocks outdoor',re:/roads?|pathways?|train ?tracks?|\btrains?\b|tape (down |)paths|\bcars?\b|trucks?|wooden cars|road tape/,n:'Roads for cars',g:'2 to 4 children',p:'10 min',m:'10 to 20 min',
 need:['Cars, trucks or trains','Painter’s tape or chalk to make a road, or blocks to line up','Tunnels: boxes or paper tubes (optional)'],
 prep:['Tape a road across the table or floor, with a curve or two.','Park a few cars at the start.'],
 do:['Drive a car along the road: “Vroom! Beep beep!”','Roll a car to a child and wait for them to roll it back.','Drive through tunnels: “Where did it go? There it is!”','Talk about fast and slow, stop and go.','Follow their play: crashes and parking count.'],
 say:['Vroom','Beep beep','Stop!','Go!'],es:[['car','coche'],['stop','alto'],['go','vamos']],
 safe:['Check cars for loose wheels and small parts.'],
 baby:'Roll a car back and forth between you and a sitting baby.',tod:'Tape family photos at stops on the road and drive to each person.',tidy:'Park all the cars in the garage (a basket or box) at the end.'},

{k:'pegs',a:'table blocks',re:/peg ?-?boards?|\bpegs?\b|bead(ing)?|beads|lacing|sewing cards|pipe cleaners|thick rope|rods|gears|velcro|stackers?|stacking rings|rings in a basket|star stacking/,n:'Pegs, beads and stackers',g:'1 to 3 children',p:'5 min',m:'10 to 15 min',
 need:['Chunky pegs and a peg board, stacking rings, large beads with thick laces, or pipe cleaners and a colander'],
 prep:['Put the set on a tray so pieces stay in one place.','Start one: a peg in its hole, a ring on its post, a bead on the string.'],
 do:['Show it once, slowly: “Push it in.”','Hand them a piece. Pulling off and taking out comes first.','Name what they do: in, out, on, off.','Cheer small wins: one ring on is a big deal.'],
 say:['On!','Off!','Push it in','One more'],es:[['on','puesto'],['one more','uno más']],
 safe:['Pegs and beads must pass the toilet paper tube test.','Fold or tape the sharp tips of pipe cleaners.','Laces under 12 inches.'],
 baby:'Let babies pull rings off a post and bang them together.',tod:'Thread big beads on a stiff lace or pipe cleaner. Tie a bead at the end as a stopper.',tidy:'Count the pieces back into the tray.'},

{k:'cause',a:'table blocks pretend',re:/pop ?-?up|key ?-?boards?|etch|suction|whisk|sounds they make|drop in and hear|tool kit/,n:'Push it and hear it',g:'1 to 3 children',p:'5 min',m:'10 to 15 min',
 need:['Toys that react: pop-up toys, old keyboards, etch pads, suction toys, metal bowls with a whisk'],
 prep:['Check toys work and have no loose parts. Remove batteries from old keyboards and phones.'],
 do:['Push a button and act surprised: “Oh! It popped!”','Wait for them to try. Let them repeat it many times.','Name what happens: push, pop, tap, click.','Do it together and take turns.'],
 say:['Push!','Pop!','Again?','Tap, tap'],es:[['push','empuja'],['again','otra vez']],
 safe:['Take batteries out of old electronics. Old keyboards and phones can have small keys that pop off: check them.'],
 baby:'Babies learn cause and effect by doing the same thing again and again. Let them.',tod:'Pretend to type a letter or call Grandma.',tidy:'Wipe buttons and keys with a sanitizing wipe.'},

{k:'family',a:'table blocks pretend',re:/animal (families|stackers)|grown-?up animals|matching game/,n:'Animal families',g:'1 to 3 children',p:'5 min',m:'10 to 15 min',
 need:['Big and baby animals, or animal family sets','A basket, and blocks or scarves (optional)'],
 prep:['Mix the animals in a basket.'],
 do:['Pick up a baby animal: “Oh no, where’s your mama?”','Find the grown-up together and put them side by side.','Make the animal sounds, big and little.','Put the families to bed under a scarf: “Night night.”'],
 say:['Where’s mama?','Big cow, little cow','Moo!','Night night'],es:[['mama','mamá'],['baby','bebé'],['big','grande']],
 safe:['Animals must be too big to swallow.'],
 baby:'Hand over one animal at a time and make its sound.',tod:'Match each baby animal to its grown-up, then build homes with blocks.',tidy:'Put each family together in the basket.'},

{k:'homes',a:'blocks table pretend',re:/enclosures?|homes?|(baby|block) beds?|beds out of blocks|block beds|provocation|animals in tree/,n:'Block homes',g:'2 to 4 children',p:'10 min',m:'15 to 20 min',
 need:['Blocks','Animals, people, baby dolls or bears','Small blankets or felt squares'],
 prep:['Build one example: a square of blocks around an animal, or a block bed with a doll in it.','Set the rest of the blocks and figures nearby.'],
 do:['Show your example and wonder out loud: “The cow needs a house. Can we build one?”','Hand them blocks and let them build their way.','Tuck animals or babies into the homes: “Night night.”','Take a photo of what they built.'],
 say:['A house for the cow','Inside','Night night','You built it!'],es:[['house','casa'],['bed','cama']],
 safe:['Keep towers low around little ones.'],
 baby:'Babies can put the animals in and take them out.',tod:'Ask: “Is it big enough? Who else can live there?”',tidy:'Take the homes apart block by block and put the animals to sleep in the basket.'},

{k:'photo',a:'blocks table pretend',re:/picture blocks|faces? (taped|on)|faces taped|family faces|photos? (on|of) (the )?(blocks|tubes)|pictures of the children\/families on tubes|children'?s faces/,n:'Photo blocks',g:'1 to 4 children',p:'20 min',m:'10 to 20 min',
 need:['Photos of the twins and the people in your family','Boxes, blocks or cardboard tubes','Clear packing tape or contact paper'],
 prep:['Tape a photo to each block or tube and cover it with clear tape so it stays clean.'],
 do:['Hold up a block and ask: “Who is this?”','Say each name with warmth: “It’s Mama! It’s you!”','Stack them, roll them and hide them.','Talk about family: “Who lives at our house?”'],
 say:['Who is this?','It’s you!','Your mama','Hello!'],es:[['family','familia'],['mom','mamá'],['dad','papá']],
 safe:['Cover photos fully with clear tape so no paper bits come off.'],
 baby:'Babies love faces. Hold up one photo block at a time and say the name.',tod:'Find your own picture, then your twin’s. Hide them and look.',tidy:'Keep the photo blocks out all year. They are a comfort when they miss someone.'},

{k:'docu',a:'blocks table',re:/document|photos of block play|make a book|observations|reflection/,n:'Document the play',g:'Small groups',p:'15 min',m:'Through the week',
 need:['A phone or camera','A printer, paper and tape, or a small photo book'],
 prep:['Put the block play out as usual.'],
 do:['Take photos while they play: hands, faces, and what they build.','Write down a few words they say or sounds they make.','Print the photos and tape them up low, where they can see them.','Look at the photos together: “Look, you built that!”','Make a small book of the week to share with grandparents.'],
 say:['You built that!','Look at you','Remember this?'],es:[['look','mira'],['photo','foto']],
 safe:['Laminate or tape over printed photos so they hold up to little hands and mouths.'],
 baby:'Babies love seeing their own faces. Post photos low.',tod:'Read the book together and let them tell you about it.',tidy:'Save the photos in a baby book or a family album.'},

{k:'box',a:'blocks table pretend outdoor',re:/cardboard box(es)?|\bboxes\b|(in|into) a (large )?(cardboard )?box|push it around|pull blocks|handles and string|box trays?/,n:'Box play',g:'2 to 4 children',p:'10 min',m:'15 to 20 min',
 need:['Sturdy cardboard boxes: one big enough to sit in, and small ones','A short handle of tape or rope (under 12 inches) for pulling (optional)'],
 prep:['Tape any loose flaps and remove staples.','Cut a door or window if you want them to go in and out.'],
 do:['Climb in, or put a bear in, and say: “In the box!”','Push the box around the room: “Beep beep!”','Fill it with blocks and dump it out.','Play peek-a-boo through the door.'],
 say:['In','Out','Push!','Peek-a-boo'],es:[['box','caja'],['in','adentro'],['out','afuera']],
 safe:['Remove staples and tape sharp edges. Keep pull strings under 12 inches.'],
 baby:'Babies can sit in a low box with a grown-up close by, or pull toys out of one.',tod:'Turn a box into a car, boat or bed for the babies.',tidy:'Flatten worn boxes for recycling.'},

{k:'sort',a:'table blocks',re:/sort(ed|ing)?|by colou?r/,n:'Sort it',g:'1 to 3 children',p:'5 min',m:'10 to 15 min',
 need:['A mix of objects that differ in one way: color, size or type','Bowls, a muffin pan or an ice tray'],
 prep:['Put one example in each bowl to show the idea.'],
 do:['Pick something up and wonder: “Where does this go?”','Put it with its match: “Red with red!”','Let them sort their way. Some will mix it all up, and that is play too.','Name colors and sizes as you go.'],
 say:['Red with red','Same!','Different','Where does it go?'],es:[['red','rojo'],['blue','azul'],['same','igual']],
 safe:['Use objects bigger than a toilet paper tube opening.'],
 baby:'Babies sort by dropping everything into one bowl. That is the start.',tod:'Sort two colors, then three.',tidy:'Sort it all back into the basket.'},

/* ---------- pretend play ---------- */
{k:'doctor',a:'pretend table blocks',re:/d(octo)?r\.? kit|checkup/,n:'Doctor kit',g:'2 to 3 children',p:'5 min',m:'15 to 20 min',
 need:['A toy doctor kit: stethoscope, thermometer, bandages','Baby dolls or bears to care for','A blanket for the “bed”'],
 prep:['Lay a doll on a blanket with the kit beside it.'],
 do:['Pretend the bear is sick: “Oh, bear has a boo-boo.”','Listen to the heart: “Thump, thump.” Then listen to a child’s.','Put on a bandage, give a hug, and tuck bear in.','Talk about real doctor visits: “The doctor helps us feel better.”'],
 say:['Thump, thump','All better','Gentle','Take a deep breath'],es:[['doctor','doctor'],['heart','corazón']],
 safe:['Check the kit for small pieces and cords. Stethoscope tubes must be short.'],
 baby:'Let babies hold the stethoscope and listen to your heart.',tod:'Take turns being the doctor and the patient.',tidy:'Wipe the kit pieces and put them back in the bag.'},

{k:'kitchen',a:'pretend table outdoor',re:/kitchen|food|\bbowls?\b|spoons?|tortillas|\bpots(?! and pans band)|dishes|mix(ing)?|cook(ing)?|pans\b/,n:'Play kitchen',g:'2 to 4 children',p:'5 min',m:'15 to 30 min',
 need:['Bowls, spoons, pots and cups','Pretend food, or real tortillas, or laminated pictures of the twins’ favorite foods','Aprons and dish towels (optional)'],
 prep:['Set the table or kitchen with bowls and a little food in each.','Add photos of the twins eating at home.'],
 do:['Stir a bowl and sing: “Mix and a mix and a mix!”','Offer a taste: “Mmm, yummy! Want some?”','Pass the bowl to a child and wait for them to feed you.','Name foods and actions: stir, pour, eat, hot, yummy.','Feed the babies and bears too.'],
 say:['Mix and a mix','Yummy!','Hot! Blow on it','More please'],es:[['eat','come'],['more','más'],['yummy','¡qué rico!']],
 safe:['Pretend food must be too big to swallow and free of cracks.','Real tortillas are a treat to touch, not to eat. Check allergies.'],
 baby:'Babies love banging spoons in bowls. Bang along and name it.',tod:'Cook foods your family loves, and dishes from grandparents’ kitchens.',tidy:'Wash the dishes in a tub of soapy water. Toddlers love that job.'},

{k:'byebye',a:'pretend',re:/bye ?-?bye|\bbags?\b|purses?|wallets?|\bkeys\b|phones?|shopping/,n:'Going bye-bye',g:'2 to 4 children',p:'5 min',m:'15 to 20 min',
 need:['Bags and purses with short straps','Old keys on a ring (or toy keys), toy phones, wallets','A doll or bear to take along'],
 prep:['Hang bags on hooks or set them out with keys and phones inside.'],
 do:['Grab a bag and keys: “Bye-bye! I’m going to the store!”','Wave, walk a few steps, and come back: “I’m back!”','Let them pack, carry and unpack the bags.','Pretend to call: “Hello? Mama? I love you!”','Talk about going and coming back: “Mama goes to work, and Mama comes back.”'],
 say:['Bye-bye!','I’m back!','Hello?','Ring ring'],es:[['bye-bye','adiós'],['hello','hola'],['keys','llaves']],
 safe:['Use toy keys or new keys: old metal keys can contain lead.','Bag straps short so they can’t loop around necks.','Old phones: remove batteries.'],
 baby:'Play go-away, come-back peek-a-boo: wave bye, hide, pop back.',tod:'Pack the bag for a trip: what do you need?',tidy:'Put the keys, phones and wallets back in the bags and hang them up.'},

{k:'hats',a:'pretend table music outdoor',re:/\bhats?\b/,n:'Hats on, hats off',g:'2 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['A basket of hats: sun hats, winter hats, helmets, big and small','A mirror'],
 prep:['Put the hats in a basket near the mirror.'],
 do:['Put a hat on your head and look in the mirror: “Look at me!”','Take it off: “Off!” Put it on a doll or a bear.','Offer a hat. Many children like hats on others first.','Play peek-a-boo with a big hat over your face.','Sing: “I see you with your yellow hat on!”'],
 say:['On!','Off!','Big hat','Look at you!'],es:[['hat','sombrero'],['on','puesto'],['off','quitado']],
 safe:['Wash or rotate hats to stop lice spreading. Skip hats with strings that tie.'],
 baby:'Put a hat on a doll or yourself. Babies love pulling hats off.',tod:'Match hats to jobs: firefighter, chef, builder.',tidy:'Hang hats on hooks or stack them in the basket.'},

{k:'dress',a:'pretend',re:/shoes|dress ?-?up|costumes|skirts|shirts|aprons|diapers/,n:'Dress up',g:'2 to 4 children',p:'5 min',m:'15 to 20 min',
 need:['Grown-up shoes, shirts, skirts, aprons and scarves','Baby doll clothes and diapers','A mirror'],
 prep:['Hang clothes on low hooks and line up shoes.'],
 do:['Step into big shoes and clomp around: “Big shoes!”','Help them put on and take off. Name each piece: shoe, shirt, hat.','Dress the dolls too: diapers on, socks on.','Look in the mirror together.'],
 say:['Clomp, clomp','Big shoes','Little shoes','Arm in!'],es:[['shoes','zapatos'],['shirt','camisa']],
 safe:['Remove long ties, cords and strings. Watch for tripping in big shoes.'],
 baby:'Babies love pulling off socks and hats. Name each one.',tod:'Compare: big shoes, baby shoes, my shoes.',tidy:'Hang it all back on hooks. Match the shoes in pairs.'},

{k:'puppet',a:'pretend table music books',re:/puppets?/,n:'Puppet show',g:'2 to 6 children',p:'5 min',m:'10 to 15 min',
 need:['Hand or finger puppets','A table on its side, a box or a blanket as the stage'],
 prep:['Set up the stage and hide the puppets behind it.'],
 do:['Pop a puppet up: “Hello! Who are you?”','Let the puppet say each twin’s name and wave.','Hide it and pop it back: “Peek-a-boo!”','Hand puppets to the twins and let them make them talk.','Sing a song with the puppet doing the motions.'],
 say:['Hello!','Bye-bye!','Where did it go?','Your turn'],es:[['hello','hola'],['bye','adiós']],
 safe:['Check for loose eyes or buttons on puppets.'],
 baby:'Babies watch and reach. Let the puppet tickle and wave.',tod:'Give them their own puppet to talk to yours.',tidy:'Put the puppets to sleep in their basket.'},

{k:'photowall',a:'pretend table',re:/family photos on the walls?|pictures (to|on) the wall|pictures of the (kiddos|children) eating/,n:'Family photo wall',g:'All children',p:'20 min',m:'All week',
 need:['Family photos: the twins eating, playing, and with the people who love them','Clear contact paper or laminating sheets','Tape'],
 prep:['Print a few photos, including grandparents and others they love.','Cover them with clear contact paper so they stand up to hands and mouths.','Hang them at child height.'],
 do:['Visit the wall together: “Who is this? It’s your family!”','Talk about what they see: “You’re eating rice with Abuela!”','Let them touch, point and pat.','Visit often, especially when they miss someone who is away.'],
 say:['Who is this?','Your family','I see Mama','Hello, Papa!'],es:[['family','familia'],['grandma','abuela']],
 safe:['Cover photos fully so no paper corners come off.'],
 baby:'Hold babies up to the wall and name each person.',tod:'Ask them to find each person: “Where’s Grandma?”',tidy:'Leave it up. Add new photos as the year goes on.'},

{k:'dolls',a:'pretend table blocks music',re:/bab(y|ies)|dolls?|boppies|\bbottles?\b|blankets?|swaddl|wrap the babies|\bbears?\b|teddy/,lo:1,n:'Baby doll care',g:'2 to 4 children',p:'5 min',m:'15 to 30 min',
 need:['Baby dolls and teddy bears','Small blankets, bottles, spoons and bowls','A box for a crib or a pillow for a bed'],
 prep:['Tuck a doll under a blanket in its bed to invite play.'],
 do:['Pick up a baby gently: “Oh, baby is crying. Let’s rock her.”','Rock, pat and sing a lullaby.','Feed the baby: bottle first, then a spoon: “Big kids use a spoon!”','Wrap the baby in a blanket like a burrito.','Hand a baby to each twin and follow their care.'],
 say:['Gentle','Shhh, baby','Rock, rock','Night night'],es:[['baby','bebé'],['sleep','duerme'],['blanket','cobija']],
 safe:['Check dolls for loose eyes and parts.','Wash dolls and blankets often.'],
 baby:'Babies love looking at doll faces. Hold a doll near them and let them pat.',tod:'Swaddle the baby, rock her, and put her to bed. Talk about how grown-ups take care of them.',tidy:'Tuck the babies into bed together: “Night night, babies.”'},

/* ---------- music and circle ---------- */
{k:'yoga',a:'music outdoor',re:/yoga|poses?\b|tuck like|stretch arms|reach (up|your|for)|find your feet|move little babies legs/,n:'Little yoga',g:'Whole group',p:'2 min',m:'5 to 10 min',
 need:['A soft rug or mats','A yoga picture book or pose cards (optional)','Calm music (optional)'],
 prep:['Clear a space where everyone can lie or sit.','Pick 2 or 3 poses. Fewer is better.'],
 do:['Sit facing the twins. Take a big breath in and let it out: “Ahhh.”','Show a pose with a big, playful face and say its name.','Help babies into the pose gently: move legs, lift arms.','Hold for a few breaths, then relax and wiggle.','End lying down: “Sleepy, quiet bodies.”'],
 say:['Breathe in... out','Stretch up high','Wiggle wiggle','Shhh, rest'],es:[['breathe','respira'],['up','arriba'],['down','abajo']],
 safe:['Move babies’ bodies gently and never past where they go easily.','Keep space between children for rolling and reaching.'],
 baby:'Lay babies on their backs and gently move their legs like a bicycle, or reach their hands up. Talk them through it.',tod:'Let them copy you, then let a child pick the next pose.',tidy:'Roll up the mats together and take one last big breath.'},

{k:'spanish',a:'music books table outdoor pretend',re:/spanish friday|friday spanish|hola friday|in spanish|spanish (music|songs?|words)|español/,n:'Spanish Friday',g:'Whole group',p:'5 min',m:'10 min',
 need:['Today’s word or phrase (below)','A picture or object that shows it','A bilingual book or song (optional)'],
 prep:['Practice the words aloud a few times so you feel easy saying them.','Find a picture or object to hold up.'],
 do:['Gather and say “¡Hola!” to each twin by name.','Say the phrase in English, then Spanish, slowly: hold up the picture.','Say it three times with a big, warm voice. Babies learn sounds by hearing them again and again.','Sing a song that uses the word, or add it to a song you already know.','Use the word all day: at lunch, at diapering, at goodbye.','End with “¡Adiós!” and a wave.'],
 say:['¡Hola!','¡Muy bien!','¡Adiós!'],es:[['hello','hola'],['goodbye','adiós'],['very good','muy bien']],
 safe:['No special risks. Mix in any other languages your family speaks.'],
 baby:'Say the word while you touch or show the thing it names. Babies link sound and object.',tod:'If someone in your family speaks Spanish, ask them to say it with you, and use their words.',tidy:'Post the word on the fridge so everyone at home can use it all week.'},

{k:'feels',a:'music books',re:/all the feels|feelings?|happy and you know|emotions?/,n:'All the feels',g:'Whole group',p:'5 min',m:'10 min',
 need:['Feeling faces: photos, cards or a feelings book','Mirrors (optional)'],
 prep:['Pick 2 or 3 feelings to focus on: happy, sad, mad, scared.'],
 do:['Hold up a face and show it with your own face: “I’m happy!”','Name it again and let them copy.','Sing “If you’re happy and you know it” with a new feeling each verse.','Talk about what helps: “When I’m sad, I get a hug.”','End with something warm: “I love you” to each twin.'],
 say:['Happy!','Sad','A hug helps','I see you’re mad'],es:[['happy','feliz'],['sad','triste'],['mad','enojado'],['scared','asustado']],
 safe:['Name real feelings when they happen too. All feelings are okay.'],
 baby:'Babies read faces. Use big, clear expressions and a soft voice.',tod:'Hand out mirrors: “Show me your mad face!”',tidy:'Put the feelings cards where children can find them all week.'},

{k:'bearcircle',a:'music',re:/bears? at circle|community|welcome our bears|hug (hug )?your bear|hold your bears|bears? (go up|and a box|and box|together)/,n:'Bears at circle',g:'Whole group',p:'5 min',m:'10 min',
 need:['A teddy bear for each twin, and one for each of you','A blanket or box (optional)'],
 prep:['Put the bears in a basket at circle.'],
 do:['Hand out a bear to each twin, saying their name: “Here’s your bear!”','Let the bears wave hello to each other, and to each of you.','Do the song or activity with the bears doing the moves.','Hug your bear: “Squeeze it tight, kiss it goodnight. Shhh.”','Collect the bears one by one: “Thank you, bear!”'],
 say:['Hello, bear!','Hug your bear','Wave hello','Shhh, night night'],es:[['bear','oso'],['hello','hola'],['hug','abrazo']],
 safe:['Wash bears often.'],
 baby:'Babies can hold or chew a bear. Wave its paw for them.',tod:'Let each twin show what their bear can do.',tidy:'Put the bears to bed in the basket together.'},

{k:'babycircle',a:'music',re:/we love baby|baby (at circle|doll curriculum)|babies at circle|bring baby dolls/,n:'Babies at circle',g:'Whole group',p:'5 min',m:'10 min',
 need:['A baby doll for each twin','Small blankets'],
 prep:['Put the dolls and blankets in a basket at circle.'],
 do:['Hand out a baby to each twin and say hello to it.','Rock the babies together and sing a lullaby.','Hold babies up high, then down low, and stand and squat.','Play peek-a-boo with the blankets.','Blow the babies kisses and tuck them in.'],
 say:['Hello, baby','Rock, rock','Up high','Night night'],es:[['baby','bebé'],['kiss','beso']],
 safe:['Check dolls for loose parts.'],
 baby:'Hold a doll close for babies to look at and pat.',tod:'Name body parts on the baby: “Where are baby’s toes?”',tidy:'Put the babies to bed in their basket.'},

{k:'drum',a:'music outdoor pretend',re:/drums?|tap on|tap the drum|pots and pans band|marching band/,n:'Drum circle',g:'Whole group',p:'5 min',m:'10 min',
 need:['A drum for each twin: real drums, coffee cans with lids, or upside-down pots and buckets','Wooden spoons (optional)'],
 prep:['Set a drum in front of each spot at circle.'],
 do:['Tap your drum and say each twin’s name to the beat, one tap for each sound.','Tap fast, then slow. Loud, then soft: “Shhh.”','Stop and freeze, then go again.','Drum along to a favorite song.','End with one big tap together.'],
 say:['Tap, tap','Loud!','Shhh, soft','Stop!'],es:[['drum','tambor'],['loud','fuerte'],['soft','suave']],
 safe:['Check can edges for sharpness. Keep the loud parts short.'],
 baby:'Babies can pat a drum with their hands. Tap their name for them.',tod:'Let a child lead: everyone copies their beat.',tidy:'Stack the drums: “One more tap, then away!”'},

{k:'shakers',a:'music outdoor',re:/shakers?|instruments?|rattles?|bells/,n:'Shakers and instruments',g:'Whole group',p:'5 min',m:'10 min',
 need:['Egg shakers, rattles, bells or homemade shakers (sealed bottles with rice inside)','Music to play along with'],
 prep:['Check every shaker is sealed shut.','Put them in a basket at circle.'],
 do:['Hand one to each twin and shake yours: “Shake, shake!”','Shake up high, then down low. On your knees, on your toes.','Shake fast and slow, loud and soft.','Stop and freeze, then go.','Collect them back: “Shake it into the basket!”'],
 say:['Shake, shake','Up high','Down low','Stop!'],es:[['shake','agita'],['up','arriba'],['down','abajo']],
 safe:['Egg shakers and homemade shakers must be sealed tight. Check for cracks.'],
 baby:'Help babies hold a rattle and shake it. Shake along on their tummy or feet.',tod:'Shake on different body parts: head, tummy, knees.',tidy:'Shake them into the basket one by one.'},

{k:'dance',a:'music outdoor',re:/dance|dancing|move (to|your|you)|freeze|music (friday|monday)|musical friday|salsa|reggae|jazz|bounce|march|stop and go|run and stop|move slow|ocean sounds|sounds of rain|swaying|move like painting/,n:'Dance party',g:'Whole group',p:'5 min',m:'10 min',
 need:['A speaker and music: try music from your family’s cultures and many countries','Scarves or streamers (optional)'],
 prep:['Make a playlist with fast and slow songs.','Clear a space to move.'],
 do:['Start the music and move big: sway, bounce, clap, spin.','Hold babies and dance with them, or bounce them on your knee.','Stop the music and freeze: “Stop!” Start again: “Go!”','Try fast songs and slow songs. Name the feeling: “This one is sleepy.”','End with a slow song and big breaths.'],
 say:['Bounce, bounce','Stop!','Go!','Slow... slow...'],es:[['dance','baila'],['stop','alto'],['music','música']],
 safe:['Clear toys from the floor. Keep the volume gentle for little ears.'],
 baby:'Hold babies and sway, or bounce them on your lap to the beat.',tod:'Freeze dance: stop when the music stops.',tidy:'One last slow song while scarves go in the basket.'},

{k:'animalmoves',a:'music outdoor',re:/crawl like|walk like|animal walks?|move like (a|the) |bear crawl|creep like|hop like|jump like a frog|pretend to be a bird|follow me|i can move/,n:'Move like the animals',g:'Whole group',p:'2 min',m:'10 min',
 need:['Pictures of animals or animal toys (optional)','Space to move'],
 prep:['Pick 3 or 4 animals with clear moves.'],
 do:['Hold up an animal and make its sound.','Move like it: crawl like a kitten, hop like a bunny, stomp like a bear.','Say each animal in English and Spanish.','Let the twins choose the next animal.','End curled up small like a sleeping mouse.'],
 say:['Hop, hop','Stomp, stomp','Meow!','Shhh, sleeping mouse'],es:[['cat','gato'],['dog','perro'],['bear','oso'],['bunny','conejo']],
 safe:['Clear the floor and give space for crawling.'],
 baby:'Crawling babies can crawl like kittens with you. Lap babies can flap like birds.',tod:'Play follow the leader with a child leading.',tidy:'Tiptoe back to the rug like quiet cats.'},

{k:'iseeyou',a:'music',re:/i see you|photo of child|hand out photo/,n:'I see you',g:'Whole group',p:'5 min',m:'10 min',
 need:['Mirrors, hats, or photos of each twin (see the activity)'],
 prep:['Have one item ready for each twin.'],
 do:['Hand each twin their item, looking them in the eyes.','Sing to the tune of Frère Jacques: “I see you, I see you, with your blue hat on.”','Add something wonderful about each twin: “I see you, you are so strong!”','Make sure each twin gets their own verse.'],
 say:['I see you!','There you are','You are wonderful'],es:[['I see you','te veo'],['you are wonderful','eres maravilloso']],
 safe:['Use unbreakable mirrors.'],
 baby:'Sing close, face to face. Babies light up at their own names.',tod:'Let them sing it to each other or to a bear.',tidy:'Collect the items while singing their names one last time.'},

{k:'sign',a:'music pretend books',re:/sign language|baby signs|in sign/,n:'Signing together',g:'Whole group',p:'5 min',m:'5 to 10 min',
 need:['A few simple signs to practice: more, all done, milk, I love you'],
 prep:['Practice the signs so they feel easy.'],
 do:['Say the word and show the sign at the same time.','Repeat it many times during the day, at real moments: “More? (sign) More!”','Sign “I love you” to each twin at circle.','Notice and cheer when a child tries a sign.'],
 say:['More','All done','I love you'],es:[['more','más'],['all done','ya terminé'],['I love you','te quiero']],
 safe:['No special risks.'],
 baby:'Babies can sign before they talk. Sign at meals and diapering.',tod:'Sign along to songs, one sign per verse.',tidy:'Post the signs near the meal table as a reminder.'},

{k:'circle',a:'music',re:/circle time|establish circle|hello (everyone|song|everybody)|opening song|come on over|good morning|welcome a new friend|greet|wish(ing)? (absent )?(well|friends)/,n:'Circle time',g:'Whole group',p:'5 min',m:'10 min',
 need:['A rug or a cozy spot where you all sit together','Pictures of your day, to show what comes next (optional)','Their bears or lovies (optional)'],
 prep:['Keep the order the same every day: it helps them feel safe.','Pick the songs and the book before you start.'],
 do:['Sing the same gathering song: “Come on over to circle time.”','Sing hello to each twin by name, and to each other.','Wish someone well who isn’t here: “We miss you, Grandma! We wish you well.”','Sing one or two songs with hand motions.','Show what comes next in your day with pictures.','Take three deep breaths together, then sing goodbye to circle.'],
 say:['Hello, hello!','We wish you well','Deep breath','Circle time is done'],es:[['hello','hola'],['friends','amigos']],
 safe:['Keep it short. Babies can come and go. Joining for a minute counts.'],
 baby:'Babies can be in a lap or on their tummies. Short and sweet works best.',tod:'Let each twin choose a song. Take turns choosing day to day.',tidy:'End with the same closing song every day: “Our arms go up, our arms go down, circle time is now closed.”'},

{k:'sing',a:'music outdoor pretend',lo:1,re:/sing|song|row,? row|twinkle|wheels on|itsy|tea ?pot|down in the box|red box|\babc\b|ho[ck]key|ring around|ants go|old mc ?donald|thumbkin|open[- ]shut|ram[- ]sam/,n:'Sing and move',g:'Whole group',p:'2 min',m:'5 to 10 min',
 need:['Your voice','The words and motions below','Props from the activity (optional)'],
 prep:['Practice the words and motions once so you can look at the twins, not a page.'],
 do:['Gather close and start with a song they already know.','Sing slowly and do big motions. Let them watch first.','Sing it again. Children love repeats, and that is how they learn.','Pause before a familiar word and let them fill it in, with a sound or a move.','Try it fast, then slow, then loud, then whisper soft.'],
 say:['Again?','Your turn','Shhh, whisper','Big!'],es:[['sing','canta'],['again','otra vez']],
 safe:['Give room for big arm moves.'],
 baby:'Sing face to face and move their hands or feet gently with the motions.',tod:'Let a child pick the song or lead the motions.',tidy:'End with a quiet song to calm bodies.'},

/* ---------- outside ---------- */
{k:'sandbox',a:'outdoor',re:/sand ?box|\bsand\b/,n:'Sandbox play',g:'2 to 5 children',p:'5 min',m:'15 to 30 min',
 need:['Shovels, cups, buckets and scoops','Toys from the activity: animals, cars, kitchen tools','Water in a watering can, for packing (optional)'],
 prep:['Rake the sand and check for anything sharp or left by animals.','Set out the toys.'],
 do:['Sit in the sand and dig: “Dig, dig, dig!”','Fill a bucket, pat it, and flip it: “A sand cake!”','Bury a toy and dig for it together.','Name what they do: dig, pour, pat, bury.','Add a little water and notice how the sand changes.'],
 say:['Dig, dig','Pat it','Where is it?','Wet sand, dry sand'],es:[['sand','arena'],['shovel','pala']],
 safe:['Keep the sandbox covered when not in use and check it before play.','Brush sand off hands before they rub eyes.','Babies will taste sand: stay close.'],
 baby:'Sit babies in a shady corner with a cup and let them pat and grab.',tod:'Make a hide-and-find game with animals and say their names.',tidy:'Brush off the toys, put them in a bucket, and cover the sandbox.'},

{k:'bubbles',a:'outdoor music sensory',re:/bubbles?(?! ?wrap)|bubble machine/,n:'Bubble chase',g:'2 to 6 children',p:'5 min',m:'10 to 15 min',
 need:['Bubble solution: 1 cup water, 2 tablespoons dish soap, 1 tablespoon glycerin or corn syrup (or store-bought)','Bubble wands, or a bubble machine'],
 prep:['Mix the solution and let it sit for a while if you can: bubbles last longer.'],
 do:['Blow slowly and let bubbles float over the twins.','Say what they do: float, pop, up, down, gone!','Encourage clapping, poking, stomping and pointing at bubbles.','Blow one big bubble and catch it on the wand.','Let toddlers try the wand. Big, slow waves work best.'],
 say:['Pop!','Up, up, up','Where did it go?','More bubbles?'],es:[['bubbles','burbujas'],['pop','explota']],
 safe:['Keep the solution away from babies’ mouths and eyes.','Wipe slippery spots on hard floors.'],
 baby:'Blow bubbles near a baby on a blanket and watch their eyes follow.',tod:'Pop bubbles with different body parts: elbow, foot, nose.',tidy:'Close the solution tightly and rinse the wands.'},

{k:'tunnel',a:'outdoor table blocks',re:/tunnels?/,n:'Tunnel play',g:'2 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['A play tunnel, or a big box with both ends open'],
 prep:['Lay the tunnel flat on grass or a rug and weigh down the ends if it rolls.'],
 do:['Peek in one end and call: “Where are you?”','Wait at the other end and cheer when they come out: “There you are!”','Crawl through yourself if you fit.','Roll a ball through and chase it.','Say in and out each time.'],
 say:['Where is...?','There you are!','In','Out'],es:[['tunnel','túnel'],['in','adentro'],['out','afuera']],
 safe:['Only one child inside at a time for little ones.','Keep the ends open and clear.'],
 baby:'Put a short tunnel down and coax from the other end with a toy or your face.',tod:'Pretend to be a train going through: “Choo choo!”',tidy:'Fold the tunnel and store it dry.'},

{k:'jump',a:'outdoor music',re:/jump|hula ?hoops?|hop\b|big steps/,n:'Jump in, jump out',g:'2 to 6 children',p:'5 min',m:'10 min',
 need:['Chalk circles or squares, hula hoops, or tape on the floor'],
 prep:['Draw or lay out the shapes close together on soft ground.'],
 do:['Jump into a circle with two feet: “In!”','Jump out: “Out!”','Sing: “We jump and we jump and we jump and we STOP.”','Let them hop, step or crawl in. All ways count.','Count jumps together.'],
 say:['Jump!','In!','Out!','Stop!'],es:[['jump','salta'],['in','adentro'],['out','afuera']],
 safe:['Jump on soft ground or a mat. Keep space between jumpers.'],
 baby:'Hold babies under the arms and help them bounce.',tod:'Jump like a frog, then like a bunny.',tidy:'Pick up hoops or let the rain wash the chalk away.'},

{k:'sidewalk',a:'outdoor',re:/chalk/,n:'Sidewalk chalk',g:'2 to 6 children',p:'2 min',m:'15 to 20 min',
 need:['Chunky sidewalk chalk','A bucket of water and brushes (optional)'],
 prep:['Put the chalk in a bucket on the pavement.'],
 do:['Draw a big line and say the color.','Trace around a child’s hand or foot.','Draw roads, circles and squares to jump in.','Dip chalk in water for bright colors.','Let them scribble anywhere: the whole ground is the paper.'],
 say:['Zoom','A big circle','Blue!','Your hand!'],es:[['chalk','tiza'],['circle','círculo']],
 safe:['Use chunky chalk. Pick up crumbs before babies find them.'],
 baby:'Sit babies on a blanket on the pavement and let them hold and tap a chunky piece.',tod:'Draw a path and walk along it.',tidy:'Leave it for the neighbors to see. Rain cleans it.'},

{k:'balls',a:'outdoor table blocks',re:/\bballs?\b|bean ?bags|throw|toss|kick|roll (the )?ball/,n:'Roll and toss',g:'2 to 6 children',p:'2 min',m:'10 to 15 min',
 need:['Big soft balls, paper balls or bean bags','A laundry basket or big bowl to aim for'],
 prep:['Set the basket a few steps away.'],
 do:['Sit facing a child and roll the ball: “Roll!”','Wait for it to come back, and cheer.','Toss into the basket: “In!”','Try rolling, kicking and throwing. Big and small balls.','Run after the ball together.'],
 say:['Roll!','Catch!','In the basket','Your turn'],es:[['ball','pelota'],['throw','tira']],
 safe:['Soft balls only near babies. Keep throwing away from faces.'],
 baby:'Roll a ball back and forth with a sitting baby. Crawlers love chasing it.',tod:'Move the basket farther back as they get better.',tidy:'Toss all the balls into the basket to finish.'},

{k:'parachute',a:'outdoor music',re:/parachutes?/,n:'Parachute play',g:'4 to 10 children',p:'2 min',m:'10 min',
 need:['A small parachute or a big sheet','Soft balls (optional)'],
 prep:['Spread the parachute out on the grass.'],
 do:['Everyone holds the edge. Shake it gently: “Little waves.”','Shake it hard: “Big waves!”','Lift it high and let babies look up from underneath.','Bounce a soft ball on top.','Let it float down over the twins.'],
 say:['Up, up, up','Down!','Little waves','Big waves!'],es:[['up','arriba'],['down','abajo']],
 safe:['Babies can lie under it while grown-ups hold it up. Never cover faces for long.'],
 baby:'Lay babies on a blanket and wave the parachute gently above them.',tod:'Run under it while it is up high.',tidy:'Fold it together: everyone walks to the middle.'},

{k:'climb',a:'outdoor table blocks',re:/step(ping)? up|walk up|risers?|bridge|balance|beams?|\btrail\b|crawl over|over and under|pull up|pulling and dragging|walk the line|straight line/,n:'Climb and balance',g:'2 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Low risers, steps, a balance beam, or tape on the floor','Mats or soft ground'],
 prep:['Set up the climb on soft ground with mats around it.'],
 do:['Step up and step down slowly: “Up! Down!”','Hold hands at first, then let go as they’re ready.','Walk a line of tape like a tightrope.','Crawl over and under.','Cheer the effort: “You did it! You climbed up!”'],
 say:['Up!','Down','Hold on','You did it!'],es:[['up','arriba'],['down','abajo']],
 safe:['Stay within arm’s reach. Keep heights low and mats underneath.'],
 baby:'Babies can pull up on a riser or crawl over a pillow.',tod:'Sing “I’m a little teapot” and balance on one foot.',tidy:'Stack the risers and roll up the mats.'},

{k:'tummy',a:'outdoor music',re:/tummy time|rolling over|crawling|\bcrawl\b|reach and grab/,n:'Tummy time and crawling',g:'1 to 4 babies',p:'2 min',m:'5 to 15 min',
 need:['A blanket or mat on the grass or floor','A few toys, a mirror or a book'],
 prep:['Spread the blanket in the shade.'],
 do:['Lay the baby on their tummy and get down at eye level.','Put a toy or your face just in front of them.','Talk and sing to them. Cheer every lift of the head.','Move the toy a little to invite reaching and rolling.','Stop when they fuss, and try again later.'],
 say:['Look up!','There you are','Reach','Good work'],es:[['look','mira'],['ball','pelota']],
 safe:['Stay with babies the whole time on their tummies.','Never let a baby sleep on their tummy. Back to sleep.'],
 baby:'Start with a few minutes at a time. Babies on your chest counts as tummy time.',tod:'Toddlers can lie down too, and read a book on their tummies next to the babies.',tidy:'Shake out the blanket and wipe the toys.'},

{k:'walk',a:'outdoor',re:/walks?\b|walking|scavenger|notice|listen|look(ing)? (and|under|at)|sounds outside|wind|treasures|collect|pick up sticks|trees?|what do we see/,n:'Nature walk',g:'2 to 6 children',p:'5 min',m:'15 to 20 min',
 need:['Strollers or buggies for babies','Bags or baskets for treasures','A phone for photos (optional)'],
 prep:['Pick a short loop. Check the weather and dress for it.'],
 do:['Stop often and notice: “Listen! A bird!”','Touch things together: tree bark, grass, a leaf.','Collect treasures in a bag: sticks, leaves, rocks.','Name colors and sounds as you go.','Take photos to look at back inside.'],
 say:['Listen!','Look!','A bird','Bumpy bark'],es:[['tree','árbol'],['bird','pájaro'],['leaf','hoja']],
 safe:['Check treasures for choking risks before babies hold them. Skip mushrooms and berries.','Count heads at every stop.'],
 baby:'Pause the stroller under a tree and let them watch the leaves move.',tod:'Give each twin a bag and a job: find something green.',tidy:'Wash hands and put the treasures in the sensory table or on a nature shelf.'},

{k:'ride',a:'outdoor blocks',re:/trikes?|push toys?|trucks to push|wagons?|go away-?\s*come ?back|tractors/,n:'Push, pull and ride',g:'2 to 5 children',p:'2 min',m:'15 to 20 min',
 need:['Push toys, trikes, wagons or big trucks'],
 prep:['Check wheels and handles. Clear a path.'],
 do:['Push a toy and say: “Go!” Stop: “Stop!”','Play go away, come back: ride away and come back with a wave.','Give rides in the wagon to the babies.','Cheer each push and pedal.'],
 say:['Go!','Stop!','Bye-bye!','I’m back!'],es:[['go','vamos'],['stop','alto']],
 safe:['Helmets for trikes. Keep riding paths away from crawlers.'],
 baby:'Babies can push a sturdy toy while pulling up, with a grown-up close.',tod:'Make a road with chalk and take turns.',tidy:'Park everything in a line: the parking lot.'},

/* ---------- books ---------- */
{k:'bookcorner',a:'books',re:/check on your books|take books off the shelf|all books in a basket|goodbye books only|put end of the year/,n:'Refresh the book corner',g:'Teachers',p:'15 min',m:'All week',
 need:['The books from the activity, plus a basket','Tape for torn pages'],
 prep:['Look at your shelf: which books are worn, torn or ignored?','Pick books that match this week’s theme.'],
 do:['Fix torn pages with tape, and retire books that can’t be saved.','Put new books face out at child height.','Put the old books in a basket so they can still be found.','Read one new book with a child today.','Notice which books they choose and keep those out.'],
 say:['Let’s read!','New books!','Which one?'],es:[['book','libro'],['read','lee']],
 safe:['Board books for babies. Check for loose flaps.'],
 baby:'Put a few board books on the floor at tummy level.',tod:'Let them help put the books on the shelf.',tidy:'Wipe board books with a sanitizing wipe.'},

{k:'read',a:'books',re:/./,n:'Shared reading',g:'1 to 4 children',p:'2 min',m:'5 to 15 min',
 need:['The book or books from the activity','A cozy spot: pillows or a rug','Props: animals or puppets that match the book (optional)'],
 prep:['Read the book once yourself so you can look at the twins while you read.','Find a prop or two that matches the story.'],
 do:['Sit close with a child in your lap or beside you.','Show the cover and wonder: “What do you see?”','Read slowly with a lively voice. Point to the pictures.','Pause and let them point, pat or fill in a word.','Follow their lead. Skipping pages and reading one page five times are both fine.','Read it again tomorrow. Favorite books get better with each read.'],
 say:['What do you see?','Can you find the...?','Turn the page','Again?'],es:[['book','libro'],['look','mira']],
 safe:['Board books for babies. Check for loose pages.'],
 baby:'Babies love faces and high-contrast pictures. Let them mouth board books, and that counts as reading.',tod:'Pause before the last word on each page and let them fill it in.',tidy:'Put the books back face out where children can reach them.'},

{k:'read2',a:'table music outdoor blocks pretend',re:/\bbooks?\b|read(ing)?|story ?telling/,n:'Shared reading',g:'1 to 4 children',p:'2 min',m:'5 to 15 min',
 need:['The book or books from the activity','A cozy spot: pillows or a rug','Props: animals or puppets that match the book (optional)'],
 prep:['Read the book once yourself so you can look at the twins while you read.','Find a prop or two that matches the story.'],
 do:['Sit close with a child in your lap or beside you.','Show the cover and wonder: “What do you see?”','Read slowly with a lively voice. Point to the pictures.','Pause and let them point, pat or fill in a word.','Read it again tomorrow. Favorite books get better with each read.'],
 say:['What do you see?','Can you find the...?','Turn the page','Again?'],es:[['book','libro'],['look','mira']],
 safe:['Board books for babies. Check for loose pages.'],
 baby:'Babies love faces and high-contrast pictures. Let them mouth board books, and that counts as reading.',tod:'Pause before the last word on each page and let them fill it in.',tidy:'Put the books back face out where children can reach them.'}
];

/* If nothing matches, each area falls back to one of these. */
const FB={
 sensory:{k:'bin',n:'Sensory bin',g:'2 to 4 children',p:'10 min',m:'15 to 20 min',
  need:['A bin or the sensory table','The materials named in the activity','Scoops, cups and bowls','A towel or sheet underneath'],
  prep:['Check every material: clean, non-toxic and too big to swallow.','Fill the bin and add the tools.'],
  do:['Touch the materials first and show your interest.','Let them explore with hands before tools.','Name what they feel and do: soft, bumpy, pour, scoop.','Follow their lead, and add one new idea when play slows down.','Give a two-minute warning before clean-up.'],
  say:['How does it feel?','Pour','Scoop','You found it!'],es:[['soft','suave'],['in','adentro']],
  safe:['Stay close: babies explore with their mouths.','Use the toilet paper tube test for small pieces.'],
  baby:'Give a small tray with a few things to grab and drop.',tod:'Hide something to find, or add tongs to pick things up.',tidy:'Sweep spills and store the materials in a lidded bin.'},
 art:{k:'openart',n:'Open art',g:'2 to 4 children',p:'10 min',m:'10 to 20 min',
  need:['Paper taped down','The art materials named in the activity','Smocks and wet cloths'],
  prep:['Tape the paper down on all sides.','Put out a small amount of each material.'],
  do:['Make one mark yourself and say what you did.','Hand over the materials and let them explore. Process, not product.','Describe what they do: “Long lines! Lots of dots!”','Add something new partway through.','Let them decide when it’s done.'],
  say:['Look what you made','Round and round','Tap, tap','You chose red'],es:[['color','color'],['paper','papel']],
  safe:['Use non-toxic materials made for children.','Keep small pieces away from mouthers.'],
  baby:'Tape paper to the floor or high chair tray and let them explore with hands.',tod:'Offer two choices and let them pick.',tidy:'Dry the art flat and write the date and name on the back.'},
 table:{k:'invite',n:'Table invitation',g:'1 to 3 children',p:'5 min',m:'10 to 15 min',
  need:['The toys or materials named in the activity','A tray or basket for each set'],
  prep:['Set out a small amount on a tray. Fewer things means deeper play.','Arrange it to invite play: a tower started, a piece out.'],
  do:['Sit at the table and start playing yourself.','Wait and watch what they choose.','Name what they do, in short words.','Add one new idea when play slows.'],
  say:['You did it!','In','Out','One more'],es:[['in','adentro'],['out','afuera']],
  safe:['Use the toilet paper tube test for small pieces.'],
  baby:'Bring the tray to the floor for babies.',tod:'Ask a wondering question: “What happens if...?”',tidy:'Put each set back on its tray.'},
 outdoor:{k:'outplay',n:'Outside play',g:'All children',p:'5 min',m:'20 to 30 min',
  need:['The toys or materials named in the activity','Blankets for babies','Water and sunscreen as needed'],
  prep:['Check the play space for hazards.','Set up a shady blanket for babies.'],
  do:['Bring the activity out and start it yourself.','Name what you see and hear outside.','Follow their lead and join their play.','Move between babies on blankets and movers on their feet.'],
  say:['Look!','Listen!','Go!','Stop!'],es:[['outside','afuera'],['sun','sol']],
  safe:['Count heads often. Check the play space daily.'],
  baby:'Bring the activity to the blanket.',tod:'Give a job: carry, collect, push.',tidy:'Everyone helps carry things back in.'},
 pretend:{k:'pretendplay',n:'Dramatic play setup',g:'2 to 4 children',p:'10 min',m:'15 to 30 min',
  need:['The props named in the activity','Baby dolls, bears and blankets','A mirror'],
  prep:['Set up a small scene that invites play: a doll at the table, a bag by the door.'],
  do:['Join the play as a character: “I’m going to the store!”','Model one action with words, then step back.','Follow their story, and add a small twist.','Name feelings and actions as they play.'],
  say:['Hello!','Bye-bye!','Yummy','Night night'],es:[['hello','hola'],['bye','adiós']],
  safe:['Check props for small parts and cords.'],
  baby:'Babies play by watching and copying. Do simple actions slowly.',tod:'Let them be the grown-up and you be the baby.',tidy:'Tuck the babies in and hang up the bags together.'}
};
FB.music=B.find(b=>b.k==='sing');FB.blocks=B.find(b=>b.k==='stack');FB.books=B.find(b=>b.k==='read');

/* Ages, in months: [youngest it suits, best from, best to]. */
const AGE={ice:[6,12,60],oobleck:[12,18,60],cloud:[9,12,48],mud:[9,12,36],coir:[9,12,60],flax:[18,24,60],bottle:[0,0,24],bag:[0,0,24],pumpkin:[6,12,60],light:[6,12,60],flash:[9,12,48],paper:[6,9,36],smell:[6,9,60],nature:[6,12,60],touch:[0,3,36],sticky:[6,9,30],wrap:[6,9,30],drops:[18,24,60],tongs:[24,30,60],magnet:[18,24,60],bath:[9,12,48],carwash:[12,18,48],water:[6,9,60],sand:[12,18,60],garden:[12,18,60],brushfind:[12,18,48],foam:[6,12,48],feather:[9,12,48],
 collage:[6,9,36],waterpaint:[9,12,48],watercolor:[18,24,60],finger:[6,12,48],kwik:[12,18,48],chalk:[12,18,48],crayon:[10,12,48],tape:[12,18,36],stencil:[24,30,60],glue:[18,24,60],carpaint:[12,18,48],paint:[12,18,60],dough:[12,18,60],
 puzzle:[9,12,36],drop:[8,10,30],fit:[9,12,36],treasure:[5,6,18],dump:[8,9,30],mirror:[0,0,36],peek:[4,6,24],scarfpull:[6,8,24],stack:[9,12,36],magna:[12,18,60],ramp:[9,12,60],road:[9,12,48],pegs:[12,18,48],cause:[6,9,24],family:[9,12,36],homes:[15,18,48],photo:[0,6,36],docu:[0,0,60],box:[8,9,36],sort:[15,24,48],
 doctor:[15,18,48],kitchen:[9,12,60],byebye:[9,12,36],hats:[6,9,36],dress:[12,18,60],puppet:[0,6,48],photowall:[0,0,36],dolls:[9,12,48],
 yoga:[0,0,60],spanish:[0,0,60],feels:[6,12,60],bearcircle:[6,9,36],babycircle:[9,12,36],drum:[6,9,60],shakers:[3,6,48],dance:[0,6,60],animalmoves:[9,12,48],iseeyou:[0,0,36],sign:[6,9,36],circle:[0,9,60],sing:[0,0,60],
 sandbox:[12,15,60],bubbles:[0,6,48],tunnel:[8,10,36],jump:[18,24,60],sidewalk:[12,18,60],balls:[6,9,60],parachute:[0,12,60],climb:[9,12,48],tummy:[0,0,12],walk:[0,6,60],ride:[9,12,48],
 bookcorner:[0,0,60],read:[0,0,60],read2:[0,0,60],bin:[6,12,48],openart:[12,18,48],invite:[9,12,36],outplay:[0,6,60],pretendplay:[9,12,48]};

/* A stretch for 3 to 5 year olds. */
const PRE={ice:'Give droppers of warm, salty and plain water. Which melts the ice fastest? Draw what you see.',oobleck:'Let them make it: measure the cornstarch, add water a spoon at a time, and predict what happens when they punch it.',cloud:'Mix it themselves, then add measuring cups and talk about full, half and empty.',mud:'Make it together: tear, grate and stir. Ask: “What do you think will happen if we add more water?”',coir:'Count the cups of water it takes to turn the dry brick into mud, and keep a tally.',flax:'Add a balance scale: which side is heavier? Fill until it balances.',bottle:'Let them design their own bottle: choose the fillers, predict sink or float, then seal it with a grown-up.',bag:'Draw shapes or letters with a finger and watch them disappear.',pumpkin:'Count the seeds by tens, measure around the pumpkin with string, and guess: sink or float?',light:'Build pictures with see-through shapes, or trace them on paper laid on the light.',flash:'Make a shadow show with animal toys and tell a story.',paper:'Make paper pulp: soak the scraps, mash, press on a screen and dry into new paper.',smell:'Blindfold smell game: guess the herb, then match each smell to its plant.',nature:'Sort nature by color or size into an egg carton, and use a magnifying glass.',touch:'Mystery bag: feel an object without looking and describe it before you guess.',sticky:'Build a picture or a pattern on the sticky paper.',wrap:'Print with it: paint the bubble wrap, press paper on top, peel and compare.',drops:'Mix two colors on purpose. Predict the new color first, then check.',tongs:'Count each pick-up into a cup, or sort colors into an ice tray with tweezers.',magnet:'Test things around the room: sort into “sticks” and “doesn’t stick” baskets.',bath:'Talk through caring for a baby: what do babies need? Why do they need help washing?',carwash:'Run a car wash business: take turns as washer, dryer and driver.',water:'Predict sink or float for each object and sort them into two bowls.',sand:'Wet the sand and build a castle, then draw roads and letters with a stick.',garden:'Plant seeds in clear cups so they can watch the roots, and measure the sprouts each week.',brushfind:'Hide letters or shapes instead of photos and name each one you uncover.',foam:'Whisk your own foam, add color, and make “potions” with squeeze bottles.',feather:'Snip feathers with loop scissors, or blow them across the table in a race.',
 collage:'Plan a collage: pick a theme (a garden, a family) and choose pieces for it.',waterpaint:'Paint letters or names with water on the fence and watch them disappear.',watercolor:'Paint a coffee filter, then fold and cut it into a butterfly.',finger:'Make a monoprint: paint on the table, press paper on top, and lift.',kwik:'Make patterns: dot, line, dot, line.',chalk:'Draw a picture of your family or a map of the playground.',crayon:'Draw a picture and tell a grown-up about it. Write down their words.',tape:'Make tape shapes and letters, then paint over them and peel.',stencil:'Trace the stencil with a crayon, then cut the shape out.',glue:'Build a 3D collage with boxes and tubes.',carpaint:'Predict which car makes the widest track, then measure.',paint:'Paint from life: set flowers or fruit by the easel and paint what you see.',dough:'Make it together from the recipe: measure, pour and stir. Then roll snakes into letters.',
 puzzle:'Try a 12 to 24 piece puzzle, or make your own by cutting a photo into pieces.',drop:'Sort by shape or color as you drop. Count them in, then count them out.',fit:'Order the cups from smallest to biggest.',treasure:'Describe an object without saying its name and let their twin guess.',dump:'Count how many scoops fill the bucket. Guess first.',mirror:'Draw a self-portrait while looking in the mirror.',peek:'Play “Which one is missing?” with three toys under a scarf.',scarfpull:'Tie scarves into a long chain and measure it across the room.',stack:'Build a tower as tall as you, and count the blocks.',magna:'Build a house with a door and a roof, or a 3D cube.',ramp:'Build a ramp and measure how far the car rolls. Change the height and try again.',road:'Draw a map of the town with roads and buildings.',pegs:'Copy a pattern: red, blue, red, blue.',cause:'Take apart an old (battery-free) keyboard with screwdrivers and look inside.',family:'Sort animals by where they live: farm, forest, ocean.',homes:'Plan a home first: draw it, then build it.',photo:'Tell a story about the people in the photo.',docu:'Let the twins take photos and dictate the captions.',box:'Turn the box into a house or car with paint and tape.',sort:'Sort one way, then find a new way to sort the same things.',
 doctor:'Write a pretend prescription and make an appointment book.',kitchen:'Write a menu and take orders. Count out the plates.',byebye:'Pack a suitcase for a trip: what do you need?',hats:'Match hats to the community helpers who wear them.',dress:'Dress up and put on a show.',puppet:'Make your own puppets from paper bags and act out a story.',photowall:'Share a family story about a photo.',dolls:'Take care of a baby all day: feed, change, nap. Write a schedule.',
 yoga:'Make up a new pose and teach it to the family.',spanish:'Teach their twin the word, and find it in a book.',feels:'Draw a feeling face and tell what makes you feel that way.',bearcircle:'Each twin tells something about their bear.',babycircle:'Talk about what babies can do and what big kids can do.',drum:'Copy a rhythm: listen to a pattern and play it back.',shakers:'Make your own shakers and compare their sounds.',dance:'Make up a dance and teach it to the family.',animalmoves:'Act out an animal for the family to guess.',iseeyou:'Each twin sings something kind about the other.',sign:'Learn signs for colors and animals.',circle:'Let a child lead a song or show the schedule.',sing:'Make up new verses and new motions.',
 sandbox:'Build a river with water and a bridge with sticks.',bubbles:'Make wands from pipe cleaners and compare bubble shapes.',tunnel:'Make an obstacle course: tunnel, then hop, then crawl.',jump:'Jump and count, or hop on one foot.',sidewalk:'Draw hopscotch and play.',balls:'Play catch with their twin and count catches.',parachute:'Take turns running under while it is up.',climb:'Make a balance course with beams and steps.',tummy:'Lie on the floor face to face and read to them during tummy time.',walk:'Make a scavenger hunt list with pictures and check things off.',ride:'Make a road with signs: stop, go, slow.',
 bookcorner:'Let the twins choose new books for the shelf.',read:'Retell the story with puppets, or make your own family book.',read2:'Retell the story with puppets, or make your own family book.'};
const PREA={sensory:'Add measuring cups and ask them to predict, count and compare.',art:'Talk about what they made and write down their words.',table:'Give a small challenge, then step back.',music:'Let a child lead.',outdoor:'Add a challenge: count, race or follow a map.',blocks:'Plan, build, then draw what you built.',books:'Retell the story with puppets.',pretend:'Add paper and pencils for menus, lists and tickets.'};

/* Every body is different: from your sensory and regulation notes. */
const BODY={
 messy:[['If they pull away','Offer a tool first: a spoon, brush or tongs. Keep a dry towel within their reach, and let them watch. Watching is joining.'],['If they want more','Add heavy work: squeeze big sponges, carry a full pitcher, dig in wet sand, push the bin together.'],['If they don’t seem to notice','Add contrast: warm and cool water side by side, bold colors, a lively voice and big motions.'],['If they line things up or repeat','Join them at their level. Repetition can be regulation. Wait a few seconds, then add one small change.']],
 calm:[['If it’s too much','Keep it short and let them watch from a little way off. Offer ear defenders for loud sounds.'],['If they want more','Add big moves: stomping, pushing, carrying, crashing onto a soft mat.'],['If they don’t seem to notice','Get close, use a lively voice and big motions, and add touch or rhythm they like.'],['If they line things up or repeat','Join them. Notice out loud instead of quizzing: “I see you lined up the blue ones.”']]};

/* Add-ons for things named in the activity. */
const NOMUS=['sing','dance','drum','shakers','circle','spanish','feels','bearcircle','babycircle','yoga','animalmoves','iseeyou','sign'];
const X=[
 {k:'animals',a:'sensory art table blocks outdoor pretend',re:/animals?|farm|zoo|\bcows?\b|horses?|\bpigs?\b|sheep|kittens?|dinosaurs?/,nb:['family','animalmoves','homes','dolls'],need:'Animal figures, too big to swallow',step:'Bring in the animals: make each one’s sound and let them hide, splash or walk through the play.',say:['Moo!','Where is the cow?'],es:[['animal','animal']]},
 {k:'size',re:/big and (small|little)|small and big|little and big|big pumpkin|grown[- ]?up animals/,step:'Set a big one next to a little one: “Big... little!”',es:[['big','grande'],['little','pequeño']]},
 {k:'ducks',re:/ducks?/,a:'sensory table blocks outdoor pretend art',need:'Rubber ducks',step:'Float the ducks and sing “Five little ducks went out one day.”',say:['Quack quack!'],es:[['duck','pato']]},
 {k:'frogs',re:/frogs?/,a:'sensory table blocks outdoor art',step:'Hop the frogs in and out: “Ribbit! Jump!”',es:[['frog','rana']]},
 {k:'sea',re:/\bfish\b|ocean|sea (animals|creatures)|whales?|sharks?|turtles?/,a:'sensory table blocks art outdoor',need:'Sea animal toys',step:'Swim the sea animals through: “Swim, swim! Splash!”',es:[['fish','pez'],['ocean','mar']]},
 {k:'bugs',re:/\bbugs?\b|insects?|ladybugs?|worms?\b(?!s? and)/,a:'sensory table blocks art outdoor',nb:['garden'],step:'Look closely at the bugs: “How many legs?” Be gentle with real ones.',es:[['bug','bicho']]},
 {k:'cars',re:/\bcars?\b|trucks?|tractors?|construction vehicles/,a:'sensory art table blocks outdoor',nb:['road','carpaint','carwash','ride','ramp'],need:'Toy cars and trucks',step:'Drive the cars through it: “Vroom!” Talk about fast and slow.',es:[['car','coche']]},
 {k:'trains',re:/\btrains?\b/,a:'sensory art table blocks',nb:['road'],step:'Chug the trains along: “Choo choo! All aboard!”',es:[['train','tren']]},
 {k:'boats',re:/\bboats?\b/,a:'sensory table blocks pretend',step:'Float the boats and push them across while you sing “Row, row, row your boat.”',es:[['boat','barco']]},
 {k:'babies',re:/bab(y|ies)|dolls?/,a:'sensory art table blocks outdoor',nb:['dolls','bath','babycircle','carwash','homes','photo'],need:'Washable baby dolls',step:'Bring the babies along: wash, feed or tuck them in as part of the play.',es:[['baby','bebé']]},
 {k:'bears',re:/\bbears?\b/,a:'sensory art table blocks outdoor pretend',nb:['bearcircle','dolls','homes'],need:'Teddy bears',step:'Let the bears join in: they can hide, eat, sleep or ride along.',es:[['bear','oso']]},
 {k:'people',re:/people|figurines/,step:'Add people figures and name them after the people in your family.',es:[['people','gente']]},
 {k:'photos',re:/photos?|pictures? of (the )?(child|children|kiddos|famil)|children'?s (faces?|photos?|pictures?)|child'?s photo|faces? (taped|parts)|baby pictures/,nb:['photo','photowall','brushfind','iseeyou','docu'],need:'Laminated family photos',step:'Add the photos. Say each name with warmth when one is found: “It’s Grandma! Hi, Grandma!”',safe:'Laminate photos or cover them with contact paper.',es:[['family','familia']]},
 {k:'cups',re:/\bcups?\b|scoops?|bowls?|spoons?|measuring|pitchers?|funnels?|strainers?|sifters?|colanders?|ladles?|containers?/,a:'sensory outdoor table',nb:['kitchen','fit','dump','drop'],need:'Cups, scoops, spoons and bowls',step:'Fill and pour with the cups and scoops: “Full... empty!”',es:[['cup','taza'],['full','lleno'],['empty','vacío']]},
 {k:'muffin',re:/muffin|ice (cube )?trays?/,nb:['fit','drops'],need:'A muffin pan or ice cube tray',step:'Fill each cup of the muffin pan or ice tray, one by one.'},
 {k:'wheel',re:/water ?wheels?|sand wheels?/,need:'A water wheel',step:'Pour over the wheel and watch it spin: “Round and round!”'},
 {k:'nets',re:/\bnets?\b/,need:'Small fishing nets',step:'Scoop things up with the nets and watch the water drain out.'},
 {k:'sponges',re:/sponges?|wash ?cl\w+/,nb:['carwash','bath'],need:'Sponges and washcloths',step:'Squeeze the sponges: “Squeeze! Drip, drip!”',es:[['squeeze','aprieta']]},
 {k:'soap',re:/soap|bubbly|suds|bubbles? (to pat|and)/,a:'sensory outdoor table',nb:['bath','carwash','mud','foam','bubbles','wrap'],need:'A squirt of tear-free baby soap',step:'Swish the water with your hands to make bubbles.',safe:'Use tear-free soap and keep a clean wet cloth ready for eyes.',es:[['soap','jabón'],['bubbles','burbujas']]},
 {k:'scent',re:/lavender|scent|cinnamon|vanilla/,nb:['smell'],step:'Smell it together: “Mmm!” Name the smell.',safe:'Use real herbs or spices, not essential oils, around babies.'},
 {k:'colors',re:/colou?red|colou?rs?\b|rainbow/,a:'sensory art table blocks',nb:['drops','sort'],step:'Name the colors as they play: “Red! Blue! You found green!”',es:[['colors','colores']]},
 {k:'lights',re:/tea ?lights?|\bled\b|twinkle lights|(?<!flash)lights?\b(?! table)|candles?|glow/,a:'sensory table blocks art',nb:['light','flash'],need:'Battery tea lights or LED lights with screw-shut battery doors',step:'Dim the room and turn on the lights: “It glows!”',safe:'Battery doors must be screwed shut. Swallowed button batteries are an emergency.',es:[['light','luz']]},
 {k:'projector',re:/projector/,step:'Shine the projector on the wall and let them touch the pictures and their shadows.',safe:'Tuck the projector cord out of reach.'},
 {k:'hide',re:/hid(e|den|ing)|\bfind\b|bury|excavat/,a:'sensory table outdoor',nb:['peek','brushfind','treasure','photo'],step:'Hide things while they watch, then dig to find them: “Where did it go? There it is!”',es:[['where is it?','¿dónde está?']]},
 {k:'blocks',re:/blocks?|legos?/,a:'sensory table outdoor pretend art',nb:['stack','magna','homes','photo','docu','box','drop','kitchen'],step:'Add blocks to build with, hide or drive over.',es:[['block','bloque']]},
 {k:'tiles',re:/magna ?-?tiles?/,nb:['magna'],step:'Add magnet tiles to click together.',safe:'Throw out cracked magnet tiles.'},
 {k:'tubes',re:/tubes?|paper (towel )?rolls?|pipes?|gutters?/,nb:['ramp','scarfpull','photo'],step:'Send things through the tubes: “In the top... out the bottom!”'},
 {k:'rakes',re:/rakes?/,step:'Rake lines in it and smooth them flat again.'},
 {k:'shells',re:/shells?/,need:'Big seashells',step:'Hold a shell to your ear and listen.',safe:'Big shells only. Check for chips and sharp edges.',es:[['shell','concha']]},
 {k:'rocks',re:/\brocks?\b|stones?|pebbles?/,nb:['walk','nature'],step:'Line up and stack the rocks. Notice heavy, smooth and cold.',safe:'Rocks must be bigger than a toilet paper tube opening.',es:[['rock','piedra']]},
 {k:'lids',re:/\btops\b|\blids\b|jar rings|canning/,nb:['drop','fit','cause'],step:'Add lids and tops to stack, roll and drop in.'},
 {k:'scales',re:/scales?/,need:'A balance scale',step:'Fill each side of the scale and watch it tip: “Heavy!”',min:18},
 {k:'tongs',re:/tongs?|tweezers?|squeeze tools/,nb:['tongs','drops'],need:'Child-size tongs or jumbo tweezers',step:'Pick things up with the tongs: “Open, close, got it!”',min:24},
 {k:'droppers',re:/(eye ?)?droppers?|pipettes?/,nb:['drops','tongs'],need:'Jumbo droppers',step:'Squeeze the droppers to drip water or color.',min:18},
 {k:'food',re:/food|fruits?|veggies|vegetables|bananas?|apples?|bread/,a:'sensory table pretend art books',nb:['kitchen'],step:'Talk about the foods: “Banana! Do you eat bananas at home?”',es:[['food','comida']]},
 {k:'tortillas',re:/tortillas?/,nb:['kitchen'],step:'Pat and roll the tortillas, and talk about who makes tortillas at home.',es:[['tortilla','tortilla']]},
 {k:'flowers',re:/flowers?|petals?|carnations?|roses?|daisies|marigolds?/,nb:['nature','smell'],need:'Fresh, non-toxic flowers',step:'Smell the flowers and pull the petals: “Soft petals!”',safe:'Non-toxic flowers only. Skip daffodils, lily of the valley, foxglove and azalea.',es:[['flower','flor']]},
 {k:'leaves',re:/lea(f|ves)/,nb:['nature','walk','touch'],step:'Crunch the leaves and let them fall: “Crunch!”',es:[['leaf','hoja']]},
 {k:'sticks',re:/\bsticks?\b|pine ?cones?|bark|acorns?|wood (circles|rounds|cookies)/,nb:['nature','walk'],a:'sensory table blocks art',step:'Add sticks and pine cones to stir, stack and sort.',safe:'Check for sharp ends and splinters.'},
 {k:'music',re:/music|songs?|\bsing\b/,a:'sensory art table blocks outdoor pretend',nb:NOMUS.concat(['sandbox']),step:'Play music while they play, and sing along.'},
 {k:'spanish',re:/spanish|español|english and spanish/,nb:['spanish'],step:'Say the words in English and Spanish as you play (see the words below).'},
 {k:'boxes',re:/\bbox(es)?\b|tissue box/,a:'sensory table blocks pretend outdoor',nb:['box','drop','bearcircle','fit'],step:'Add boxes to go in and out of: “In the box! Out!”',es:[['box','caja']]},
 {k:'scarves',re:/scarf|scarves/,nb:['peek','scarfpull','dance'],need:'Thin scarves',step:'Wave a scarf high and low, then hide something under it: “Peek-a-boo!”',safe:'Thin scarves only, and stay close.',es:[['scarf','pañuelo']]},
 {k:'mirrors',re:/mirrors?/,nb:['mirror','iseeyou'],need:'Unbreakable mirrors',step:'Add a mirror: “Who is that? It’s you!”',safe:'Unbreakable mirrors only.',es:[['mirror','espejo']]},
 {k:'brushes',re:/brush(es)?/,a:'sensory table',nb:['brushfind','paint','waterpaint','watercolor'],step:'Brush across it and notice how it feels: “Swish, swish.”'},
 {k:'flash',re:/flashlights?/,nb:['flash'],step:'Shine a flashlight on it: “It glows!”',safe:'Battery doors screwed shut.'},
 {k:'pumpkins',re:/pumpkins?/,nb:['pumpkin'],step:'Add small pumpkins to pat, roll and compare: “Heavy!”',es:[['pumpkin','calabaza']]},
 {k:'grass',re:/grass/,nb:['nature','walk','touch'],step:'Feel the grass with hands and feet: “Tickly!”'},
 {k:'keys',re:/\bkeys\b/,nb:['byebye','cause'],step:'Jingle the keys: “Bye-bye! Going to work!”',safe:'Use toy keys or new keys: old metal keys can contain lead.',es:[['keys','llaves']]},
 {k:'phones',re:/phones?/,nb:['byebye','cause'],step:'Pretend to call: “Hello? Mama? I love you!”',safe:'Take the batteries out of old phones.',es:[['hello','hola']]},
 {k:'bags',re:/\bbags?\b(?! to)|purses?/,a:'pretend table outdoor',nb:['byebye'],step:'Fill the bags and carry them: “Bye-bye!”',safe:'Short straps only.'},
 {k:'blankets',re:/blankets?|felt squares as blankets/,nb:['dolls','babycircle','bearcircle'],step:'Tuck things under the blankets: “Night night.”',es:[['blanket','cobija']]},
 {k:'hats',re:/\bhats?\b/,nb:['hats'],step:'Add hats to put on and take off: “On! Off!”',es:[['hat','sombrero']]},
 {k:'doctor',re:/d(octo)?r\.? kit/,nb:['doctor'],step:'Add the doctor kit: listen to hearts and give bandages.'},
 {k:'loose',re:/loose parts/,nb:['treasure'],step:'Add loose parts to fill, mix and dump.',safe:'Loose parts must be bigger than a toilet paper tube opening.'},
 {k:'cultures',re:/other countries|many different countries|cultures?|from many places/,step:'Include things and music from your family’s cultures. Ask grandparents what they sang.'},
 {k:'foil',re:/tin ?-?foil|\bfoil\b/,need:'Aluminum foil, taped down',step:'Notice the shine and the crinkle. For paint, mix a drop of dish soap into it so it sticks to foil.'},
 {k:'cardboard',re:/cardboard/,a:'art',nb:['box'],step:'Paint or color on the cardboard. It is bumpy and strong.'},
 {k:'fabric',re:/fabric|\bfelt\b|cloth/,a:'art table sensory blocks',nb:['touch'],step:'Feel the fabric: soft, rough, smooth.'},
 {k:'tissue',re:/tissue paper/,a:'art',nb:['paper'],step:'Wet tissue paper bleeds its color: watch it spread.',safe:'Bleeding tissue paper stains hands and clothes.'},
 {k:'bumpy',re:/sand ?paper|bumpy paper|textured paper/,a:'art table',nb:['touch'],step:'Color on the bumpy paper and feel the crayon bump along.'},
 {k:'black',re:/black paper|half white and half black|black and white/,nb:['chalk'],step:'Bright colors pop on black paper, and it is easy for young eyes to see.',es:[['black','negro'],['white','blanco']]},
 {k:'white',re:/a little white|add white|shades of/,a:'art',step:'Add a little white to a color and watch it get lighter: “Light blue!”'},
 {k:'again',re:/again|from yesterday|keep trays for the next day|continue|add new colou?rs/,step:'Leave it out again: children go deeper on the second and third day.'},
 {k:'shapes',re:/shapes?|circles?|squares?|triangles?|\bstars?\b|hearts?/,a:'art table blocks',nb:['stencil','sort','drop'],step:'Name the shapes as they use them: “A circle! A star!”'},
 {k:'skin',re:/skin ?-?tones?|multicultural/,step:'Offer skin-tone crayons or paper, and talk about how each of us is beautiful.'},
 {k:'affirm',re:/affirmation|being brave|i like my ?self|i love my ?self|being great/,step:'Tell each twin something true and kind: “You are brave. You are loved.”',es:[['you are brave','eres valiente']]},
 {k:'whisk',re:/whisks?/,nb:['cause'],step:'Whisk it up: “Mix, mix, mix!”'},
 {k:'spray',re:/watering cans?|spray bottles?|squeeze bottles?/,nb:['water'],step:'Squeeze the spray bottle or tip the watering can: “Sprinkle, sprinkle!”'},
 {k:'buttons',re:/buttons?/,nb:['drop','pegs'],step:'Press the big buttons in, pull them out, and sort them.',safe:'Jumbo buttons only: none should fit through a toilet paper tube.'},
 {k:'string',re:/\bstring\b|\brope\b|ribbons?|yarn/,nb:['pegs','box'],safe:'Keep strings, ribbons and ropes under 12 inches.'},
 {k:'stickers',re:/stickers?/,nb:['tape'],step:'Peel and stick the stickers.',safe:'Stickers end up in mouths: use big ones and stay close.'},
 {k:'icey',re:/\bice\b|frozen/,nb:['ice'],step:'Add ice and feel the cold: “Brrr!”',es:[['ice','hielo']]},
 {k:'sandy',re:/\bsand\b(?! ?paper)/,a:'art table',nb:['sand','sandbox','brushfind'],step:'Mix in a little sand for a bumpy texture.'},
 {k:'lighttable',re:/light table/,nb:['light'],step:'Set it on the light table so it glows.'},
 {k:'wind',re:/\bwind\b/,a:'outdoor',nb:['walk'],step:'Notice the wind: watch it move the bubbles, leaves or scarves.'}
];

/* Bumps to the youngest age for harder fine motor and small parts. */
const BUMP=[[/tweezers?/,30],[/scissors|snip/,30],[/beading|lacing|string(ing)? beads|sewing cards|pony beads/,24],[/letters?|alphabet/,36],[/graph|predict|tally/,36],[/\bgems?\b|aquarium stones|marbles|sequins|glitter/,36],[/slime/,36],[/toothpicks/,48],[/vinegar|baking soda/,24],[/one foot|balance beams?|hopscotch/,24],[/magnifying/,24],[/pipe cleaners?/,15],[/hammers?|goggles/,30]];

/* ---------- More recipes for 2 to 5 year olds: letters, writing, science, math ---------- */
B.push(
{k:'letters',a:'writing table sensory books art',re:/\bletters?\b|alphabet|\babc'?s?\b|name (cards?|puzzles?|tracing)|(their|own|your) names?|first letter/,n:'Letters and names',g:'1 to 4 children',p:'10 min',m:'10 to 20 min',
 need:['Name cards: each twin’s name in big clear letters, with their photo','Letters to handle: magnetic, foam or wooden','A tray, the sensory table, or a cookie sheet','Something to write with: markers, crayons, or a finger in sand'],
 prep:['Make a name card for each twin, with a photo, and laminate it.','Pull out the first letter of each twin’s name and put them in the tray.'],
 do:['Find your own name card first. Point to the first letter: “That letter is in my name!”','Invite each twin to find their name and hold it.','Hunt for matching letters: “Can you find another M?”','Trace a letter slowly with a finger and say its sound.','Let them make marks their own way. Scribbles are writing too.','Notice letters names share: “Your name and your twin’s name both have an A!”'],
 say:['That’s your letter!','M says mmm','Your name has 4 letters','Who else has an M?'],es:[['letter','letra'],['name','nombre']],
 safe:['Magnetic letters must have their magnets sealed in. Swallowed magnets are an emergency.','Keep small letters away from children who mouth.'],
 baby:'Babies don’t need letters yet. Say their name often in a sing-song voice and show their photo.',tod:'Focus on their own name and first letter. Sing it: “M, M, M is for me!”',tidy:'Sort the letters back into a tin. Keep name cards where children can reach them.'},

{k:'write',a:'writing art table pretend',re:/\bwrit(e|ing)\b|journals?|clipboards?|scribbl|\btrac(e|ing)\b|pencils?|notebooks?|\blists?\b|\blabels?\b/,n:'Writing spot',g:'1 to 4 children',p:'5 min',m:'10 to 20 min',
 need:['Paper in different sizes, envelopes and sticky notes','Chunky crayons, markers and pencils','Clipboards (optional)','Name cards with photos'],
 prep:['Set out a few tools and some paper. Fewer choices means more writing.','Add one thing from this week’s theme: a card, a picture, a list to copy.'],
 do:['Sit and write yourself. Children copy what they see grown-ups do.','Say your words as you write: “I am writing a note to Grandma.”','Invite, don’t require: “Do you want to make a sign for your tower?”','Write down their words exactly as they say them, and read it back.','Treat every mark as writing: “Tell me about what you wrote.”'],
 say:['Tell me about it','What does it say?','I’ll write your words','You made a list!'],es:[['write','escribe'],['paper','papel'],['pencil','lápiz']],
 safe:['Pencils and markers stay out of mouths and ears.','Marker caps are a choking risk for young children: use markers with big or attached caps.'],
 baby:'Tape big paper down and give a chunky crayon. Marks happen by accident, and that is the start.',tod:'Offer clipboards to carry around the room, and “write” what they see.',tidy:'Put tools back in labeled cups. Hang their writing where everyone can see it.'},

{k:'look',a:'science sensory outdoor table',re:/magnif|observ|investigat|examine|look closely|science|scientists?|collections?|collect(ed|ing)?\b|specimens?|x-?rays?|microscopes?|binoculars|bug (jars?|catchers?|hunts?)/,n:'Look closely',g:'1 to 4 children',p:'10 min',m:'15 to 20 min',
 need:['Magnifying glasses, one per child if you can','Things to look at: leaves, rocks, shells, seeds, or bugs in a clear jar','Trays or egg cartons for sorting','Paper and pencils for drawing what they see (optional)'],
 prep:['Set the objects on trays with space around each one.','Try a magnifier yourself: hold it close to your eye and move the object.'],
 do:['Pick something up and look slowly. Wonder out loud: “I notice it has tiny lines.”','Hand them a magnifier and show how to bring it close.','Ask what they notice, then wait. Give them time to look.','Compare two things: “How are these the same? How are they different?”','Let them sort in their own way, then tell you their rule.','Draw or take a photo of what they found.'],
 say:['What do you notice?','I wonder...','Look closer','It’s bumpy!'],es:[['look','mira'],['leaf','hoja'],['rock','piedra']],
 safe:['Check collections for small pieces, sharp edges, berries and mushrooms.','Living creatures go back where they came from, gently, the same day.','Use plastic magnifiers, not glass.'],
 baby:'Hold one thing up close to see, touch and hear. Name it.',tod:'Give each twin a basket and go collecting. Look at your own hand through the magnifier.',tidy:'Return living things outside. Keep the best finds on a “discovery shelf.”'},

{k:'fizz',a:'science sensory art table',re:/baking soda|vinegar|fizz|volcano|sink (and|or) float|float (and|or) sink|dissolv|experiment|predict/,n:'Kitchen science',g:'2 to 4 children',p:'10 min',m:'15 to 20 min',
 need:['Baking soda in a shallow tray','Vinegar tinted with food coloring or liquid watercolor, in small cups or an ice tray','Droppers, pipettes or spoons','Towels and smocks'],
 prep:['Spread a thin layer of baking soda in each tray.','Pour a little colored vinegar into each cup.','Lay coffee filters under the baking soda if you want to keep the fizz prints.'],
 do:['Ask: “What do you think will happen?” Listen to every guess.','Squeeze a dropper of vinegar onto the baking soda. Listen and watch.','Let each twin try. Name what happens: “Fizz! Bubbles! Pop!”','Mix two colors on purpose and see what color the bubbles turn.','Talk about it: “When the vinegar touched the baking soda, it bubbled.”'],
 say:['What will happen?','Fizz!','Listen!','Try another color'],es:[['bubbles','burbujas'],['color','color']],
 safe:['Vinegar stings eyes: keep hands away from faces, with water and a cloth ready.','Not for children who mouth. Baking soda and vinegar are not snacks.'],
 baby:'Babies can watch from a lap as you drip the vinegar. The sound and bubbles are the show.',tod:'Use big droppers or spoons, and let them dump and pour.',tidy:'Rinse the leftover mush down the drain with lots of water. Dry the filters as art.'},

{k:'count',a:'math table blocks sensory outdoor',re:/count(ing)?\b|numbers?\b|how many|more (and|or) less|one to one|numerals?|\bdice\b|\bdie\b|tally|quantit|ten frames?/,n:'Counting together',g:'1 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Things to count: blocks, bears, buttons, acorns, cars','Cups, bowls or an egg carton','Number cards or a big foam die (optional)'],
 prep:['Set out a basket of counters and a few cups.','Start a small set, like 3 bears in a cup, to invite counting.'],
 do:['Count out loud as you play, touching each one: “One, two, three bears!”','Line them up and count again. Spread them out and count again: still three!','Ask: “How many do you think there are?” Then count to check.','Make two piles. Which has more? Which has less?','Use numbers all day: steps, snacks, people at the table.'],
 say:['One, two, three!','How many?','More!','Let’s count again'],es:[['one','uno'],['two','dos'],['three','tres'],['more','más']],
 safe:['Counters must pass the toilet paper tube test for children who mouth.'],
 baby:'Count fingers and toes during diapering, and count the steps as you climb.',tod:'Count to 3 together before everything: “One, two, three, jump!”',tidy:'Count the pieces back into the basket.'},

{k:'measure',a:'math science sensory table blocks outdoor',re:/measur|rulers?|tape measures?|\bscales?\b|balanc(e|ing) scales?|weigh|heav(y|ier)|lighter|how (tall|long|big)|taller|shorter|longest|compare (sizes?|lengths?)/,n:'Measure it',g:'1 to 4 children',p:'5 min',m:'15 to 20 min',
 need:['A balance scale, measuring cups, a tape measure, or blocks to measure with','Things to compare: pinecones, rocks, toys, even the twins!','Paper to record (optional)'],
 prep:['Set out the scale with two baskets of things to weigh.','Try it once so you know how it tips.'],
 do:['Hold two things, one in each hand, and wonder: “This one feels heavy!”','Put one in each side of the scale and watch it tip.','Ask: “Which side is heavier? How do you know?”','Measure with blocks or hands: “The table is 6 blocks long.”','Measure each other: lie down on paper, trace, and compare.'],
 say:['Heavy','Light','Taller!','Which is bigger?'],es:[['big','grande'],['little','pequeño'],['heavy','pesado']],
 safe:['Keep small weights and counters away from mouthers.'],
 baby:'Let babies lift things that are heavy and light: a full bottle, a scarf.',tod:'Fill two buckets and lift them: “This one is heavy!”',tidy:'Put the scale away level, with the baskets empty.'},

{k:'graph',a:'math science writing',re:/graph|\bcharts?\b|\bvot(e|ing)\b|survey|tally/,n:'Make a family graph',g:'Whole group',p:'10 min',m:'10 min',
 need:['A big sheet of paper with two or three columns','A picture or real object for each choice','A name card or photo for each of you, with tape'],
 prep:['Draw the chart with a picture at the bottom of each column.','Pick a question with two or three answers: “Apples or bananas?”'],
 do:['Ask the question at circle time or at the table. Include yourselves!','Each of you puts a photo or name in a column.','Count each column together.','Ask: “Which has more? Which has less? Are any the same?”','Hang it on the fridge.'],
 say:['Which one do you choose?','Let’s count','More of us chose...','The same!'],es:[['more','más'],['less','menos']],
 safe:['No special risks. Anyone may pass if they don’t want to choose.'],
 baby:'Babies are not ready for graphs. Hold up two things and notice which one they reach for.',tod:'Use real objects instead: put an apple in the bowl you like.',tidy:'Keep the graph up all week and talk about it again.'},

{k:'slime',a:'sensory science table',re:/slime/,n:'Slime',g:'2 to 4 children',p:'15 min',m:'20 to 30 min',
 need:['A common starting recipe: 1/2 cup white school glue, 1/2 teaspoon baking soda, and about 1 tablespoon contact lens solution (one that lists boric acid)','Food coloring (optional), or gems and sequins for “fancy slime”','Bowls, spoons and a picture recipe card','Cookie cutters, playdough scissors, dinosaurs or animals'],
 prep:['This is a starting point: add the contact solution a little at a time until the slime pulls away from the bowl.','Draw a picture recipe card: glue, baking soda, solution, stir.','Make a test batch yourself first.'],
 do:['Follow the picture card together, one step at a time: “First the glue.”','Let them pour and stir. Notice when it starts to change.','Knead it with your hands. It starts sticky and gets stretchy.','Stretch, poke, snip and press cookie cutters into it.','Ask how it feels on their body: “Which textures help you feel calm?”'],
 say:['Stretch it!','First, next, last','Sticky... stretchy!','How does it feel?'],es:[['sticky','pegajoso'],['stretch','estira']],
 safe:['For 3 to 5 year olds, with a grown-up close. Wash hands before and after.','The contact solution and baking soda stay with the grown-up. Not for children who mouth.','Skip glitter and gems with children who still put things in their mouths.'],
 baby:'Not for babies. Try taste-safe foam or oobleck instead.',tod:'Not for younger toddlers. Oobleck and cloud dough are safer if tasted.',tidy:'Store in a rigid airtight container. Vinegar gets slime out of fabric.'},

{k:'gelatin',a:'sensory science',re:/gelatin|jell-?o|knox/,n:'Gelatin rescue',g:'2 to 4 children',p:'15 min, plus setting overnight',m:'15 to 30 min',
 need:['Clear unflavored gelatin, made the night before by the package directions','Plastic bugs or animals, too big to swallow','A pan, molds or the sensory table','Spoons, scoops, tongs and a bowl of water'],
 prep:['The night before, make the gelatin, pour it into the pan, and press the toys in.','Chill overnight until firm.','Turn it out into the table, or leave it in the pan.'],
 do:['Poke it and watch it jiggle: “Wobble, wobble!”','Wonder: “How can we get the bug out?”','Dig, scoop and squeeze. Name what they do.','Wash the rescued animals in the bowl of water.','Notice how it changes: softer and wetter as they play.'],
 say:['Jiggle!','Cold','Rescue the bug!','Squish'],es:[['cold','frío'],['bug','bicho']],
 safe:['Gelatin is taste-safe, but the toys inside must be too big to swallow.','Some families avoid animal products: agar works instead.'],
 baby:'Give a small piece on a high chair tray to poke and squeeze.',tod:'Hide toys at different depths and use tongs to pull them out.',tidy:'Scrape the gelatin into the trash, not the drain. Wash the toys.'},

{k:'moonsand',a:'sensory outdoor',re:/moon ?sand|magic sand|kinetic sand/,n:'Magic sand',g:'2 to 4 children',p:'10 min',m:'15 to 30 min',
 need:['Magic sand: 8 cups sand and 1 cup baby oil','Or moon sand: sand mixed with cornstarch','Spoons, small containers, muffin liners and popsicle sticks','Battery tea lights for a pretend party (optional)'],
 prep:['Mix the sand and baby oil with your hands until it holds a shape when squeezed.','Or mix sand and cornstarch, adding a little water until it packs.','Spread it in the table or on trays.'],
 do:['Pack a cup and flip it: “A cake!”','Let them mold, poke and smooth. It holds shapes better than plain sand.','Add muffin liners and tea lights and throw a pretend party.','Sing “Happy birthday” to whoever wants a turn.'],
 say:['Pack it in','Flip!','A cake!','Smooth'],es:[['sand','arena'],['cake','pastel']],
 safe:['Baby oil must not be swallowed: not for children who still mouth. Give them cloud dough made with vegetable oil.','Tea lights must have screw-shut battery doors.'],
 baby:'Use cloud dough (flour and vegetable oil) instead. It is safer to taste.',tod:'Give big molds and spoons. Packing and flipping is the whole game.',tidy:'Cover and store it. It keeps for weeks.'},

{k:'pulp',a:'sensory art science',re:/paper[- ]?making|paper pulp|make (new )?paper|recycl/,n:'Making paper',g:'2 to 4 children',p:'15 min, plus soaking',m:'30 min, plus a day to dry',
 need:['Scrap paper, torn or shredded','Water in the sensory table or tubs','Potato mashers (a blender, run only by a grown-up, makes it finer)','A mesh screen, sponges, and white felt or cloth'],
 prep:['Tear paper into small pieces. Children can help.','Soak the paper in water for an hour or overnight.'],
 do:['Scoop, mix, pour and mash the paper into mush (pulp).','Spread a layer of pulp on the screen and let the water drain.','Press out extra water with a sponge.','Lay felt or cloth on top and press again.','Flip the screen so the wet paper drops onto the felt.','Dry it in the sun for about a day.','Draw or write on your new paper. Talk about reuse and recycle.'],
 say:['Mash, mash','Squeeze the water out','We made paper!','Recycle'],es:[['paper','papel'],['water','agua']],
 safe:['Stay close while there is water. Drain and sanitize the table after.','Only a grown-up uses a blender.'],
 baby:'Babies can pat a tray of wet paper mush, with close watching for mouthing.',tod:'Tearing and mashing is the fun part. Make one sheet together.',tidy:'Strain the leftover pulp into the trash. Never pour it down a drain.'},

{k:'chalkmush',a:'sensory art outdoor',re:/chalk mush|mash(ed|ing)? (the )?chalk|(soak|wet)(ed)? chalk|chalk (in|and) water|chalk paint/,n:'Chalk mush',g:'2 to 4 children',p:'5 min, plus soaking',m:'15 to 30 min',
 need:['Leftover pieces of sidewalk chalk','A little water in the table or tubs','Potato mashers and spoons','Paintbrushes and paper, or the sidewalk'],
 prep:['Soak the chalk pieces in a small amount of water for a few minutes.'],
 do:['Mash the chalk with potato mashers. Notice it getting soft.','Talk about the colors combining: darker, lighter.','Scoop the mush and paint with it on paper or the sidewalk.','Watch it dry. Is the color the same when it’s dry?'],
 say:['Mash!','It’s getting soft','Darker','Lighter'],es:[['chalk','tiza'],['water','agua']],
 safe:['Chalk is not food. Stay close with mouthers.','Wet chalk stains clothes a little: smocks help.'],
 baby:'Let babies paint with plain water on dark paper instead.',tod:'Mashing is great heavy work. Give big mashers and let them go.',tidy:'Let it dry, then sweep it up, or hose it off the sidewalk.'},

{k:'cook',a:'table science sensory',re:/\bcook(ing)?\b|recipes?\b|\bbak(e|ing)\b|smoothies?|muffins?|pancakes?|tortillas?|salsa|guacamole|popcorn|ants on a log|snack prep|make (a )?snack/,n:'Cooking together',g:'2 to 4 children',p:'15 min',m:'15 to 30 min',
 need:['A simple recipe, with a picture card for each step','Child-size bowls, spoons and plastic knives','The ingredients, one portion per child','Aprons and a clean table'],
 prep:['Wash the table and everyone’s hands for 20 seconds.','Check the allergy list. Set out each twin’s own portion.','Make picture cards: first, next, last.'],
 do:['Read the picture recipe together: “First we wash. Next we mix. Last we eat!”','Let the twins do the real work: pour, stir, peel, spread, tear.','Talk about how it smells, feels and looks as it changes.','Each twin makes, serves and eats their own portion.','Use a family recipe, or one from a grandparent.'],
 say:['Stir, stir','First, next, last','Smell it','¡Qué rico!'],es:[['cook','cocina'],['eat','come'],['yummy','¡qué rico!']],
 safe:['Check allergies every time, and post choking first aid nearby.','Each twin prepares and eats only their own portion.','Hot food and appliances stay with the grown-up.','Food for babies must be soft and cut small, or mashed.'],
 baby:'Mash a banana or stir yogurt together. Let them touch, smell and taste.',tod:'Give real jobs: peel the banana, tear the lettuce, pour the cup.',tidy:'Everyone helps wipe the table and carry bowls to the sink.'},

{k:'story',a:'books music pretend',re:/story ?(acting|telling|gathering|baskets?|tables?)|act(ing)? (it )?out|re-?tell|felt ?boards?|flannel ?boards?|puppet show/,n:'Story acting',g:'Small or whole group',p:'5 min',m:'10 to 15 min',
 need:['A favorite story the twins know well','A few simple props, puppets or felt pieces','Open floor space for a stage'],
 prep:['Pick a short story with a few characters and lines that repeat.','Gather one prop for each character.'],
 do:['Read or tell the story once.','Hand out the props: “Who wants to be the bear?” Grown-ups can play parts too.','Tell it again while the twins act it out.','Pause before the repeating line and let them say it.','Let a child tell the story their own way, and write down their words.'],
 say:['Once upon a time','Who will you be?','What happens next?','The end!'],es:[['story','cuento'],['bear','oso']],
 safe:['Everyone who wants a part gets one. Watching is welcome too.'],
 baby:'Babies love the same story told close to their face, with a puppet.',tod:'Keep it to one or two actions: stomp like the bear, knock on the door.',tidy:'Put the props in the story basket with the book.'},

{k:'cutting',a:'art table writing sensory',re:/scissors|cutting|\bsnip|\bcut\b/,n:'Snip and cut',g:'1 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Child-safe loop scissors or training scissors','Things to cut: strips of paper, straws, playdough, feathers','A tray or bin to catch the pieces'],
 prep:['Cut paper into thin strips so one snip cuts all the way through.','Set out one pair of scissors per seat.'],
 do:['Show how to hold them: thumb on top, “thumbs up.”','Snip a strip in one cut and let the piece fall: “Snip!”','Hold the paper steady with your helper hand.','Let them snip at their own pace. Tiny pieces are a win.','Save the pieces for collage.'],
 say:['Thumbs up','Open, close','Snip!','Helper hand holds'],es:[['cut','corta'],['scissors','tijeras']],
 safe:['Sit down to cut, and stay close.','Loop or training scissors for beginners. Walk with blades pointing down.'],
 baby:'Not for babies. Let them tear paper instead.',tod:'Tear paper and snip playdough with playdough scissors first.',tidy:'Count the scissors back into their cup.'},

{k:'beads',a:'table blocks math art sensory',re:/\bbeads?\b|lacing|thread(ing)?|string(ing)? (beads|cheerios|pasta)|sewing cards/,n:'Threading and lacing',g:'1 to 4 children',p:'5 min',m:'10 to 15 min',
 need:['Big wooden beads, spools, or pasta tubes','Laces with stiff tips, or pipe cleaners','A tray for each twin'],
 prep:['Knot a bead at the end of each lace so the others don’t slide off.','Fold the sharp ends of pipe cleaners into little loops.'],
 do:['Thread one bead slowly while they watch: “In the hole... pull it through!”','Hand them the lace, and hold the bead steady if they want help.','Let them pull beads off too. Taking apart is good work.','Count the beads, or make a pattern: red, blue, red, blue.'],
 say:['In the hole','Pull it through','One more','Red, blue, red'],es:[['in','adentro'],['out','afuera']],
 safe:['Beads must be too big to swallow for children who mouth.','Laces and strings under 12 inches, and never around necks.'],
 baby:'Babies can pull big rings off a post, or off a pipe cleaner standing in a jar.',tod:'Use pipe cleaners: they are stiff and easy to thread.',tidy:'Slide the beads off into the basket.'},

{k:'portrait',a:'art writing',re:/self[- ]?portraits?|portraits?|draw (yourself|your family|a picture of (yourself|your family))/,n:'Self-portraits',g:'1 to 4 children',p:'5 min',m:'15 to 20 min',
 need:['Unbreakable mirrors','Paper, crayons and markers, including skin-tone colors','A photo of each twin (optional)'],
 prep:['Set a mirror at each seat.','Put out skin-tone crayons and markers with the other colors.'],
 do:['Look in the mirror together: “I see your brown eyes and curly hair.”','Invite them to draw what they see.','Let it look however it looks. Scribbles and circles count.','Ask them to tell you about it, and write their words exactly.','Hang the portraits at child height, with their photos.'],
 say:['What do you see?','Your eyes are...','Tell me about it','That’s you!'],es:[['face','cara'],['eyes','ojos'],['hair','pelo']],
 safe:['Shatterproof mirrors only.'],
 baby:'Babies look in the mirror and pat their reflection. Name their face parts.',tod:'Give big paper and a mirror. One circle can be a whole face.',tidy:'Date the portraits. Do it again in spring and compare.'},

{k:'realmud',a:'outdoor sensory science',re:/mud ?(kitchen|pies?|pit|painting|play|bricks?)|\bmud\b|\bmuddy\b/,n:'Mud play',g:'2 to 4 children',p:'10 min',m:'20 to 40 min',
 need:['Dirt or garden soil (check it for sharp things)','Water in buckets or a watering can','Pots, pans, pie tins, spoons and muffin tins','Shovels, sticks and stones','Old clothes or smocks, and a hose or wash bin for after'],
 prep:['Pick a spot outside, or put dirt in the sensory table.','Stir in water a little at a time until it is sticky and squishy.','Set out the kitchen tools and a wash bin.'],
 do:['Squish your hands in first and show your delight: “Squishy mud!”','Stir up mud soup and bake mud pies in the tins.','Let them add sticks, leaves and stones as decorations.','Name what they make and how it feels: thick, gooey, drippy, heavy.','Wash the tools and hands together at the end. That is part of the play.'],
 say:['Squish!','Mud pie!','Stir the soup','Gooey'],es:[['mud','lodo'],['dirt','tierra'],['water','agua']],
 safe:['Check the dirt for glass, sharp things and animal mess first.','Wash hands for 20 seconds after play.','Babies will taste it: keep their share small and stay close.'],
 baby:'Set a small tray of soft wet mud on a blanket and let them pat it.',tod:'Give a pot and a big spoon: stirring and pouring mud is the whole job.',tidy:'Hose off the tools and let them dry in the sun. Change into dry clothes.'},

{k:'listening',a:'books music',re:/listening (center|station)|books to listen|audio ?books?|headphones/,n:'Listening spot',g:'1 to 3 children',p:'5 min',m:'10 to 15 min',
 need:['A player with read-along books or songs','Child-size headphones, or a speaker turned low','The matching books','Cushions'],
 prep:['Load the story and check that the volume is low.','Set out one book per child.'],
 do:['Show how to start, stop, and turn the page at the beep.','Sit with them for the first one.','Let them choose and replay.','Ask afterward: “What was your favorite part?”'],
 say:['Turn the page','What did you hear?','Again?','Your favorite part?'],es:[['listen','escucha'],['book','libro']],
 safe:['Keep the volume low and tuck cords away.'],
 baby:'Babies listen best to your voice. Sing and read face to face.',tod:'Use a speaker instead of headphones, and listen together.',tidy:'Hang the headphones on hooks and put books back in the bin.'}
);
Object.assign(AGE,{realmud:[9,12,60],letters:[30,36,60],write:[18,30,60],look:[18,24,60],fizz:[24,30,60],count:[18,30,60],measure:[24,30,60],graph:[36,42,60],slime:[36,42,60],gelatin:[12,18,60],moonsand:[24,30,60],pulp:[24,36,60],chalkmush:[24,30,60],cook:[18,30,60],story:[24,36,60],cutting:[30,36,60],beads:[24,30,60],portrait:[24,36,60],listening:[24,36,60],wonder:[12,24,60],mathplay:[12,24,60],marks:[12,24,60]});
Object.assign(PRE,{realmud:'Run a mud bakery: write a menu, take orders and count the pies.',letters:'Spell their whole name with letters, then their twin’s name. Count the letters in each.',write:'Make a list together (groceries, people to call, a plan), then let them write their own.',look:'Keep a science journal: draw what you see, and write or dictate one thing you noticed.',fizz:'Keep score of guesses: draw what you predicted, then what really happened.',count:'Roll a die and count out that many. Write the number on a sticky note.',measure:'Make it balance: add things to the light side until both sides are even, and record it.',graph:'Let a child ask the question and run the graph.',slime:'Change one thing (more solution, less glue) and compare the two slimes.',gelatin:'Predict which tool works best: a spoon, tongs, or a dropper of warm water.',moonsand:'Build a town or a birthday party, and tell its story.',pulp:'Mix flower petals or seeds into the pulp, and plant the seed paper later.',chalkmush:'Mix two colors of mush on purpose. Predict the new color first.',cook:'Draw the recipe on 3 cards (first, next, last) and cook it again together another day.',story:'Let the twins dictate their own stories, then act them out at circle.',cutting:'Cut along a thick line: straight, then zigzag, then curvy.',beads:'Copy a pattern card, or string as many beads as the number on a card.',portrait:'Mix paint to match their own skin color, and compare fall and spring portraits.',listening:'Record them retelling the story, and add their recording to the listening basket.'});
Object.assign(PREA,{science:'Predict first, then test it, and draw what happened.',math:'Count, compare and record it with tally marks.',writing:'Write down their words, then let them copy one word.'});

/* Fallbacks for the newer areas. */
FB.science={k:'wonder',n:'Wonder and investigate',g:'2 to 4 children',p:'10 min',m:'15 to 20 min',
 need:['The materials named in the activity','Magnifying glasses, trays and cups','Paper and pencils for drawing what they notice'],
 prep:['Set out the materials with space for each twin.','Try it yourself first so you know what might happen.'],
 do:['Start with a question: “I wonder what will happen if...”','Let them explore before you explain anything.','Notice out loud: “You saw it change!”','Ask them to guess, try it, then talk about what happened.','Draw or photograph what they found.'],
 say:['I wonder...','What do you notice?','What happened?','Let’s try again'],es:[['look','mira'],['why','por qué']],
 safe:['Check materials for small parts and anything that shouldn’t be tasted.'],
 baby:'Let babies touch, hear and watch while you name what happens.',tod:'Give them real tools: scoops, droppers, magnifiers.',tidy:'Clean up together, and keep the best finds on a discovery shelf.'};
FB.math={k:'mathplay',n:'Math play',g:'1 to 4 children',p:'5 min',m:'10 to 20 min',
 need:['The materials named in the activity','Things to count and sort: blocks, bears, buttons, nature','Cups, trays or an egg carton'],
 prep:['Set out a small amount, sorted into a few cups, to invite play.'],
 do:['Play alongside them and use math words: more, less, big, small, first, next.','Count out loud as you touch each piece.','Ask: “How many do you think?” Then check together.','Sort them, and ask them to tell you their rule.','Make a pattern and see if they keep it going.'],
 say:['How many?','More or less?','What comes next?','Let’s count'],es:[['one','uno'],['two','dos'],['more','más']],
 safe:['Counters must be too big to swallow for children who mouth.'],
 baby:'Count fingers and toes, and say “more?” before each bite or song.',tod:'Count to 3 together, and sort by one thing: color or size.',tidy:'Sort the pieces back into their cups.'};
FB.writing={k:'marks',n:'Marks and writing',g:'1 to 4 children',p:'5 min',m:'10 to 20 min',
 need:['The materials named in the activity','Paper, chunky crayons, markers, pencils','Name cards with photos'],
 prep:['Set out a few tools and some paper. Add one thing from this week’s theme.'],
 do:['Sit and write yourself. Say your words as you write.','Invite them to join: “Do you want to write a note too?”','Every mark counts as writing: “Tell me what it says.”','Write their words down exactly, and read them back.','Hang their writing low, where they can see it.'],
 say:['Tell me about it','What does it say?','I’ll write your words','You wrote your name!'],es:[['write','escribe'],['name','nombre']],
 safe:['Pencils and markers stay out of mouths and ears. Use big caps.'],
 baby:'Tape paper down and give a chunky crayon. Accidental marks are the start.',tod:'Give clipboards to carry around and “write” what they see.',tidy:'Put tools back in labeled cups.'};
NOMUS.push('story','listening');

/* Area aliases: the newer areas can use recipes from nearby areas. */
const ALIAS={science:'science sensory table outdoor',math:'math table blocks',writing:'writing art table books'};

/* ---------- Songs: words for traditional songs, moves for the rest ---------- */
const S=[
 {k:'twinkle',re:/twinkle|little star/,n:'Twinkle, Twinkle, Little Star',w:'Twinkle, twinkle, little star, / How I wonder what you are. / Up above the world so high, / Like a diamond in the sky. / Twinkle, twinkle, little star, / How I wonder what you are.',mv:'Open and close your hands to twinkle. Reach up high for “up above,” and make a diamond with your fingers.'},
 {k:'rowboat',re:/row,? row|row your boat|rowing/,n:'Row, Row, Row Your Boat',w:'Row, row, row your boat, / Gently down the stream. / Merrily, merrily, merrily, merrily, / Life is but a dream.',mv:'Sit facing a child, hold hands and rock forward and back. Rock babies gently in your lap.'},
 {k:'wheels',re:/wheels on the bus/,n:'The Wheels on the Bus',w:'',mv:'Roll your arms for the wheels, swish your arms for the wipers, push a pretend horn, and bounce for the people going up and down. Let the twins pick the next verse.'},
 {k:'itsy',re:/itsy|ara[ñn]a peque|spider song|water ?spout/,n:'Itsy Bitsy Spider',w:'The itsy bitsy spider climbed up the water spout. / Down came the rain and washed the spider out. / Out came the sun and dried up all the rain, / And the itsy bitsy spider climbed up the spout again.',es:'In Spanish: “La araña pequeñita subió, subió, subió...”',mv:'Climb your fingers up, wiggle them down for rain, make a big circle for the sun, then climb again.'},
 {k:'oldmac',re:/old mc ?donald|e-?i-?e-?i/,n:'Old MacDonald Had a Farm',w:'Old MacDonald had a farm, E-I-E-I-O. / And on that farm he had a cow, E-I-E-I-O. / With a moo moo here and a moo moo there, / Here a moo, there a moo, everywhere a moo moo. / Old MacDonald had a farm, E-I-E-I-O.',mv:'Hold up an animal toy or picture for each verse. Let the twins choose the next animal.'},
 {k:'happy',re:/if you('| a)re (happy|sad|mad)|happy and you know/,n:'If You’re Happy and You Know It',w:'If you’re happy and you know it, clap your hands. (clap clap) / If you’re happy and you know it, clap your hands. (clap clap) / If you’re happy and you know it, then your face will surely show it. / If you’re happy and you know it, clap your hands. (clap clap)',mv:'Add feelings verses: sad, say “boo hoo”; mad, stomp your feet; scared, hide your eyes; calm, take a breath.'},
 {k:'headsh',re:/head,? shoulders|cabeza,? hombros/,n:'Head, Shoulders, Knees and Toes',w:'Head, shoulders, knees and toes, knees and toes. / Head, shoulders, knees and toes, knees and toes. / And eyes and ears and mouth and nose. / Head, shoulders, knees and toes, knees and toes.',es:'In Spanish: “Cabeza, hombros, rodillas y pies.”',mv:'Touch each part as you sing. Go slow, then fast, then whisper it.'},
 {k:'ducks',re:/(\d|five|three|two) little ducks|little ducks went/,n:'Five Little Ducks',w:'Five little ducks went out one day, / Over the hill and far away. / Mother duck said, “Quack, quack, quack, quack,” / But only four little ducks came back.',mv:'Hold up fingers and fold one down each verse. Swap in your family’s names: “Five little friends went out one day.”'},
 {k:'monkeys',re:/little monkeys|monkeys jumping/,n:'Five Little Monkeys',w:'Five little monkeys jumping on the bed, / One fell off and bumped his head. / Mama called the doctor, and the doctor said, / “No more monkeys jumping on the bed!”',mv:'Bounce five fingers on your palm, rub your head, pretend to call, and wag a finger.'},
 {k:'ants',re:/ants go marching/,n:'The Ants Go Marching',w:'The ants go marching one by one, hurrah, hurrah! / The ants go marching one by one, hurrah, hurrah! / The ants go marching one by one, the little one stops to suck his thumb, / And they all go marching down to the ground, to get out of the rain. / Boom, boom, boom!',mv:'March in place, stop for the little one, and stomp on “boom, boom, boom.”'},
 {k:'thumbkin',re:/thumbkin/,n:'Where Is Thumbkin?',w:'Where is Thumbkin? Where is Thumbkin? / Here I am! Here I am! / How are you today, sir? Very well, I thank you. / Run away. Run away.',mv:'Hide your hands behind your back, then bring out one thumb, then the other. Make them talk to each other.'},
 {k:'openshut',re:/open,? shut/,n:'Open, Shut Them',w:'Open, shut them, open, shut them, / Give a little clap, clap, clap. / Open, shut them, open, shut them, / Put them in your lap, lap, lap.',mv:'Open and close your hands, clap, and fold them in your lap. Great for settling at circle.'},
 {k:'ramsam',re:/ram[- ]?sam/,n:'A Ram Sam Sam',w:'A ram sam sam, a ram sam sam, / Guli guli guli guli guli, ram sam sam. / A rafi, a rafi, / Guli guli guli guli guli, ram sam sam.',mv:'Pat your knees on “ram sam sam,” roll your hands on “guli guli,” and lift your arms up high on “rafi.”'},
 {k:'ring',re:/ring around|rosie/,n:'Ring Around the Rosie',w:'Ring around the rosie, / A pocket full of posies. / Ashes, ashes, / We all fall down!',mv:'Hold hands in a circle, walk around, and fall down gently on the last line.'},
 {k:'mulberry',re:/this is the way|mulberry/,n:'This Is the Way',w:'This is the way we wash our hands, wash our hands, wash our hands. / This is the way we wash our hands, so early in the morning.',mv:'Swap in any routine: wash the baby, sweep the floor, stir the soup, put on our shoes.'},
 {k:'patacake',re:/pat-?a-?cake/,n:'Pat-a-Cake',w:'Pat-a-cake, pat-a-cake, baker’s man, / Bake me a cake as fast as you can. / Roll it and pat it and mark it with a B, / And put it in the oven for baby and me.',mv:'Clap hands with a child, roll your hands, draw a letter on their palm, and pretend to slide it in the oven.'},
 {k:'rainrain',re:/rain,? rain/,n:'Rain, Rain, Go Away',w:'Rain, rain, go away, / Come again another day. / Little children want to play. / Rain, rain, go away.',mv:'Wiggle fingers down like rain, then wave it away.'},
 {k:'teddy',re:/teddy bear,? teddy bear/,n:'Teddy Bear, Teddy Bear',w:'Teddy bear, teddy bear, turn around. / Teddy bear, teddy bear, touch the ground. / Teddy bear, teddy bear, show your shoe. / Teddy bear, teddy bear, that will do!',mv:'Do each move, or have the twins move their own bears.'},
 {k:'blackbirds',re:/black ?birds/,n:'Two Little Blackbirds',w:'Two little blackbirds sitting on a hill, / One named Jack and one named Jill. / Fly away, Jack! Fly away, Jill! / Come back, Jack! Come back, Jill!',mv:'One finger up on each hand. Fly them behind your back and bring them back. Use the twins’ names instead of Jack and Jill.'},
 {k:'morewe',re:/more we get together|cuanto m[aá]s/,n:'The More We Get Together',w:'The more we get together, together, together, / The more we get together, the happier we’ll be. / ’Cause your friends are my friends, and my friends are your friends. / The more we get together, the happier we’ll be.',mv:'Sway side to side holding hands, and point to each other on “your friends are my friends.”'},
 {k:'pollitos',re:/pollitos/,n:'Los Pollitos Dicen',w:'Los pollitos dicen pío, pío, pío, / cuando tienen hambre, cuando tienen frío. / La gallina busca el maíz y el trigo, / les da la comida y les presta abrigo.',mv:'Flap your wings for “pío,” rub your tummy for hungry, and hug yourself for cold.'},
 {k:'decolores',re:/de colores/,n:'De Colores',w:'',mv:'A traditional Spanish song about colors in spring. Hold up a colored scarf for each color you name, and sway.'},
 {k:'teapot',re:/tea ?pot/,n:'I’m a Little Teapot',w:'',mv:'One hand on your hip for the handle, the other arm out for the spout. Tip over on “pour me out.”'},
 {k:'hokey',re:/ho[ck]ey[- ]?po[ck]ey/,n:'The Hokey Pokey',w:'',mv:'Stand in a circle. Put one body part in, take it out, shake it all about, and turn yourself around.'},
 {k:'happysong',re:/pharr?ell|"happy"|happy by/,n:'Happy (recorded song)',w:'',mv:'Play the recording and dance. Clap on the beat, and freeze when you pause it.'},
 {k:'micuerpo',re:/mi cuerpo/,n:'Mi Cuerpo',w:'',mv:'Move each body part as you name it in Spanish: cabeza, manos, pies, and then the whole body: cuerpo.'},
 {k:'downbay',re:/down by the bay/,n:'Down by the Bay',w:'Down by the bay, where the watermelons grow, / Back to my home I dare not go. / For if I do, my mother will say, / “Did you ever see a goose kissing a moose?” / Down by the bay.',mv:'Make up silly rhymes together: “a cat wearing a hat,” “a bear combing his hair.”'},
 {k:'abc',re:/abc'?s? song|alphabet song|sing (the )?abc/,n:'The Alphabet Song',w:'A B C D E F G, / H I J K L M N O P, / Q R S, T U V, / W X, Y and Z. / Now I know my ABCs, / Next time won’t you sing with me?',mv:'Point to letters on a chart as you sing, slowly.'},
 {k:'baa',re:/baa,? baa|black sheep/,n:'Baa, Baa, Black Sheep',w:'Baa, baa, black sheep, have you any wool? / Yes sir, yes sir, three bags full. / One for the master, one for the dame, / And one for the little boy who lives down the lane.',mv:'Hold up three fingers for three bags. Pass around wool or a soft blanket to feel.'},
 {k:'hush',re:/hush,? little baby|lullab/,n:'Hush, Little Baby',w:'Hush, little baby, don’t say a word, / Mama’s going to buy you a mockingbird. / And if that mockingbird won’t sing, / Mama’s going to buy you a diamond ring.',mv:'Rock a baby or a doll slowly. Sing softly and slow your breathing.'}
];
const SDEF=['openshut','happy','rowboat'];

/* ---------- Yoga poses ---------- */
const P=[
 {k:'tree',re:/\btrees?\b/,n:'Tree',how:'Stand tall, rest one foot against the other ankle, and reach your arms up like branches. Sway in the wind.',es:['tree','árbol']},
 {k:'cat',re:/\bcats?\b|kitty/,n:'Cat',how:'On hands and knees, round your back up high and tuck your chin: “Meow.”',es:['cat','gato']},
 {k:'cow',re:/\bcows?\b/,n:'Cow',how:'On hands and knees, let your tummy drop and lift your head: “Moo.”',es:['cow','vaca']},
 {k:'dog',re:/down(ward)? dog|\bdogs?\b|pupp(y|ies)/,n:'Dog',how:'Hands and feet on the floor, bottom up high like a mountain. Wag your tail.',es:['dog','perro']},
 {k:'butterfly',re:/butterfl/,n:'Butterfly',how:'Sit, press the bottoms of your feet together, and flap your knees like wings.',es:['butterfly','mariposa']},
 {k:'frog',re:/frogs?/,n:'Frog',how:'Squat low with hands on the floor between your feet. Hop up: “Ribbit!”',es:['frog','rana']},
 {k:'snake',re:/snakes?|cobra|slither/,n:'Snake',how:'Lie on your tummy, hands under your shoulders. Lift your chest and hiss.',es:['snake','serpiente']},
 {k:'turtle',re:/turtles?|\btuck\b/,n:'Turtle',how:'Sit with knees bent, slide your arms under your knees, and tuck your head down into your shell.',es:['turtle','tortuga']},
 {k:'mouse',re:/child'?s pose|mouse|rest(ing)? pose|tiny ball/,n:'Little mouse',how:'Kneel, fold forward, and rest your forehead on the floor. Breathe slowly.',es:['mouse','ratón']},
 {k:'star',re:/\bstars?\b/,n:'Star',how:'Stand with legs wide and arms out wide like a big star. Twinkle your fingers.',es:['star','estrella']},
 {k:'mountain',re:/mountain/,n:'Mountain',how:'Stand tall and still, feet together, arms by your sides. Strong like a mountain.',es:['mountain','montaña']},
 {k:'happybaby',re:/happy baby/,n:'Happy baby',how:'Lie on your back, hold your feet, and rock side to side.',es:['happy baby','bebé feliz']},
 {k:'fish',re:/\bfish\b/,n:'Fish',how:'Lie on your tummy and swim your arms and legs, or lie on your back and lift your chest.',es:['fish','pez']},
 {k:'bird',re:/\bbirds?\b|airplane|\bplanes?\b|flamingo/,n:'Bird',how:'Stand on one foot (or two!) and stretch your arms out wide like wings.',es:['bird','pájaro']},
 {k:'bridge',re:/bridges?/,n:'Bridge',how:'Lie on your back with knees bent, and lift your hips. Cars can drive under!',es:['bridge','puente']},
 {k:'boat',re:/\bboats?\b/,n:'Boat',how:'Sit, lean back a little, and lift your feet. Rock and row.',es:['boat','barco']},
 {k:'bear',re:/\bbears?\b/,n:'Bear walk',how:'Walk on hands and feet with your bottom up high.',es:['bear','oso']},
 {k:'lion',re:/\blions?\b/,n:'Lion',how:'Kneel, open your mouth wide, stick out your tongue, and roar out your breath.',es:['lion','león']}
];
const PDEF=['turtle','cat','tree'];

/* ---------- Book tips ---------- */
const BK=[
 [/brown bear/,'Brown Bear, Brown Bear','Pause before each animal and let them call it out. Hand out animal cards so each twin holds theirs up when it comes.'],
 [/goodnight moon/,'Goodnight Moon','Read it slow and quiet. At the end, say goodnight to things in your own room.'],
 [/more,? more,? more/,'More, More, More Said the Baby','Lift, swing, kiss toes or rock a baby as you read each part.'],
 [/hungry caterpillar/,'The Very Hungry Caterpillar','Poke a finger through the holes. Count the foods, and set out real fruit to touch.'],
 [/busy spi/,'The Very Busy Spider','Trace the raised web with a finger, and make each animal’s sound.'],
 [/grumpy lady ?bug|grouchy lady ?bug/,'The Grouchy Ladybug','Use a grumpy voice and a kind voice. Talk about times we feel grumpy.'],
 [/owl bab(y|ies)/,'Owl Babies','Talk about missing grown-ups: “Mommy comes back.” Act it out with owl puppets.'],
 [/llama llama/,'Llama Llama','Pause on the worried pages and name the feeling. Hug a lovey while you read.'],
 [/kissing hand/,'The Kissing Hand','At the end, offer to kiss or draw a heart on each twin’s palm, if they say yes.'],
 [/pete the cat/,'Pete the Cat','Sing the repeating line together, and change the shoe color with crayons or felt.'],
 [/chicka/,'Chicka Chicka Boom Boom','Stack letters up a paper tree and let them fall at the “boom.”'],
 [/napping house/,'The Napping House','Pile stuffed animals on a pillow as you read, then let them topple.'],
 [/bear hunt/,'We’re Going on a Bear Hunt','Act it out: swish through the grass, squelch through the mud, tiptoe into the cave.'],
 [/stellaluna/,'Stellaluna','Hang “upside down” like a bat (lie on your back, feet up). Talk about being the same and different.'],
 [/tiny seed/,'The Tiny Seed','Plant a seed after reading, and talk about waiting and growing.'],
 [/carrot seed/,'The Carrot Seed','Plant a carrot top in a dish of water and watch it sprout.'],
 [/barnyard dance/,'Barnyard Dance','Stand up and do the dance moves together.'],
 [/from head to toe/,'From Head to Toe','Do every move: “Can you do it?” “I can do it!”'],
 [/goodnight gorilla/,'Good Night, Gorilla','Find the gorilla on every page, and whisper the goodnights.'],
 [/freight train/,'Freight Train','Name the color of each car, then line up and be a train.'],
 [/ten little fingers|diez deditos|10 little fingers/,'Ten Little Fingers','Count fingers and toes together, in English and Spanish.'],
 [/whose toes|who'?s toes/,'Whose Toes Are Those?','Wiggle and tickle toes as you read.'],
 [/feelings book|the way i feel|sophie gets angry|many colou?red days|bear feels scared|wemberly/,'Feelings books','Make the faces together. Ask: “When do you feel that way?”'],
 [/family book|todd parr/,'Family books','Point to families like yours, and tuck your own family photos in with the books.'],
 [/harold and the purple crayon/,'Harold and the Purple Crayon','Give purple crayons and a long strip of paper to draw a path.'],
 [/mama,? do you love me/,'Mama, Do You Love Me?','Ask: “What could you do that I would still love you?”'],
 [/my name is yoon/,'My Name Is Yoon','Talk about names: what does your name mean? Who chose it?'],
 [/waddle like a penguin/,'Can You Waddle Like a Penguin?','Do every move from the book.'],
 [/whoever you are|colou?rs of the earth|shades of people|we'?re different|okay to be different|anti-?racist baby|pretty brown face/,'Same and different','Hold a skin-tone crayon next to each twin’s hand. Celebrate how we are the same and different.'],
 [/bread,? bread/,'Bread, Bread, Bread','Try breads from different cultures to touch and taste (check allergies first).'],
 [/anan?si/,'Anansi stories','Tell it with a spider puppet, and use a different voice for each animal.']
];
const BT=[
 [/story (baskets?|tables?)/,'Put the book in a basket with 3 to 5 small objects from the story. The twins retell it with the objects.'],
 [/felt ?boards?|flannel/,'Lay the felt pieces out in story order. Let the twins place them as you read, then on their own.'],
 [/non-?fiction/,'Read the parts they care about, not every word. Follow their questions.'],
 [/puppets?/,'Let the puppet ask the questions. Shy children often answer a puppet.'],
 [/author study/,'Read several books by one author. Compare them: what is the same in all of them?'],
 [/\babc\b|alphabet books?/,'Find the first letter of each twin’s name.'],
 [/counting books?|math concepts/,'Count slowly, touching each picture.'],
 [/feelings? books?|books about feelings/,'Make the faces together and name each feeling.'],
 [/family books?|books about famil/,'Add your own family photos to the book basket.'],
 [/indestructible|board books?|cloth books?|soft books?/,'Babies chew, drop and throw books. Let them: that is how babies read.'],
 [/touch and feel|textured books?|touch-and-feel/,'Guide their hand to each texture and name it: soft, bumpy, rough.'],
 [/black and white|white on black|black on white|high contrast/,'Hold it 8 to 12 inches from a baby’s face during tummy time.'],
 [/books in (english and )?spanish|spanish books?|bilingual/,'Read a page in each language, or ask a Spanish-speaking friend or relative to record it.'],
 [/song books?|sing a book/,'Sing the book instead of reading it, pointing to the pictures.'],
 [/review your books|variety of genders|races, family/,'Check your shelf: do the twins see families, skin colors, languages and abilities like theirs, and unlike theirs?'],
 [/lift[- ]the[- ]flap|peek-?a-?boo/,'Pause before each flap: “Who is behind it?”']
];

/* ---------- Spanish words for things an activity names ---------- */
const ES={red:'rojo',blue:'azul',yellow:'amarillo',green:'verde',orange:'anaranjado',purple:'morado',pink:'rosado',black:'negro',white:'blanco',brown:'café',
 one:'uno',two:'dos',three:'tres',four:'cuatro',five:'cinco',six:'seis',seven:'siete',eight:'ocho',nine:'nueve',ten:'diez',
 dog:'perro',cat:'gato',cow:'vaca',pig:'cerdo',horse:'caballo',duck:'pato',fish:'pez',bird:'pájaro',frog:'rana',bear:'oso',bunny:'conejo',rabbit:'conejo',sheep:'oveja',chick:'pollito',chicken:'gallina',owl:'búho',butterfly:'mariposa',spider:'araña',bug:'bicho',worm:'gusano',snake:'serpiente',lion:'león',monkey:'mono',elephant:'elefante',turtle:'tortuga',whale:'ballena',dinosaur:'dinosaurio',bee:'abeja',ladybug:'mariquita',
 sun:'sol',moon:'luna',star:'estrella',tree:'árbol',flower:'flor',leaf:'hoja',leaves:'hojas',rain:'lluvia',snow:'nieve',water:'agua',sand:'arena',rock:'piedra',mud:'lodo',dirt:'tierra',seed:'semilla',grass:'pasto',ice:'hielo',light:'luz',shadow:'sombra',
 hand:'mano',hands:'manos',feet:'pies',foot:'pie',head:'cabeza',eyes:'ojos',nose:'nariz',mouth:'boca',ears:'orejas',tummy:'panza',fingers:'dedos',hair:'pelo',face:'cara',body:'cuerpo',
 mom:'mamá',mommy:'mamá',dad:'papá',daddy:'papá',baby:'bebé',babies:'bebés',family:'familia',grandma:'abuela',grandpa:'abuelo',friend:'amigo',friends:'amigos',teacher:'maestra',
 happy:'feliz',sad:'triste',mad:'enojado',angry:'enojado',scared:'asustado',calm:'tranquilo',love:'amor',
 ball:'pelota',book:'libro',car:'coche',truck:'camión',bus:'autobús',train:'tren',boat:'barco',block:'bloque',blocks:'bloques',box:'caja',house:'casa',home:'casa',hat:'sombrero',shoes:'zapatos',cup:'taza',spoon:'cuchara',bubbles:'burbujas',paint:'pintura',paper:'papel',crayon:'crayón',music:'música',drum:'tambor',mirror:'espejo',blanket:'cobija',
 apple:'manzana',banana:'plátano',bread:'pan',milk:'leche',pumpkin:'calabaza',food:'comida',egg:'huevo',corn:'maíz',
 big:'grande',little:'pequeño',small:'pequeño',more:'más',hello:'hola',goodbye:'adiós',bye:'adiós',please:'por favor',thank:'gracias',up:'arriba',down:'abajo',wet:'mojado',dry:'seco',hot:'caliente',cold:'frío',soft:'suave',fast:'rápido',slow:'lento',
 wash:'lava',jump:'salta',dance:'baila',sing:'canta',walk:'camina',run:'corre',stop:'alto',
 circle:'círculo',square:'cuadrado',triangle:'triángulo',heart:'corazón',shapes:'figuras',colors:'colores',numbers:'números',letters:'letras',name:'nombre',garden:'jardín',plant:'planta',community:'comunidad'};

/* Say it: a simple English respelling of a Spanish word, with the loud part in capitals. */
function pron(w){
 return w.toLowerCase().replace(/\/[aoe]s?\b/g,'').replace(/[¡!¿?.,]/g,'').split(/\s+/).filter(Boolean).map(pw).join(' ');
}
function pw(w){
 const V='aeiouáéíóúü',ACC='áéíóú',plain=w.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 let s=w.replace(/ch/g,'ʧ').replace(/h/g,'').replace(/qu(?=[eéií])/g,'k').replace(/gu(?=[eéií])/g,'ɡ').replace(/gü/g,'gw').replace(/ll/g,'ʝ').replace(/rr/g,'ʀ').replace(/^r/,'ʀ').replace(/ñ/g,'ɲ')
  .replace(/c(?=[eéií])/g,'s').replace(/c/g,'k').replace(/g(?=[eéií])/g,'h').replace(/j/g,'h').replace(/z/g,'s').replace(/v/g,'b').replace(/x/g,'ks')
  .replace(/y$/,'i').replace(/y(?=[^aeiouáéíóú])/g,'i');
 const isV=c=>V.includes(c),weak=c=>'iuü'.includes(c);
 const sy=[];let cur='';
 for(let i=0;i<s.length;i++){
  const c=s[i];cur+=c;
  if(!isV(c))continue;
  let j=i+1;while(j<s.length&&!isV(s[j]))j++;
  if(j>=s.length){cur+=s.slice(i+1);break}
  const cons=s.slice(i+1,j);
  if(!cons.length){if(weak(c)||weak(s[j]))continue;sy.push(cur);cur='';continue}
  const keep=cons.length===1?0:(/(pl|pr|bl|br|fl|fr|gl|gr|kl|kr|tr|dr)$/.test(cons)?cons.length-2:cons.length-1);
  cur+=cons.slice(0,keep);sy.push(cur);cur='';i+=keep;
 }
 if(cur)sy.push(cur);
 if(!sy.length)return w;
 let st=sy.findIndex(x=>[...x].some(c=>ACC.includes(c)));
 if(st<0)st=/[aeiouns]$/.test(plain)?Math.max(0,sy.length-2):sy.length-1;
 const T={ia:'yah',ie:'yeh',io:'yoh',iu:'yoo',ua:'wah',ue:'weh',ui:'wee',uo:'woh',ai:'eye',ei:'ay',oi:'oy',au:'ow',eu:'eh-oo',a:'ah',e:'eh',i:'ee',o:'oh',u:'oo'};
 const map=x=>x.replace(/[iuü][aáeéoó]|[uü][ií]|[ií][uú]|[aáeéoó][iu]|[aáeéiíoóuúü]/g,m=>T[m.normalize('NFD').replace(/[\u0300-\u036f]/g,'')]||m)
  .replace(/ʧ/g,'ch').replace(/ɡ/g,'g').replace(/ʝ/g,'y').replace(/ʀ/g,'rr').replace(/ɲ/g,'ny');
 return sy.map((x,i)=>i===st&&sy.length>1?map(x).toUpperCase():map(x)).join('-');
}

/* ---------- Recipe cards: full activities that stand on their own ----------
   ag = [youngest it suits, best from, best to] in months. mo = months it fits. b = recipe it borrows missing parts from. */
const CARDS=[
/* Exact recipes */
{id:'aquafoam',a:'sensory',t:'Aquafaba cloud foam (taste-safe)',ag:[0,6,36],mo:[],b:'foam',kind:'recipe',p:'10 min',
 need:['Liquid drained from 2 cans of chickpeas','1/4 teaspoon cream of tartar','Food coloring or liquid watercolor (optional)','Orange or vanilla extract, a drop or two (optional)','A big bowl and a mixer','A tray, high chair tray or the sensory table'],
 prep:['Drain the chickpea liquid into a big mixing bowl. Save the chickpeas for lunch.','Add the cream of tartar.','Whip on high about 4 minutes, until soft peaks form.','Add color or extract and whip a few seconds more.'],
 do:['Spoon a soft pile onto each tray.','Pat it, poke it and smear it yourself first, with a big happy face.','Let babies explore at their own pace. Tasting is fine with this one.','Name what they feel: soft, cool, squishy, sticky.','Notice it slowly melting back to liquid as they play.'],
 safe:['Taste-safe, but check for chickpea and legume allergies.','Make it fresh each time. It does not keep.'],
 baby:'Offer a small amount on a high chair tray. Babies can pat, smear and taste.',tod:'Hide toys in it, or swirl in a second color and watch them mix.',pre:'Let them help whip it: watch the liquid turn to foam and time how long it takes.'},

{id:'oobleck32',a:'sensory',t:'Everyday oobleck, 3 parts to 2',ag:[6,9,60],mo:[],b:'oobleck',kind:'recipe',
 need:['1 1/2 cups cornstarch','1 cup water','A shallow bin or bowl','Plastic animals, cars or popsicle sticks (optional)','Droppers of liquid watercolor (optional)'],
 prep:['Pour the cornstarch into the bin.','Add the water and stir until smooth. This looser mix flows well for little hands.'],
 tod:'Add droppers of liquid watercolor, or plastic animals to rescue.',pre:'Make a second batch at 2 to 1 and compare: which one is firmer?'},

{id:'oobleck21',a:'sensory',t:'Firm outdoor oobleck, 2 parts to 1',ag:[18,24,60],mo:['Jun','Jul'],b:'oobleck',kind:'recipe',
 need:['2 cups cornstarch','1 cup water','Food coloring, a few drops (optional)','A tarp, patio or shallow plastic pool','Scrapers and scoops'],
 prep:['Mix gently in a bowl until the cornstarch takes in the water. Stirring hard makes it stiffen right away.','Set up outside on a tarp, patio or in a shallow pool.','Before play, check in with yourself about mess. A calm grown-up makes messy play feel safe.'],
 do:['Squeeze a ball hard, then open your hand and watch it drip.','Wonder out loud: “It’s a little like water. And a little like something else.”','Punch it fast, then sink your hand in slowly. Compare.','Scrape it, drip it, and drive cars through it.'],
 tidy:'Let it dry in the sun. Dried oobleck brushes off as white powder. Never pour it down a drain.'},

{id:'magicsand',a:'sensory',t:'Magic sand',ag:[24,30,60],mo:['Jun'],b:'moonsand',kind:'recipe',
 need:['8 cups sand','1 cup baby oil','Spoons, small containers and muffin liners','Popsicle sticks','Battery tea lights with screw-shut battery doors'],
 prep:['Mix the sand and baby oil in the table or on trays until the sand holds a shape.'],
 do:['Pack a container and flip it out: “A cake!”','Add muffin liners, sticks and tea lights for a pretend party.','Sing “Happy birthday” for whoever wants a turn.','Let them mold, poke and smooth.']},

{id:'cloud9',a:'sensory',t:'On-Cloud-9 dough (no cook)',ag:[12,18,60],mo:[],b:'dough',kind:'recipe',p:'10 min',
 need:['6 cups flour','1 cup water','1 cup vegetable oil','Food coloring','A big bowl and a wooden spoon','A rigid airtight container for storing'],
 prep:['Mix the water and food coloring in a bowl. The twins can drop the color in and watch it spread.','Add the flour and oil and stir with a wooden spoon.','Knead until smooth.'],
 do:['Let the twins help measure, pour and stir.','Knead it together: push, fold, turn.','Squeeze, roll and press. It is soft and moldable.','Add tools: rolling pins, cookie cutters, garlic press, shells.'],
 safe:['If children may taste it, heat-treat the flour first: microwave in short bursts, stirring, until hot all through, then cool.','Check for wheat allergies.'],
 pre:'Let them choose the color and a scent (vanilla, cinnamon) and mix it themselves.',tidy:'Store it in the refrigerator in a rigid airtight container. It can be used again and again.'},

{id:'bouncy',a:'sensory',t:'Bouncy playdough (stovetop)',ag:[18,24,60],mo:[],b:'dough',kind:'recipe',p:'15 min, plus cooling',
 need:['2 cups baking soda','1 1/2 cups water','1 cup cornstarch','A medium bowl, a fork, a saucepan and a wooden spoon','An airtight container'],
 prep:['Blend everything in the bowl with a fork.','Pour it into the saucepan and bring to a boil over medium heat, stirring the whole time, until it thickens.','Let it cool completely. Only the grown-up tests the temperature.'],
 safe:['Cook it away from children. Hot dough burns.','Baking soda dough is not for eating: stay close with mouthers.'],
 tidy:'Store it on a shelf in an airtight container. It can be used again.'},

{id:'classicdough',a:'sensory',t:'Classic cooked salt playdough',ag:[18,24,60],mo:[],b:'dough',kind:'recipe'},

/* Ingredient processes */
{id:'paperpulp',a:'sensory',t:'Make paper from pulp',ag:[24,36,60],mo:['Nov','Jun'],b:'pulp',kind:'recipe'},
{id:'chalkmush',a:'sensory',t:'Sidewalk chalk mush',ag:[24,30,60],mo:['Jul'],b:'chalkmush'},
{id:'dirtmud',a:'sensory',t:'Dirt to mud: how many cups?',ag:[12,24,60],mo:['Jan','Apr','Jun'],b:'coir',
 need:['A dry coconut fiber (coir) brick, or dry dirt','Squeeze bottles and cups of water','Shovels and scoops','Add-ins: sticks, bark, leaves, acorns, shells, rocks, plastic insects, trucks or farm animal families','Chart paper for a tally (for older children)'],
 prep:['Set the dry brick in the table.','Fill the squeeze bottles and cups.','Draw a simple chart: one mark for every cup of water.'],
 do:['Feel the dry brick first: hard, rough, crumbly.','Ask: “How many cups of water will it take to make mud?” Write down guesses.','Pour one cup at a time, and make a mark for each one.','Notice it change: dry and pourable, then wet and squishy.','Add sticks, leaves and bugs to build a home for insects, or a construction site.'],
 say:['Dry','Wet!','How many cups?','Squish'],es:[['dirt','tierra'],['mud','lodo'],['water','agua']],
 baby:'Babies can pat the soft wet fiber in a small tray, with close watching for mouthing.',tod:'Give squeeze bottles and big shovels. Pouring and digging is the whole job.',pre:'Graph it: count the cups, compare to their guesses, and try again with dirt.'},
{id:'slime',a:'sensory',t:'Slime studio',ag:[36,42,60],mo:['Jul','Oct'],b:'slime',
 tod:'Not for younger toddlers. Try oobleck or cloud dough.',pre:'Try “fancy slime” with gems, orange slime in October, or brown “mud” slime with toy pigs.'},
{id:'gelatin',a:'sensory',t:'Gelatin bug rescue',ag:[12,18,60],mo:['Jun'],b:'gelatin'},
{id:'sandpaint',a:'art',t:'Textured sand paint',ag:[24,30,60],mo:['Jul'],b:'paint',
 need:['Tempera paint','Clean sand','Individual trays and thick paper','Brushes, sticks or fingers'],
 prep:['Stir a few spoonfuls of sand into each cup of paint.','Set a tray and paper at each seat.'],
 do:['Brush a stripe yourself and run a finger over it: “Bumpy!”','Let them paint freely.','Notice how the grit slows the brush down.','Touch the dry paintings: rough, bumpy, scratchy.'],
 say:['Bumpy','Scratchy','Slow brush','Feel it'],es:[['sand','arena'],['paint','pintura']],
 tidy:'Rinse brushes well. Sand settles in the sink trap, so pour leftovers in the trash.'},

/* Your 7 photo cards */
{id:'botanicalbath',a:'sensory',t:'Botanical baby bath',ag:[18,24,36],mo:['May','Oct','Jul'],b:'bath',
 need:['Clear sensory table with lukewarm water, 2 to 3 inches deep','Washable plastic baby dolls with a range of skin tones','Non-toxic flowers: carnations, roses or daisies','An unbreakable plastic pitcher to hold the flowers','A little lavender or tear-free baby soap (optional)','Washcloths and towels'],
 prep:['Fill the table with 2 to 3 inches of lukewarm water.','Put the dolls right in the water.','Stand the flowers in a stable plastic pitcher at the corner of the table, so children can pluck petals or add whole stems.'],
 do:['Pull a petal and drop it in: “Look, it floats!”','Ask: “How does the petal feel when it gets wet?”','Wash a baby gently: “The baby is ready for a bath. Which part should we wash first?”','Name body parts as they wash, and talk through care: “Don’t get soap in baby’s eyes!”','Wrap the clean baby in a towel and rock her.'],
 say:['Petal','Stem','Gentle','Float','Rinse'],es:[['flower','flor'],['baby','bebé'],['water','agua']],
 safe:['Use only non-toxic flowers, and gently discourage eating them.','No glass near water. Use a plastic or weighted container.','Stay within arm’s reach the whole time.'],
 baby:'Float a few petals in a shallow tray of warm water for babies to pat.',tod:'Let them pull petals: it is great pincer work.',pre:'Wonder together: why do babies need help washing? What else do babies need?'},

{id:'feathersnip',a:'sensory',t:'Rainbow feather snipping',ag:[30,36,60],mo:['Jul'],b:'feather',
 need:['Lots of brightly colored craft feathers','3 to 4 pairs of child-safe loop scissors','A dry sensory bin'],
 prep:['Fill the bin with feathers. Grouping them by color makes it inviting.','Space the scissors around the rim, one spot for each twin.'],
 do:['Show how to hold a feather still with your helper hand and squeeze the loop scissors with the other.','Snip and let the pieces float down.','Ask: “What happens to the little pieces when you blow on them?”','Find the hard quill: “Is it harder to cut than the soft fluff?”','Sort the snipped pieces by color.'],
 say:['Snip!','Float down','Blow!','Soft fluff, hard quill'],es:[['feather','pluma'],['cut','corta']],
 safe:['Stay close while children use scissors.','Watch that feather bits stay out of mouths and noses.'],
 baby:'Babies can touch and wave whole feathers while you hold them.',tod:'Not ready for scissors? Give big tongs, or just let them touch and sort.',pre:'Pull a feather boa through a cardboard tube by a mirror, or stick the snips onto contact paper on the light table.'},

{id:'buttonthread',a:'sensory',t:'Big button threading',ag:[18,24,36],mo:['Oct','Feb'],b:'beads',
 need:['Oversized plastic lacing buttons in shapes and colors (stars, hearts, circles, squares)','Pipe cleaners in a few contrasting colors','A dry sensory bin'],
 prep:['Pour a generous layer of buttons into the bin.','Fold and twist the wire tips of every pipe cleaner into small closed loops.','Thread one button onto the bottom of several pipe cleaners and twist the end as a stopper. Stand them up or drape them over the edge.'],
 do:['Slide a button on slowly while they watch.','Ask: “Can you find another yellow star?”','Count as they slide: “How many buttons fit before it gets full?”','Let them slide buttons off too.'],
 say:['In the hole','Another star!','How many?','Slide it down'],es:[['button','botón'],['star','estrella'],['yellow','amarillo']],
 safe:['Every button must pass the toilet paper tube test for children who mouth.','Fold every wire tip into a loop before play.'],
 baby:'Babies can pull big buttons off a pipe cleaner standing in a jar.',tod:'Drop buttons into a coffee can and listen to the clink.',pre:'Tape family photos under the clear bin, beneath the buttons, and dig to find each other. Or set it up as a left-to-right “take apart, put in” tray.'},

{id:'featherlights',a:'sensory',t:'Glowing feather nests',ag:[24,30,48],mo:['Dec'],b:'light',
 need:['Multicolored craft feathers','Battery LED tea lights with screw-shut battery doors','Small shallow bowls or cups','Jumbo plastic tweezers or tongs'],
 prep:['Line the bottom of the table with a thick layer of feathers.','Turn on the tea lights and tuck them in the feathers and inside the bowls.','Lay tweezers on top, and dim the room lights.'],
 do:['Ask: “What happens to the light when you cover it with a purple feather?”','Use tweezers to fill a bowl with feathers around a glowing light.','Hide a light and find it again.','Build glowing nests or lanterns.'],
 say:['It’s glowing','Hide the light','Purple light!','A cozy nest'],es:[['light','luz'],['feather','pluma'],['nest','nido']],
 safe:['Every tea light needs a screw-shut battery door. Button batteries are an emergency if swallowed.'],
 baby:'Babies can watch the glow from a lap. Let them touch a light through a feather.',tod:'Take away the tweezers and let them use their hands.',pre:'Ask: “What is darkness? How does light help us?” Add nocturnal animals to sort.'},

{id:'earthdough',a:'sensory',t:'Earth-tone playdough with sticks and rings',ag:[18,24,48],mo:['Apr'],b:'dough',
 need:['Soft playdough in earth tones: terracotta and sage green','Wooden craft sticks','Small wooden rings','A clean, dry sensory bin'],
 prep:['Set medium mounds of each color in the bin.','Push a few sticks and rings into the dough to show building, poking and balancing.'],
 do:['Stand a stick up and slide a ring on: “How many rings before it tips?”','Press a ring flat into the green dough and lift it: “What happened?”','Pull sticks out and poke them back in. It takes strong hands.','Build towers, fences and gardens.'],
 say:['Push it in','Will it tip?','A circle print','Strong hands'],es:[['stick','palo'],['ring','anillo']],
 safe:['Use taste-safe dough for children who still mouth.','Check sticks and rings for splinters first.'],
 pre:'Add household tools: garlic press, comb, tea strainer, shells, pebbles. Make two balls and ask which is more.'},

{id:'photowater',a:'sensory',t:'Bubbly photo and ocean water play',ag:[9,9,24],mo:['Sep','Apr','Aug'],b:'water',
 need:['Warm water with a little tear-free baby wash for light suds','Laminated family photos, and ocean animal silhouettes','Silicone baking cups','Small sealed floating bath toys'],
 prep:['Tape the photos and silhouettes to the underside of the clear bin, so they show through.','Add 1 to 2 inches of lightly soapy water.','Float the silicone cups and toys on top.'],
 do:['Sweep the bubbles away: “Where did the bubbles go? Look underneath. Who do you see?”','Name each face: “That’s your mommy!”','Pour from one cup to another: “Pink cup into the green cup. Listen to the splash.”','Squeeze the soft cups and splash.'],
 say:['Who is that?','Splash!','Pour','Bubbles'],es:[['bubbles','burbujas'],['fish','pez'],['who is it?','¿quién es?']],
 safe:['Stay within arm’s length the whole time.','Tear-free soap only. Toys and cups must be sanitized and too big to swallow.'],
 baby:'Sit a baby at the table with you, and let them pat the water over a photo of their family.',tod:'Add a few ocean animals to swim over the pictures.',pre:'Tape beginning-of-year and end-of-year photos underneath. How have we changed?'},

{id:'glowfoam',a:'sensory',t:'Glowing cloud foam',ag:[12,12,48],mo:['Dec'],b:'foam',
 need:['Whipped foam: tear-free baby wash whipped with water, or aquafaba for a taste-safe foam','Liquid watercolor or food coloring (optional)','Sealed waterproof light-up bath toys','A big absorbent rug or towel'],
 prep:['Whip the foam until stiff peaks form, and fill the table so it coats the bottom and sides.','Turn on the glowing toys and bury them at different depths.','Lay the rug under the table.'],
 do:['“I see a yellow glow hiding under the foam. Can you dig down to find it?”','Ask: “How does the foam feel? What happens when you rub your hands together?”','Clap foam and watch it fly.','Notice it slowly melt back into water.'],
 safe:['No aerosol shaving cream with babies and toddlers. Use tear-free foam or aquafaba.','Light-up toys must be fully sealed, with no battery door children can open.'],
 pre:'Hand-whisk your own colored foam, and add squeeze bottles of colored water for potion making.'},
];

CARDS.push(
/* Water, soap, bubbles and ice */
{id:'dishpan',a:'sensory',t:'Dishpan water sanctuary',ag:[0,6,60],mo:['Sep'],b:'water',
 need:['A dishpan, or a low sink','Warm water','Plastic cups','A drop of dish soap','A washcloth','A small unbreakable hand mirror','Two cups: one warm, one cool (optional)'],
 prep:['Fill the dishpan with a few inches of warm water and a drop of soap.','Set the cups, washcloth and mirror beside it.'],
 do:['Pour slowly and narrate: “You poured it all the way to the top, until it overflowed!”','Squeeze the washcloth and watch it drip.','Look at your faces in the mirror together.','Watch for softer shoulders and slower breathing. Warm water can be very calming.'],
 say:['Pour','Overflow!','Squeeze','Drip, drip'],
 baby:'Hold a baby on your lap and let their hands rest in the warm water.',tod:'For a child who seems not to notice, set a warm cup and a cool cup side by side.',pre:'Wash the dishes from the play kitchen, then dry and stack them.'},

{id:'raincups',a:'sensory',t:'Make rain cups',ag:[24,30,60],mo:['Jun'],b:'water',
 need:['The water table','Plastic cups with holes poked in the bottoms (a grown-up pokes them)','Extra cups without holes'],
 prep:['Poke holes in the bottoms of some cups: one hole, a few holes, many holes.','Fill the table with a few inches of water.'],
 do:['Fill a cup, lift it high, and make it rain.','Ask: “Which cup makes the most rain? Why?”','Cover the holes with fingers and lift. Let go!','Close your eyes and listen to the rain.'],
 say:['Rain!','Drip, drip','Lift it high','Listen'],es:[['rain','lluvia']],
 tod:'Pour from a cup with no holes into one with holes and watch the water escape.',pre:'Predict which cup empties fastest, then time them.'},

{id:'alphasoup',a:'writing',t:'Alphabet soup',ag:[36,42,60],mo:['Oct','Jan','Jun'],b:'letters',
 need:['Soapy water in the table','Plastic or magnetic letters','Ladles, bowls and scoops','Magnet wands (optional)','Laminated name cards for each twin'],
 prep:['Drop the letters into the soapy water.','Set the name cards at the edge of the table.'],
 do:['Ladle out a bowl of soup: “What letters did I get?”','Fish for the letters in your name.','Match the letters to your name card.','Stir up new soup and try again.'],
 safe:['Magnets must be sealed into the letters. Check for loose ones.','Stay close: it is still water play.'],
 tod:'Fish for any letters, and name the ones they find.',pre:'Spell their whole name, then their twin’s.'},

{id:'potions',a:'sensory',t:'Potion making',ag:[24,30,60],mo:['Oct','Jul'],b:'drops',
 need:['Two big bins of differently colored water, or test tubes and an ice tray','Pipettes, spoons and funnels','Food coloring','A squirt of soap (optional)'],
 prep:['Color two bins of water: red and blue, or yellow and blue.','Set the tools between them.'],
 do:['Squeeze a pipette of blue into a cup of yellow: “Look!”','Let them mix their own potions.','Ask: “What is your potion for? What is in it?”','Add a squirt of soap and stir up bubbly potions.'],
 say:['Squeeze','Mix it','A new color!','Magic potion'],es:[['color','color'],['mix','mezcla']],
 pre:'Make a potion recipe card with drawings: 3 drops blue, 2 drops yellow.'},

{id:'waterwheels',a:'sensory',t:'Water wheels, funnels and strainers',ag:[12,18,60],mo:['Oct','Apr'],b:'water',
 need:['Water wheels','Funnels and strainers','Pipettes and measuring cups','Boats'],
 prep:['Fill the table and set the tools in.'],
 do:['Pour water over the wheel and watch it spin.','Fill a strainer and watch the water escape.','Pour through the funnel into a bottle.','Line the cups up from smallest to biggest.'],
 say:['It’s spinning!','Pour','Full','Empty'],es:[['full','lleno'],['empty','vacío']],
 pre:'Ask: “How many small cups fill the big cup?”'},

{id:'gems',a:'sensory',t:'Gems in water',ag:[30,36,60],mo:['Oct','Feb'],b:'tongs',
 need:['The water table','Translucent colored gems (jumbo for younger children)','Tongs and muffin tins'],
 prep:['Scatter gems in a few inches of water.','Set the muffin tins around the table.'],
 do:['Pick up a gem with tongs and drop it in a tin: “Clink!”','Sort the gems by color into the muffin cups.','Hold a gem up to the light.','Go on a color hunt around the room for things that match.'],
 safe:['Gems and aquarium stones fit in mouths. Not for children who still mouth.'],
 tod:'Use jumbo gems that fail the toilet paper tube test, and big scoops.',pre:'Count gems into each cup, or make a pattern.'},

{id:'bubblesweek',a:'sensory',t:'Bubbles week: whisks and wands',ag:[24,30,60],mo:['Jul','Jun'],b:'water',
 need:['Water and dish soap in the table','Whisks','Food coloring','Pipe cleaners to bend into wands','Small animals and cars'],
 prep:['Plan the week: day 1 whisks, day 2 add color, day 3 pipe cleaner wands, day 4 animals hiding under the bubbles, day 5 cars driving through.'],
 do:['Whisk up a mountain of bubbles: twist, twist, twist.','Add a new thing each day and notice what is new.','Bend pipe cleaners into wands and blow.','Breathe together: “Breathing is something everyone does. Let’s blow slowly.”'],
 say:['Whisk!','Bubbles!','Blow slowly','Where did it hide?'],es:[['bubbles','burbujas'],['blow','sopla']],
 safe:['Fold the ends of pipe cleaners into loops.','Stay close while there is water.'],
 pre:'Make wands in different shapes. Does a square wand make a square bubble?'},

{id:'strawbreath',a:'sensory',t:'Bubble breaths',ag:[0,12,60],mo:['Jun'],b:'water',
 need:['A cup of soapy water for each twin','Straws with a small hole poked near the top (so they can’t sip)','A slotted spoon (for babies)','Cotton balls or tissues (for toddlers)'],
 prep:['Poke a small hole near the top of each straw.','Fill each cup a third of the way with soapy water.'],
 do:['Breathe in slowly through your nose, then blow out slowly through the straw.','Watch the bubble mountain grow.','Blow fast, then slow. Which makes a bigger mountain?','End with three slow breaths together.'],
 say:['Breathe in...','Blow out slowly','Bubble mountain!','Slow breath'],es:[['breathe','respira'],['blow','sopla']],
 safe:['The hole near the top stops sipping. Check every straw.','One straw per child. Never share.'],
 baby:'Dip a slotted spoon in soapy water and blow gentle bubbles for babies to watch.',tod:'Blow cotton balls or tissues across the table in a race.',pre:'Use it before a hard moment: three bubble breaths to calm your body.'},

{id:'soapcurls',a:'sensory',t:'Soap sculpting in the mirror',ag:[36,36,60],mo:[],b:'foam',
 need:['Thick lather from tear-free shampoo or soap','One or two shatterproof hand mirrors','Towels'],
 prep:['Work up a thick lather in a bowl.'],
 do:['Look in the mirror together.','Shape soap peaks in your hair, or give yourself a soap beard. Laugh together.','Let them sculpt their own and look.','Say what you see: “You made spikes!”'],
 say:['Spikes!','A soap beard','Look at you!','Silly'],
 safe:['Keep soap away from eyes. Tear-free only.'],
 tod:'Shape peaks on a doll’s hair instead.',pre:'Make silly faces and name the feelings they show.'},

{id:'toywash',a:'sensory',t:'Toy, car and baby washing',ag:[12,18,60],mo:['Aug','May','Mar'],b:'carwash',
 need:['Warm soapy water (lavender soap is nice)','Washcloths, sponges and paintbrushes','Their own toys: blocks, magnetic tiles, play dishes, trucks or baby dolls','Towels for drying'],
 prep:['Fill the table with warm soapy water.','Set up a drying station with towels.'],
 do:['Choose a toy that needs a wash.','Scrub, rinse, wring and dry. Two-handed wringing is great heavy work.','Talk about caring for your home: “We keep our toys clean together.”','Line the clean toys up to dry.'],
 say:['Scrub','Wring it out','All clean!','We take care of our toys'],
 pre:'Wash a whole basket of toys together as a big helper job.'},

{id:'frozenrescue',a:'sensory',t:'Frozen rescues',ag:[12,18,60],mo:['Feb','Aug','Jul'],b:'ice',
 need:['Plastic animals, trucks, flowers or nature finds','Washed milk cartons or cups','Plastic hammers and goggles (for 3 to 5 year olds)','Pipettes of warm water','Liquid watercolor and paintbrushes','Magnifying glasses'],
 prep:['The night before, freeze the toys or flowers in water in the cartons.','Peel off the cartons and set the ice in the table.'],
 do:['Wonder: “How can we get the animals out?”','Drip warm water on the ice. Watch it melt and crack.','Paint the ice with watercolor and watch color run into the cracks.','Look closely with magnifiers.','Celebrate each rescue!'],
 safe:['Hammers and goggles only for 3 to 5 year olds, with a grown-up right there.','Watch for cold fingers and give breaks.'],
 pre:'Talk about solid and liquid. Draw the ice before and after.'},

{id:'raisinice',a:'science',t:'Raisin ice cubes: change and back',ag:[36,36,48],mo:['Jan'],b:'ice',
 need:['An ice cube tray','Water','Raisins, one per cube','A freezer','A bowl of water'],
 prep:['Help children drop one raisin in each cube, then fill with water and freeze.'],
 do:['Take out the frozen cubes: “Is this the same water?”','Watch the raisin: it shows us it is the same cube.','Melt the cubes in the bowl of water.','Ask: “Can we make it ice again?” Freeze it and see.'],
 say:['Frozen','Melting','The same water','Change it back'],es:[['ice','hielo'],['water','agua']],
 safe:['Raisins are a choking risk for young children. Keep them with the grown-up.'],
 pre:'Draw the cycle: water, ice, water. What else changes and changes back?'},

{id:'colorice',a:'sensory',t:'Primary color ice cubes',ag:[12,18,60],mo:['Jan'],b:'ice',
 need:['Ice cubes frozen with red, yellow and blue food coloring','Clear water in the table','Bowls, spoons and scoops'],
 prep:['Freeze the colored ice cubes the night before.','Fill the table with clear water.'],
 do:['Float a red and a yellow cube together. Watch the water change.','Scoop, fill and dump.','Notice the cold, then the warm water.','Name the new colors: orange, green, purple.'],
 say:['Cold!','Red and yellow...','Orange!','Melting'],es:[['red','rojo'],['yellow','amarillo'],['blue','azul']],
 safe:['Use food coloring while they still mouth.','Big cubes only with babies.'],
 pre:'Predict the new color before the cubes touch.'},

{id:'waterstation',a:'outdoor',t:'Outdoor water station',ag:[12,18,60],mo:['Jun','Jul'],b:'water',
 need:['An outdoor sensory table or big tubs','Colored water','Empty containers, funnels and buckets','A hose (optional)','Giant bubble wands or fly swatters for bubbles'],
 prep:['Fill tubs with colored water.','Set out containers and funnels.'],
 do:['Fill, carry and pour. Heavy buckets are great work for bodies.','Make giant bubbles with wands or fly swatters.','Water the plants with what is left.','Talk about saving water: “We use every drop.”'],
 say:['Carry it','Pour','Giant bubble!','Every drop'],
 pre:'Build a water path with gutters and tubes.'},

/* Doughs, mud and oobleck */
{id:'oobllab',a:'sensory',t:'Color-mixing oobleck lab',ag:[24,36,60],mo:['Jan','May'],b:'oobleck',
 need:['Dry cornstarch in bowls or the table','Squeeze bottles, test tubes or droppers of red, yellow and blue water','Popsicle sticks, spoons and scrapers'],
 prep:['Put a mound of dry cornstarch in each bowl.','Fill the bottles with colored water.'],
 do:['Let them add the water themselves, a squeeze at a time.','Stir with a popsicle stick and feel it change.','Add a second color and watch them blend.','Scrape it, drip it, and squeeze it.'],
 tod:'Give one color at a time and big spoons.',pre:'Let them make their own oobleck and decide when it is “just right.”'},

{id:'themedoob',a:'sensory',t:'Themed oobleck: mud, lavender, frozen',ag:[6,12,60],mo:['Mar','May','Jun'],b:'oobleck',
 need:['Oobleck (1 1/2 cups cornstarch to 1 cup water)','Pick one: brown coloring with cars or toy pigs; a little lavender or shaved soap; colored ice cubes; scraping tools outside'],
 prep:['Make the oobleck and add the theme: brown for mud, lavender for calm, ice cubes for frozen.'],
 do:['Drive cars or wash pigs in “mud” oobleck.','Smell the lavender oobleck and breathe slowly.','Drop colored ice cubes into dry cornstarch and watch it melt into colored oobleck.','Take it outside and scrape it on the sidewalk.'],
 safe:['Skip soap and scents with babies who mouth.','The frozen version is for 2 year olds and up.'],
 baby:'Plain or brown oobleck in a small tray. Let them pat and smear.'},

{id:'mudpit',a:'outdoor',t:'Mud pit: nine stations',ag:[24,30,60],mo:['Jul','Apr'],b:'realmud',
 need:['A mud area, dirt and water (a rain barrel helps)','Pie tins and baking sheets','Bread pans and sticks','Trucks, PVC pipes and gutters','A cardboard circle target','Silicone basting brushes','A soapy wash bin for trucks and bugs'],
 prep:['Pick a few stations to start: Bake Shop (pie tins), Bricks (bread pans and sticks), Construction Site, Racing Tracks, Ball Target, Traveling Mud (pipes and gutters), Muddy Pigs, Sculpture Garden, Mud Painting.','Set up the wash bin at the end.'],
 do:['Bake mud pies and dry them in the sun.','Pack bread pans with mud and sticks to make bricks.','Send mud down pipes and gutters.','Throw mud balls at the target.','Read “Why do pigs roll in the mud?” and wonder together.','Wash the trucks and bugs together at the end.'],
 say:['Squish','Bake it','Splat!','Wash time'],es:[['mud','lodo'],['dirt','tierra']],
 safe:['Check the dirt for sharp things first.','Wash hands well for 20 seconds after.'],
 tod:'One or two stations is plenty. The bake shop is a favorite.',pre:'Let the twins design a new station.'},

{id:'cleanmud',a:'sensory',t:'Clean mud',ag:[12,12,36],mo:['Mar','Aug'],b:'mud',
 need:['A common starting point: 1 roll of toilet paper, torn up, a bar of mild soap, grated, and warm water','Individual trays','Loose parts: lids and caps (big enough not to swallow)'],
 prep:['Tear the toilet paper and grate the soap into a bin.','Add warm water a little at a time and mash until it looks like fluffy mud.','Spoon some onto each tray.'],
 do:['Squeeze and squish. It smells fresh.','Scoop it into lids and caps.','Notice how it feels: soft, fluffy, wet.'],
 safe:['Soap is not food. Stay close with mouthers.','Check for soap sensitivities.'],
 tidy:'It goes in the trash, not the drain.'},

{id:'starrydough',a:'art',t:'Starry night playdough',ag:[36,36,60],mo:['Dec'],b:'dough',
 need:['Playdough ingredients to make blue and yellow dough together','A print of a starry night painting','Rolling pins and small tools'],
 prep:['Set the print beside the table at eye level.'],
 do:['Make blue and yellow dough together.','Look at the painting: “What do you notice? How does it make you feel?”','Swirl and twist the two colors like the sky.','Make stars, moons and swirls.'],
 say:['Swirl','Twist','What do you see?','A starry sky'],es:[['star','estrella'],['moon','luna'],['blue','azul']],
 pre:'Look at other artists’ prints and make dough art inspired by them.'},

{id:'doughmath',a:'math',t:'Playdough math, fossils and people',ag:[18,30,60],mo:['Mar'],b:'dough',
 need:['Playdough','Toy bugs and animals for footprints','Buttons and sticks (toothpicks for 4 and 5 year olds)','Muffin liners and battery candles','Mirrors or tinfoil to roll on'],
 prep:['Set out dough with one choice of tools.'],
 do:['Press animal feet into the dough and find the tracks.','Make two balls: “Which has more?” Squish one flat: “Now?”','Build a person: buttons for eyes, sticks for arms.','Roll snakes and shape them into letters.','Make birthday cakes with candles.'],
 say:['Footprints!','More or less?','Arms, legs, head','Happy birthday'],
 safe:['Toothpicks are for 4 and 5 year olds only.','Pressed-in pieces must be too big to swallow for mouthers.'],
 tod:'Footprints and cakes are the best start.',pre:'Make fossils: press shells and bugs in, let it dry, and dig them up next week.'},

{id:'speechtrays',a:'sensory',t:'Pudding and whipped cream trays',ag:[12,18,60],mo:['Mar'],
 n:'Pudding and whipped cream trays',g:'1 to 4 children',p:'10 min',m:'10 to 15 min',
 need:['Shallow trays','Chocolate pudding (“mud”) with farm animals','Or whipped cream with small sheep','Wipes and a bowl of warm water'],
 prep:['Spoon a thin layer onto each tray.','Add one or two animals.'],
 do:['Make the animals dirty: “Ooooo, they’re dirty!”','Draw lines with a finger. Slide your finger up as your voice goes high, and down as it goes low.','Make circles and say “Oooo.”','Let them lick fingers if they want. It is food.'],
 say:['Oooo!','Dirty!','Up high, down low','Mmm'],es:[['mud','lodo'],['sheep','oveja']],
 safe:['Check for milk allergies.','Each twin gets their own tray.','Shaving cream is for older children only. Use whipped cream or aquafaba with mouthers.'],
 baby:'A spoonful of pudding on a high chair tray is plenty.',tod:'Make animal sounds as they walk through the pudding.',pre:'Trace letters and shapes, and wipe smooth to start over.',tidy:'Wipe trays and hands with warm water.'},

/* Sand, dry pourables, nature and paper */
{id:'lavendersand',a:'sensory',t:'Lavender zen sand',ag:[12,18,60],mo:['Mar','Oct','Jun'],b:'sand',
 need:['Fine sand mixed with dried lavender','Day 1: scoops and containers','Day 2: funnels and sifters','Day 3: smooth rocks, tree blocks, animals and a small rake'],
 prep:['Mix the lavender into the sand.','Start with the day 1 tools and add more each day.'],
 do:['Smell it together and take a slow breath.','Scoop, pour and sift. Listen to it fall.','Rake slow lines and patterns around the rocks.','Notice when bodies get calmer.'],
 say:['Smell it','Slow breath','Sift','Smooth lines'],es:[['sand','arena'],['smell','huele']],
 safe:['Check that no one has a lavender sensitivity.','Sand stays below shoulder level: no throwing.']},

{id:'photoreveal',a:'sensory',t:'Photo reveal trays',ag:[12,18,60],mo:['Oct','Aug','Sep'],b:'brushfind',
 need:['Laminated photos: the twins, family or animals','Trays or the bin','A thin layer of sand or a dusting of flour','Paintbrushes and scoops'],
 prep:['Tape the photos to the bottoms of the trays.','Cover them with a thin layer of sand or flour.'],
 do:['Brush slowly: “Who is hiding?”','Celebrate each face you find.','Cover them back up and find them again.'],
 say:['Brush, brush','Who is it?','I found you!','Hide again'],
 pre:'Use beginning-of-year and end-of-year photos. How have we grown?'},

{id:'sandwriting',a:'writing',t:'Sand and salt writing',ag:[36,36,60],mo:['Oct'],b:'letters',
 need:['Shallow trays lined with brightly colored paper','A thin layer of fine sand or salt','Fingers or paintbrushes','Name cards or letter cards (optional)'],
 prep:['Line each tray with bright paper and pour in a thin layer of sand or salt.'],
 do:['Draw a line with a finger and watch the color show through.','Draw shapes, then letters, then names.','Shake gently to erase and start again. Mistakes disappear.','Copy a letter from a name card.'],
 say:['Watch the color','Shake it away','Try again','You wrote it!'],
 safe:['Salt stings cuts and eyes. Use sand with children who have sore hands.'],
 tod:'For younger children, just draw lines and circles.'},

{id:'scales',a:'math',t:'Balance scales and sand ramps',ag:[18,30,60],mo:['Nov','Apr','May'],b:'measure',
 need:['Sand in the table','Balance scales','Small blocks, pinecones or counting bears','Or: cardboard tubes, logs, tree blocks, ramps, rocks and trucks'],
 prep:['Set up either the scale station or the ramp station.'],
 do:['Put a pinecone on one side and watch the scale tip.','Ask: “Which side is heavier?”','Build a ramp in the sand and roll things down.','Predict: “Where will it stop?”'],
 tod:'Fill and dump the scale pans. Feel heavy and light.',pre:'Make the scale balance, or change the ramp height and measure how far things roll.'},

{id:'pourables',a:'sensory',t:'Flax, rice and birdseed',ag:[18,24,60],mo:['Nov'],b:'flax',
 need:['Pick one: dry flax seeds with toy cars, or dry rice with hidden toys, or birdseed','Scoops and cups','A sheet under the table'],
 prep:['Fill the bin with one pourable.','Hide a few toys in rice if you are using it.'],
 do:['Drive cars through flax and feel it flow.','Dig in the rice to find hidden toys.','Scoop and pour. Listen to the sound.','Fill a cup to the top, exactly.'],
 safe:['Seeds and rice are small. Not for children who mouth.','Birdseed and pinecone feeders often use nut butters. Check allergies.'],
 pre:'Make birdseed feeders to hang outside (allergy-checked).'},

{id:'shredded',a:'sensory',t:'Shredded paper hide and find',ag:[0,6,36],mo:['Sep','Nov','Apr'],b:'paper',
 need:['Shredded paper (black and white is striking for babies)','Hidden things: animals, plastic eggs, big puzzle pieces, laminated baby photos','Big and small crumpled paper balls','Tongs, big spoons and buckets'],
 prep:['Fill the bin with shredded paper and hide a few things.'],
 do:['Dig and find: “Who is hiding?”','Sort big balls and small balls into buckets.','Tear big pieces of cardboard and paper together.','Toss it up and let it rain down.'],
 say:['Where is it?','Found it!','Big ball, little ball','Rip!'],
 safe:['Watch for mouthing and remove soggy paper.']},

{id:'grass',a:'science',t:'Grow grass in the sensory bin',ag:[0,12,60],mo:['Apr','Jun','Oct'],b:'garden',
 need:['Wheat grass seeds, soil, and the bin','Plastic animals','Or: a bin of plant parts (flowers, stems, leaves, bark, roots) and magnifiers','Or: autumn leaves and bowls'],
 prep:['A week or two ahead, plant the seeds in the bin and water them.'],
 do:['Check the grass every day. What changed?','Walk the animals through the grass.','Feel it, smell it, and pat it.','Look at plant parts with a magnifier and name them.'],
 say:['It grew!','Soft grass','Roots','Stem'],es:[['grass','pasto'],['plant','planta']],
 safe:['Check that all plants are non-toxic.'],
 baby:'Let babies pat the grass and crunch leaves.',pre:'Measure the grass every day and make a chart.'},

{id:'nests',a:'sensory',t:'Bird nests and worms',ag:[24,30,60],mo:['May'],b:'tongs',
 need:['Bird nests, real or pretend, in individual bins','Short pipe cleaner “worms” with folded ends','Child-size tongs','Toy birds (optional)'],
 prep:['Fold the ends of each pipe cleaner and bend them into worms.','Put worms in the bins with the nests.'],
 do:['Pick up a worm with tongs: “The baby bird is hungry!”','Feed the baby birds in the nest.','Count the worms as you feed them.','Talk about how bird families take care of babies.'],
 say:['Feed the baby','Tweet tweet','One worm, two worms','Yum!'],es:[['bird','pájaro'],['worm','gusano'],['nest','nido']],
 tod:'Use fingers instead of tongs.'},

{id:'bigrock',a:'sensory',t:'One big rock',ag:[0,6,24],mo:['Mar'],
 n:'One big rock',g:'2 to 4 children',p:'5 min',m:'15 to 20 min',
 need:['One very large, heavy rock: too heavy for babies or toddlers to lift','The dry sensory table','Cars, tree blocks, animals, and wet paintbrushes across the week'],
 prep:['Set the rock in the dry table. Make sure it is steady and can’t roll.','Plan the week: Monday cars, Tuesday add tree blocks, Wednesday add animals, Thursday and Friday add wet paintbrushes.'],
 do:['Drive cars up and over the rock.','Feel the bumps and smooth parts. Pat it.','Paint the rock and wood with water and watch it turn dark.','Watch it dry and fade.'],
 say:['Up and over','Bumpy','Wet, dark','Dry again'],es:[['rock','piedra'],['wet','mojado']],
 safe:['The rock must be too heavy to lift and must not wobble or roll.'],
 baby:'Let babies pull up on the table and pat the cool rock.',tod:'Add animals climbing the mountain.',tidy:'Wipe and dry the rock and tools.'},

{id:'onebasket',a:'sensory',t:'One basket and a mylar blanket',ag:[0,3,24],mo:['Sep','Dec'],b:'treasure',
 need:['A real woven basket','6 to 12 different natural objects: a wooden brush, a smooth river rock, a velvet ribbon (short), a metal spoon, a pinecone, a cork, a piece of thick rope','A silver mylar emergency blanket (optional)'],
 prep:['Start with 6 objects for babies. Swap 2 or 3 every few days.','Lay the mylar blanket flat on the floor.'],
 do:['Set the basket down and sit nearby, quietly.','Let the baby explore without narrating every moment. Your calm presence is the support.','Notice what they notice: warm, cold, heavy, light, shiny.','Crinkle the mylar and watch the light bounce.'],
 safe:['Every object must be too big to swallow and free of loose parts.','Stay close with the mylar blanket. Take it away if it starts to tear.']},

{id:'mysterybag',a:'table',t:'Mystery bag',ag:[12,24,60],mo:[],b:'touch',
 need:['An opaque pillowcase or cloth bag','3 to 8 familiar objects: a cotton ball, hairbrush, spoon, pinecone, sponge, wooden shapes'],
 prep:['Show all the objects first, so there are no surprises. Then put them in the bag.'],
 do:['Reach in and feel one without looking: “It’s scratchy!”','Guess, then pull it out to check.','Let a child be the game leader who holds the bag.','Older children find something by a clue: “Find something soft.”'],
 say:['Feel it','What is it?','Scratchy','Soft'],es:[['soft','suave'],['rough','áspero']],
 tod:'Keep the bag open, and just pull things out and name them.',pre:'Put pairs in the bag and find the match by touch.'},

{id:'montessori',a:'table',t:'Touch boards and sorting trays',ag:[12,24,60],mo:[],b:'sort',
 need:['Sandpaper squares from rough to smooth','Fabric squares in pairs','Nesting bowls with lids','A muffin tin and socks or small fruit to sort','A tissue box stuffed with socks'],
 prep:['Set out one tray at a time.','Warm hands in warm water before touch work: fingers feel more.'],
 do:['Run a finger lightly over the sandpaper: rough, rougher, roughest.','Match fabric pairs, with eyes closed if they want.','Pull socks out of the tissue box, then push them back in.','Sort into the muffin tin.'],
 say:['Rough','Smooth','In','Out'],es:[['in','adentro'],['out','afuera']],
 tod:'Socks in a tissue box is a favorite: in and out, again and again.',pre:'Line the sandpaper up from roughest to smoothest.'}
);

CARDS.push(
/* Light, mirrors and sound */
{id:'mono',a:'light',t:'Black and white light table',ag:[24,24,36],mo:['Dec'],b:'light',
 need:['A light table','Black clay, black and white paper, and white and black paint','See-through objects and shiny spheres','Paper strips hung above to drift'],
 prep:['Keep every color neutral: only black, white and clear.','Hang a few paper strips above the table.'],
 do:['Notice the light and shadow together: “Look how dark it is here, and bright there.”','Press clay flat on the light and see the shape.','Lay see-through things on top and watch the light shine through.','Come back to it again and again. Calm, quiet play is the goal.'],
 say:['Light','Dark','Shadow','Shiny'],es:[['light','luz'],['shadow','sombra'],['black','negro'],['white','blanco']],
 baby:'Babies love high contrast. Lay black and white cards on the light for tummy time.'},

{id:'twinkle',a:'sensory',t:'Twinkle lights under the table',ag:[0,6,60],mo:['Dec','Jan'],b:'light',
 need:['A clear sensory table','Battery twinkle lights, or a lamp set safely underneath','Pick one fill: water with see-through blocks or magnetic tiles; sand with rocks, pinecones and people; scarves and bears; black paper with people to find; or photos of the twins taped underneath'],
 prep:['Tape the battery lights under the clear table, with the battery box out of reach.','Add today’s fill.'],
 do:['Dim the room lights and turn it on: “Ooh, it’s glowing!”','Let them explore the glow through the water, sand or scarves.','Find the faces shining through.','Notice how calm the light feels.'],
 safe:['Battery boxes taped closed and out of reach.','Never put plug-in lights near water.']},

{id:'stickylight',a:'light',t:'Sticky contact paper on the light table',ag:[0,6,60],mo:['Dec','Jun','Jul'],b:'sticky',
 need:['Clear contact paper, taped sticky side up on the light table','Tissue paper squares, black paper circles','Leaves, pine and flowers from outside','Laminated photos of the twins (optional)'],
 prep:['Tape the contact paper down, sticky side up.','Put the pieces in a basket nearby.'],
 do:['Pat a piece down and watch the light shine through it.','Overlap two colors: “Blue and yellow made green!”','Stick leaves and flowers and notice their lines in the light.','Find each family photo and stick it down.'],
 baby:'Babies can pat the sticky surface and pull pieces off again.'},

{id:'paddles',a:'science',t:'Color paddles, ramps and oil bags',ag:[0,12,60],mo:['Dec','Oct'],b:'light',
 need:['Color paddles','See-through rulers to lean as ramps','Sealed bags of baby oil and colored water, taped shut','Small pumpkins, or animal families with magnetic tiles'],
 prep:['Set up one or two at a time on the light table.','Double-seal and tape every oil bag.'],
 do:['Look through a paddle: “The room turned red!”','Stack two paddles and see a new color.','Roll cars down the see-through ramps.','Push the oil bag and watch the oil and water stay apart.'],
 say:['Red room!','A new color','Roll','They don’t mix'],
 safe:['Oil bags double-sealed and taped down. Not for chewers.'],
 pre:'Ask why oil and water stay apart. Try other liquids in a cup.'},

{id:'mirrors',a:'sensory',t:'Mirrors and foil in the bin',ag:[0,6,60],mo:['Dec','Sep','Jan'],b:'mirror',
 need:['Shatterproof mirrors to line the bin','Or tinfoil to line it','Add one: shallow soapy water with color and brushes; sand and paintbrushes; water and ducks; beads and scoops','Cardboard tubes with the twins’ faces (optional)'],
 prep:['Line the bottom of the bin with mirrors or foil.','Add one fill.'],
 do:['Look down: “Who do you see?”','Splash or brush and watch the reflection wiggle.','Tap the foil and listen.','Find your own face, then your twin’s.'],
 say:['I see you!','Shiny','Tap tap','Wiggly'],es:[['mirror','espejo'],['shiny','brillante']],
 safe:['Shatterproof mirrors only. Tape any sharp foil edges.']},

{id:'soundbin',a:'music',t:'Sound bin and sound cylinders',ag:[0,6,60],mo:['Mar','Aug'],b:'shakers',
 need:['Babies and toddlers: shakers, rattles, tambourines, coffee can drums, metal bowls and whisks, cups and things to drop in','Kitchen symphony: pots, plastic bowls, wooden spoons','3 to 5 year olds: pairs of sound cylinders to match and order'],
 prep:['Fill a bin with sound makers.','Put a folded towel under metal bowls to soften loud sounds.'],
 do:['Shake, tap and drop. Name the sounds: loud, soft, jingle, bang.','Take turns: you play, I play.','Play soft, softer, softest.','Match the sound cylinders that sound the same.'],
 say:['Loud!','Soft','Your turn','Listen'],es:[['loud','fuerte'],['soft','suave']],
 safe:['Offer ear defenders for children who find it too loud.','Shakers glued shut.'],
 pre:'Line the cylinders up from softest to loudest.'},

{id:'redbuttons',a:'table',t:'Red buttons in water',ag:[18,24,60],mo:[],b:'drop',
 need:['Big red buttons','A clear container of water','A left-to-right tray: buttons on the left, water in the middle, a “finished” basket on the right','A first-then card (optional)'],
 prep:['Set up the tray from left to right.','Make a simple card: “First buttons, then play.”'],
 do:['Drop a button in and watch it float slowly down.','Do one at a time until the buttons are gone.','Move the jar to the “finished” basket.','Name it if they ask: “Want buttons? Here are buttons.”'],
 say:['In','Watch it fall','Finished','Want buttons?'],
 safe:['Buttons must be too big to swallow for children who mouth.'],
 tod:'Let them do it again and again. Repetition is focus.'},

/* Cooking, smell and taste */
{id:'herbs',a:'sensory',t:'Herb smelling and orange peels',ag:[0,6,36],mo:['Mar','Aug'],b:'smell',
 need:['Bowls of fresh, safe herbs: basil, parsley, mint','Or a bin of fresh orange peels','Cups for filling and dumping'],
 prep:['Rinse the herbs and peels.','Put each kind in its own bowl.'],
 do:['Tear a leaf and smell it: “Mmm, basil.”','Let them touch, tear and smell.','Fill and dump cups of orange peels.','Name the smells.'],
 safe:['Only safe, edible plants. Rinse everything.']},

{id:'feeding',a:'table',t:'Feeding and cooking with babies',ag:[6,9,24],mo:[],b:'cook',
 need:['Clean bowls','Two spoons each: one for the baby, one for you','Cottage cheese, yogurt and bananas','Picture recipe cards','Aprons and extra shirts'],
 prep:['Check allergies first.','Sterilize bowls and any blender before starting.','Post infant choking first aid nearby.'],
 do:['Mash and stir together, naming it: “Squishy banana.”','Let them touch, smell and taste.','Mirror their faces kindly: “You spit it right out. I didn’t like it too much either.”','Let mess happen. Messy eating is learning.'],
 say:['Squishy','Slippery','Mmm','All done?'],
 safe:['Check allergies every time.','Food for babies must be smooth or soft and mashed.']},

{id:'mealtools',a:'table',t:'Mealtime tool tries',ag:[6,12,60],mo:[],b:'cook',
 need:['Safe foods with different textures: a thin banana slice, a cracker, a purée, a cool spoon','A spoon and a flat plastic lid to compare','A cupcake pan with a lid over each cup','A chart: fork, spoon, or fingers?'],
 prep:['Put a small taste in each cupcake cup and cover them.'],
 do:['Lift a lid and find the surprise: sweet, cold, wet.','Try scooping with a spoon, then a flat lid. Which works?','Sort foods: fork food, spoon food, finger food.','Smelling, touching and licking all count as trying.'],
 safe:['Check allergies and choking sizes for each age.'],
 pre:'Make a family chart of fork, spoon and finger foods.'},

{id:'smellbottles',a:'science',t:'Smelling, tasting and warm-cold bottles',ag:[36,42,60],mo:[],b:'smell',
 need:['Smelling bottles: two matching sets of 4 smells (vanilla, garlic, vinegar, orange)','Tasting bottles with droppers: sweet, salty, sour, bitter, plus spoons and water to rinse','Warm and cold bottles: water at a few temperatures'],
 prep:['Color-code the two sets so the twins can find pairs.','Fill the warm-cold bottles just before use.'],
 do:['Hold a bottle about 4 inches from your nose and sniff gently.','Find the matching smell in the other set.','Taste a drop on a spoon and name it.','Order bottles from coldest to warmest: warm, warmer, warmest.'],
 say:['Sniff gently','A match!','Sour!','Warmer'],
 safe:['Check allergies. Each twin uses their own spoon.','No water hot enough to burn.']},

{id:'firstnext',a:'science',t:'First, next, last recipe',ag:[36,36,60],mo:['Jan','May'],b:'cook',
 need:['A simple snack or gelatin recipe','3 blank index cards','Markers'],
 prep:['Pick a recipe with three clear steps.'],
 do:['Draw the steps together on the cards: first (gather), next (mix), last (chill or serve).','Make the recipe following the cards.','Mix up the cards and put them back in order.','Tell the rest of the family how you made it.'],
 say:['First','Next','Last','What comes next?']},

{id:'kitchenplay',a:'table',t:'Bilingual kitchen',ag:[24,30,60],mo:['Feb','Sep'],b:'cook',
 need:['Pick one: masa for tamales, tortillas to roll, pico de gallo, peeling bananas or oranges, agua de limón, juice pops, popcorn, ants on a log','Picture cards with words in English and Spanish','One portion per child'],
 prep:['Check allergies. Set out each twin’s own portion.','Learn the Spanish words for the foods.'],
 do:['Say each food in English and Spanish as you hold it up.','Let the twins do the real work: roll, peel, squeeze, stir.','Try a favorite family recipe.','Each twin serves and eats their own portion.'],
 es:[['tortilla','tortilla'],['lemon','limón'],['banana','plátano'],['delicious','delicioso']],
 safe:['Popcorn and whole nuts are choking risks for children under 4.','Each twin prepares and eats only their own portion.']},

/* Process art */
{id:'paperlined',a:'art',t:'Paper-lined table: cars, brushes and ramps',ag:[12,18,60],mo:['Sep','Jun','Feb'],b:'carpaint',
 need:['Butcher or craft paper to line the dry sensory table','Tempera paint in shallow dishes','Pick one: paintbrushes, toy cars, or rolling things and small ramps'],
 prep:['Line the bottom of the table with paper and tape it down.','Put small puddles of paint near the edges.'],
 do:['Dip the car wheels and drive: “Look at your tracks!”','Roll a ball through paint and down the ramp.','Predict where the paint path will go.','Paint with the whole arm. The walls of the table keep it contained.'],
 pre:'Change the ramp height and compare the paint paths.'},

{id:'fizzy',a:'science',t:'Fizzy trays',ag:[24,30,60],mo:['Jul'],b:'fizz'},

{id:'tiedye',a:'art',t:'Tie-dye shirts on pool noodles',ag:[36,42,60],mo:['Aug'],
 n:'Tie-dye shirts on pool noodles',g:'2 to 4 children',p:'15 min',m:'15 min a day, all week',
 need:['Plain white T-shirts','Foam pool noodles laid across the sensory table','Spray bottles of liquid dye or strongly colored water','Smocks and gloves'],
 prep:['Wrap each shirt around a pool noodle and rest it across the table.','Fill the spray bottles.'],
 do:['Squeeze the trigger and spray color on the shirts.','Watch colors meet and blend.','Come back each day and add more.','Wear the shirts together as a family.'],
 say:['Squeeze','Spray','The colors mixed!','Our family shirts'],es:[['shirt','camisa'],['color','color']],
 safe:['Use child-safe dye. Smocks and gloves on.'],
 tod:'Squeezing a spray bottle is hard work. Give small bottles, or let them pour with droppers.',pre:'Plan a color pattern first, then spray it.',tidy:'Rinse and dry the shirts, then wash them separately.'},

{id:'flowerpaint',a:'art',t:'Paint with flowers and stems',ag:[18,24,48],mo:['Apr','May'],b:'paint',
 need:['Fresh flowers, stems, leaves and twigs','Yellow and white paint (or many colors)','Water and paper','A child-height table or tray'],
 prep:['Lay the plant parts beside the paint and paper.'],
 do:['Dip a flower and press it: “A flower print!”','Paint with a stem, a leaf, a twig. Each makes a different mark.','Smell the flowers as you paint.','Hang the paintings near the window.'],
 safe:['Use only non-toxic plants.'],
 tod:'Use big flower heads that are easy to grip.'},

{id:'spongewater',a:'art',t:'Sponge water marks and wet chalk',ag:[6,12,60],mo:['Jun','Jul'],b:'waterpaint',
 need:['Wet sponges, dish brushes and paintbrushes','Bowls of water','Dark surfaces: baking sheets, cardboard, black paper, sidewalks or walls','Sidewalk chalk dipped in water (outside)'],
 prep:['Set out bowls of water and the dark surfaces.'],
 do:['Wipe a wet sponge across and watch the mark appear.','Watch it slowly disappear as it dries.','Make big arm sweeps.','Draw with wet chalk outside for bright colors.'],
 say:['It disappeared!','Big sweep','Wet','Dry'],
 tod:'A dish brush with a handle helps if they don’t like wet hands.'},

{id:'paintsandwich',a:'art',t:'Contact paper paint sandwiches',ag:[0,3,36],mo:['Nov','Dec','Jan','Feb'],b:'bag',
 need:['Two sheets of clear contact paper','Dabs of paint','Strong tape','Bubble wrap and squeeze paint (another day)'],
 prep:['Lay one sheet sticky side up, dot paint in the middle, press the second sheet on top, and tape all edges to the table or floor.'],
 do:['Press and smear the paint through the plastic.','Drive cars over it.','Watch the colors mix with no mess.','Another day, tape bubble wrap down, squeeze paint on, and press paper on top to print.'],
 baby:'Perfect for tummy time and for children who avoid messy hands.'},

{id:'monoprint',a:'art',t:'Table finger painting and monoprints',ag:[24,30,60],mo:[],b:'finger',
 need:['A wipe-clean table or cookie sheet','A damp sponge','Finger paint: start with yellow, then add red and blue','Newsprint'],
 prep:['Dampen the table with the sponge.','Add one spoonful of yellow paint.'],
 do:['Spread the paint in big arcs with the whole arm.','Add red later: what happens?','Press newsprint on top and lift it: a print!','Press handprints and count the fingers.'],
 pre:'Compare handprints: whose has the longest fingers? Count them all.'},

{id:'texturepaint',a:'art',t:'Texture painting and coffee filters',ag:[24,30,60],mo:['Jan','Jul'],b:'watercolor',
 need:['Potato mashers, textured rolling pins, forks or ice cubes','Tempera paint or powdered paint','Coffee filters','Three bins of colored water, or spray bottles of liquid watercolor'],
 prep:['Set out the tools with paint in shallow trays.','Or set up the colored water bins for dip-dyeing filters.'],
 do:['Press a masher in paint and print it.','Roll a textured pin across paper.','Fold a filter, dip each corner in a different color, and unfold it.','Watch the colors bleed and blend. There is no wrong way.'],
 pre:'Compare prints from different tools. Which tool made which mark?'},

{id:'calmart',a:'art',t:'Calming art: squeeze balls, clay and mandalas',ag:[36,42,60],mo:[],
 n:'Calming art',g:'1 to 4 children',p:'15 min',m:'15 to 30 min',
 need:['Balloons and flour, with a funnel, for squeeze balls','Air-dry modeling clay','Found objects or snacks for mandalas: leaves, pebbles, cereal','Clear jars and colored materials for feeling jars','Paper bags and markers for puppets'],
 prep:['Pick one project.','For squeeze balls, a grown-up stretches the balloon over the funnel.'],
 do:['Pour flour into a balloon, tie it, and squeeze. Notice the body relax.','Sculpt clay characters, and talk about who they are.','Build a circle pattern from found objects, from the middle out.','Fill a jar with colors for where feelings live in your body.','Make a paper bag puppet to say what is hard to say.'],
 say:['Squeeze','Breathe','Where do you feel it?','Tell me about it'],
 safe:['Balloons are a choking danger: a grown-up holds them, and broken pieces go straight in the trash.','Check snacks for allergies.'],
 baby:'Not for babies. A warm, quiet lap is their calming art.',tod:'Squeeze playdough or a sealed bag of paint instead.',pre:'Keep the squeeze ball in the cozy corner for hard moments.',tidy:'Wipe flour spills with a damp cloth.'}
);

/* ---------- Why it matters: the emotionally responsive heart of each activity ----------
   Written from the plans themselves: hello and goodbye, co-regulation, consent
   ("describe what you are going to do before you do it", "do you want help?"),
   wishing friends well, the comfort bears, family photos, and the toolbox
   (Describe, Name, Acknowledge; "You did it!"; "You have a choice"). */
const MEAN={
 hide:{n:'Gone and back again',
  why:'Every hide and find is a small goodbye and a happy hello. Young children are still learning that people and things go on existing when they can’t see them. Playing it over and over, with the child in charge of when it comes back, helps real goodbyes, like bedtime or a parent leaving for work, feel a little smaller.',
  be:['Let the child do the hiding and the finding when they can. Being in charge of the going and the coming back is the point.','Put words to the feeling: “It’s gone! Where did it go?” then “It came back!”','Link it to your day, in your own words: “Gone to work... and home after nap!”']},
 family:{n:'Keeping home close',
  why:'Family photos and lovies help little ones hold their people in mind while they are apart: grandparents far away, a parent at work, a night in their own crib. That makes missing someone easier to carry.',
  be:['Visit family photos together: “Who’s that? They love you so much.”','Keep lovies and family photos within reach. Reaching for them is coping, not a problem.','When they miss someone, say it simply and truly: “You miss Grandma. We can call her after nap.”']},
 self:{n:'Seeing myself',
  why:'Finding their own face, name or handprint at home tells a child: you belong here, you matter here. Children build a sense of self by being seen through the eyes of grown-ups who delight in them. Twins are often seen as a pair, so being seen as their own person matters even more.',
  be:['Delight out loud: “There you are! I see your eyes and your big smile.”','Notice what is special about each twin, and what they share: “You love the cold water. Your twin likes it warm.”','Wonder about the feelings on the faces: “You look so happy in this one.”']},
 feel:{n:'Naming feelings',
  why:'Feelings are part of every activity, not only the feelings lessons. When a grown-up notices and names what a child feels, the feeling becomes something shared instead of something to carry alone.',
  be:['Describe, name, acknowledge: “Your face is going like this. You seem frustrated. You wanted it to stay.”','Name the good feelings too: proud, excited, surprised, cozy.','Offer comfort as a question: “Do you want a hug?” If the answer is no, that is okay.']},
 care:{n:'Taking care of babies',
  why:'When children wash, feed and rock a baby doll, they play out what it feels like to be cared for. They get to be the big, gentle one, and feelings about new siblings, naps and diapering get a safe place to go.',
  be:['Narrate the tenderness you see: “You’re wrapping your baby so she feels cozy.”','Wonder about the baby’s feelings: “Is your baby sad? What does your baby need?”','If play gets rough, stay curious, not cross: “Uh oh, baby fell. Is she hurt? How can we help her?”']},
 heal:{n:'Hurt and getting better',
  why:'Shots, scrapes and check-ups happen to children. Being the doctor instead of the patient lets them hold the power for once, and bandaging a doll is practice with a big idea: hurts get cared for, and they get better.',
  be:['Follow their story, even if the doctor is rough. They may be working something out.','Wonder about the patient: “Is the bear scared? What helps him feel brave?”','Keep real comfort close: a bear, a blanket, a lap.']},
 light:{n:'Light and dark',
  why:'Dark can feel big to young children. Playing with light close to a trusted grown-up turns the dark into something to explore. Glowing, changing light is also calming for many children, and switching it on and off puts them in charge.',
  be:['Keep the room dim, not dark, and stay close. Anyone who wants more light can have it.','Let the twins control the switch or the flashlight when they can: on, off, on again.','Wonder together, quietly: “Where did the light go? There it is.”']},
 messy:{n:'My body, my choice',
  why:'Sticky, wet and squishy can feel wonderful to one child and alarming to another. When children choose how close to come, and grown-ups trust that choice, they learn their body and their no belong to them. Watching counts as joining.',
  be:['Ask before you guide hands, and never put a child’s hands in it: “Do you want to touch it, or use a brush or a spoon?”','Keep a wet cloth or a bowl of warm water close for anyone who wants clean hands right away.','Name the reaction without fixing it: “You don’t like the feel of that. You can watch.”']},
 sense:{n:'Learning what feels good to me',
  why:'Every child has their own sensory likes: some crave bumpy and loud, some need soft and quiet. Exploring with the freedom to say yes and no helps children learn what feels good to their own body, and helps you learn it too.',
  be:['Offer, then wait. Let them reach in on their own.','Name their response: “You like the soft one. The scratchy one, not so much.”','Respect a no. Try again another day, or offer a tool.']},
 calm:{n:'Calm hands, calm body',
  why:'Slow, repeating play like pouring water, letting sand run through fingers or blowing a bubble helps a busy or upset body settle. Many children come back to it on hard days, and that is wise of them.',
  be:['Offer it as a place to come back to after a goodbye or a hard moment, not only at choice time.','Breathe slowly and soften your own body. Your calm is the first tool.','Use few words. Let the feel and sound of it do the work.']},
 fill:{n:'In and out, full and empty',
  why:'Filling and dumping is how toddlers find out they can make things happen. Things go in, things come out, and the child decides when: a small, safe version of leaving and coming back. Doing it again and again is not boredom. It is mastery.',
  be:['Let them repeat it as long as they like. Repetition is how they make it theirs.','Describe instead of directing: “You filled it all the way up. Now it’s empty!”','Put a bin under the table so pouring outside the lines is a yes, not a no.']},
 can:{n:'I can do it',
  why:'Making something happen, or doing it all by themselves, gives children the feeling “I can.” That feeling grows best beside a grown-up who notices and waits, instead of rushing in to help.',
  be:['Wait before you help, then ask: “Do you want help?”','Notice the effort, not the result: “You kept trying, and you did it!”','If it gets frustrating, name it and offer a smaller step.']},
 build:{n:'Building up, knocking down',
  why:'Knocking a tower down is a safe way to feel big and powerful, and building it again is practice with repair: things that fall apart can be put back together. Both are worth celebrating.',
  be:['Ask before knocking down a twin’s tower, and help them ask each other too: “Is it okay to knock it down?”','Celebrate the crash and the rebuild: “It all fell down! Want to build it again?”','When a tower falls by accident, name the feeling and help repair: “You worked hard on that. We can build it together.”']},
 move:{n:'Moving together',
  why:'Rocking, swaying, singing and dancing together is co-regulation you can see. Shared rhythm settles bodies and builds connection, the same way a grown-up rocking a baby does.',
  be:['Watching from a lap counts as joining. Let the twins choose how close to come.','Sing each twin’s name into the song, so each one hears their own.','Match their energy, then bring it down: end with something slow and quiet.']},
 big:{n:'Strong body, brave body',
  why:'Big movement tells children: my body is strong, my body can. Trying something a little scary with a grown-up close builds the feeling “I can be brave,” and checking back with that grown-up is part of the play.',
  be:['Stay close and watchful, not hovering. Say what you notice: “You climbed all the way up.”','Trust their pace. A child who watches first is learning too.','Be the safe base: smile when they look back at you.']},
 go:{n:'Going and coming back',
  why:'Cars that zoom away and roll back, trains that leave and return: things that go are a favorite way to play with leaving and coming home. Children get to send something away and bring it back, which they can’t do with the grown-ups they miss.',
  be:['Narrate the trip: “Bye bye, car!” then “Here it comes back!”','Let them be the driver who decides when to go and when to come home.','Wonder aloud: “Where is your car going? Is it going home?”']},
 marks:{n:'My marks matter',
  why:'A child’s first marks say: I was here, I did this. When grown-ups treat scribbles and smears with respect, children learn their ideas and feelings are worth showing. Big arm swoops can also let out big feelings.',
  be:['Describe what you see instead of praising or guessing: “You made long lines and lots of dots.”','Ask before you write on their work, and let them decide if it goes on the fridge or in a folder.','There is no wrong way. The doing is the point.']},
 books:{n:'Close together with a story',
  why:'Reading is a time to be close. Stories about goodbyes, families and feelings give children words for what they live every day, with a lap or a shoulder to lean on while they hear them.',
  be:['Let them choose, and read favorites again and again. Repetition is comfort.','Pause on faces in the pictures: “How does he feel? Have you felt like that?”','Let them come and go. Listening from across the room counts.']},
 lang:{n:'Every language belongs',
  why:'Learning words in another language together tells little ones that love is spoken in many languages. Babies are born able to hear the sounds of every language, and hearing Spanish from people they love helps keep those sounds familiar.',
  be:['If someone in your family speaks Spanish or another language, ask them to say it with you.','Say it with warmth, not as a quiz. No one has to repeat it back.','Pair the words with a gesture or a song so the youngest can join.']},
 sign:{n:'Being understood',
  why:'Signs give babies a way to tell us what they need before they have many words. Being understood is calming, and it builds trust that grown-ups will listen.',
  be:['Sign and say the word together, every time.','Watch for their version of the sign and answer it right away.','Keep it to a few signs that matter: more, all done, milk, help.']},
 food:{n:'Food and comfort',
  why:'Food is love in most families. Cooking and tasting together passes down your family’s cultures, and lets little ones decide what goes into their own bodies.',
  be:['Invite, don’t push: “You can taste it, lick it, smell it, or just look.”','Make a family favorite together, or a dish from a grandparent.','Name body cues: “Your body feels full.” “Your body felt thirsty.”']},
 grow:{n:'Growing and changing',
  why:'Ice melts, seeds sprout, paint changes color: things change and are still okay. Children are changing too, and noticing it with them says: you are growing, and I see it.',
  be:['Compare then and now: “When you were a baby you couldn’t do this. Look at you now!”','Wonder instead of explaining: “What do you think will happen?”','If a change feels sad, like a melted snowman, make room for that feeling.']},
 wonder:{n:'Wondering together',
  why:'Curiosity grows where children feel safe. A grown-up who wonders out loud beside a child, instead of quizzing, makes questions feel welcome and mistakes feel normal.',
  be:['Say “I wonder...” more than “What is...?”','Greet surprises and wrong guesses with delight: “Oh! That’s not what we thought!”','Follow their question, even if it leaves the plan.']},
 together:{n:'Being together',
  why:'Twins have a built-in playmate, and a built-in rival. Toddlers mostly play side by side, and that closeness is real connection. As they grow, they begin to share ideas and solve problems together, with you close by to help.',
  be:['Notice kindness out loud: “You gave her a cup. That was helpful!”','Set out two of everything so no one has to wait. Turn taking is hard at this age.','In a conflict, describe both sides: “You both want the truck.”']},
 pretend:{n:'Playing it out',
  why:'Pretend play is how children work through what happens to them: a new baby, a doctor visit, a goodbye. Acting it out lets them practice, change the ending and feel in charge.',
  be:['Join as a player and follow their script.','If a hard theme comes up, like hurt, lost or scared, stay calm and let them lead it to a good ending.','Wonder about the characters’ feelings: “Is the puppy scared? What does he need?”']}
};
/* Words in the activity itself that point to a meaning. The first six lead when they appear. */
const MRE=[
 ['hide',/peek|\bhid(e|den|ing)\b|hide and (seek|find)|lift and find|to find\b|find (the |hidden |a |your )?(animals?|toys?|treasures?|people|photos?|babies|bears?|ducks?|cars?)|bur(y|ied)|go away and come ?back|come back|where (is|are|did)|disappear|under (the |a )?(scarf|scarves|blanket|paper|sand)|flaps?\b/],
 ['family',/famil|\bmom|\bdad|mommy|daddy|parents?|grand(ma|pa|parent)|abuel|siblings?|lovey|lovies|transitional|from home|who is in your/],
 ['self',/mirror|\bfaces?\b|photos? of (the )?(children|kids|kiddos|each twin|me|us)|(kiddos?|children.s|child.s) (photos|faces|pictures|paces|names?)|self.?portrait|(my|their|own|friends.) names?\b|name (cards?|puzzles?|tags?|chart)|handprints?|footprints?|body tracing/],
 ['feel',/feelings?\b|feel safe|emotions?|happy|\bsad\b|\bmad\b|angry|scared|brave|worried|grumpy|calm.down|safe place/],
 ['care',/bab(y|ies) dolls?|\bdolls?\b|wash(ing)? (the )?bab|\bbath|feed(ing)? (the )?(bab|bear|doll)|babies with babies|rock(ing)? (the )?(bab|doll)|diaper|tuck|take care|care for/],
 ['heal',/doctor|\bvet\b|band.?aids?|bandage|nurse|hospital|check.?up|boo.?boo|stethoscope|get better/],
 ['light',/\blights\b|light table|flashlights?|\bglow|projector|projected|tea ?lights?|twinkle|\bdark\b|lanterns?|color paddles|sun ?catchers?|candles?|light (up|box|panel|cube|wall)/],
 ['messy',/\bmud\b|muddy|oobleck|slime|goop|\bgak\b|\bfoam\b|shaving|finger ?paint|sticky|\bglue\b|squish|jell?o|gelatin|pudding|whipped|messy/],
 ['sign',/sign language|\basl\b|baby signs?|signs? for|sign (more|milk|all done|please|thank)/],
 ['lang',/spanish|español|espanol|\bhola\b|te quiero|gracias|languages?|bilingual/],
 ['fill',/\bfill|\bdump|\bpour|scoop|in and out|transfer|\bcarry|containers?|put (it |them )?(in|into)|drop (it |them )?(in|into)/],
 ['can',/tongs|tweezers|pipettes?|droppers?|scissors|\bcut(ting)?\b|\bsnip|\bbeads?\b|lacing|threading|\bpegs?\b|\bzip|button|buckle|by (my|them|him|her)sel|self.?help|cause and effect|pop.?up|puzzles?|shape sorter/],
 ['build',/\bblocks?\b|towers?|\bbuild|\bstack|knock|\bcrash|tumble|construct|magna|lego|duplo/],
 ['go',/\bcars?\b|trucks?|trains?|\bbus\b|vehicles?|ramps?|wheels?|transport|\bzoom|planes?|boats?|tracks?/],
 ['move',/\bdanc|music|\bsongs?\b|\bsing\b|singing|\bdrums?\b|shak(e|er|ing)|\bmarch|rhythm|instruments?|yoga|stretch/],
 ['big',/climb|crawl|tunnel|\bslides?\b|\bride\b|riding|trikes?|\brun\b|running|\bjump|\bhop\b|\bbalance\b(?! scales?)|balancing(?! scales?)|obstacle|\bpush|\bpull|wagon|tummy time|stairs|step up|bridge/],
 ['marks',/\bpaint|crayons?|chalk|markers?|\bdraw|scribbl|mark making|\bmarks\b|stamp|collage|stickers?|easel|kwik|pencils?|\bwrit(e|ing)/],
 ['books',/\bbooks?\b|\bread\b|reading|\bstor(y|ies)\b|flannel|felt board/],
 ['food',/\beat\b|eating|snack|\bfood|\bcook|\bbak(e|ing)|\btast(e|ing)|fruits?|vegetables?|veggies?|apples?|banana|bread|tortilla|smoothie|pancake|muffin(?!\s*tins?)|recipe/],
 ['grow',/\bgrow|plants?\b|seeds?\b|garden|chang(e|ing)|transform|\bmelt|freez|frozen|\bice\b|caterpillar|butterfl|hatch|baby pictures|decay|sprout|worms?\b/],
 ['wonder',/float|\bsink\b|magnet|experiment|predict|observ|magnif|discover|investigat|science|what happens|fizz|volcano|color mixing|mix(ing)? colou?rs|\bsort|\bcount|measur(?!ing (spoons?|cups?))|weigh|scales?\b|graph/],
 ['together',/friends?|together|partners?|\bshar(e|ing)\b|take turns|\bgroup\b|circle time|whole class|each other|community|school family|wish (you )?well|class (book|mural|meeting)|i love you/],
 ['pretend',/pretend|dramatic|play kitchen|\bstore\b|\bshop\b|costume|dress.?up|housekeeping|puppets?|story acting|tea party|picnic|camping/],
 ['calm',/\bwater\b|\bsand\b|\brice\b|\bbeans\b|\boats\b|\bwarm\b|bubbles?|\bcalm\b|soothing|breath|rocking|cozy|quiet|sensory bottles?/],
 ['sense',/textur|touch|\bfeel\b(?! safe)|bumpy|smooth|\bsoft\b|rough|crinkl|scratchy|smell|scent|sniff|listen|sounds?\b/]
].filter(m=>MEAN[m[0]]);
const LEAD=new Set(['hide','family','self','feel','care','heal']);
/* What each recipe is most often about, when the title alone does not say. */
const BM={ice:['grow','sense'],oobleck:['messy','wonder'],cloud:['messy','sense'],mud:['messy','sense'],coir:['sense','fill'],flax:['fill','calm'],bottle:['calm','light'],bag:['sense','calm'],pumpkin:['messy','grow'],light:['light','calm'],flash:['light','hide'],paper:['hide','sense'],smell:['sense','food'],nature:['sense','grow'],touch:['sense'],sticky:['sense','messy'],wrap:['sense','can'],drops:['can','wonder'],tongs:['can','fill'],magnet:['wonder','can'],bath:['care','calm'],carwash:['care','go'],water:['calm','fill'],sand:['calm','hide'],garden:['grow','sense'],brushfind:['hide','can'],foam:['messy','sense'],feather:['sense','calm'],collage:['marks','sense'],waterpaint:['marks','calm'],watercolor:['marks','wonder'],finger:['messy','marks'],kwik:['marks'],chalk:['marks'],crayon:['marks'],tape:['marks','can'],stencil:['marks','can'],glue:['marks','messy'],carpaint:['marks','go'],paint:['marks'],dough:['calm','sense'],puzzle:['can','build'],drop:['hide','can'],fit:['can','fill'],treasure:['sense','fill'],dump:['fill'],mirror:['self'],peek:['hide'],scarfpull:['hide','sense'],stack:['build','can'],magna:['build','wonder'],ramp:['go','wonder'],road:['go','build'],pegs:['can','fill'],cause:['can','hide'],family:['family','self'],homes:['family','pretend'],photo:['family','self'],docu:['self','family'],box:['hide','pretend'],sort:['wonder','fill'],doctor:['heal','pretend'],kitchen:['pretend','food'],byebye:['hide','family'],hats:['self','pretend'],dress:['pretend','self'],puppet:['pretend','feel'],photowall:['family','self'],dolls:['care','pretend'],yoga:['calm','big'],spanish:['lang','together'],feels:['feel','self'],bearcircle:['together','care'],babycircle:['together','move'],drum:['move','can'],shakers:['move','can'],dance:['move','big'],animalmoves:['big','pretend'],iseeyou:['self','together'],sign:['sign','together'],circle:['together','move'],sing:['move','together'],sandbox:['calm','hide'],bubbles:['calm','wonder'],tunnel:['hide','big'],jump:['big'],sidewalk:['marks','big'],balls:['together','go'],parachute:['together','hide'],climb:['big'],tummy:['big','self'],walk:['wonder','big'],ride:['big','go'],bookcorner:['books','calm'],read:['books','together'],read2:['books','feel'],letters:['self','marks'],write:['marks','self'],look:['wonder'],fizz:['wonder','can'],count:['wonder','together'],measure:['wonder','grow'],graph:['together','wonder'],slime:['messy','sense'],gelatin:['messy','sense'],moonsand:['calm','sense'],pulp:['messy','sense'],chalkmush:['messy','marks'],realmud:['messy','sense'],cook:['food','together'],story:['books','pretend'],cutting:['can','marks'],beads:['can','fill'],portrait:['self','marks'],listening:['books','calm']};
const AM={sensory:['sense','calm'],art:['marks'],table:['can','wonder'],blocks:['build','can'],music:['move','together'],outdoor:['big','wonder'],books:['books'],pretend:['pretend'],science:['wonder'],math:['wonder','can'],writing:['marks','self']};

function meaningOf(text,bk,area,ph){
 const t=low(text).replace(/no[- ]?cook/g,''),hit=[];
 MRE.forEach(([k,re])=>{const m=re.exec(t);if(m)hit.push([LEAD.has(k)?0:1,m.index,k])});
 hit.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const out=[];const add=k=>{if(k&&MEAN[k]&&!out.includes(k))out.push(k)};
 if(ph)add('lang');
 hit.forEach(h=>add(h[2]));
 /* a lead meaning from the recipe beats a side meaning from a passing word */
 const bm=BM[bk]||[];
 if(out.length>1&&!LEAD.has(out[1])&&LEAD.has(bm[0])&&!out.includes(bm[0]))out.splice(1,0,bm[0]);
 bm.forEach(add);
 areasOf(area||'').forEach(a=>(AM[a]||[]).forEach(add));
 return out.slice(0,2);
}

/* The season: each month and week theme, and how an activity lives inside it.
   m: a line written for one meaning, used when the activity carries it. */
const LENS=[
 {k:'lights',act:/\blights?\b|glow|lamp|projector|twinkle|candle|lantern|flashlight|\bdark\b/,re:/\blights?\b/,n:'Lights',rel:['light','calm','hide','self','family'],
  line:'The days are short and the dark comes early. Lights in play invite children to explore light and dark with a trusted grown-up close, and to notice the lights many families bring out this time of year.',
  m:{light:'This is the Lights theme at its simplest. Let the twins make the light come and go, and notice the glow together. In the season of long nights, light near a trusted grown-up helps the dark feel smaller.',
   hide:['Hiding a light and finding it glowing again is peek-a-boo with light: it went away, and it came back. In the season of long nights, that is a comforting thing to practice.',/\blights?\b|glow|lamp|projector|twinkle|candle|lantern|flashlight|\bdark\b/],
   self:['Faces on the light table glow. Seeing their own face and their twin’s face lit up says: you shine here.',/\blights?\b|glow|lamp|projector|twinkle|candle|lantern|flashlight|\bdark\b/],
   calm:['Lights under the water make the whole table glow. Dim the room a little and let the light and the water slow everyone down.',/lights?[^.]*water|water[^.]*lights?/],
   marks:'Light shining through tissue and paint shows children their work in a new way. Hold it up to the window or the light table together.',
   sense:['Pairing a texture with light gives children two ways to explore at once. Watch for who loves it and who needs it dimmer or quieter.',/\blights?\b|glow|lamp|projector|twinkle|candle|lantern|flashlight|\bdark\b/],
   family:'Many families light up their homes this time of year. Notice the lights in your house and in the neighbors’ windows, and talk about the celebrations they belong to.'}},
 {k:'white',act:/white|black/,re:/\bwhite\b|\bsnow/,n:'Paint with white',rel:['marks','light','sense','messy'],
  line:'White on black and black on white are the easiest things for young eyes to find. White on dark paper also glows like frost, snow and the season’s lights.',
  m:{marks:['White on black, or black on white, is high contrast, which young eyes see most easily. Every mark shows up, so every mark matters.',/white|black/],
   light:['White paper and tissue glow on the light table. Notice together how light shines through some things and not others.',/white/],
   messy:['White paint, foam or oobleck on a dark tray looks like snow. Some children will dive in and some will watch. Both are joining.',/white|foam|oobleck|cream/]}},
 {k:'feelings',any:1,act:/feelings?\b|happy|\bsad\b|\bmad\b|scared|\bfaces?\b/,re:/feeling|emotion/,n:'All about me: feelings',rel:['feel','hide','messy','self','care','calm','marks','move','books','build'],
  line:'This month is all about feelings. Whatever the activity, children will have feelings during it: surprise, frustration, delight. Naming them in the moment is the feelings curriculum.',
  m:{hide:'Name the feelings inside the game: “Oh no, it’s gone! Are you worried?” then “It came back! You’re so happy!” Children feel the whole goodbye and hello in a minute, safely.',
   messy:'Sticky, wet and squishy bring big reactions. Name each one without judging it: “You love that!” “That feels yucky to you.” Every feeling about it is allowed.',
   self:'Faces are the best feelings book in the house. Wonder together: “How does she feel? How do you feel today?”',
   care:'Comforting a crying baby doll is practice in what it feels like to be comforted. Wonder out loud about the baby’s feelings.',
   calm:'Notice when a body settles: “Your shoulders got soft. You look calm.” Naming calm is part of the feelings work too.',
   marks:'Big swoops, hard scribbles and tiny dots can show how a child feels. Notice without labeling it for them: “You’re making strong lines today.”',
   move:'Move like feelings: stomp like mad, droop like sad, bounce like happy. Then settle together with a slow song.',
   books:'Pause on faces in the pictures: “How does he feel? What happened?” Stories give feelings names.',
   build:'A crash can bring delight or tears. Name both: “You were so proud of that tower. It’s sad when it falls.”'}},
 {k:'brave',any:1,act:/brave|scared|\bdark\b/,re:/brave|scared/,n:'Brave and scared',rel:['big','light','hide','feel'],
  line:'Children are exploring being brave and being scared. A small, chosen challenge with a grown-up close is where brave grows. Being scared is allowed too, and so is watching first.',
  m:{light:'The dark can feel scary. Exploring it with a flashlight and a grown-up close turns scary into brave, one small step at a time.',
   big:'Climbing a little higher than last time is brave. Stay close, trust their pace, and say what you saw: “You felt scared, and you did it anyway.”',
   hide:'Hiding can feel a little scary, and finding feels brave. Let them choose how hidden they want to be.'}},
 {k:'hello',any:1,act:/peek|\bhid|\bfind|come ?back|bye|hello|goodbye|go away|where (is|are|did)/,re:/hello|goodbye|go away and come ?back|separation|peek|welcome back|we missed each other|move apart/,n:'Hello and goodbye',rel:['hide','go','family','fill','calm','books','together'],
  line:'This season is about learning that grown-ups go away and come back. Any play where things leave and return, or a familiar face appears, helps make goodbye smaller and hello sweeter.',
  m:{hide:'This is the heart of the hello and goodbye theme. Each time something hidden comes back, children rehearse the promise that their grown-up comes back too.',
   go:'Send the car away and bring it home again: “Bye bye!” then “Here it comes back!” Children get to be in charge of a goodbye, which they can’t be when you leave.',
   family:'Family photos keep their people close. Visit them together, especially after a goodbye.',
   fill:'In and out is a small version of leaving and coming back, and children love being the one in charge of it.',
   calm:'Calm, slow play makes a soft landing after goodbye. Offer it first thing in the morning to children who are missing home.',
   books:'Books about goodbye and coming back help children put their morning into words.',
   together:'Notice who is here, and wish well anyone who is away: “We miss you, Grandma. We wish you well.”'}},
 {k:'attach',any:1,act:/\bhold|rock(ing)?\b|\blap\b|cuddl|\bhug/,re:/attachment|co-?regulation|hold me/,n:'Hold me: attachment and co-regulation',rel:['calm','move','hide','care','sense'],
  line:'The heart of this season is attachment. Children borrow a grown-up’s calm until they can find their own. Do this close and at their level, and let it be a time to be together more than a time to get something done.',
  m:{calm:'Sit right beside them and slow your own breathing. Co-regulation is calm you share, and quiet sensory play is a good place to share it.',
   move:'Rocking, swaying and singing together is co-regulation at its most natural. Hold a child who wants to be held while you dance.',
   hide:'Every goodbye game played near a trusted grown-up is a tiny practice of separation, with a happy reunion every time.',
   care:'Children who rock and feed a baby are showing you what being held feels like to them. Hold them too, when they want it.'}},
 {k:'temper',any:1,re:/temperament/,n:'Temperament',rel:['sense','messy','big','move'],
  line:'Some children leap in, some warm up slowly, and some watch from across the room. All three are ways of joining. Let this activity meet each temperament without hurrying anyone.'},
 {k:'welcome',any:1,re:/welcome to school|\bwelcome\b/,n:'Welcome',rel:['calm','family','self','hide'],
  line:'New places, new people, new routines. Keep this activity simple and familiar, stay close, and let it say: you are safe, and we are right here.'},
 {k:'routine',any:1,re:/routines?|reestablish/,n:'Routines',rel:['calm','together'],
  line:'After time away, routines help everyone feel safe again. Do this activity the same way a few days in a row so children know what comes next.'},
 {k:'family',any:1,act:/famil|photos?|\bmom|\bdad|parents?/,re:/famil/,n:'My family',rel:['family','self','hide','care','food','lang'],
  line:'Family is the theme. Bring your people into this activity: a family photo nearby, a song a grandparent sang, a word in Spanish, or simply asking, “Who lives at our house?”',
  m:{self:'Put family photos beside the twins’ own faces so each one sees: these are my people, and they are here with me.',
   hide:['Hide family photos and find them together. “There’s your family!” is one of the sweetest sentences of the day.',/paper|sand|scarf|scarves|\bbox|flap|peek|\bhid|\bfind|bur(y|ied)|\brice\b|\bbeans\b|\bbin\b/],
   care:'Caring for a baby doll is playing family. Wonder with them: “Who takes care of you?”',
   food:'Make a family recipe together, and tell them who taught it to you.'}},
 {k:'senses',any:1,act:/touch|\bfeel\b|textur|smell|taste|sounds?\b|listen/,re:/senses|what do i like to touch|\btouch\b|\btaste|\bsmell|feel water|feel different/,n:'My senses: what do I like?',rel:['sense','messy','calm','food'],
  line:'Children are learning what they like and do not like to touch, taste, smell and hear. Every reaction is useful information. Honor a no as warmly as a yes.',
  m:{messy:'This is the theme in action: some children will love it and some will not. Narrate both: “You like the cold. You don’t like the sticky.”'}},
 {k:'paper',act:/paper/,re:/paper play/,n:'Paper play',rel:['hide','sense','marks'],
  line:'Paper tears, crinkles, hides and reveals. Tearing is also a safe way to let out big energy: “You can rip this paper as hard as you want.”',
  m:{hide:['Try it with shredded paper: bury a small animal or a family photo and find it together. Gone, and back again.',/peek|\bhid|find|bur(y|ied)|scarf|scarves|\bsand\b|\bbin\b|table|paper/]}},
 {k:'fill',act:/\bfill|\bdump|\bpour|scoop/,re:/filling and dumping|fill and dump/,n:'Filling and dumping',rel:['fill','can','calm'],
  line:'Filling and dumping is a theme because it is toddlers’ favorite way to find out they can make things happen. Let them repeat it as long as they like.'},
 {k:'box',act:/\bbox/,re:/box play|\bboxes\b/,n:'Box play',rel:['hide','pretend','fill'],
  line:'Boxes make places to be inside, hidden and safe, and then to pop back out. Being small inside something can feel cozy and powerful at once.',
  m:{hide:'Hide something in a box, close the lid, and open it: “Still there!” A box is peek-a-boo you can hold.'}},
 {k:'me',any:1,act:/mirror|\bfaces?\b|names?\b|photos? of|self.?portrait|handprint|footprint/,re:/all about me|who am i|i am special|i am enough|my name|your name|self portrait|me and my book|me and others|look at me/,n:'All about me',rel:['self','marks','family','feel'],
  line:'“All about me” really means: I am seen here. Notice each twin’s choices out loud during this activity. Being noticed is how a child learns they matter.',
  m:{self:'This is the theme in action. Delight in each face and name: “There you are! I see you.”',
   marks:'Their marks are part of “all about me.” If they want words on their work, write their words, not yours.'}},
 {k:'belong',any:1,re:/belong|community|school family|same and different|same or different|me and others|relationship with each other|our grown-ups|many cultures/,n:'Belonging',rel:['together','self','lang','food','family'],
  line:'You are a family. Notice how the twins are the same and different during play, and celebrate both: “You both love pouring. You pour fast, and you pour slow.”'},
 {k:'excel',any:1,re:/black excellence|black history/,n:'Black excellence',rel:['books','self','family'],
  line:'This season’s books celebrate Black excellence. Read books with Black children and families at the center, and name the beauty, brilliance and strength in each twin.'},
 {k:'bears',any:1,act:/\bbears?\b|blanket/,re:/bears? blankets|bear homes|\bbears\b/,n:'Bears and blankets',rel:['care','calm','together','family'],
  line:'The comfort bears and blankets are part of this season. Invite a bear to join the activity, and keep one close for anyone who needs comfort.'},
 {k:'story',act:/stor(y|ies)/,re:/story gathering|story acting/,n:'Story acting',rel:['books','pretend','together'],
  line:'Their own stories, acted out together, say: your ideas matter. Write their words exactly, and let them choose who plays each part.'},
 {k:'marks',act:/\bpaint|crayon|chalk|marker|\bdraw|\bmarks?\b|scribbl/,re:/mark making|create marks|\bmarks\b/,n:'Mark making',rel:['marks','messy','can'],
  line:'A child’s first marks say: I was here, I did this. Treat each scribble with respect, and describe it instead of guessing what it is.'},
 {k:'mud',act:/\bmud\b|\bdirt\b/,re:/\bmud\b|\bdirt\b/,n:'Mud',rel:['messy','sense','grow'],
  line:'Mud is the messiest play of the year. Some children dive in and some need a long time to watch. Both are joining, and both are respected.'},
 {k:'book',act:/\bbooks?\b|\bread/,re:/\bbooks?\b/,n:'Me and my book',rel:['books','self','calm'],
  line:'Books are a way to be close. Let the twins choose, repeat favorites and carry books around. A book from home, or about home, is a bridge.'},
 {k:'body',act:/\bmove|danc|yoga|balance|climb|jump|\brun\b|stretch|crawl|\bhop\b/,re:/my body|body move|move fast and slow|how can i move|balance|movement|moving/,n:'How does my body move?',rel:['big','move','calm'],
  line:'Children are discovering what their bodies can do. Describe what you see, “You balanced on one foot!”, and trust their pace. A body that feels capable feels safer.'},
 {k:'music',act:/music|\bsongs?\b|\bsing\b|danc|drum|shak/,re:/music|\bsongs\b|\bdance\b/,n:'Music',rel:['move','together','lang','calm'],
  line:'Music is shared rhythm, and shared rhythm is co-regulation. Sing their names, songs you grew up with and songs in Spanish, and let watching count as joining.'},
 {k:'eat',act:/\beat\b|food|fruit|vegetable|\bcook|snack|tast/,re:/\beat\b|fruits?|vegetables|\bfood/,n:'I like to eat',rel:['food','sense','grow'],
  line:'Food is love in most families. Let the twins decide what goes in their own bodies, and talk about body cues: “Your body feels full.”'},
 {k:'blocks',act:/\bblock/,re:/\bblock/,n:'Block building',rel:['build','can','together'],
  line:'Building up and knocking down is power and repair in one game. Ask before knocking down someone else’s tower, and help children ask too.'},
 {k:'updown',act:/tunnel|parachute|bubble|\bslides?\b|up and down|step up/,re:/up and down|tunnels|parachutes?|\bslides?\b/,n:'Up and down',rel:['big','hide','calm','wonder'],
  line:'Up and down, in and out, gone and back again: tunnels, parachutes and bubbles all play with appearing and disappearing, the same shape as hello and goodbye.'},
 {k:'go',act:/\bcars?\b|truck|train|ramp|path|bridge|road|\bballs?\b|\broll/,re:/what can go|on the go|transportation|pathways|ramps|bridges|move together|things that move/,n:'Things that go',rel:['go','big','wonder'],
  line:'Things that roll away and come back are a favorite way to play with leaving and returning. Let the twins send things off and bring them home again.'},
 {k:'babies',act:/\bbab(y|ies)\b|\bdolls?\b/,re:/\bbab(y|ies)\b/,n:'Babies',rel:['care','self','grow'],
  line:'Children are exploring what a baby is, and that they were babies once. Caring for dolls, looking at baby photos and being gentle together let them feel big and cared for at the same time.'},
 {k:'grow',act:/\bgrow|plant|seed|\bmelt|\bice\b|chang/,re:/\bgrow|chang(e|ing)|transformation|decay|plants?\b/,n:'Growing and changing',rel:['grow','wonder','self'],
  line:'Things change and are still okay: ice melts, leaves fall, seeds sprout, and children grow. Noticing change together says: you are growing, and I see it.'},
 {k:'water',act:/\bwater\b/,re:/\bwater\b/,n:'Water',rel:['calm','fill','wonder'],
  line:'Water is one of the most calming materials there is. Warm water and slow pouring help bodies settle, especially after a goodbye or a hard moment.'},
 {k:'animals',act:/animal|\bpets?\b|\bbears?\b|\bdogs?\b|\bcats?\b|ducks?|\bfish/,re:/animals?|\bpets\b/,n:'Animals and their homes',rel:['pretend','hide','care','family'],
  line:'Animals give children a safe distance for big ideas: a lost puppy finding its mama, a bear safe in its den. Let the animals play out leaving, finding and coming home.'},
 {k:'homes',act:/\bhomes?\b|house|farm|barn|nest|\bden\b|cave|habitat/,re:/\bhomes?\b|where (do )?(we|people|animals) live|where we live/,n:'Homes',rel:['family','pretend','build'],
  line:'Homes are where we are cared for. Wonder together about who lives in their home and what makes it feel safe and cozy.'},
 {k:'colors',act:/colou?r|shape/,re:/^(shapes|colors)$|\bcolou?rs\b|\bshapes\b/,n:'Shapes and colors',rel:['marks','wonder','sense'],
  line:'Name colors and shapes inside the play, not as a quiz. The connection is the lesson, and the words come along.'}
];

/* theme: {week, ov:[month themes]} */
function heart(i,rx,theme){
 const card=i.card,text=card?card.t:(i.t+' '+(i.x||'')),bk=card?(card.b||rx.k):rx.k,area=card?card.a:i.a;
 const keys=meaningOf(text,bk,area,!!rx.phrase);
 let mean=keys.map(k=>({k,n:MEAN[k].n,why:MEAN[k].why}));
 if(card&&card.why)mean=[{k:'own',n:card.why[0],why:card.why[1]},...mean.slice(0,1)];
 const be=[];
 keys.forEach((k,ix)=>MEAN[k].be.slice(0,keys.length>1?2:3).forEach(x=>{if(!be.includes(x))be.push(x)}));
 const wk=low((theme&&theme.week)||''),ov=low(((theme&&theme.ov)||[]).join(' · '));
 const all=wk+' · '+ov,lens=[],t=low(text);
 LENS.forEach((L,o)=>{
  const m=L.re.exec(all);if(!m)return;
  const fits=k=>{const c=L.m&&L.m[k];return c&&(typeof c==='string'||c[1].test(t))};
  const cand=Object.keys(L.m||{}).filter(k=>keys.includes(k)&&fits(k)),mk=cand.find(k=>Array.isArray(L.m[k]))||keys.find(k=>cand.includes(k)),c=mk&&L.m[mk],rel=keys.some(k=>L.rel.includes(k)),act=!!(L.act&&L.act.test(t));
  if(!L.any&&!act&&!mk)return; /* a topic theme only speaks when the activity carries it */
  const s=(act?3:0)+(mk?4:0)+(rel?2:0)+(L.re.test(wk)?1:0);
  lens.push({k:L.k,n:L.n,line:c?(typeof c==='string'?c:c[0]):L.line,s,o:m.index});
 });
 lens.sort((a,b)=>b.s-a.s||a.o-b.o);
 return {mean,be,lens:lens.slice(0,2).map(({k,n,line})=>({k,n,line}))};
}

/* ---------- Putting a recipe together ---------- */
const BYK={};B.forEach(b=>{BYK[b.k]=b});Object.values(FB).forEach(b=>{if(!BYK[b.k])BYK[b.k]=b});
const low=t=>(t||'').toLowerCase().replace(/[’‘]/g,"'");
const areasOf=a=>(ALIAS[a]||a).split(' ');
function okArea(spec,a){if(!spec)return true;const s=spec.split(' ');return areasOf(a).some(x=>s.includes(x))}
const isLo=b=>b.lo||b.re.source==='.';

function bestBase(text,a){
 let best=null;
 for(const b of B){
  if(isLo(b)||!okArea(b.a,a))continue;
  const m=b.re.exec(text);if(!m)continue;
  if(!best||m.index<best.i||(m.index===best.i&&m[0].length>best.l))best={b,i:m.index,l:m[0].length};
 }
 return best&&best.b;
}

/* Spanish phrases written like “I love you : te quiero”. */
const SPW=/[áéíóúñ¿¡]|\b(te|eres|amo|mi|hola|adios|quiero|familia|gracias|buenos|buenas|soy|tengo|pan|agua|leche|amigos?|feliz|hermosa|hermoso|lista|listo)\b/i;
const ENW=/\b(the|and|with|your|of|to|in|on|let|help|is|for|add|use|talk|then|say|hello|such|as|books?|sing|songs?)\b/i;
function phraseOf(t){
 const m=t.match(/([A-Za-z][A-Za-z ,'’!?]{1,60}?)\s*[:\-\u2013=]\s*([¡¿]?[A-Za-zÁÉÍÓÚÑáéíóúñü][A-Za-zÁÉÍÓÚÑáéíóúñü ,'’!?\/¡¿.]{0,40})$/);
 if(!m||!SPW.test(m[2])||ENW.test(m[2]))return null;
 const en=m[1].replace(/^.*\b(friday|spanish)\b[!:.]?\s*(and\s+(sing\s+)?)?/i,'').trim();
 return en?[en,m[2].trim().replace(/[.]$/,'')]:null;
}

function pick(i,ctx){
 if(i._p)return i._p;
 const t=low(i.t),x=low(i.x);
 let b=bestBase(t,i.a),how='name',sib=null;
 if(!b&&x){b=bestBase(x,i.a);if(b)how='plan'}
 if(!b){b=B.find(c=>isLo(c)&&okArea(c.a,i.a)&&c.re.test(t))||null;if(b)how='lo'}
 if(!b&&ctx&&ctx.sib)for(const s of ctx.sib){const sb=bestBase(low(s.t),i.a);if(sb){b=sb;how='sib';sib=s;break}}
 if(!b){b=FB[i.a]||FB[areasOf(i.a)[1]]||FB.table;how='fb'}
 const ph=phraseOf(i.t);
 if(ph&&(how!=='name'||['sing','read','read2','feels','circle'].includes(b.k))&&BYK.spanish){b=BYK.spanish;how='name'}
 return i._p={b,how,sib,ph};
}

function addins(i,b){
 const t=low(i.t),out=[];
 for(const x of X){
  if(x.a&&!okArea(x.a,i.a))continue;
  if(x.nb&&x.nb.includes(b.k))continue;
  if(x.k===b.k)continue;
  const m=x.re.exec(t);if(m)out.push([m.index,x]);
 }
 return out.sort((p,q)=>p[0]-q[0]).slice(0,4).map(p=>p[1]);
}

/* Ages, in months. min: youngest it suits. lo to hi: the age it is best for. */
function ageOf(i,ctx){
 if(i.card)return {min:i.card.ag[0],lo:i.card.ag[1],hi:i.card.ag[2]};
 if(Array.isArray(i.ag))return {min:i.ag[0],lo:i.ag[1],hi:i.ag[2]};
 if(i._ag)return i._ag;
 const {b,how}=pick(i,ctx),A=AGE[b.k]||[0,0,60],r=i.r||[A[1],A[2]],t=low(i.t+' '+(i.x||''));
 let min=how==='fb'?r[0]:A[0];
 for(const x of addins(i,b))if(x.min)min=Math.max(min,x.min);
 for(const [re,m] of BUMP)if(re.test(t))min=Math.max(min,m);
 if(min>=r[1])min=Math.max(r[0],r[1]-6); // the plan says this room did it: trust the room
 const lo=Math.max(r[0],min),hi=Math.max(r[1],lo+6);
 return i._ag={min,lo,hi};
}
const yr=m=>{const y=m/12;return Number.isInteger(y)?String(y):Math.floor(y)+'½'};
function fmt(m){if(m<24)return m===12?'1 year':m+' months';return yr(m)+' years'}
function band(lo,hi){
 hi=Math.min(hi,60);
 if(lo<=0)return 'Birth to '+fmt(hi);
 if(lo%12===0&&hi%12===0)return yr(lo)+' to '+yr(hi)+' years';
 if(lo>=24)return yr(lo)+' to '+yr(hi)+' years';
 if(hi<=24)return lo+' to '+hi+' months';
 return fmt(lo)+' to '+fmt(hi);
}

const MESSY=/^(sensory|art|science)$/;
const NOTITLE=new Set(['up','down','one','stop','run','dry','thank','please','more','home','name','body','little','small','big']);
function esList(i,rx,ph,adds,poses){
 const out=[],seen=new Set();
 const add=(en,es)=>{const k=low(es).replace(/s$/,'').replace(/e$/,'');if(!es||seen.has(k))return;seen.add(k);out.push([en,es,pron(es)])};
 if(ph)add(ph[0],ph[1]);
 let n=0;
 for(const w of low(i.t).match(/[a-z]+/g)||[]){if(n<4&&ES[w]&&!NOTITLE.has(w)){add(w,ES[w]);n++}}
 (rx.es||[]).forEach(p=>add(p[0],p[1]));
 adds.forEach(x=>(x.es||[]).forEach(p=>add(p[0],p[1])));
 poses.forEach(p=>add(p.es[0],p.es[1]));
 return out.slice(0,8);
}
const uniq=a=>[...new Set(a.filter(Boolean))];

function build(i,ctx){
 const card=i.card;
 let b,how='name',sib=null,ph=null,adds=[];
 const rx={};
 if(card){
  b=BYK[card.b]||{};
  for(const f of ['g','p','m','need','prep','do','say','es','safe','baby','tod','tidy'])rx[f]=card[f]!==undefined?card[f]:b[f];
  rx.n=card.t;rx.k=card.b||card.id;rx.kind=card.kind||'card';
  rx.pre=card.pre||PRE[card.b]||PREA[card.a]||'';
  rx.tw=card.tw||'';rx.when=card.when||'';rx.reg=card.reg||'';rx.src=card.src||[];
 }else{
  ({b,how,sib,ph}=pick(i,ctx));
  for(const f of ['n','g','p','m','need','prep','do','say','es','safe','baby','tod','tidy'])rx[f]=b[f];
  rx.k=b.k;rx.pre=PRE[b.k]||PREA[i.a]||PREA[areasOf(i.a)[1]]||'';
  adds=addins(i,b);
 }
 rx.need=[...(rx.need||[])];rx.prep=[...(rx.prep||[])];rx.do=[...(rx.do||[])];rx.say=[...(rx.say||[])];rx.safe=[...(rx.safe||[])];
 const steps=[];
 for(const x of adds){
  if(x.need&&!rx.need.some(n=>low(n).includes(low(x.need).slice(0,12))))rx.need.push(x.need);
  if(x.step)steps.push(x.step);
  if(x.say)rx.say.push(...x.say);
  if(x.safe)rx.safe.push(x.safe);
 }
 if(steps.length)rx.do.splice(Math.max(0,rx.do.length-1),0,...steps);
 const t=low(i.t+' '+(card?'':(i.x||'')));
 rx.songs=S.filter(s=>s.re.test(t)).slice(0,5);
 if(!rx.songs.length&&(rx.k==='sing'||rx.k==='circle'))rx.songs=SDEF.map(k=>S.find(s=>s.k===k));
 rx.poses=[];
 if(rx.k==='yoga'||rx.k==='animalmoves'){
  rx.poses=P.filter(p=>p.re.test(low(i.t))).slice(0,4);
  if(!rx.poses.length&&rx.k==='yoga')rx.poses=PDEF.map(k=>P.find(p=>p.k===k));
 }
 rx.books=[];
 if(i.a==='books'||['read','read2','story','listening','bookcorner'].includes(rx.k)){
  for(const [re,n,tip] of BK)if(rx.books.length<3&&re.test(t))rx.books.push({n,tip});
  for(const [re,tip] of BT)if(rx.books.length<4&&re.test(t))rx.books.push({n:'',tip});
 }
 rx.es=esList(i,rx,ph,adds,rx.poses);
 rx.phrase=ph?[ph[0],ph[1],pron(ph[1])]:null;
 rx.say=uniq(rx.say).slice(0,6);rx.safe=uniq(rx.safe).slice(0,5);rx.need=uniq(rx.need).slice(0,9);
 rx.lv={baby:rx.baby||'',tod:rx.tod||'',pre:rx.pre||''};
 rx.body=BODY[MESSY.test(card?card.a:i.a)||/dough|cook|slime|mud|oobleck|foam|finger|paint|water|bath|ice/.test(rx.k)?'messy':'calm'];
 rx.note=how==='sib'&&sib?{t:sib.t,label:sib.label||''}:null;
 rx.guess=how==='fb';
 rx.plan=card?'':(i.x||'');
 rx.ag=ageOf(i,ctx);
 return rx;
}

window.GKRX={build,heart,age:ageOf,fmt,band,cards:CARDS,pron,alias:ALIAS,phrase:phraseOf,songs:S,poses:P};
})();
