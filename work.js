const steam="https://store.steampowered.com/app/879050/Drakkar_Crew/";
const shot=key=>"https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/879050/ss_"+key+".1920x1080.jpg?t=1791788868";
const viking=[shot("43ed3f4c339fb53b434b15a2e4d498c5b241ff1c"),shot("a540ac93a664cbeb444324b1641a7f5f6e87ed27"),shot("cd9632e611aedf67dc90dc04cd552d0c44fc083a"),shot("7e1dbec4aadc0a84a68a18653e6d37eabbce0584")];
const games=[
{ id:"spear",title:"Spear It!",engine:"Roblox",type:"Multiplayer spearfishing",cover:"spear",time:"0:15",poster:"aim",studio:"Independent",url:"https://www.roblox.com/games/79237637310955/Spear-It",
 pitch:"Track a fish, line up the harpoon and time the shot to land a new catch.",
 summary:"Dive below the reef to hunt moving fish. The harpoon has a timing window, so even a good aim can turn into a missed catch. Each species fills a slot in your collection.",
 work:["Built a server simulation for 1,900 fish. The server sends nearby positions eight times a second, and the client smooths movement between updates.","Implemented aiming, catch validation, the collection UI and the first-dive tutorial."],
 shots:[["video","Gameplay test · Aiming, timing and landing a catch"],["caught","Gameplay · A newly caught species"],["aim","Gameplay · Tracking a target near the seabed"],["spear","Key art · Spearfishing"],["voyage","Key art · A hammerhead encounter"]]},
{ id:"chickens",title:"Chickens vs Anime!",engine:"Roblox",type:"Squad battler",cover:"chickens",time:"0:21",poster:"duel",studio:"Independent",url:"https://www.roblox.com/games/71132936492608/Chickens-vs-Anime",
 pitch:"Hatch chickens, train a squad and take on bosses or other players in the arena.",
 summary:"Every chick you hatch can join your fighting squad. Pick a lineup, upgrade the team and fight through eight worlds, or test your build in a duel.",
 work:["Built the hatchery, squad AI, boss encounters, PvP combat and upgrade UI.","Wrote Python simulations to check fight length and win rates across 120 stages. Modeled chicken variants and made combat effects."],
 shots:[["video","Trailer with sound · Boss battle and hatching a new squad"],["boss","Gameplay · A chicken attacking a boss"],["hen","Gameplay · Returning to the coop"],["flock","3D development · Chicken designs"],["chickens","Key art · The squad faces a challenger"]]},
{ id:"kick",title:"Kick and Steal an Egg!",engine:"Roblox",type:"Multiplayer action",cover:"kick",time:"0:12",poster:"mantle",studio:"Independent",url:"https://www.roblox.com/games/71042987886872/Kick-and-Steal-an-Egg",
 pitch:"Kick a guardian aside and race home with its egg before another player steals it.",
 summary:"A stolen egg is only yours once you get it home. Rival players can knock it loose on the way. Hatch pets, fuse them and invest their earnings in speed and stronger kicks.",
 work:["Wrote server checks for kicks, ragdoll knockback and egg transfers between players.","Built hatching, fusion and offline earnings. Created wing models, movement effects and a Blender workflow for inventory icons."],
 shots:[["video","Development tests · Wings at rest and in motion, then the egg-opening UI"],["eggs","UI preview · Opening three eggs"],["wings","3D development · Wing designs"],["arena","Promotional art · Kick distance"],["kick","Promotional art · A guardian encounter"]]},
{ id:"ocean",title:"Explore and Grow an Ocean",engine:"Roblox",type:"Idle ecosystem",cover:"ocean",time:"0:28",poster:"shark",studio:"Independent",
 pitch:"Grow an underwater ecosystem where each new species helps unlock the next.",
 summary:"Start with a small population and reinvest its production in new species. Dive through the habitats you grow and unlock 19 branches of the ecosystem.",
 work:["Designed the progression tree for 154 species and calculated production by species so growing populations stayed manageable.","Built discovery, upgrades, the player interface and underwater environments. The art carried over to Spear It!, which has a separate fishing loop."],
 shots:[["video","Trailer with sound · From the reef to the deep ocean"],["fish","Gameplay · Reef exploration"],["shark","Gameplay · A school of sharks"],["islands","Environment art · Island hub"],["reef","Key art · Manta ray and diver"]]},
{ id:"camp",title:"Run a Camp",engine:"Roblox",type:"First-person management",cover:"camp",time:"0:22",poster:"camp",studio:"In development",
 pitch:"Prepare a campsite by hand, welcome guests and get each pitch ready for the next booking.",
 summary:"Run a campground in first person. Pitch a tent, cut firewood, mow the grass and clean up after visitors. As bookings overlap, hire help to keep the next family from waiting.",
 work:["Implemented tool handling, tree cutting, mowing, tent assembly and washing.","Built the booking and turnover systems for multiple campsites, including staff tasks. Created the terrain, foliage and campsite props."],
 shots:[["video","Gameplay tests · Tent assembly, forestry, mowing and cleaning"],["camp","In-engine view · A pitch by the water"],["forest","In-engine view · Woodland paths and the lodge"],["lumber","3D development · Firewood rack and axe"],["axe","Gameplay · Chopping a birch tree"]]},
{ id:"thunder",title:"Thunder",engine:"Unity",type:"Survival strategy",cover:"street",time:"0:15",poster:"thunder",studio:"Redwood Games",
 pitch:"Keep a settlement running while waves of zombies close in on its defenses.",
 summary:"Survivors have to build, produce supplies and rest between attacks. When another wave hits, the workers maintaining the settlement also have to defend it.",
 work:["Owned the C# implementation, from survivor behavior trees to enemy waves, defenses, resource production and saves.","Assembled every UI screen in Unity from the artist’s designs and connected it to the simulation."],
 shots:[["video","Development footage · Settlement overview and street-level combat"],["street","In-engine view · The settlement and its management UI"],["thunder","Gameplay · Survivors defending the street"]]},
{ id:"pmc",title:"Private Military Company",engine:"Unity",type:"Strategy simulation",cover:"pmc",time:"0:20",poster:"team",studio:"Redwood Games",
 pitch:"Recruit specialists, plan routes and decide which squad to send on a contract.",
 summary:"Run a private military company on a world map. Pick a contract, assemble a team and choose how to get them to the mission by land, sea or air.",
 work:["Implemented recruitment, contracts, combat and mission resolution in C# using Entitas ECS.","Built multimodal pathfinding with Dijkstra’s algorithm and wired the map, squad and contract screens to the simulation using the artist’s UI designs."],
 shots:[["video","Early prototype · Choosing a contract and managing personnel"],["pmc","Early prototype · World map and contract list"],["team","Early prototype · Team management interface"]]},
{ id:"drakkar",title:"Drakkar Crew",engine:"Unity",type:"Action RPG",cover:viking[0],studio:"SiBear Games",url:steam,
 pitch:"Recruit a Viking crew, sail the North Sea and fight alongside your warriors.",
 summary:"Choose a captain, hire warriors and explore settlements around the North Sea. Manage equipment and trade between side-scrolling battles.",
 work:["Developed a Unity database editor that imported CSV files and articy:draft content for the design team.","Implemented inventory, shops, saves, localization and gamepad navigation."],
 shots:viking.map((x,i)=>[x,"Official Steam screenshot · Drakkar Crew"])},
{ id:"plague",title:"Last Asylum: Plague",engine:"Roblox",studio:"In development"}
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
const logo=g=>g.engine==='Roblox'?roblox:unity;
const studioTag=g=>g.studio==='In development'?'<span class="tag">In development</span>':'';
const badges=g=>`<span class="engine">${logo(g)}${g.engine}</span>`;
const projID=id=>games.find(g=>g.id===id && g.shots);
projects.innerHTML=games.map(g=>{
 if(!g.shots)return `<article class="tile" data-engine="${g.engine}"><div class="cover clock">${badges(g)}${clock}</div><h3>${g.title}</h3>${studioTag(g)}</article>`;
 return `<a class="tile" data-engine="${g.engine}" href="#${g.id}" aria-label="View ${g.title} project">
 <div class="cover"><img src="${src(g.cover)}" loading="lazy" width="640" height="360" alt="">${badges(g)}<span class="watch">${g.time?play+g.time:album+' Gallery'}</span></div>
 <h3>${g.title}</h3>${studioTag(g)}<p>${g.pitch}</p></a>`
}).join('');
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
 const name=btn.dataset.filter;
 document.querySelectorAll('[data-filter]').forEach(f=>f.setAttribute('aria-pressed',String(f===btn)));
 let count=0;
 for(const card of projects.children){card.hidden=name!=='all'&&card.dataset.engine!==name;if(!card.hidden)count++}
 byId('resultCount').textContent=count+' games shown';
}));
function stopMedia(){viewer.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load()})}
function makePlayer(target,name,poster,alt,auto){
 const v=document.createElement("video");v.controls=true;v.playsInline=true;v.preload="metadata";v.setAttribute("aria-label",alt);v.poster=src(poster);
 const url='media/'+name+'.mp4'+(['ocean','chickens'].includes(name)?'?v=trailer2':'');
 v.src=url;v.addEventListener('error',()=>{if(v.getAttribute('src') && v.parentElement){v.parentElement.innerHTML='<a class="fallback" href="'+url+'">Open video</a>'}});
 target.replaceChildren(v);
 if(auto)v.play().catch(()=>{});
}
function showReel(){
 viewer.className='reel';
 kind.innerHTML='<h2 id="caseTitle">Iuliia Golub · Gameplay showreel</h2>';
 details.innerHTML=`<div class="stage"></div><div class="modalFoot"><p class="reelBio">Roblox &amp; Unity · Gameplay, prototypes and UI tests · No audio</p><a class="still" href="media/showreel.mp4" download="Iuliia_Golub_Showreel.mp4">Download MP4</a></div>`;
 makePlayer(details.querySelector('.stage'),'showreel','reef','36 seconds of gameplay and interface footage from seven games',true)
}
function gallery(g){
 viewer.className='';
 kind.innerHTML=`<div class="category">${logo(g)}${g.engine} · ${g.studio}</div>`;
 details.innerHTML=`<article class="case">
 <div class="mediaBox">
 <figure><div class="stage"></div><figcaption aria-live="polite"></figcaption></figure>
 <div class="thumbs" role="group" aria-label="Project media">
 ${g.shots.map(([key,caption],i)=>`<button type="button" data-position="${i}" title="${caption}" aria-label="${key==='video'?'Play video: ':''}${caption}"><img src="${src(key==='video'?g.poster:key)}" alt="">${key==='video'?play:''}</button>`).join('')}
 </div>${g.id==='drakkar'?'<small class="credit">Images from the <a href="'+steam+'" target="_blank" rel="noopener noreferrer">official Steam store page</a> · SiBear Games</small>':''}</div>
 <div class="caseText"><h2 id="caseTitle">${g.title}</h2><p>${g.summary}</p>
 <h3>What I built</h3><ul>${g.work.map(x=>'<li>'+x+'</li>').join('')}</ul>
 ${g.url?`<a href="${g.url}" class="primary" target="_blank" rel="noopener noreferrer">${g.engine==='Roblox'?roblox+'Play on Roblox':'View on Steam'}</a>`:''}</div>
 </article>`;
 const stage=details.querySelector('.stage'),buttons=Array.from(details.querySelectorAll('[data-position]'));
 function pick(index){
  const [key,caption]=g.shots[index];
  stopMedia();buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  details.querySelector('figcaption').textContent=caption;
  if(key==='video'){makePlayer(stage,g.id,g.poster,g.title+' · '+caption, true)}
  else{
   stage.innerHTML=`<img src="${src(key)}" alt="${g.title} — ${caption}"><button class="expand" aria-label="Enlarge image" title="Enlarge image">${zoomSvg}</button>`;
   stage.querySelector('button').onclick=function(){
    const big=viewer.classList.toggle('wide');
    this.title=big?'Restore gallery':'Enlarge image';this.setAttribute('aria-label',this.title);viewer.scrollTop=0
   };
  }
 }
 buttons.forEach((btn,i)=>{btn.onclick=()=>pick(i);btn.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const ni=(buttons.length+i+(e.key==='ArrowRight'?1:-1))%buttons.length;buttons[ni].focus();pick(ni)}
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
