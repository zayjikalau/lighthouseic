(function(){
var btn=document.getElementById('memberbtn'),box=document.getElementById('members');
if(!btn||!box)return;
var grid=box.querySelector('.mg'),x=box.querySelector('.mx'),built=false;
var PH={"sulinggibson": "assets/images/image-151.webp", "Magcheron": "assets/images/image-078.webp"};
var EX=[{"n": "Oji", "p": "assets/images/image-152.webp"}, {"n": "Reyzero", "p": "assets/images/image-153.webp"}, {"n": "Inxzia", "p": "assets/images/image-154.webp"}, {"n": "Reyes", "p": "assets/images/image-155.webp"}, {"n": "Bobra", "p": "assets/images/image-156.webp"}, {"n": "zivix", "p": "assets/images/image-157.webp"}, {"n": "Cambruh", "p": "assets/images/image-158.webp"}, {"n": "Gabe", "p": "assets/images/image-159.webp"}, {"n": "ZalvyZ", "p": "assets/images/image-160.webp"}, {"n": "Sheiikoo", "p": "assets/images/image-161.webp"}, {"n": "Udrxan", "p": "assets/images/image-162.webp"}, {"n": "Ronin", "p": "assets/images/image-163.webp"}, {"n": "Aixxniv", "p": "assets/images/image-164.webp"}];
var ORDER=[["Magcheron", "Acheron", "Magcheron"], ["Ranggaoke40", "Rangga", "ranggaoke402"], ["SpizzyLemon", "Farrel", "sulinggibson"], ["SaVRFX", "Savero", "su1sera"], ["SkylakeZ", "Abiyyu", "SkylakeZ"], ["Abang Gibran", "Abang Gibran", "Judas"], ["Flein", "Afriza", "fle1n"], ["Reyes", "Reyes", "Reyes"], ["Kamii", "Made", "Aimloss"], ["zivix", "Zidan", "zivix"], ["Joava", "Jonathan", "J0ava"], ["GoldRukito", "Davin", "ruk1to"], ["Dayqi", "Dayqi", "Dayqi"], ["Bobra", "Bobby", "Bobra"], ["monja", "Sultan", "Monja"], ["SAADITSBACK", "Haryanto", "PERFECT_KO"], ["ZalvyZ", "Zalvy", "ZalvyZ"], ["Inxzia", "Joan", "Inxzia"], ["Mekumo4k", "Davin", "Mekumo4k"], ["LiuVerdea", "LiuVerdea", "Liv"], ["suwiwit", "Gilang", "Wiwit"], ["Valcant", "Oji", "Oji"], ["Cambruh", "Eka", "Cambruh"], ["Footsekspor", "Reza", "Shinigami"], ["Reyzero", "Mergi", "Reyzero"], ["Ronin", "Ronin", "Ronin"], ["Aixxniv", "Fryand", "Aixxniv"], ["Sheiikoo", "Asep", "Sheiikoo"], ["Udrxan", "Audrian", "Udrxan"], ["Gabe", "Gibran", "Gabe"], ["lukabye", "Luka", "Woundt"], ["Gilsman", "Agil", "Gilsman"]];
var MC={"Aixxniv": "Aixxniv", "I00prcntME": "fle1n", "Montero4240": "Reyes", "SaaVRFX": "su1sera", "Ranggaoke40": "ranggaoke402", "Mekumo4k": "Mekumo4k", "aimac8690": "Aimloss", "kayetsuko": "SkylakeZ", "SpizzyLemon": "sulinggibson", "ASGARD7777": "PERFECT_KO", "AbangGibran03": "Judas", "IamGouro": "Wiwit", "Electronable395": "Oji", "MayoCam30": "Cambruh", "GoldRukito": "ruk1to", "Joava7800": "J0ava", "Dirtymoney": "Bobra", "ZidanGameTV": "zivix", "dayqiaseli": "Dayqi", "Reyzero": "Reyzero", "Zalvyz": "ZalvyZ", "Gabe": "Gabe", "Sheiiko0": "Sheiikoo"};
var NP="assets/images/image-165.webp";
var photo=null,pop=null,popFrom=null;
function photos(){
 if(photo)return photo;photo={};
 ((typeof ROSTERS!=='undefined'&&ROSTERS.cs2)||[]).forEach(function(m){photo[m.nick]=m.photo});
 EX.forEach(function(e){photo[e.n]=e.p});
 Object.keys(PH).forEach(function(k){photo[k]=PH[k]});
 return photo;
}
var MH={"Suis":"su1sera","Minerva":"Magcheron","Wattzitomoya":"Dayqi","aimac":"Aimloss","Judas":"Judas","Razhe":"ranggaoke402","Mekumo":"Mekumo4k","Joava":"J0ava"};
var STS={"ranggaoke402":"ranggaoke402","J0ava":"J0ava","Aimlo5s":"Aimloss","su1sera":"su1sera","Tinybingles":"Bobra"};
function games(key){
 var g=[],mc=false,cs=false;
 Object.keys(MC).forEach(function(n){if(MC[n]===key)mc=true});
 ((typeof ROSTERS!=='undefined'&&ROSTERS.cs2)||[]).forEach(function(m){if(m.nick===key)cs=true});
 if(mc)g.push('minecraft');if(cs)g.push('cs2');
 [['monster-hunter-wilds',MH],['slay-the-spire-2',STS]].forEach(function(t){if(Object.keys(t[1]).some(function(n){return t[1][n]===key}))g.push(t[0])});
 return g;
}
function patchMC(){
 var L=(typeof ROSTERS!=='undefined'&&ROSTERS.minecraft)||[],P=photos();
 L.forEach(function(m){var k=MC[m.nick];m.photo2=(k&&P[k])||NP});
 if(location.hash==='#minecraft'&&typeof renderPlayers==='function')renderPlayers('minecraft');
}
patchMC();
function hidePop(){if(pop){pop.hidden=true}popFrom=null}
function go(slug){
 hidePop();box.classList.remove('open');box.hidden=true;document.body.style.overflow='';
 location.hash=slug;
}
function showPop(card,o,x,y){
 if(!pop){
  pop=document.createElement('div');pop.className='mpop';pop.setAttribute('role','menu');
  box.appendChild(pop);
 }
 pop.textContent='';
 var g=games(o[2]);
 if(!g.length){var d=document.createElement('button');d.type='button';d.disabled=true;d.className='mi';d.textContent='No game profile';pop.appendChild(d)}
 g.forEach(function(slug){
  var b=document.createElement('button');b.type='button';b.className='mi';b.setAttribute('role','menuitem');
  b.textContent=(typeof GAMES!=='undefined'&&GAMES[slug]&&GAMES[slug].name)||slug;
  b.addEventListener('click',function(e){e.stopPropagation();go(slug)});
  pop.appendChild(b);
 });
 pop.hidden=false;popFrom=card;
 var w=pop.offsetWidth,h=pop.offsetHeight;
 pop.style.left=Math.max(8,Math.min(x,innerWidth-w-8))+'px';
 pop.style.top=Math.max(8,Math.min(y,innerHeight-h-8))+'px';
 var f=pop.querySelector('button:not([disabled])');if(f)f.focus({preventScroll:true});
}
function build(){
 if(built)return;built=true;
 var P=photos();
 ORDER.forEach(function(o,i){
  var c=document.createElement('div');c.className='mc';c.style.setProperty('--i',i);c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-haspopup','menu');
  var im=document.createElement('img');im.src=P[o[2]]||'';im.alt=o[0];im.loading='lazy';
  var n=document.createElement('b');n.textContent=o[0];
  var r=document.createElement('span');r.textContent=o[1];
  c.appendChild(im);c.appendChild(n);c.appendChild(r);grid.appendChild(c);
  c.addEventListener('click',function(e){e.stopPropagation();showPop(c,o,e.clientX,e.clientY)});
  c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();var b=c.getBoundingClientRect();showPop(c,o,b.left+12,b.top+b.height*.6)}});
 });
}
function open(){
 build();
 var b=btn.getBoundingClientRect(),still=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(!still){
  var g=document.createElement('div');g.className='mghost';
  g.style.cssText+='left:'+b.left+'px;top:'+b.top+'px;width:'+b.width+'px;height:'+b.height+'px';
  document.body.appendChild(g);
  var k=2.2*Math.max(innerWidth/b.width,innerHeight/b.height);
  requestAnimationFrame(function(){requestAnimationFrame(function(){g.style.transform='scale('+k+')';g.style.opacity='0'})});
  setTimeout(function(){g.remove()},900);
 }
 box.hidden=false;box.scrollTop=0;
 document.body.style.overflow='hidden';
 requestAnimationFrame(function(){requestAnimationFrame(function(){box.classList.add('open')})});
 setTimeout(function(){x.focus({preventScroll:true})},50);
}
function close(){
 hidePop();box.classList.remove('open');document.body.style.overflow='';
 setTimeout(function(){box.hidden=true;btn.focus({preventScroll:true})},still()?0:500);
}
function still(){return window.matchMedia('(prefers-reduced-motion:reduce)').matches}
btn.addEventListener('click',open);x.addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden){if(pop&&!pop.hidden){var f=popFrom;hidePop();if(f)f.focus({preventScroll:true});return}close()}});
box.addEventListener('click',hidePop);box.addEventListener('scroll',hidePop,{passive:true});
})();
