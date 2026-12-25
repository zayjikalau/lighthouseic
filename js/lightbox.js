/* Tampilan foto besar: membesar dari thumbnail, geser kiri-kanan, mengecil kembali saat ditutup */
var openLightbox=(function(){
var d=document.createElement('dialog');d.className='lbx';d.setAttribute('aria-label','Lihat foto');
d.innerHTML='<div class="lbx-bg"></div><div class="lbx-stage"><img alt=""></div><div class="lbx-thumbs"></div><button type="button" class="lbx-btn lbx-prev" aria-label="Foto sebelumnya">&#8249;</button><button type="button" class="lbx-btn lbx-next" aria-label="Foto berikutnya">&#8250;</button><button type="button" class="lbx-btn lbx-close" aria-label="Tutup">&times;</button>';
document.body.appendChild(d);
var bg=d.children[0],stage=d.children[1],pic=stage.firstChild,thumbs=d.children[2],list=[],n=0,title='',x0=null,closing=false,turn=0;
var calm=matchMedia('(prefers-reduced-motion:reduce)'),EASE='cubic-bezier(.2,.8,.2,1)';
function anim(el,frames,ms){return el.animate(frames,{duration:calm.matches?1:ms,easing:EASE,fill:'both'})}
/* thumbnail asal dicari ulang kalau halaman (misalnya chat) digambar ulang */
function origin(k){var it=list[k];if(!it.el.isConnected)it.el=[].filter.call(document.querySelectorAll(it.sel),function(x){return x.src===it.src})[0]||it.el;return it.el}
function box(r,round){return{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:round}}
function fly(el,opening){var r=el.getBoundingClientRect(),to=pic.getBoundingClientRect();
if(!r.width||!to.width)return null;
var h=el.closest('button'),round=getComputedStyle(h&&h.closest('.mos')?h:el).borderRadius,g=new Image();g.src=list[n].src;g.alt='';g.className='lbx-fly';
g.style.objectPosition=getComputedStyle(el).objectPosition;d.appendChild(g);
var a=box(r,round),b=box(to,'0px');return{g:g,a:anim(g,opening?[a,b]:[b,a],360)}}
function mark(){[].forEach.call(thumbs.children,function(t,k){t.setAttribute('aria-current',k===n)});
var t=thumbs.children[n];thumbs.scrollTo({left:t.offsetLeft-thumbs.offsetLeft-thumbs.clientWidth/2+t.offsetWidth/2,behavior:'smooth'})}
function go(i,dir){if(closing||list.length<2)return;var k=(i+list.length)%list.length;if(k===n)return;
dir=dir||(k>n?1:-1);var id=++turn;
[].forEach.call(stage.querySelectorAll('.lbx-old'),function(o){o.remove()});
var s=stage.getBoundingClientRect(),r=pic.getBoundingClientRect(),old=pic.cloneNode();old.className='lbx-old';
Object.assign(old.style,{left:(r.left-s.left)+'px',top:(r.top-s.top)+'px',width:r.width+'px',height:r.height+'px',visibility:''});
stage.appendChild(old);n=k;pic.style.visibility='hidden';pic.src=list[n].src;pic.alt=title+' foto '+(n+1);mark();
var w=innerWidth;anim(old,[{transform:'none',opacity:1},{transform:'translateX('+(-dir*w)+'px)',opacity:.4}],380).finished.then(function(){old.remove()},function(){});
pic.decode().catch(function(){}).then(function(){if(id!==turn||closing)return;pic.style.visibility='';anim(pic,[{transform:'translateX('+(dir*w)+'px)',opacity:.4},{transform:'none',opacity:1}],380).finished.then(function(a){a.cancel()},function(){})})}
function close(){if(!d.open||closing)return;closing=true;turn++;
[].forEach.call(d.querySelectorAll('.lbx-old,.lbx-fly'),function(o){o.remove()});pic.getAnimations().forEach(function(a){a.cancel()});
var el=origin(n);if(el.isConnected)el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
var f=el.isConnected&&fly(el,false);
if(f){pic.style.visibility='hidden';el.style.visibility='hidden'}
[].forEach.call(d.querySelectorAll('.lbx-btn,.lbx-thumbs'),function(x){anim(x,[{opacity:1},{opacity:0}],160)});
if(!f)anim(stage,[{opacity:1},{opacity:0}],240);
anim(bg,[{opacity:1},{opacity:0}],360).finished.then(function(){if(f){el.style.visibility='';f.g.remove()}d.close()})}
d.querySelector('.lbx-prev').onclick=function(){go(n-1,-1)};
d.querySelector('.lbx-next').onclick=function(){go(n+1,1)};
d.querySelector('.lbx-close').onclick=close;
d.addEventListener('click',function(e){e.stopPropagation();if(e.target===d||e.target===stage||e.target===bg)close()});
d.addEventListener('cancel',function(e){e.preventDefault();close()});
d.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='ArrowLeft')go(n-1,-1);if(e.key==='ArrowRight')go(n+1,1);if(e.key==='Escape'){e.preventDefault();close()}});
stage.addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
stage.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)go(n+(dx<0?1:-1),dx<0?1:-1)});
d.addEventListener('close',function(){closing=false;document.documentElement.style.overflow='';
d.getAnimations({subtree:true}).forEach(function(a){a.cancel()});pic.style.visibility=''});
addEventListener('hashchange',function(){if(d.open)d.close()});

function open(els,i,name,sel){if(d.open)return;list=[].map.call(els,function(el){return{el:el,src:el.src,sel:sel}});n=i;title=name||'';
thumbs.textContent='';list.forEach(function(it,k){var b=document.createElement('button'),im=new Image();b.type='button';b.setAttribute('aria-label','Foto '+(k+1));im.src=it.src;im.alt='';b.appendChild(im);b.onclick=function(){go(k)};thumbs.appendChild(b)});
thumbs.hidden=list.length<2;d.querySelector('.lbx-prev').hidden=d.querySelector('.lbx-next').hidden=list.length<2;
var el=els[i],id=++turn;pic.src=el.src;pic.alt=title+' foto '+(i+1);pic.style.visibility='hidden';
document.documentElement.style.overflow='hidden';d.showModal();mark();anim(bg,[{opacity:0},{opacity:1}],300);
pic.decode().catch(function(){}).then(function(){if(id!==turn||!d.open)return;var f=fly(el,true);
if(!f){pic.style.visibility='';return}
el.style.visibility='hidden';f.a.finished.then(function(){pic.style.visibility='';f.g.remove();el.style.visibility=''},function(){el.style.visibility=''})})}

/* galeri Events dan foto di room chat */
var SOURCES=[['.mt-grid img','.mt-grid'],['#lhchat ol li img','#lhchat ol']];
function pick(e){for(var k=0;k<SOURCES.length;k++){var t=e.target;if(t.matches&&t.matches(SOURCES[k][0])){
var els=t.closest(SOURCES[k][1]).querySelectorAll(SOURCES[k][0].indexOf('#lhchat')===0?'li img':'img');
e.preventDefault();e.stopPropagation();open(els,[].indexOf.call(els,t),'',SOURCES[k][0]);return}}}
document.addEventListener('click',pick,true);
document.addEventListener('keydown',function(e){if(e.key==='Enter')pick(e)});
[].forEach.call(document.querySelectorAll('.mt-grid img'),function(x){x.tabIndex=0;x.setAttribute('role','button')});
return function(els,i,name){open(els,i,name,'.mos img')}})();
