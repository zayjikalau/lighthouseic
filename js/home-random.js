/* Halaman depan: foto member dan skin Minecraft acak, diganti satu per satu dengan fade */
(function(){
var mosaic=document.getElementById('mosaic'),squad=document.getElementById('squad');
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function one(a){return a[Math.floor(Math.random()*a.length)]}
function load(src,done){var im=new Image();im.onload=done;im.src=src}
/* jalankan fn di waktu acak, hanya saat halaman depan terlihat */
function every(min,max,el,fn){setTimeout(function(){if(!document.hidden&&el.offsetParent)fn();every(min,max,el,fn)},min+Math.random()*(max-min))}

/* foto member */
var photos=window.memberPhotos?window.memberPhotos():[];
if(photos.length){
 var cells=[].slice.call(mosaic.children),first=shuffle(photos),last=-1;
 cells.forEach(function(c,i){var im=new Image();im.alt='';im.src=c.dataset.src=first[i%first.length];c.style.backgroundImage='';c.appendChild(im)});
 every(1800,4200,mosaic,function(){
  var free=cells.filter(function(c,i){return c.offsetParent&&i!==last&&!c.dataset.busy}),used=cells.map(function(c){return c.dataset.src});
  var rest=photos.filter(function(p){return used.indexOf(p)<0});if(!free.length||!rest.length)return;
  var c=one(free),src=one(rest);last=cells.indexOf(c);swap(c,src)});
}
function swap(box,src){box.dataset.busy=1;box.dataset.src=src;load(src,function(){
 var old=box.querySelector('img:last-child'),im=new Image();im.alt='';im.src=src;im.className='in';box.appendChild(im);
 void im.offsetWidth;im.classList.remove('in');old.classList.add('out');
 setTimeout(function(){old.remove();delete box.dataset.busy},1300)})}

/* panel Games: tiga skin Minecraft acak */
var skins=ROSTERS.minecraft.map(function(p){return p.photo}).filter(function(p,i,a){return p&&a.indexOf(p)===i}),turn=-1;
/* hanya skin yang gambarnya utuh sampai kaki (gambar tinggi), bukan yang setengah badan */
Promise.all(skins.map(function(src){return new Promise(function(ok){var im=new Image();im.onload=function(){ok(im.naturalHeight/im.naturalWidth>1.6?src:null)};im.onerror=function(){ok(null)};im.src=src})})).then(function(full){
skins=full.filter(Boolean);
squad.textContent='';
var slots=shuffle(skins).slice(0,3).map(function(src){var s=document.createElement('span'),im=new Image();s.className='who';im.alt='';im.src=s.dataset.src=src;s.appendChild(im);squad.appendChild(s);return s});
every(2600,5000,squad,function(){
 turn=(turn+1+Math.floor(Math.random()*(slots.length-1)))%slots.length;var s=slots[turn];if(s.dataset.busy)return;
 var used=slots.map(function(x){return x.dataset.src}),rest=skins.filter(function(p){return used.indexOf(p)<0});
 if(rest.length)swap(s,one(rest))});
});
})();
