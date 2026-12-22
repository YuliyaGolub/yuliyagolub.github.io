const steam="https://store.steampowered.com/app/879050/Drakkar_Crew/";
const games=[
{ id:"spear",
  title:"Spear It!",
  engine:"Roblox",
  type:"Multiplayer spearfishing",
  cover:"gallery/sp-004",
  time:"0:15",
  poster:"aim",
  studio:"Independent",
  url:"https://www.roblox.com/games/79237637310955/Spear-It",
  pitch:"Track a fish, line up the harpoon and time the shot to land a new catch.",
  summary:"A multiplayer spearfishing game where a catch takes two skills. Track a moving fish, then time the strike. Each new species fills a page in the diver’s collection.",
  work:["Built the harpoon in Luau, from aiming and the timing window to server-side catch checks. I tied rope motion, recoil, bubbles and sound to each shot.","Built the catch cards, collection UI and first-dive tutorial. Players learn to aim at a moving target, manage their air supply and bring a catch to the surface."],
  shots:[
    ["video","Gameplay test · Aiming, timing and landing a catch"],
    ["caught","Gameplay · A newly caught species"],
    ["aim","Gameplay · Tracking a target near the seabed"],
    ["gallery/sp-006","Promotional art · Glowing constellations"],
    ["gallery/sp-005","Promotional art · Island outpost at sunset"],
    ["gallery/sp-009","Promotional art · Storm at the lighthouse"],
    ["gallery/sp-002","Promotional art · Diving into dark waters"]
  ],
  notes:[["A living reef","I built a server simulation for 1,900 fish. Each client receives only nearby positions eight times per second and smooths the movement between updates."],["Underwater world","I reused the marine art I made for Explore and Grow an Ocean, then built a new game around hunting. I animated the spear, tuned the camera and reused particle emitters across shots."],["Player analytics","I tracked first dives, entry into each zone and the steps from a shop prompt to a completed purchase. I built daily summaries to see where new players stopped progressing."]] },
{ id:"chickens",
  title:"Chickens vs Anime!",
  engine:"Roblox",
  type:"Squad battler",
  cover:"chickens",
  time:"0:21",
  poster:"duel",
  studio:"Independent",
  url:"https://www.roblox.com/games/71132936492608/Chickens-vs-Anime",
  pitch:"Hatch chickens, train a squad and take on bosses or other players in the arena.",
  summary:"Hatch chickens, train a squad and choose its weapons before facing bosses across eight worlds. Players can challenge each other in duels or join forces against a giant.",
  work:["Built squad AI, melee and ranged attacks, equipment, PvP duels and the upgrade UI. I used Python simulations to check fight duration and win rates across 120 stages.","Designed a co-op Titan fight with a shared health bar. Players dodge marked impact zones while their squads keep attacking."],
  shots:[
    ["video","Trailer with sound · Boss battle and hatching a new squad"],
    ["boss","Gameplay · A chicken attacking a boss"],
    ["hen","Gameplay · Returning to the coop"],
    ["flock","3D development · Chicken designs"],
    ["gallery/ch-007","Promotional art · Showdown on the frozen bridge"],
    ["gallery/ch-001","Promotional art · Breaking through the castle wall"],
    ["gallery/ch-003","Promotional art · Eight worlds to conquer"],
    ["gallery/ch-006","Promotional art · Collecting helmets for the squad"],
    ["gallery/ch-064","Promotional art · Power training"],
    ["gallery/ch-002","Promotional art · From the first day to day thirty"],
    ["gallery/ch-093","Promotional art · Defending the tower"],
    ["gallery/ch-182","Promotional art · A giant enters the arena"],
    ["gallery/ch-218","Promotional art · An ambush at the tree stump"],
    ["gallery/ch-227","Promotional art · Rival armies"],
    ["gallery/ch-355","Promotional art · A new challenger"],
    ["gallery/ch-392","Promotional art · The last arrow"],
    ["gallery/ch-398","Promotional art · A rematch in the arena"]
  ],
  notes:[["Combat & feedback","I modeled chicken variants in Blender, animated attacks and added weapon effects, music and hit sounds. I pooled sound sources and limited overlapping cues during crowded fights."],["Purchases","I integrated 44 game passes and 46 Developer Products, including permanent gear and instant hatching. I saved purchase receipts and rewards together to prevent duplicate grants on retries."],["Live operations","I built the event portal, synchronized the boss fight for players joining mid-battle and checked hits on the server. I also tracked onboarding, stage progress and purchases."]] },
{ id:"kick",
  title:"Kick and Steal an Egg!",
  engine:"Roblox",
  type:"Multiplayer action",
  cover:"gallery/ke-060",
  time:"0:12",
  poster:"mantle",
  studio:"Independent",
  url:"https://www.roblox.com/games/71042987886872/Kick-and-Steal-an-Egg",
  pitch:"Kick a guardian aside and race home with its egg before another player steals it.",
  summary:"Kick a guardian out of the way, grab its egg and race home. Another player can knock it out of your hands before you reach safety. Hatch the egg or fuse pets to earn more on your next run.",
  work:["Built server checks for kicks, knockback, ragdoll physics and egg ownership. I also implemented theft alerts, safe zones and the handoff when an egg changes hands.","Built pet growth, fusion, offline income and rebirths. I connected the upgrade screens to the player’s saved collection and economy."],
  shots:[
    ["video","Development tests · Wings at rest and in motion, then the egg-opening UI"],
    ["eggs","UI preview · Opening three eggs"],
    ["wings","3D development · Wing designs"],
    ["gallery/ke-002","Promotional art · A strike at the bowling alley"],
    ["gallery/ke-001","Promotional art · Thirteen worlds"],
    ["gallery/ke-011","Promotional art · A guardian under the full moon"],
    ["gallery/ke-034","Promotional art · A fiery encounter"],
    ["gallery/ke-035","Promotional art · Steal, wait and hatch"],
    ["gallery/ke-053","Promotional art · Facing the guardians"],
    ["gallery/ke-004","Promotional art · Pet evolution"],
    ["gallery/ke-077","Promotional art · A clash of fire and ice"]
  ],
  notes:[["Dragonfall event","I synchronized the event schedule across servers. A dragon crashes into the course, drops eggs as it runs and flies away. I timed the music and visual cues to its arrival."],["Art, sound & UI","I modeled wings, built movement trails and automated inventory icon rendering in Blender. I implemented the hatchery UI, ambient audio and sounds for kicks, rewards and menus."],["Roblox economy","I connected game passes, repeat purchases and gifts to the shop. The server checks ownership and grants the correct reward, including eggs and progression boosts."]] },
{ id:"ocean",
  title:"Explore and Grow an Ocean",
  engine:"Roblox",
  type:"Idle ecosystem",
  cover:"gallery/oc-020",
  time:"0:28",
  poster:"shark",
  studio:"Independent",
  pitch:"Grow an underwater ecosystem where each new species helps unlock the next.",
  summary:"An idle ecosystem that players can dive into. Start with a handful of creatures, reinvest what they produce and unlock new species. Below the surface, hunt for treasure and join other divers in world events.",
  work:["Designed a progression tree with 154 species across 19 branches. I calculated production by species so the economy could grow without updating every creature separately.","Built the dive controls, oxygen system, quests and inventory. I designed the interface that connects the species tree to the underwater world."],
  shots:[
    ["video","Trailer with sound · From the reef to the deep ocean"],
    ["fish","Gameplay · Reef exploration"],
    ["shark","Gameplay · A school of sharks"],
    ["gallery/oc-065","Promotional art · A close encounter with the Leviathan"],
    ["gallery/oc-073","Promotional art · Exploring a sunken ship"],
    ["gallery/oc-148","Promotional art · Red crystals in the depths"],
    ["gallery/oc-261","Promotional art · The reef treasure chest"],
    ["gallery/oc-464","Promotional art · Explore and Grow an Ocean"]
  ],
  notes:[["World & performance","I made marine models, populated habitats and integrated underwater effects and sound cues. I switched off distant lights and particles until the camera moved closer."],["Live events & admin tools","I used MessagingService to give hosts a single panel for “Admin Abuse” events across servers. They can announce a countdown, start a Leviathan hunt or grant a timed boost."],["Progression & purchases","I implemented daily rewards, a season pass, game passes and consumable Developer Products. I connected shop prompts to ownership checks, purchase handling and persistent player data."]] },
{ id:"camp",
  title:"Run a Camp",
  engine:"Roblox",
  type:"First-person management",
  cover:"camp",
  time:"0:22",
  poster:"camp",
  studio:"In development",
  pitch:"Prepare a campsite by hand, welcome guests and get each pitch ready for the next booking.",
  summary:"A first-person campground simulator in development. Build the first pitch by hand, check families in and keep each site ready for the next guest. As bookings overlap, deciding what to do first becomes the challenge.",
  work:["Built hands-on interactions for cutting firewood, mowing, pitching tents and washing them. I modeled the campsite props and built the terrain, forest paths and foliage.","Implemented the booking desk, guest arrivals, payments and checkouts. Two pitches can have separate reservations, guests and cleaning schedules."],
  shots:[["video","Gameplay tests · Tent assembly, forestry, mowing and cleaning"],["camp","In-engine view · A pitch by the water"],["forest","In-engine view · Woodland paths and the lodge"],["lumber","3D development · Firewood rack and axe"],["axe","Gameplay · Chopping a birch tree"]],
  notes:[["From booking to checkout","I tied each family to a parking space, a pitch and a check-in token. Guests follow routes through camp while the player handles the queue."],["Turnover & staff","I built a laundry cycle with spare bedding, washing and drying. I also implemented staff tasks so routine jobs can be delegated when bookings overlap."],["Player feedback","I connected tool prompts, task progress and the booking ledger to the camp simulation. Players can see which job is blocking the next reservation."]] },
{ id:"thunder",
  title:"Thunder",
  engine:"Unity",
  type:"Survival strategy",
  cover:"street",
  time:"0:15",
  poster:"thunder",
  studio:"Redwood Games",
  pitch:"Keep a settlement running while waves of zombies close in on its defenses.",
  summary:"A survival strategy game where the people keeping a settlement running are also its defenders. Players must balance food, construction and rest against the risk of the next zombie attack.",
  work:["Owned the Unity and C# implementation at Redwood Games. I built survivor behavior trees, work assignments, production chains, enemy waves and defenses.","Assembled the UI in Unity from the artist’s designs. I wired each screen to the simulation so changes to workers, buildings and resources appear as they happen."],
  shots:[["video","Development footage · Settlement overview and street-level combat"],["street","In-engine view · The settlement and its management UI"],["thunder","Gameplay · Survivors defending the street"]],
  notes:[["Survivor AI","I connected work, rest and combat decisions so a survivor could leave a job to defend the settlement and return to work after an attack."],["Settlement economy","I built resource production, storage limits and building upgrades. I connected the economy to save data so players could resume a settlement."],["Tools & presentation","I built a behavior tree editor in Unity to inspect and adjust AI decisions. I connected sound playback and mixer controls to the game and wired the UI to simulation events."]] },
{ id:"drakkar",
  title:"Drakkar Crew",
  engine:"Unity",
  type:"Action RPG",
  cover:"https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/76d9d70a4d74d62ac468fda576beebb020fcac69/header_2x.jpg?t=1791788868",
  studio:"SiBear Games",
  url:"https://store.steampowered.com/app/879050/Drakkar_Crew/",
  pitch:"Recruit a Viking crew, sail the North Sea and fight alongside your warriors.",
  summary:"A Viking action RPG from SiBear Games. Recruit a crew, sail between settlements and fight alongside your warriors. Between raids, trade supplies and equip the crew for the next landing.",
  work:["Built a database editor inside Unity so designers could edit linked tables, icons and graphs, import articy:draft content and move data to and from CSV.","Implemented the inventory, shops, game saves and event system in C#. I also animated characters, interactive objects and UI elements."],
  shots:[
    ["video","Official trailer · SiBear Games"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_43ed3f4c339fb53b434b15a2e4d498c5b241ff1c.1920x1080.jpg?t=1791788868","Steam screenshot · Combat on deck"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_b5b3f6cee2fb7a8b62028b5e62a3efe866701b66.1920x1080.jpg?t=1791788868","Steam screenshot · Melee combat in the arena"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_b66b9702a361f70e0b3818a715815763edd372e5.1920x1080.jpg?t=1791788868","Steam screenshot · Battle in the snow"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_3a0ef5005bf22d746a72d0d9e14efcc865f51199.1920x1080.jpg?t=1791788868","Steam screenshot · Recruiting a warrior"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_38e2cd473ba1a7e1651dcc9f8b09f93625ef0b9c.1920x1080.jpg?t=1791788868","Steam screenshot · Dialogue in a settlement"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_7e1dbec4aadc0a84a68a18653e6d37eabbce0584.1920x1080.jpg?t=1791788868","Steam screenshot · Inventory and item details"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_5203c08af3e14c639fc13cf69694b35d71909f6f.1920x1080.jpg?t=1791788868","Steam screenshot · World map"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_ef12ced7defabd0795cee7bad9268cc6b797e4dc.1920x1080.jpg?t=1791788868","Steam screenshot · An ambush in the forest"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_49450a2b2bc03353ddbd16e7f476318b9f6c2023.1920x1080.jpg?t=1791788868","Steam screenshot · A voyage across the North Sea"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_257d248bcf53db78074c21b42d339f98f69c5d57.1920x1080.jpg?t=1791788868","Steam screenshot · Skills and abilities"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_00e97822031d9c70a3486fbbc8d481a710a5b7e5.1920x1080.jpg?t=1791788868","Steam screenshot · Equipping a warrior"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_adea39471c1635c66c3f4962bf6edd2b67999916.1920x1080.jpg?t=1791788868","Steam screenshot · Navigating icy waters"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_a540ac93a664cbeb444324b1641a7f5f6e87ed27.1920x1080.jpg?t=1791788868","Steam screenshot · Managing the crew"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_5b2f53a11735e5fe72bd617c6aae5dacac65b2a4.1920x1080.jpg?t=1791788868","Steam screenshot · Squad selection"],
    ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_f8a64985d392d4d3730afcbe9bff6bcede8bc862.1920x1080.jpg?t=1791788868","Steam screenshot · A sea monster attacks"]
  ],
  time:"1:00",
  poster:"https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_43ed3f4c339fb53b434b15a2e4d498c5b241ff1c.1920x1080.jpg?t=1791788868",
  notes:[["Controller support","I built a radial quick menu, keyboard and gamepad navigation, focus handling and control hints that change with the input device."],["Dialogue & portraits","I built the subtitle system, character previews for NPC dialogue and a tool to capture portraits of the hero and crew."],["Localization tools","I added language switching and navigation history to the editor. I also wrote a utility to find and remove unused localization records."]] },
{ id:"plague",
  title:"Last Asylum: Plague",
  engine:"Roblox",
  studio:"In development" },
];
const byId = id=>document.getElementById(id);
const viewer=byId('viewer'), details=byId('details'),kind=byId('kind'),projects=byId('projects');
const play='<svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 3.3a1.4 1.4 0 0 1 2.15-1.2l11 6.7a1.4 1.4 0 0 1 0 2.4l-11 6.7A1.4 1.4 0 0 1 4 16.7z" fill="currentColor"/></svg>';
const ic=(path,size=17)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${path}</svg>`;
const roblox=ic('<path fill-rule="evenodd" d="M5.2.3 23.7 5.2 18.8 23.7.3 18.8zM10 8.5l5.5 1.5-1.5 5.5L8.5 14z"/>',15);
const unity=ic('<path d="M10.85 9.52 4 5.57l3-1.7 4-2.34v4.1L9.9 6.3l2.07 1.2 2.1-1.2L13 5.63v-4.1l7 4.04-8 4.63zM21.7 7.1V16l-3.5-2.04v-2.61l-3.1 1.79v3.67l2.17-1.3 3.51 2.06L13 22.1V11.97zm-19.4 0L11 12v10.1l-7.78-4.53 3.51-2.06 2.17 1.3v-3.67l-3.1-1.79v2.61L2.3 16z"/>',17);
const album=ic('<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 18 6-6 3 3 4-4 4 4"/><circle cx="8" cy="9" r="1"/></g>');
const zoomSvg=ic('<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',21);
const clock='<svg viewBox="0 0 44 48" width="80" height="80" shape-rendering="crispEdges" fill="#bdff60" aria-hidden="true"><path d="M6 0h32v4H6zM6 44h32v4H6zM9 4h4v12H9zm22 0h4v12h-4zM9 32h4v12H9zm22 0h4v12h-4zM13 16h4v4h-4zm14 0h4v4h-4zM17 20h10v8H17zm-4 8h4v4h-4zm14 0h4v4h-4z" opacity=".8"/><path d="M13 12h18v4H13zm4 4h10v4H17zm3 12h4v4h-4zm-3 8h10v4H17zm-4 4h18v4H13z"/><path d="M0 17h4v4H0zm40 11h4v4h-4z" opacity=".45"/></svg>';
const src=key=>key.startsWith('https:')?key:'media/'+key+'.webp';
const preview=key=>key.startsWith('gallery/')?src(key+'-sm'):src(key).replace('.1920x1080.jpg','.600x338.jpg');
const arrow=dir=>ic('<path d="'+(dir<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>');
const logo=g=>g.engine==='Roblox'?roblox:unity;
const studioTag=g=>g.studio==='In development'?'<span class="tag">In development</span>':'';
const badges=g=>`<span class="engine">${logo(g)}${g.engine}</span>`;
const projID=id=>games.find(g=>g.id===id && g.shots);
projects.innerHTML=games.map(g=>{
 if(!g.shots)return `<article class="tile" data-engine="${g.engine}"><div class="cover clock">${badges(g)}${clock}</div><h3>${g.title}</h3>${studioTag(g)}</article>`;
 return `<a class="tile galleryTile" data-engine="${g.engine}" href="#${g.id}" aria-label="View ${g.title} project">
 <div class="cover"><img src="${src(g.cover)}" loading="lazy" width="640" height="360" alt=""></div><div class="tileMeta">${badges(g)}<span class="watch">${g.time?play+g.time:album+' Gallery'}</span></div>
 <h3>${g.title}</h3>${studioTag(g)}<p>${g.pitch}</p></a>`
}).join('');
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
 const name=btn.dataset.filter;
 document.querySelectorAll('[data-filter]').forEach(f=>f.setAttribute('aria-pressed',String(f===btn)));
 let count=0;
 for(const card of projects.children){card.hidden=name!=='all'&&card.dataset.engine!==name;if(!card.hidden)count++}
 byId('resultCount').textContent=count+' games shown';
}));
const steamVideo = "https://video.akamai.steamstatic.com/store_trailers/879050/718363/10564925169832181d6dda8682a3add70286949a/1751157598/hls_264_master.m3u8?t=1719310421";
let hlsLoader;
function loadHls(){
 if(!hlsLoader)hlsLoader=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='vendor/hls.min.js';
  script.onload=()=>resolve(window.Hls);
  script.onerror=()=>{hlsLoader=null;reject(new Error('Player unavailable'))};
  document.head.append(script)
 });
 return hlsLoader
}
function stopMedia(){
 viewer.querySelectorAll('video').forEach(v=>{
  v.cancelled=true;
  v.pause();
  v.stream?.destroy();
  v.removeAttribute('src');
  v.load()
 })
}
async function steamPlayer(target){
 const v=document.createElement('video');
 v.controls=true;v.playsInline=true;v.preload='metadata';v.poster=projID('drakkar').poster;
 v.setAttribute('aria-label','Drakkar Crew official trailer from SiBear Games');
 target.replaceChildren(v);
 const active=()=>!v.cancelled&&v.parentNode===target;
 function fallback(){
  if(!active())return;
  v.cancelled=true;
  v.stream?.destroy();
  const link=document.createElement('a');
  link.href=steam;link.target='_blank';link.rel='noopener noreferrer';link.className='fallback';
  link.textContent='Watch the official trailer on Steam ↗';
  target.replaceChildren(link)
 }
 const playVideo=()=>{if(active())v.play().catch(()=>{})};
 v.addEventListener('error',fallback,{once:true});
 if(v.canPlayType('application/vnd.apple.mpegurl')){
  v.src=steamVideo;playVideo();return
 }
 try{
  const Hls=await loadHls();
  if(!active())return;
  if(!Hls?.isSupported()){fallback();return}
  const hls=new Hls({capLevelToPlayerSize:true,maxBufferLength:18});
  v.stream=hls;
  hls.on(Hls.Events.ERROR,(_,e)=>{if(e.fatal)fallback()});
  hls.on(Hls.Events.MANIFEST_PARSED,playVideo);
  hls.loadSource(steamVideo);
  hls.attachMedia(v)
 }catch{fallback()}
}

function makePlayer(target,name,poster,alt,auto){
 const v=document.createElement("video");v.controls=true;v.playsInline=true;v.preload="metadata";v.setAttribute("aria-label",alt);v.poster=src(poster);
 const url='media/'+name+'.mp4'+(['ocean','chickens','showreel'].includes(name)?'?v=projects3':'');
 v.src=url;v.addEventListener('error',()=>{if(v.getAttribute('src') && v.parentElement){v.parentElement.innerHTML='<a class="fallback" href="'+url+'">Open video</a>'}});
 target.replaceChildren(v);
 if(auto)v.play().catch(()=>{});
}
function showReel(){
 details.onkeydown=null;
 viewer.className='reel';
 kind.innerHTML='<h2 id="caseTitle">Iuliia Golub · Gameplay showreel</h2>';
 details.innerHTML=`<div class="stage"></div><div class="modalFoot"><p class="reelBio">Roblox &amp; Unity · Gameplay, prototypes and UI tests · No audio</p><a class="still" href="media/showreel.mp4?v=projects3" download="Iuliia_Golub_Showreel.mp4">Download MP4</a></div>`;
 makePlayer(details.querySelector('.stage'),'showreel','reef','33 seconds of gameplay and interface footage from six games',true)
}
function gallery(g){
 viewer.className='';
 kind.innerHTML=`<div class="category">${logo(g)}${g.engine} · ${g.studio}</div>`;
 details.innerHTML=`<article class="case">
 <div class="mediaBox">
 <figure><div class="stage"></div><div class="mediaNav">
 <figcaption aria-live="polite"></figcaption>
 <button type="button" data-move="-1" title="Previous" aria-label="Previous item">${arrow(-1)}</button>
 <output aria-live="off"></output>
 <button type="button" data-move="1" title="Next" aria-label="Next item">${arrow(1)}</button>
 </div></figure>
 <div class="thumbs" role="group" aria-label="Project media">
 ${g.shots.map(([key,caption],i)=>`<button type="button" data-position="${i}" title="${caption}" aria-label="${key==='video'?'Play video: ':''}${caption}"><img loading="lazy" decoding="async" src="${key==='video'?src(g.poster):preview(key)}" alt="">${key==='video'?play:''}</button>`).join('')}
 </div>${g.id==='drakkar'?'<small class="credit">Trailer and screenshots from the <a href="'+steam+'" target="_blank" rel="noopener noreferrer">official Steam store page</a> · SiBear Games</small>':''}</div>
 <div class="caseText"><h2 id="caseTitle">${g.title}</h2><p>${g.summary}</p>
 <h3>What I built</h3><ul>${g.work.map(x=>'<li>'+x+'</li>').join('')}</ul>
 ${g.url?`<a href="${g.url}" class="primary" target="_blank" rel="noopener noreferrer">${g.engine==='Roblox'?roblox+'Play on Roblox':'View on Steam'}</a>`:''}</div>
 <section class="projectNotes" aria-label="Development details">
 ${g.notes.map(([topic,story])=>`<div><h3>${topic}</h3><p>${story}</p></div>`).join('')}
 </section>
 </article>`;
 const stage=details.querySelector('.stage'),buttons=Array.from(details.querySelectorAll('[data-position]'));
 const strip=details.querySelector('.thumbs'),counter=details.querySelector('output');
 let current=0,originTouch=null;
 function formatCounter(){
  const full=viewer.classList.contains('wide');
  counter.textContent=(current+(full?0:1))+' / '+(buttons.length-(full?1:0));
 }
 function reveal(){
  if(viewer.classList.contains('wide'))return;
  const el=buttons[current],a=el.getBoundingClientRect(),box=strip.getBoundingClientRect();
  if(a.left<box.left+4||a.right>box.right-4)strip.scrollLeft+=a.left-box.left-(strip.clientWidth-a.width)/2;
 }
 function move(delta){
  const first=viewer.classList.contains('wide')?1:0,len=buttons.length-first;
  pick(first+(current-first+delta+len)%len)
 }
 details.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>move(Number(b.dataset.move)));
 stage.addEventListener('touchstart',e=>{originTouch=e.touches.length===1&&current>0?e.touches[0]:null},{passive:true});
 stage.addEventListener('touchend',e=>{
  if(!originTouch||!e.changedTouches.length)return;
  const dx=e.changedTouches[0].clientX-originTouch.clientX,dy=e.changedTouches[0].clientY-originTouch.clientY;
  originTouch=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6)move(dx<0?1:-1)
 },{passive:true});
 details.onkeydown=e=>{
  if(!viewer.open||e.target.closest('video,[data-position]')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
 };
 function pick(index){
  current=index;formatCounter();reveal();
  const [key,caption]=g.shots[index];
  stopMedia();buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  details.querySelector('figcaption').textContent=caption;
  if(key==='video' && g.id==='drakkar'){steamPlayer(stage)}
  else if(key==='video'){makePlayer(stage,g.id,g.poster,g.title+' · '+caption, true)}
  else{
   stage.innerHTML=`<img src="${src(key)}" alt="${g.title} — ${caption}"><button class="expand" aria-label="Enlarge image" title="Enlarge image">${zoomSvg}</button>`;
   const expand=stage.querySelector('button');
   function label(){
    expand.title=viewer.classList.contains('wide')?'Restore gallery':'Enlarge image';
    expand.setAttribute('aria-label',expand.title)
   }
   label();
   expand.onclick=function(){
    viewer.classList.toggle('wide');label();formatCounter();reveal();viewer.scrollTop=0
   };
  }
 }
 buttons.forEach((btn,i)=>{btn.onclick=()=>pick(i);btn.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const ni=(buttons.length+i+(e.key==='ArrowRight'?1:-1))%buttons.length;buttons[ni].focus({preventScroll:true});pick(ni)}
 }});
 pick(0);
}
function render(){
 const key=location.hash.slice(1),g=projID(key);
 stopMedia();
 if(!g&&key!=='showreel'){viewer.close();details.replaceChildren();kind.replaceChildren();return}
 if(g)gallery(g);else showReel();
 if(!viewer.open)viewer.showModal();viewer.scrollTop=0;
}
function closeViewer(){
 if(viewer.classList.contains('wide')){viewer.querySelector('.expand').click();return}
 if(history.state?.project)history.back();
 else{history.replaceState(null,'',location.pathname+location.search);render()}
}
viewer.addEventListener('cancel',e=>{e.preventDefault();closeViewer()});
byId('exit').addEventListener('click',closeViewer);
viewer.addEventListener('click',e=>{if(e.target===viewer)closeViewer()});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a || e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
 const k=a.hash.slice(1);if(!projID(k)&&k!=='showreel')return;
 e.preventDefault();history.pushState({project:k},'',a.hash);render();
});
window.addEventListener('hashchange',render);
window.addEventListener('pagehide',()=>viewer.querySelectorAll('video').forEach(v=>v.pause()));
document.addEventListener('error',e=>{
 const im=e.target;
 if(im.tagName==='IMG'&&im.src.startsWith('https://shared.akamai.')){
 im.src='longship.svg';im.alt='Drakkar Crew';
 if(im.closest('.stage'))details.querySelector('figcaption').innerHTML='Screenshots available on <a href="'+steam+'" target="_blank" rel="noopener noreferrer"><u>Steam</u></a>';
 }
},true);
render();
