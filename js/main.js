var home=document.getElementById('top'),gview=document.getElementById('gaming-view'),pview=document.getElementById('players-view');
var GAMES={'minecraft':{name:'Minecraft',mark:'MC',color:'#d9dce4',icon:'assets/images/image-020.png'},'cs2':{name:'Counter-Strike 2',mark:'CS2',icon:'assets/images/image-021.png',color:'#d9dce4'},'monster-hunter-wilds':{name:'Monster Hunter Wilds',mark:'MHW',icon:'assets/images/image-022.webp',color:'#d9dce4'},'slay-the-spire-2':{name:'Slay the Spire II',mark:'StS',icon:'assets/images/image-023.webp',color:'#d9dce4'},'final-fantasy-xiv':{name:'Final Fantasy XIV',mark:'FFXIV',icon:'assets/images/image-024.webp',color:'#d9dce4'}};
/* Fill rosters here: ROSTERS['minecraft']=[{nick:'',name:'',role:'',age:'',from:'',photo:'data:image/...',links:[{type:'twitch',url:'https://...'}]}] */
var ROSTERS={"minecraft": [{"nick": "I00prcntME", "name": "Afriza", "role": "Builder / Support", "photo": "assets/images/image-025.webp"}, {"nick": "Montero4240", "name": "Reyes", "role": "Explorer / Warrior", "photo": "assets/images/image-026.webp"}, {"nick": "SaaVRFX", "name": "Savero", "role": "Builder / Support", "photo": "assets/images/image-027.webp"}, {"nick": "Ranggaoke40", "name": "Rangga", "role": "Explorer / Warrior", "photo": "assets/images/image-028.webp"}, {"nick": "Mekumo4k", "name": "Davin", "role": "Explorer / Warrior", "photo": "assets/images/image-029.webp"}, {"nick": "aimac8690", "name": "Made", "role": "Technical", "photo": "assets/images/image-030.webp"}, {"nick": "kayetsuko", "name": "Abiyyu", "role": "Support", "photo": "assets/images/image-031.webp"}, {"nick": "Deorafka25", "name": "Deorafka", "role": "Explorer / Support", "photo": "assets/images/image-032.webp"}, {"nick": "SpizzyLemon", "name": "Farrel", "role": "Support / Miner", "photo": "assets/images/image-033.webp"}, {"nick": "ASGARD7777", "name": "Haryanto", "role": "Explorer / Support", "photo": "assets/images/image-034.webp"}, {"nick": "KecolokAngin", "name": "Wanin", "role": "Explorer / Support", "photo": "assets/images/image-035.webp"}, {"nick": "AbangGibran03", "name": "Abang Gibran", "role": "Explorer", "photo": "assets/images/image-036.webp"}, {"nick": "IamGouro", "name": "Gilang", "role": "Builder / Support", "photo": "assets/images/image-037.webp"}, {"nick": "Electronable395", "name": "Oji", "role": "Support", "photo": "assets/images/image-038.webp"}, {"nick": "Sheiiko0", "name": "Asep", "role": "Builder / Support", "photo": "assets/images/image-039.webp"}, {"nick": "MorizuEvox", "name": "Fajri", "role": "Builder / Support", "photo": "assets/images/image-040.webp"}, {"nick": "Itzme Aro", "name": "Arizuka", "role": "Support", "photo": "assets/images/image-041.webp"}, {"nick": "MayoCam30", "name": "Eka", "role": "Support", "photo": "assets/images/image-042.webp"}, {"nick": "GoldRukito", "name": "Davin", "role": "Support", "photo": "assets/images/image-043.webp"}, {"nick": "Joava7800", "name": "Jonathan", "role": "Support", "photo": "assets/images/image-044.webp"}, {"nick": "SeDretix", "name": "Bambang", "role": "Technical / Explorer", "photo": "assets/images/image-045.webp"}, {"nick": "Dirtymoney", "name": "Bobby", "role": "Explorer / Support", "photo": "assets/images/image-046.webp"}, {"nick": "ZidanGameTV", "name": "Zidan", "role": "Explorer / Support", "photo": "assets/images/image-047.webp"}, {"nick": "shnsmk", "name": "Maika", "role": "Support", "photo": "assets/images/image-048.webp"}, {"nick": "dayqiaseli", "name": "Dayqi", "role": "Support", "photo": "assets/images/image-049.webp"}, {"nick": "Reyzero", "name": "Mergi", "role": "Technical / Support", "photo": "assets/images/image-050.webp"}, {"nick": "Grepidz", "name": "Kumara", "role": "Explorer / Warrior", "photo": "assets/images/image-051.webp"}, {"nick": "Aixxniv", "name": "Fryand", "role": "Explorer / Warrior", "photo": "assets/images/image-052.webp"}, {"nick": "Zalvyz", "name": "Zalvy", "role": "Explorer / Support", "photo": "assets/images/image-053.webp"}, {"nick": "TheRealAZ9896", "name": "Arjuna", "role": "Speedrunner / Warrior", "photo": "assets/images/image-054.webp"}, {"nick": "Gabe", "name": "Gibran", "role": "Explorer / Warrior", "photo": "assets/images/image-055.webp"}], "cs2": [{"nick": "sulinggibson", "name": "Farrel", "role": "Coach", "photo": "assets/images/image-056.webp"}, {"nick": "SkylakeZ", "name": "Abiyyu", "role": "AWPer / Rifler", "photo": "assets/images/image-057.webp"}, {"nick": "J0ava", "name": "Jonathan", "role": "IGL / Rifler", "photo": "assets/images/image-058.webp"}, {"nick": "fle1n", "name": "Afriza", "role": "Anchor", "photo": "assets/images/image-059.webp"}, {"nick": "ranggaoke402", "name": "Rangga", "role": "Anchor", "photo": "assets/images/image-060.webp"}, {"nick": "su1sera", "name": "Savero", "role": "Anchor / Entry Fragger", "photo": "assets/images/image-061.webp"}, {"nick": "PERFECT_KO", "name": "Haryanto", "role": "Lurker / Entry Fragger", "photo": "assets/images/image-062.webp"}, {"nick": "ruk1to", "name": "Davin", "role": "Support / Anchor", "photo": "assets/images/image-063.webp"}, {"nick": "Liv", "name": "LiuVerdea", "role": "Rifler / Entry Fragger", "status": "inactive", "photo": "assets/images/image-064.webp"}, {"nick": "Wiwit", "name": "Gilang", "role": "Rifler / Anchor", "status": "inactive", "photo": "assets/images/image-065.webp"}, {"nick": "Shinigami", "name": "Reza", "role": "Anchor", "photo": "assets/images/image-066.webp", "status": "inactive"}, {"nick": "Judas", "name": "Abang Gibran", "role": "Lurker / Anchor", "photo": "assets/images/image-067.webp", "status": "inactive"}, {"nick": "Mekumo4k", "name": "Davin", "role": "Rifler / Anchor", "photo": "assets/images/image-068.webp", "status": "inactive"}, {"nick": "Dayqi", "name": "Dayqi", "role": "Support / Entry Fragger", "photo": "assets/images/image-069.webp"}, {"nick": "Aimloss", "name": "Made", "role": "Lurker / Anchor", "photo": "assets/images/image-070.webp"}, {"nick": "Monja", "name": "Sultan", "role": "IGL / Rifler", "photo": "assets/images/image-071.webp", "status": "inactive"}, {"nick": "Gilsman", "name": "Agil", "role": "Lurker / Entry Fragger", "photo": "assets/images/image-072.webp", "status": "transfer"}, {"nick": "Woundt", "name": "Luka", "role": "IGL / Rifler", "photo": "assets/images/image-073.webp", "status": "transfer"}], "slay-the-spire-2": [{"nick": "ranggaoke402", "buddy": "assets/images/image-074.webp", "buddyName": "Ironclad", "name": "Rangga", "role": "The Ironclad", "photo": "assets/images/image-060.webp"}, {"nick": "J0ava", "buddy": "assets/images/image-075.webp", "buddyName": "Silent", "name": "Jonathan", "role": "The Silent", "photo": "assets/images/image-058.webp"}, {"nick": "Aimlo5s", "name": "Made", "role": "The Defect", "photo": "assets/images/image-070.webp", "buddy": "assets/images/image-076.webp", "buddyName": "Defect"}, {"nick": "su1sera", "buddy": "assets/images/image-076.webp", "buddyName": "Defect", "name": "Savero", "role": "The Defect", "photo": "assets/images/image-061.webp", "status": "inactive"}, {"nick": "Tinybingles", "buddy": "assets/images/image-074.webp", "buddyName": "Ironclad", "name": "Bobby", "role": "The Ironclad", "photo": "assets/images/image-077.webp", "status": "inactive"}], "monster-hunter-wilds": [{"nick": "Suis", "name": "Savero", "role": "Hunter", "photo": "assets/images/image-061.webp", "weapons": ["ls", "hh"]}, {"nick": "Minerva", "name": "Acheron", "role": "Hunter", "weapons": ["db", "bow"], "photo": "assets/images/image-078.webp"}, {"nick": "Wattzitomoya", "name": "Dayqi", "role": "Hunter", "photo": "assets/images/image-069.webp", "weapons": ["ig", "ig"]}, {"nick": "aimac", "name": "Made", "role": "Hunter", "photo": "assets/images/image-070.webp", "weapons": ["hbg", "hbg"]}, {"nick": "Judas", "name": "Abang Gibran", "role": "Hunter", "photo": "assets/images/image-067.webp", "weapons": ["gs", "gs"]}, {"nick": "Razhe", "name": "Rangga", "role": "Hunter", "photo": "assets/images/image-060.webp", "status": "inactive", "weapons": ["lance", "sns"]}, {"nick": "Mekumo", "name": "Davin", "role": "Hunter", "photo": "assets/images/image-068.webp", "status": "inactive", "weapons": ["ls", "ls"]}, {"nick": "Joava", "name": "Joava", "role": "Hunter", "photo": "assets/images/image-058.webp", "status": "inactive", "weapons": ["sns", "sns"]}]};
var WEAPONS={"sns": {"n": "Sword and Shield", "i": "assets/images/image-079.webp"}, "lance": {"n": "Lance", "i": "assets/images/image-080.webp"}, "gs": {"n": "Great Sword", "i": "assets/images/image-081.webp"}, "ig": {"n": "Insect Glaive", "i": "assets/images/image-082.webp"}, "ls": {"n": "Long Sword", "i": "assets/images/image-083.webp"}, "hbg": {"n": "Heavy Bowgun", "i": "assets/images/image-084.webp"}, "hh": {"n": "Hunting Horn", "i": "assets/images/image-085.webp"}, "db": {"n": "Dual Blades", "i": "assets/images/image-086.webp"}, "bow": {"n": "Bow", "i": "assets/images/image-087.webp"}};
var PLACEHOLDERS=[1,2,3,4,5,6].map(function(){return{nick:'Nickname',name:'Player name',role:'Role',age:'00',from:'Country'}});
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function renderPlayers(slug){var G=GAMES[slug],pg=document.getElementById('pgame');pg.style.setProperty('--gc',G.color);
var gm=document.getElementById('gmark');gm.textContent='';gm.classList.toggle('has-img',!!G.icon);if(G.icon){var ig=new Image();ig.src=G.icon;ig.alt='';gm.appendChild(ig)}else{gm.textContent=G.mark}document.getElementById('rtitle').textContent=slug==='minecraft'?'Player':'Rosters';document.getElementById('hbtn').hidden=(slug!=='cs2');document.getElementById('gname').textContent=G.name;document.getElementById('gname2').textContent=G.name;
document.getElementById('gdesc').textContent='The LIGHTHOUSE roster for '+G.name+'.';
var list=(ROSTERS[slug]&&ROSTERS[slug].length)?ROSTERS[slug]:PLACEHOLDERS,box=document.getElementById('roster');box.textContent='';list=list.map(function(x,i){return{x:x,i:i}}).sort(function(a,b){function k(p){return p.status==='inactive'?3:p.status==='transfer'?2:/coach/i.test(p.role||'')?0:1}return k(a.x)-k(b.x)||a.i-b.i}).map(function(o){return o.x});
list.forEach(function(p){var c=el('article','pc'),shot=el('div','shot'),ph=el('span','ph');c.tabIndex=0;if(p.status==='inactive'){c.classList.add('inactive')}
if(p.photo){ph.style.backgroundImage='url('+p.photo+')'}else{ph.className='ph empty'}
shot.appendChild(ph);
if(p.status){c.classList.add('off');shot.appendChild(el('span','badge',p.status))}
if(p.photo2){c.classList.add('hasp2');var ph2=el('span','ph2');ph2.style.backgroundImage='url('+p.photo2+')';shot.appendChild(ph2)}
if(p.buddy){var bd=new Image();bd.src=p.buddy;bd.alt='The '+p.buddyName;bd.className='buddy';shot.appendChild(bd)}
if(p.weapons){var wp=el('div','weps');p.weapons.forEach(function(k){var wi=new Image();wi.src=WEAPONS[k].i;wi.alt=wi.title=WEAPONS[k].n;wp.appendChild(wi)});shot.appendChild(wp)}
var cap=el('div','cap'),l1=el('div','l1'),nm=el('div','nm');nm.appendChild(el('span','nk',p.nick));nm.appendChild(el('span','rn',p.name));l1.appendChild(nm);
if(p.from)l1.appendChild(el('span','from',p.from));
cap.appendChild(l1);cap.appendChild(el('div','role',p.role));
if(p.links&&p.links.length){var sc=el('div','soc');p.links.forEach(function(l){var a=el('a',null,(l.label||l.type.slice(0,2)).toUpperCase());a.href=l.url;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',l.type);sc.appendChild(a)});cap.appendChild(sc)}
c.appendChild(shot);c.appendChild(cap);c.addEventListener('click',function(){c.classList.toggle('on')});box.appendChild(c)})}
var hview=document.getElementById('hltv-view');
var NOPHOTO='assets/images/image-088.webp';
var HLTV=[['mars',1.31],['Joava',1.3,'J0ava'],['Luzi',1.26],['su1sera',1.23],['LIV',1.19],['Wohn Jick',1.13],['Wiwit',1.13],['SkylakeZ',1.12],['Evalynnn',1.12],['Shinn Kamiya',1.11],['Mekumo4k',1.11],['Woundt',1.1],['Judas',1.05],['Monja',1.02],['Ambarita',1.02],['PERFECT_KO',1.01],['Aimloss',0.99],['bjdabz',0.94],['Dayqi',0.94],['Ezteh',0.89],['Xnaizer',0.88],['FLOYDZZ',0.82],['Long Banana',0.78],['ranggaoke40',0.74,'ranggaoke402'],['Flein',0.72,'fle1n'],['Gilsman',0.69],['Shinigami',0.66],['ruk1to',0.63],['Zerotwo5670',0.56],['L1HN',0.44]];
function findPhoto(n){n=n.toLowerCase();var ks=Object.keys(ROSTERS).sort(function(a){return a==='cs2'?-1:1});for(var i=0;i<ks.length;i++){var L=ROSTERS[ks[i]];for(var j=0;j<L.length;j++){if(L[j].nick.toLowerCase()===n&&L[j].photo)return L[j].photo}}return NOPHOTO}
function renderHltv(){var ol=document.getElementById('lb');ol.textContent='';var max=HLTV[0][1];
HLTV.forEach(function(r,i){var li=el('li',i<3?'top':null),bar=el('span','bar'),av=el('span','av'),rt=el('span','rt',r[1].toFixed(2));
bar.style.setProperty('--w',(r[1]/max*100).toFixed(1)+'%');av.style.backgroundImage='url('+findPhoto(r[2]||r[0])+')';
rt.className='rt '+(r[1]>=1.1?'hi':r[1]>=1?'mid':'lo');
li.appendChild(bar);li.appendChild(el('span','rk',String(i+1)));li.appendChild(av);li.appendChild(el('span','nm',r[0]));li.appendChild(rt);ol.appendChild(li)})}
function route(){var h=location.hash.slice(1),g=h==='gaming',p=!!GAMES[h],l=h==='cs2-hltv';home.hidden=g||p||l;gview.hidden=!g;pview.hidden=!p;hview.hidden=!l;if(p){renderPlayers(h);window.scrollTo(0,0)}else if(l){renderHltv();window.scrollTo(0,0)}else if(g){window.scrollTo(0,0)}else{var el2=h&&document.getElementById(h);if(el2)el2.scrollIntoView()}}
window.addEventListener('hashchange',route);route();
document.querySelectorAll('.slant').forEach(function(c){function go(){location.hash=c.dataset.game}c.addEventListener('click',go);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
document.querySelectorAll('.div').forEach(function(c){function go(){if(c.dataset.href){location.hash=c.dataset.href;return}var was=c.classList.contains('on');document.querySelectorAll('.div.on').forEach(function(x){x.classList.remove('on')});if(!was)c.classList.add('on')}c.addEventListener('click',go);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});

/* Division pages polish */
document.querySelectorAll('.slant').forEach(function(c){var k=c.dataset.game,G=GAMES[k],n=(ROSTERS[k]||[]).filter(function(p){return !p.status&&!/coach/i.test(p.role)}).length;
var logo=el('span','logo');if(G.icon){var i=new Image();i.src=G.icon;i.alt='';logo.appendChild(i)}else{logo.textContent=G.mark}
c.insertBefore(logo,c.querySelector('.name'));c.appendChild(el('span','count',n?n+' active players':'Roster coming soon'))});
var tabs=el('nav','gtabs');tabs.setAttribute('aria-label','Games');Object.keys(GAMES).forEach(function(k){var a=el('a',null,GAMES[k].name);a.href='#'+k;tabs.appendChild(a)});document.querySelector('.phead').appendChild(tabs);
var baseRender=renderPlayers;renderPlayers=function(slug){baseRender(slug);
tabs.querySelectorAll('a').forEach(function(a){if(a.hash==='#'+slug){a.setAttribute('aria-current','page')}else{a.removeAttribute('aria-current')}});
if(!(ROSTERS[slug]&&ROSTERS[slug].length)){var box=document.getElementById('roster'),d=el('div','soon');d.appendChild(el('b',null,'Roster coming soon'));d.appendChild(el('span',null,'The '+GAMES[slug].name+' squad has not been announced yet.'));box.textContent='';box.appendChild(d)}};
if(GAMES[location.hash.slice(1)])route();

/* HLTV tap to enlarge */
var baseHltv=renderHltv;renderHltv=function(){baseHltv();document.querySelectorAll('#lb li').forEach(function(li){li.tabIndex=0;
function go(){var was=li.classList.contains('on');document.querySelectorAll('#lb li.on').forEach(function(x){x.classList.remove('on')});if(!was){li.classList.add('on')}else{li.blur()}}
li.addEventListener('click',go);li.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})})};
if(location.hash==='#cs2-hltv')route();

/* Menu Music / Movies opens its card */
function openCard(){var h=location.hash.slice(1),c=(h==='music'||h==='movies')&&document.getElementById(h);document.querySelectorAll('.div.on').forEach(function(x){x.classList.remove('on')});if(c){c.classList.add('on');c.scrollIntoView({block:'center'})}}
window.addEventListener('hashchange',openCard);openCard();

/* Match page */
var mview=document.getElementById('match-view');
function matchRoute(){var on=location.hash==='#cs2-matches';mview.hidden=!on;document.getElementById('mbtn').hidden=location.hash!=='#cs2';if(on){home.hidden=true;window.scrollTo(0,0)}}
window.addEventListener('hashchange',matchRoute);matchRoute();

/* Smooth open and close for match cards */
document.querySelectorAll('.match').forEach(function(d){var sum=d.querySelector('summary'),anim,open=d.open;
sum.addEventListener('click',function(e){if(matchMedia('(prefers-reduced-motion: reduce)').matches||!d.animate){open=!d.open;return}
e.preventDefault();var from=d.offsetHeight;if(anim)anim.cancel();open=!open;d.style.overflow='hidden';
d.open=true;var full=d.offsetHeight,closed=sum.offsetHeight+2,to=open?full:closed;d.classList.toggle('closing',!open);
anim=d.animate({height:[from+'px',to+'px']},{duration:450,easing:'cubic-bezier(.22,.8,.24,1)'});
anim.onfinish=function(){d.open=open;d.style.overflow='';d.classList.remove('closing');anim=null}})});


/* Minecraft realm history */
function realmRoute(){var on=location.hash==='#mc-realm';document.getElementById('realm-view').hidden=!on;document.getElementById('rbtn').hidden=location.hash!=='#minecraft';if(on){home.hidden=true;window.scrollTo(0,0)}}
window.addEventListener('hashchange',realmRoute);realmRoute();

/* Realm list. Add photos here, keyed by season, e.g. 'Season 1':'data:image/...' */
var REALM_PHOTOS={};
(function(){var img=document.getElementById('rv-img'),home0=document.querySelector('.brand img').src,t;img.src=home0;
document.querySelectorAll('.rv-item').forEach(function(a){var b=a.querySelector('button');var lg=new Image();lg.src=a.dataset.logo;lg.alt='';lg.className='rv-logo';var tx=document.createElement('span');tx.className='rv-txt';while(b.firstChild)tx.appendChild(b.firstChild);b.appendChild(lg);b.appendChild(tx);b.addEventListener('click',function(){
var open=!a.classList.contains('on');document.querySelectorAll('.rv-item.on').forEach(function(x){x.classList.remove('on');x.querySelector('button').setAttribute('aria-expanded','false')});
a.classList.toggle('on',open);b.setAttribute('aria-expanded',open);
var photo=open&&REALM_PHOTOS[a.querySelector('.rv-big').textContent];img.classList.add('fade');clearTimeout(t);
t=setTimeout(function(){img.src=photo||(open?a.dataset.logo:home0);img.classList.toggle('photo',!!photo);img.classList.remove('fade')},250);
if(open)setTimeout(function(){a.scrollIntoView({block:'start'})},470)})})})();

/* Game page intro: name, slanted lines, then panels reveal one by one */
var introRuns=[],introBox=null;
function endIntro(){introRuns.forEach(function(a){a.cancel()});introRuns=[];if(introBox){introBox.remove();introBox=null}}
function gameIntro(){endIntro();var v=gview.querySelector('.gview');if(location.hash!=='#gaming'||!v.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var panels=v.querySelectorAll('.slant'),wide=innerWidth>760,NS='http://www.w3.org/2000/svg';
function run(el,frames,delay,dur){var a=el.animate(frames,{duration:dur,delay:delay,fill:'both',easing:'cubic-bezier(.6,0,.2,1)'});introRuns.push(a);return a}
introBox=document.createElement('div');introBox.className='gintro';var svg=document.createElementNS(NS,'svg');introBox.appendChild(svg);
var name=document.createElement('b');name.textContent='LIGHTHOUSE';introBox.appendChild(name);v.appendChild(introBox);
if(wide){var box=v.getBoundingClientRect(),skew=innerHeight*.19;[1,2,3,4].forEach(function(i){var x=panels[i].getBoundingClientRect().left-box.left,l=document.createElementNS(NS,'line');
l.setAttribute('x1',x+skew);l.setAttribute('y1',0);l.setAttribute('x2',x);l.setAttribute('y2',box.height);l.setAttribute('pathLength',1);svg.appendChild(l);
run(l,[{strokeDashoffset:1,opacity:1},{strokeDashoffset:0,opacity:1,offset:.45},{strokeDashoffset:0,opacity:1,offset:.8},{strokeDashoffset:0,opacity:0}],700+i*90,1900)})}
run(name,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none',offset:.3},{opacity:1,offset:.75},{opacity:0}],150,1900);
[1,0,2,3,4].forEach(function(n,k){panels[n].querySelectorAll(':scope>*').forEach(function(el){run(el,[{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'}],1400+k*220,800)})});
run(panels[1].querySelector('.over'),[{opacity:1},{opacity:1,offset:.8},{opacity:0}],1400,1900).onfinish=function(){this.cancel()};
var last=run(v.querySelector('.gfoot'),[{opacity:0},{opacity:1}],2500,500);run(document.querySelector('header'),[{opacity:0},{opacity:1}],2500,500);
last.onfinish=endIntro}
gview.addEventListener('click',endIntro,true);
window.addEventListener('hashchange',gameIntro);gameIntro();

/* Clicking a game panel: it grows to fill the screen, then fades into the game page */
var gxBusy=false;
function expandGame(e){if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;var c=e.target.closest('.slant');
if(!c||!c.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;e.preventDefault();e.stopPropagation();if(gxBusy)return;gxBusy=true;endIntro();
var r=c.getBoundingClientRect(),k=innerWidth>760?parseFloat(getComputedStyle(c.parentNode.children[1]).marginLeft)*-1:0,W=innerWidth,H=innerHeight;
function poly(a){return 'polygon('+a.map(function(q){return q[0]+'px '+q[1]+'px'}).join(',')+')'}
var o=document.createElement('div');o.className='gx';o.style.backgroundImage=getComputedStyle(c.querySelector('.over')).backgroundImage;
var ic=c.querySelector('.logo img');if(ic)o.appendChild(ic.cloneNode());var n=document.createElement('span');n.textContent=c.querySelector('.name').textContent;o.appendChild(n);document.body.appendChild(o);
var grow=o.animate({clipPath:[poly([[r.left+k,r.top],[r.right,r.top],[r.right-k,r.bottom],[r.left,r.bottom]]),poly([[0,0],[W,0],[W,H],[0,H]])]},{duration:650,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'});
grow.onfinish=function(){location.hash=c.dataset.game;setTimeout(function(){o.animate({opacity:[1,0]},{duration:550,fill:'forwards'}).onfinish=function(){o.remove();gxBusy=false}},150)}}
var slantsBox=document.querySelector('.slants');slantsBox.addEventListener('click',expandGame,true);slantsBox.addEventListener('keydown',expandGame,true);

/* Galeri foto per season */
var REALM_GALLERY={'Season 6':["assets/images/image-089.webp", "assets/images/image-090.webp", "assets/images/image-091.webp", "assets/images/image-092.webp", "assets/images/image-093.webp", "assets/images/image-094.webp", "assets/images/image-095.webp", "assets/images/image-096.webp", "assets/images/image-097.webp", "assets/images/image-098.webp", "assets/images/image-099.webp"],'Season 8':["assets/images/image-100.webp", "assets/images/image-101.webp", "assets/images/image-102.webp", "assets/images/image-103.webp", "assets/images/image-104.webp", "assets/images/image-105.webp", "assets/images/image-106.webp"],'Season 1':["assets/images/image-107.webp", "assets/images/image-108.webp", "assets/images/image-109.webp", "assets/images/image-110.webp"],'Season 2':["assets/images/image-111.webp", "assets/images/image-112.webp", "assets/images/image-113.webp", "assets/images/image-114.webp"],'Season 7':["assets/images/image-115.webp", "assets/images/image-116.webp", "assets/images/image-117.webp", "assets/images/image-118.webp"],'Season 5':["assets/images/image-119.webp", "assets/images/image-120.webp", "assets/images/image-121.webp", "assets/images/image-122.webp", "assets/images/image-123.webp", "assets/images/image-124.webp", "assets/images/image-125.webp"],'Season 3':["assets/images/image-126.webp", "assets/images/image-127.webp", "assets/images/image-128.webp", "assets/images/image-129.webp", "assets/images/image-130.webp", "assets/images/image-131.webp", "assets/images/image-132.webp", "assets/images/image-133.webp", "assets/images/image-134.webp"],'Season 5.5':["assets/images/image-135.webp", "assets/images/image-136.webp", "assets/images/image-137.webp", "assets/images/image-138.webp", "assets/images/image-139.webp", "assets/images/image-140.webp", "assets/images/image-141.webp","assets/images/image-142.webp","assets/images/image-143.webp"],'Season 4':["assets/images/image-144.webp", "assets/images/image-145.webp", "assets/images/image-146.webp", "assets/images/image-147.webp", "assets/images/image-148.webp", "assets/images/image-149.webp", "assets/images/image-150.webp"]};
(function(){var pic=document.querySelector('.rv-pic');
function show(name){var old=pic.querySelector('.mos');if(old)old.remove();var list=REALM_GALLERY[name];pic.classList.toggle('has-mos',!!list);if(!list)return;
var m=el('div','mos'),n=0;(list.length===11?[4,3,4]:list.length===4?[2,2]:list.length===9?[3,3,3]:list.length===8?[3,2,3]:[2,3,2]).forEach(function(c){var row=el('div','mos-row');list.slice(n,n+c).forEach(function(src){var b=el('button');b.type='button';b.setAttribute('aria-label',name+' foto '+(++n));b.style.backgroundImage='url('+src+')';
b.addEventListener('click',function(){var was=b.classList.contains('on');m.querySelectorAll('.on').forEach(function(x){x.classList.remove('on')});if(was){b.blur()}else{b.classList.add('on');row.classList.add('on')}});row.appendChild(b)});m.appendChild(row)});pic.appendChild(m)}
document.querySelectorAll('.rv-item').forEach(function(a){a.querySelector('button').addEventListener('click',function(){show(a.classList.contains('on')?a.querySelector('.rv-big').textContent:'')})})})();

/* Tombol Realm membesar lalu memudar, daftar season naik dari bawah */
(function(){var btn=document.getElementById('rbtn'),busy=false,calm=matchMedia('(prefers-reduced-motion: reduce)');
btn.addEventListener('click',function(e){if(calm.matches||!btn.animate)return;e.preventDefault();if(busy)return;busy=true;
var r=btn.getBoundingClientRect(),c=btn.cloneNode(true);c.removeAttribute('id');c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;margin:0;box-sizing:border-box;justify-content:center;z-index:50;pointer-events:none';
document.body.appendChild(c);btn.style.visibility='hidden';
c.animate([{transform:'scale(1)',opacity:1},{transform:'scale(9)',opacity:0}],{duration:650,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'}).onfinish=function(){c.remove();btn.style.visibility='';busy=false};
setTimeout(function(){location.hash='mc-realm'},380)});
function rise(){if(location.hash!=='#mc-realm'||calm.matches)return;document.querySelectorAll('#realm-view .rv-back,#realm-view .rv-item,#realm-view .rv-pic').forEach(function(x,i){if(x.animate)x.animate([{opacity:0,transform:'translateY(70px)'},{opacity:1,transform:'none'}],{duration:600,delay:Math.min(i,10)*90,easing:'cubic-bezier(.22,.8,.24,1)',fill:'backwards'})})}
addEventListener('hashchange',rise);rise()})();

/* Tombol Realm: membesar ke layar penuh, fade, lalu daftar naik dari bawah */
(function(){var btn=document.getElementById('rbtn'),busy=false,fromBtn=false;
function calm(){return matchMedia('(prefers-reduced-motion: reduce)').matches||!btn.animate}
function rise(){if(location.hash!=='#mc-realm'||calm())return;var wait=fromBtn?250:0;fromBtn=false;
document.querySelectorAll('#realm-view .rv-item').forEach(function(a,i){a.animate([{opacity:0,transform:'translateY(90px)'},{opacity:1,transform:'none'}],{duration:650,delay:wait+i*90,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})}
btn.addEventListener('click',function(e){if(calm()||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();if(busy)return;busy=true;
var r=btn.getBoundingClientRect(),o=el('div',null,'REALM');
o.style.cssText='position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#f5f7fb,#a8aeba 55%,#6f7582);color:#101216;font:400 clamp(48px,10vw,130px) Anton,Impact,sans-serif;letter-spacing:.14em';
document.body.appendChild(o);
o.animate({clipPath:['inset('+r.top+'px '+(innerWidth-r.right)+'px '+(innerHeight-r.bottom)+'px '+r.left+'px round 40px)','inset(0px 0px 0px 0px round 0px)']},{duration:600,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=function(){
fromBtn=true;location.hash='mc-realm';setTimeout(function(){o.animate({opacity:[1,0]},{duration:500,fill:'forwards'}).onfinish=function(){o.remove();busy=false}},120)}});
addEventListener('hashchange',rise)})();



/* Back from Realm: seasons drop down, then the REALM panel shrinks back into the button */
(function(){var busy=false;
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.rv-back');
if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button>0)return;
var btn=document.getElementById('rbtn');if(matchMedia('(prefers-reduced-motion: reduce)').matches||!btn.animate)return;
e.preventDefault();if(busy)return;busy=true;
var items=[].slice.call(document.querySelectorAll('#realm-view .rv-back,#realm-view .rv-item,#realm-view .rv-pic')),runs=[];
items.forEach(function(x,i){runs.push(x.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(90px)'}],{duration:450,delay:Math.min(i,8)*40,easing:'cubic-bezier(.5,0,.9,.5)',fill:'forwards'}))});
var o=el('div',null,'REALM');
o.style.cssText='position:fixed;inset:0;z-index:50;opacity:0;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#f5f7fb,#a8aeba 55%,#6f7582);color:#101216;font:400 clamp(48px,10vw,130px) Anton,Impact,sans-serif;letter-spacing:.14em';
setTimeout(function(){document.body.appendChild(o);o.animate({opacity:[0,1]},{duration:280,fill:'forwards'}).onfinish=function(){
location.hash='minecraft';runs.forEach(function(r){r.cancel()});
setTimeout(function(){var r=btn.getBoundingClientRect();if(!r.width){r={top:innerHeight/2-20,bottom:innerHeight/2+20,left:innerWidth/2-60,right:innerWidth/2+60}}
o.animate({clipPath:['inset(0px 0px 0px 0px round 0px)','inset('+r.top+'px '+(innerWidth-r.right)+'px '+(innerHeight-r.bottom)+'px '+r.left+'px round 40px)']},{duration:600,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=function(){o.remove();busy=false}},90)}},Math.min(items.length,9)*40+420)},true)})();

/* CS2 HLTV and Match buttons: same open and close animation as Realm */
(function(){var calm=function(){return matchMedia('(prefers-reduced-motion: reduce)').matches},
CFG={'cs2-hltv':{btn:'hbtn',view:'hltv-view',label:'HLTV'},'cs2-matches':{btn:'mbtn',view:'match-view',label:'MATCH'}},busy=false,fromBtn=false,
STYLE='position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#f5f7fb,#a8aeba 55%,#6f7582);color:#101216;font:400 clamp(48px,10vw,130px) Anton,Impact,sans-serif;letter-spacing:.14em';
function overlay(t){var o=el('div',null,t);o.style.cssText=STYLE;return o}
function box(r){return 'inset('+r.top+'px '+(innerWidth-r.right)+'px '+(innerHeight-r.bottom)+'px '+r.left+'px round 40px)'}
function parts(c){return document.querySelectorAll('#'+c.view+' .pill,#'+c.view+' .hl-head,#'+c.view+' .lb li,#'+c.view+' .match')}
Object.keys(CFG).forEach(function(h){var c=CFG[h],btn=document.getElementById(c.btn);
btn.addEventListener('click',function(e){if(calm()||!btn.animate||e.ctrlKey||e.metaKey||e.shiftKey||e.button>0)return;e.preventDefault();if(busy)return;busy=true;
var r=btn.getBoundingClientRect(),o=overlay(c.label);document.body.appendChild(o);
o.animate({clipPath:[box(r),'inset(0px 0px 0px 0px round 0px)']},{duration:600,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=function(){
fromBtn=true;location.hash=h;setTimeout(function(){o.animate({opacity:[1,0]},{duration:500,fill:'forwards'}).onfinish=function(){o.remove();busy=false}},120)}})});
function rise(){var c=CFG[location.hash.slice(1)];if(!c||calm())return;var wait=fromBtn?250:0;fromBtn=false;
parts(c).forEach(function(x,i){if(x.animate)x.animate([{opacity:0,transform:'translateY(90px)'},{opacity:1,transform:'none'}],{duration:650,delay:wait+Math.min(i,12)*70,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})}
addEventListener('hashchange',rise);rise();
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#hltv-view a.pill,#match-view a.pill');
if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button>0||calm())return;
var c=CFG[location.hash.slice(1)];if(!c)return;var btn=document.getElementById(c.btn);if(!btn.animate)return;
e.preventDefault();if(busy)return;busy=true;
var items=[].slice.call(parts(c)),runs=[];
items.forEach(function(x,i){runs.push(x.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(90px)'}],{duration:450,delay:Math.min(i,8)*40,easing:'cubic-bezier(.5,0,.9,.5)',fill:'forwards'}))});
var o=overlay(c.label);o.style.opacity='0';
setTimeout(function(){document.body.appendChild(o);o.animate({opacity:[0,1]},{duration:280,fill:'forwards'}).onfinish=function(){
location.hash='cs2';runs.forEach(function(r){r.cancel()});
setTimeout(function(){var r=btn.getBoundingClientRect();if(!r.width){r={top:innerHeight/2-20,bottom:innerHeight/2+20,left:innerWidth/2-60,right:innerWidth/2+60}}
o.animate({clipPath:['inset(0px 0px 0px 0px round 0px)',box(r)]},{duration:600,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=function(){o.remove();busy=false}},90)}},Math.min(items.length,9)*40+420)},true)})();

/* Game tabs: highlight slides sideways and stretches to the new tab, content slides in and grows */
(function(){var ind=el('span','gt-ind'),order=Object.keys(GAMES),last=null,fromTab=false,anim=null,calm=matchMedia('(prefers-reduced-motion: reduce)');
tabs.insertBefore(ind,tabs.firstChild);
function tabFor(s){return tabs.querySelector('a[href="#'+s+'"]')}
function box(a){return{left:a.offsetLeft,top:a.offsetTop,width:a.offsetWidth,height:a.offsetHeight}}
function set(b){ind.style.left=b.left+'px';ind.style.top=b.top+'px';ind.style.width=b.width+'px';ind.style.height=b.height+'px'}
function px(b){return{left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px'}}
tabs.addEventListener('click',function(e){if(e.target.closest('a'))fromTab=true});
var base=renderPlayers;renderPlayers=function(slug){base(slug);var a=tabFor(slug);if(!a)return;var to=box(a);if(anim){anim.cancel();anim=null}
set(to);
if(fromTab&&last&&last!==slug&&ind.animate&&!calm.matches){var from=box(tabFor(last)),l=Math.min(from.left,to.left),r=Math.max(from.left+from.width,to.left+to.width),dir=order.indexOf(slug)>order.indexOf(last)?1:-1;
anim=ind.animate([px(from),{left:l+'px',top:Math.min(from.top,to.top)+'px',width:(r-l)+'px',height:Math.max(from.height,to.height)+'px',offset:.45},px(to)],{duration:560,easing:'cubic-bezier(.6,0,.2,1)'});
anim.onfinish=function(){if(anim){anim.cancel();anim=null}};
document.querySelectorAll('#gmark,#gname,#gdesc,#roster .pc,#roster .soon').forEach(function(x,i){x.animate([{opacity:0,transform:'translateX('+dir*80+'px) scale(.94)'},{opacity:1,transform:'none'}],{duration:600,delay:Math.min(i,10)*45,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})}
last=slug;fromTab=false};
addEventListener('resize',function(){if(last&&!anim){var a=tabFor(last);if(a&&a.offsetWidth)set(box(a))}})})();

/* Video-style home */
(function(){
var pics=[];['cs2','minecraft'].forEach(function(k){ROSTERS[k].forEach(function(p){if(p.photo&&pics.indexOf(p.photo)<0)pics.push(p.photo)})});
var m=document.getElementById('mosaic');for(var i=0;i<10;i++){var t=el('span');if(pics.length)t.style.backgroundImage='url("'+pics[i%pics.length]+'")';m.appendChild(t)}
pics.slice(-3).forEach(function(u){var im=new Image();im.src=u;im.alt='';document.getElementById('squad').appendChild(im)});
var intro=document.getElementById('intro');if(location.hash&&location.hash!=='#top'){intro.remove()}else{intro.onclick=function(){intro.remove()}}
var info={music:['Listen','Music','Bring a track, play it for everyone.',['Listening Sessions','Playlists']],
movies:['Watch','Movies','One film, one room, lights off.',['Movie Nights','Watchlist']],
games:['Play','Games','Squad up and play together.',['Minecraft','Counter-Strike 2','Monster Hunter Wilds','Slay the Spire II']]};
var page=document.getElementById('page-view');
document.querySelectorAll('.tile').forEach(function(c){c.addEventListener('click',function(){location.hash=c.dataset.k==='games'?'gaming':c.dataset.k})});
function show(){var k=location.hash.slice(1),d=info[k],on=!!d&&k!=='games';page.hidden=!on;if(!on)return;
home.hidden=gview.hidden=pview.hidden=hview.hidden=true;
document.getElementById('ps').textContent=d[0];document.getElementById('pt').textContent=d[1];document.getElementById('pp').textContent=d[2];
var l=document.getElementById('pl');l.textContent='';d[3].forEach(function(x){l.appendChild(el('li',null,x))});setTimeout(function(){scrollTo(0,0)},0)}
addEventListener('hashchange',show);show();
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.tile').forEach(function(c){c.classList.add('wait');io.observe(c)})}
})();

/* Realm: while no season is open, right side cycles through all season photos with a fade */
(function(){var pic=document.querySelector('.rv-pic'),view=document.getElementById('realm-view'),box=el('div','rv-show'),A=new Image(),B=new Image(),cur=A,timer=null,order=[],n=0,GAP=6500;
A.alt=B.alt='';box.appendChild(A);box.appendChild(B);box.setAttribute('aria-hidden','true');pic.insertBefore(box,pic.firstChild);
Object.keys(REALM_GALLERY).forEach(function(k){REALM_GALLERY[k].forEach(function(u){order.push(u)})});
for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}
function next(){if(!order.length)return;var nx=cur===A?B:A,src=order[n++%order.length];
function swap(){nx.getAnimations().forEach(function(a){a.cancel()});if(nx.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)nx.animate({transform:['translateX(7%) scale(1.18)','translateX(-7%) scale(1.18)']},{duration:GAP+2400,easing:'linear',fill:'forwards'});nx.classList.add('on');cur.classList.remove('on');cur=nx}
nx.onload=function(){nx.onload=null;swap()};nx.src=src;if(nx.complete&&nx.naturalWidth){nx.onload=null;swap()}}
function idle(){return !view.hidden&&!view.querySelector('.rv-item.on')}
function sync(){var on=idle();pic.classList.toggle('idle',on);
if(on&&!timer){if(!cur.classList.contains('on'))next();timer=setInterval(next,GAP)}
else if(!on&&timer){clearInterval(timer);timer=null}}
view.querySelectorAll('.rv-item button').forEach(function(b){b.addEventListener('click',function(){setTimeout(sync,0)})});
addEventListener('hashchange',function(){setTimeout(sync,0)});sync()})();
