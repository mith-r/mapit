// Demo content. Micah's posts use the names, coordinates, notes and photos from "swims micah's version".
// Friends, their posts, and every date are samples.
const PEOPLE = {
  micah: { name: 'Micah', you: true, color: '#0f6b75', bio: 'Swimming holes around the Upper Valley' },
  tess: { name: 'Tess', color: '#4c7a2b', bio: 'Trails, towers and what to eat after' },
  jonah: { name: 'Jonah', color: '#b4531f', bio: 'North of the notch most weekends' },
  wren: { name: 'Wren', color: '#8a3f8f', bio: 'Coast person living inland' },
  priya: { name: 'Priya', color: '#2f5fb3', bio: 'Ten days around the south of Iceland' },
  mateo: { name: 'Mateo', color: '#c2334d', bio: 'Semester in Lisbon' },
};
const REGIONS = [
  { id: 'uv', name: 'Upper Valley', b: [-72.82, 43.36, -71.95, 44.0] },
  { id: 'wm', name: 'White Mountains', b: [-71.95, 43.65, -71.0, 44.35] },
  { id: 'gm', name: 'Green Mountains', b: [-73.35, 43.36, -72.4, 44.55] },
  { id: 'co', name: 'Coast', b: [-71.3, 42.2, -69.9, 43.8] },
  { id: 'mt', name: 'Montréal', b: [-73.9, 45.3, -73.3, 45.7] },
  { id: 'is', name: 'Iceland', b: [-22.4, 63.3, -18.8, 64.5] },
  { id: 'pt', name: 'Lisbon', b: [-9.6, 38.42, -8.85, 38.95] },
];
const DAY = 24;
// [id, who, place, lat, lng, kind, hours ago, note, photo or drawing, extra]
const POSTS = [
  ['trues-ledges','micah','Trues Ledges',43.60581,-72.3152,'swim',3,"So awesome. There's an actual place to park and marked off trails. An awesome rock to jump off of, then have to sort of rock climb back up. Is electric.",'trues',{away:'Within 15 min'}],
  ['glen-falls','micah','Glen Falls',43.92102,-72.16025,'swim',2*DAY,"This was the spot of the summer. Everyone went. For a reason! So pretty and such a cute little spot to dip under the waterfall. There is a trail off the road! Do not go up the trail in the parking lot unless you want a lot of unnecessary elevation and steps.",'glen',{away:'~30 min',more:['glen2']}],
  ['old-city-falls','micah','Old City Falls',43.88183,-72.37087,'swim',5*DAY,"Really awesome. There is a parking lot and it's a small hike down. Some smaller spots to dip, but the main attraction is this huge pool area at the waterfall that you can swim in. Some rocks on the side you can climb up to sit in the sun or make it to the upper pool.",'oldcity',{away:'~45 min'}],
  ['martins-mill','micah',"Martin's Mill Covered Bridge",43.53251,-72.39592,'swim',9*DAY,"Was really confused trying to figure out how to get down. There is a path. Don't cross the bridge, it's just a bit behind where you can park. Overall spot is awesome. Deepest water about 4 ft deep. Lovely waterfalls and rocks to sit on.",'martins',{away:'~30 min'}],
  ['brazil','micah','Brazil',43.73172,-72.43482,'swim',13*DAY,"Have been when the water is both high and low, very different experiences. When the water is low, there are some little sandy spots and some beautiful rocks, and some deeper areas that you can jump into and float with the current.",'brazil',{away:'~30 min'}],
  ['colins','micah',"Colin's",43.82267,-72.51916,'swim',18*DAY,"Park anywhere, I parked at the law school. Immediately saw a girl in a hammock and an older lady in a lawn chair reading a book. Awesome vibes. Then Royalton itself is interesting enough to spend time in.",'colins',{away:'~30 min'}],
  ['sharon-dam','micah','Sharon Dam',43.76186,-72.44938,'swim',24*DAY,"Park at the coordinates. Then it's a long walk tbh, but a really clear path and cool. I liked it so much. Can climb up the dam.",'sharon',{away:'~30 min'}],
  ['oasis','micah','Oasis (Meriden Covered Bridge)',43.55354,-72.26533,'swim',30*DAY,"Really pretty. Rope swing is huge and honestly scary (but I did it). Access via a trail behind the covered bridge to your right. Can just jump without swing off a rock and swim across to get some cool views.",'~fall',{away:'~30 min'}],
  ['patchens','micah',"Patchen's",43.7348,-72.26594,'swim',34*DAY,"Little gravel spot to pull off and a lovely little crossing of the railroad tracks. Very nice.",'patchens',{away:'Within 15 min'}],
  ['storrs-pond','micah','Storrs Pond',43.72246,-72.26432,'swim',41*DAY,"Run in with your formal dress on. Do it.",'storrs',{away:'Within 15 min'}],
  ['thetford-bridge','micah','Thetford Covered Bridge',43.83208,-72.25279,'swim',47*DAY,"Some interesting wall situations. Keep walking further than you might think, then there's a fun shallow area and some rocks to sit on. There was a cool fallen tree to sit on when I went.",'thetford',{away:'~30 min'}],
  ['bolton','micah','Bolton Potholes',44.37449,-72.87643,'swim',55*DAY,"An awesome place to stop on the way to Burlington if you have time. Multiple really awesome swimming spots, each one pretty secluded except for the bottom one. A few spots you could jump off, some more chill than others. I loved it.",'bolton',{away:'1 hour +'}],
  ['chase-beach','micah','Chase Beach',43.83094,-72.14677,'swim',62*DAY,"A very peaceful little spot. Very rocky and I assume more popular when it's warm (was a bit cold when we went). I enjoyed it though just to sit and look at water.",'chase',{away:'~30 min'}],
  ['kendal','micah','Kendal Riverfront Park',43.73125,-72.26254,'swim',70*DAY,"",'kendal',{away:'Within 15 min'}],
  ['north-hartland','micah','North Hartland Dam',43.60509,-72.36576,'swim',66*DAY,"I don't like it.",'',{away:'~30 min'}],
  ['shangri-la','micah','Shangri-la',43.70373,-72.30629,'swim',75*DAY,"Couldn't find it to save my life.",'',{away:'Within 15 min'}],

  ['tess-gile','tess','Gile Mountain fire tower',43.7893,-72.3428,'hike',6,"Short walk up, then the tower. Go for sunset and bring a headlamp for the way down.",'~tower',{}],
  ['tess-glen','tess','Glen Falls',43.92115,-72.1601,'swim',3*DAY,"Went because of Micah's pin. Colder than I was told!",'~fall',{}],
  ['tess-kab','tess','King Arthur Baking',43.7006,-72.3127,'eat',4*DAY,"Best stop before or after the fire tower. Get there early for bread.",'~food',{}],
  ['tess-moos','tess','Mount Moosilauke',44.0245,-71.8312,'hike',16*DAY,"Windy and bare on top, so pack one more layer than you think.",'~hill',{}],
  ['tess-gorge','tess','Quechee Gorge',43.63736,-72.40853,'view',36*DAY,"Look down from the bridge first, then take the trail to the river.",'~fall',{}],

  ['jonah-trues','jonah','Trues Ledges',43.606,-72.3149,'swim',1.2*DAY,"Took the low rock. No shame in the low rock.",'~pool',{}],
  ['jonah-franconia','jonah','Franconia Falls',44.10562,-71.57897,'swim',2.6*DAY,"A long flat walk in, then you slide down the rock like a kid.",'~fall',{}],
  ['jonah-diana',"jonah","Diana's Baths",44.07464,-71.16383,'swim',11*DAY,"Easy path, lots of little pools. Weekday mornings if you can.",'~pool',{}],
  ['jonah-burl','jonah','Burlington waterfront',44.4759,-73.2205,'view',20*DAY,"Sun goes down behind the Adirondacks. Sit on the swings if one is free.",'~sea',{}],
  ['jonah-mtl','jonah','Mount Royal lookout',45.504,-73.5874,'view',28*DAY,"Walk up from downtown. The whole city is in front of you.",'~city',{}],

  ['wren-light','wren','Portland Head Light',43.6231,-70.2079,'view',20,"Fog the whole time and still worth it.",'~light',{}],
  ['wren-port','wren','Old Port, Portland',43.6568,-70.252,'eat',2.1*DAY,"Lobster roll, then a second lobster roll.",'~food',{}],
  ['wren-wilson','wren',"Wilson's Landing",43.74074,-72.24268,'swim',8*DAY,"Put a kayak in here and float down to campus.",'~pool',{}],
  ['wren-garden','wren','Boston Public Garden',42.3541,-71.07,'wander',25*DAY,"Good place to kill the hour before the bus back.",'~city',{}],

  ['priya-selja','priya','Seljavallalaug',63.5655,-19.6077,'swim',10,"An old pool built into the side of a valley. You walk in along the river. Warm-ish, not hot. Worth it for where it is.",'~pool',{}],
  ['priya-skoga','priya','Skógafoss',63.5321,-19.5114,'view',1.4*DAY,"You will get soaked. Take the stairs to the top and keep going along the river.",'~fall',{}],
  ['priya-reyn','priya','Reynisfjara',63.4057,-19.0446,'view',3.2*DAY,"Black sand and basalt columns. Stay well back, the waves here are dangerous.",'~sea',{}],
  ['priya-gull','priya','Gullfoss',64.3271,-20.1199,'view',6*DAY,"Two drops, one turn, a lot of wind.",'~fall',{}],
  ['priya-rvk','priya','Hallgrímskirkja, Reykjavík',64.1417,-21.9266,'wander',8.5*DAY,"Go up the tower for the coloured roofs.",'~tower',{}],

  ['mateo-ursa','mateo','Praia da Ursa',38.7895,-9.4925,'swim',1.8*DAY,"Steep scramble down, so real shoes. Nobody there at 9 am.",'~sea',{}],
  ['mateo-monte','mateo','Miradouro da Senhora do Monte',38.719,-9.1327,'view',4.5*DAY,"Highest viewpoint in the old city. Bring something to drink and stay for the lights.",'~city',{}],
  ['mateo-pena','mateo','Pena Palace, Sintra',38.7876,-9.3906,'wander',12*DAY,"Book the first slot. Wander the park after, it is the better half.",'~tower',{}],
  ['mateo-arrabida','mateo','Portinho da Arrábida',38.479,-8.983,'swim',19*DAY,"Clearest water I have seen here, and the coldest.",'~sea',{}],
].map(([id,who,place,lat,lng,kind,ago,note,img,x]) => ({ id, who, place, lat, lng, kind, ago, note, img, ...x }));

// Places on Micah's list without a note yet, or that Micah says are still to visit (want: true).
const LISTED = [
  ['Swim Dock',43.70431,-72.29885],['Boston Lot Lake',43.66664,-72.29151],['O Farm',43.73864,-72.25088],['Mink Brook',43.70048,-72.29975],['Pine Park',43.7218,-72.28013],["Wilson's Landing",43.74074,-72.24268],
  ['East Ompomp parking',43.81533,-72.25409],['West Ompomp parking',43.81495,-72.27355],['Quechee Covered Bridge',43.64567,-72.4188],['Quechee Gorge',43.63736,-72.40853],['Windsor Swim Area',43.47554,-72.3986],
  ['Union Village Dam',43.79168,-72.25431],['20 Foot Hole',43.4624,-72.55487],['Thundering Brook Falls',43.68069,-72.78237],['Cavendish Gorge',43.38479,-72.59832],['Buttermilk Falls',43.43646,-72.72788],
  ['Graniteville Quarry',44.19205,-72.46778],['Bartlett Falls',44.12591,-73.04032],['Flume Gorge',44.09811,-71.66592],['Cloudland Falls',44.13828,-71.66536],['Franconia Falls',44.10562,-71.57897],["Diana's Baths",44.07464,-71.16383],['Sculptured Rocks',43.70648,-71.85675],
  ['Taftsville rope swing',43.63453,-72.4697,"Haven't been.",1],['Lake Mascoma rope swing',43.64623,-72.1654,"Not an exact coordinate because I haven't been. Ask around. Make sure it's safe to swim in the lake.",1],['Warren Falls',44.09544,-72.86432,"Haven't been.",1],
].map(([place,lat,lng,note='',want]) => ({ id: 'list-' + place.toLowerCase().replace(/[^a-z0-9]+/g,'-'), who: 'micah', place, lat, lng, kind: 'swim', note, img: '', listed: true, want: !!want, ago: 1e6 }));
