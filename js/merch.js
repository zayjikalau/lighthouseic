(function(){
/* Isi produk di sini. price: angka rupiah (mis. 150000), null = belum ada harga. photos: ['data:image/...'] , kosong = logo. */
var MERCH=[{"id": "jersey", "name": "Jersey LIGHTHOUSE 2019", "price": 759000, "cat": "Apparel", "desc": "Collared jersey in cream, black and grey.\nFront: logo, LIGHTHOUSE lettering and \"A light that shines through the darkness\".\nBack: name and number.\n\nImages are mockups; the actual product may differ slightly.", "photos": ["assets/images/image-184.webp", "assets/images/image-185.webp", "assets/images/image-186.webp", "assets/images/image-187.webp"], "lead": "Collared jersey with the logo and LIGHTHOUSE lettering, plus name and number on the back.", "color": "Cream / Black / Grey"}, {"id": "jacket", "name": "Track Jacket LIGHTHOUSE", "price": 1099000, "cat": "Apparel", "color": "Black / White", "lead": "Zip-up track jacket with the logo on the chest and LIGHTHOUSE lettering on the back.", "desc": "Black zip-up jacket with white piping, ribbed collar, cuffs and hem.\nFront: logo and two side pockets.\nBack: LIGHTHOUSE lettering.\n\nImages are mockups; the actual product may differ slightly.", "photos": ["assets/images/image-188.webp", "assets/images/image-189.webp"]}, {"id": "lanyard", "name": "Lanyard LIGHTHOUSE", "price": 119000, "cat": "Accessories", "onesize": true, "color": "Black / White", "lead": "Black lanyard with the logo and LIGHTHOUSE lettering, a detachable buckle and a metal swivel clip.", "desc": "Black strap with white print: logo, LIGHTHOUSE lettering, \"A light that shines through the darkness\" and the coordinates 07°14'S // 112°45'E.\nDetachable buckle and metal swivel clip.\n\nImages are mockups; the actual product may differ slightly.", "photos": ["assets/images/image-190.webp", "assets/images/image-191.webp"]}];
var v=document.getElementById('merch-view'),home=document.getElementById('top'),sort='latest',query='',ONGKIR=150000;
var bag=[],favs=[];try{var sv=JSON.parse(localStorage.getItem('lh-shop'))||{};bag=sv.bag||[];favs=sv.favs||[]}catch(e){}
function save(){try{localStorage.setItem('lh-shop',JSON.stringify({bag:bag,favs:favs}))}catch(e){}}
function prod(id){return MERCH.filter(function(x){return x.id===id})[0]}
function total(){return bag.reduce(function(n,i){return n+i.q},0)}
function toggleFav(id){var i=favs.indexOf(id);if(i<0)favs.push(id);else favs.splice(i,1);save()}
var ICON={search:'<circle cx="10.5" cy="11.5" r="7"/><path d="M15.5 16.5L21 22M19 2v6M16 5h6"/>',heart:'<path d="M12 20S3 14.5 3 8.500a4.700 4.700 0 019-2 4.700 4.700 0 019 2C21 14.500 12 20 12 20z"/>',bag:'<path d="M4 8h16v11a2 2 0 01-2 2H6a2 2 0 01-2-2zM8 8V5a2 2 0 012-2h4a2 2 0 012 2v3"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>'};
function icon(n){var e=el('span','ic');e.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[n]+'</svg>';return e}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function add(p){for(var i=1;i<arguments.length;i++)p.appendChild(arguments[i]);return p}
function link(h,c,x){var a=el('a',c,x);a.href=h;return a}
function btn(c,x,fn){var b=el('button',c,x);b.type='button';b.onclick=fn;return b}
function rp(n){return n==null?'Price coming soon':'Rp '+n.toLocaleString('id-ID')}
function pic(p,i){var d=el('div','pic'),im=new Image(),src=p.photos[i||0];im.alt=p.name;
 if(src){im.src=src;im.className='full';d.style.background='#fff';add(d,im)}else{var l=document.querySelector('.brand img');im.src=l?l.src:'';add(d,im,el('span',null,p.cat))}return d}
var note;
function count(){var c=v.querySelector('.badge-n');c.textContent=total()||''}
function addBag(id,size){var it=bag.filter(function(i){return i.id===id&&i.size===size})[0];if(it)it.q=Math.min(99,it.q+1);else bag.push({id:id,size:size,q:1});save();count()}
function popup(title,p,sizeText,actions){
 var old=v.querySelector('.pop');if(old)old.remove();
 var o=el('div','pop'),c=el('div','card2'),h=el('div','ph2x'),row=el('div','prow'),d=el('div'),t;
 function close(){clearTimeout(t);o.classList.add('out');setTimeout(function(){o.remove()},250)}
 var x=btn('x','\u00d7',close);x.setAttribute('aria-label','Close');
 add(h,el('span','tick','\u2713'),el('b',null,title),x);
 add(d,el('b',null,p.name),el('div','muted',sizeText),el('div',null,rp(p.price)));add(row,pic(p),d);add(c,h,row);actions.forEach(function(a){add(c,a)});add(o,c);
 o.onclick=function(e){if(e.target===o)close()};o.onkeydown=function(e){if(e.key==='Escape')close()};
 function wait(){t=setTimeout(close,5000)}c.onmouseenter=function(){clearTimeout(t)};c.onmouseleave=wait;
 add(v,o);x.focus({preventScroll:true});wait();
}
function busy(b,fn){if(b.disabled)return;b.disabled=true;b.classList.add('busy');setTimeout(function(){b.disabled=false;b.classList.remove('busy');if(b.isConnected)fn()},600)}
function choose(p){location.hash='merch/'+p.id}
var zoomFrom=null;
function canMove(){return !!document.body.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches}
function zoomLink(a){a.addEventListener('click',function(e){var im=a.querySelector('img.full');if(!im||!canMove()||e.ctrlKey||e.metaKey||e.shiftKey||e.button>0)return;zoomFrom={src:im.src,r:im.getBoundingClientRect()}})}
function zoom(){var f=zoomFrom;zoomFrom=null;var w=v.querySelector('.mv'),stage=f&&w&&w.querySelector('.stage2');if(!stage)return;
 w.classList.remove('in');var target=stage.querySelector('.pic'),t=target.getBoundingClientRect(),g=new Image();g.src=f.src;g.alt='';
 function box(r){return{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'}}
 g.style.cssText='position:fixed;z-index:150;object-fit:contain;background:#fff;pointer-events:none';
 v.appendChild(g);target.style.visibility='hidden';
 g.animate([box(f.r),box(t)],{duration:650,easing:'cubic-bezier(.7,0,.2,1)',fill:'both'}).onfinish=function(){target.style.visibility='';g.remove()};
 var parts=Array.prototype.slice.call(stage.nextElementSibling.children),th=stage.querySelector('.thumbs');if(th)parts.unshift(th);
 parts.forEach(function(x,i){x.animate([{opacity:0,transform:'translateY(70px)'},{opacity:1,transform:'none'}],{duration:550,delay:400+Math.min(i,8)*60,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})}
function card(p,withBuy){var c=el('div'),a=link('#merch/'+p.id);zoomLink(a);
 add(a,pic(p),el('span','cat',p.cat),el('span','nm',p.name),el('span','pr',rp(p.price)));add(c,a);
 if(withBuy)add(c,btn('buy',p.onesize?'View product':'Choose size',function(){choose(p)}));return c}
var refresh=function(){},TAGS={jersey:'baju kaos shirt',jacket:'jaket',lanyard:'tali gantungan'};
function toolbar(){var t=el('div','nav2'),f=el('form','search'),inp=el('input');
 inp.type='search';inp.placeholder='Search';inp.value=query;inp.setAttribute('aria-label','Search merch');
 var go=btn(null,null,null);go.type='submit';go.setAttribute('aria-label','Search');add(go,icon('search'));add(f,go,inp);
 f.onsubmit=function(e){e.preventDefault();query=inp.value.trim();if(location.hash==='#merch')refresh();else location.hash='merch'};
 inp.oninput=function(){query=inp.value.trim();if(location.hash==='#merch')refresh()};
 var h=link('#merch/favourites','ib'),b=link('#merch/bag','ib');h.setAttribute('aria-label','Favourites');b.setAttribute('aria-label','Bag');
 add(h,icon('heart'));add(b,icon('bag'),el('b','badge-n',total()||''));add(t,f,h,b);return t}
function list(w){
 add(w,el('h1',null,'Merch'));
 var t=el('div','tools'),s=el('select');s.setAttribute('aria-label','Sort');
 [['latest','Sort by latest'],['low','Price: low to high'],['high','Price: high to low']].forEach(function(o){var x=el('option',null,o[1]);x.value=o[0];add(s,x)});
 s.value=sort;s.onchange=function(){sort=s.value;render()};
 var count=el('span'),g=el('div','grid');count.setAttribute('role','status');add(t,count,s);
 refresh=function(){
  var words=query.toLowerCase().split(/\s+/).filter(Boolean);
  var L=MERCH.filter(function(p){var text=(p.name+' '+p.cat+' '+(TAGS[p.id]||'')).toLowerCase();return words.every(function(q){return text.indexOf(q)>=0})});
  if(sort!=='latest')L.sort(function(a,b){return((a.price||0)-(b.price||0))*(sort==='low'?1:-1)});
  g.textContent='';L.forEach(function(p){add(g,card(p))});
  count.textContent=query?L.length+(L.length===1?' result':' results')+' for \u201c'+query+'\u201d':'Showing 1\u2013'+L.length+' of '+L.length+' results';
 };
 refresh();add(w,t,g,note);
}
var size=null,SIZES=['S','M','L','XL','XXL'];
function fold(title,open){var d=el('details','fold'),sum=el('summary',null,title),anim,isOpen=open;d.open=open;add(d,sum);
 sum.addEventListener('click',function(e){if(!canMove()){isOpen=!d.open;return}
  e.preventDefault();var from=d.offsetHeight;if(anim)anim.cancel();isOpen=!isOpen;
  d.open=isOpen;var to=d.offsetHeight;d.open=true;d.style.overflow='hidden';
  anim=d.animate([{height:from+'px'},{height:to+'px'}],{duration:450,easing:'cubic-bezier(.22,.8,.24,1)'});
  anim.onfinish=function(){d.open=isOpen;d.style.overflow='';anim=null}});
 return d}
function ul(items){var u=el('ul');items.forEach(function(t){add(u,el('li',null,t))});return u}
function guideLink(p,c){return link('#merch/'+p.id+'/size-guide',c,'Size Guide')}
function detail(w,p){
 var grid=el('div','prod nk'),info=el('div'),stage=el('div','stage2');
 var head=el('div','shead');add(head,el('span',null,'Select Size'),guideLink(p,'sg'));
 var sz=el('div','sizes');SIZES.forEach(function(x){var b=btn(size===x?'on':'',x,function(){size=x;note.textContent='';sz.querySelectorAll('button').forEach(function(y){y.classList.toggle('on',y===b);y.setAttribute('aria-pressed',y===b)})});b.setAttribute('aria-pressed',size===x);add(sz,b)});
 var bb=btn('bag','Add to Bag',function(){if(!size&&!p.onesize){note.textContent='Please select a size first.';sz.classList.remove('shake');void sz.offsetWidth;sz.classList.add('shake');return}
  note.textContent='';var chosen=p.onesize?'One Size':size;busy(bb,function(){addBag(p.id,chosen);popup('Added to Bag',p,p.onesize?chosen:'Size '+chosen,[link('#merch/bag','pbtn','View Bag ('+total()+')'),btn('pbtn dark','Checkout',function(e){e.target.textContent='Checkout is not available yet'})])})});
 var f=btn('fav','',function(){if(favs.indexOf(p.id)>=0){toggleFav(p.id);setFav();return}busy(f,function(){toggleFav(p.id);setFav();popup('Added to Favourites',p,'LIGHTHOUSE '+p.cat,[link('#merch/favourites','pbtn dark','View Favourites')])})});function setFav(){var on=favs.indexOf(p.id)>=0;f.textContent='Favourite '+(on?'\u2665':'\u2661');f.setAttribute('aria-pressed',on)}setFav();
 var more=fold('View Product Details',false);more.className='more';add(more,el('p','desc',p.desc));
 var fit=fold('Size & Fit',true),fl=ul([]),li=el('li');add(li,guideLink(p,'u'));add(fl,li);add(fit,fl);
 var del=fold('Delivery and Returns',true);add(del,el('p',null,'Delivery and returns information coming soon.'));
 if(p.onesize){head.hidden=sz.hidden=fit.hidden=true;head.style.display=sz.style.display=fit.style.display='none'}
 add(info,el('div','tag','Pre-order coming soon'),el('h1',null,p.name),el('div','sub','LIGHTHOUSE '+p.cat),el('div','price',rp(p.price)),head,sz,note,bb,f,
  el('p','lead',p.lead),ul(['Colour Shown: '+p.color,'Images are mockups; the actual product may differ slightly']),more,fit,del);
 add(stage,pic(p));
 if(p.photos.length>1){var th=el('div','thumbs');p.photos.forEach(function(_,i){var b=btn(i?'':'on',null,function(){stage.replaceChild(pic(p,i),stage.querySelector('.pic'));th.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)})});add(b,pic(p,i));add(th,b)});add(stage,th)}
 grid.dataset.id=p.id;add(grid,stage,info);add(w,grid);
}
function guide(w){
 add(w,el('h1',null,"Men's tops"),el('p',null,'The measurements on the size chart are body measurements. Scroll horizontally to see more sizes.'),el('h2',null,'Size chart'));
 var rows=[['Size','XXS','XS','S','M','L','XL','XXL','3XL','4XL'],
 ['Chest (cm)','72 - 80','80 - 88','88 - 96','96 - 104','104 - 112','112 - 124','124 - 136','136 - 148','148 - 160'],
 ['Waist (cm)','57 - 65','65 - 73','73 - 81','81 - 89','89 - 97','97 - 109','109 - 121','121 - 133','133 - 145'],
 ['Hip (cm)','72 - 80','80 - 88','88 - 96','96 - 104','104 - 112','112 - 120','120 - 128','128 - 136','136 - 148'],
 ['Height (cm)','< 170'].concat(Array(8).fill('170 - 183'))];
 var box=el('div','chart'),t=el('table');rows.forEach(function(r){var tr=el('tr');r.forEach(function(c,i){add(tr,el(i?'td':'th',null,c))});add(t,tr)});add(box,t);add(w,box);
 add(w,el('h3',null,'Fit tips'),el('p',null,'If you are between two sizes, choose the smaller one for a tighter fit or the larger one for a looser fit. If your chest and waist point to different sizes, follow your chest measurement.'),el('h3',null,'How to measure'),
  ul(['Chest: measure around the fullest part, keeping the tape level.','Waist: measure around the narrowest part.','Hips: measure around the fullest part.']));
}
function bagPage(w){
 var g=el('div','cartgrid'),left=el('div'),sum=el('div'),items=bag.filter(function(i){return prod(i.id)}),sub=0;
 add(left,el('h2',null,'Bag'));if(!items.length)add(left,el('p',null,'There are no items in your bag.'));
 items.forEach(function(it){var p=prod(it.id),row=el('div','item'),a=link('#merch/'+p.id),d=el('div'),top=el('div','line'),q=el('div','qpill');
  sub+=p.price*it.q;add(a,pic(p));
  add(top,el('b',null,p.name),el('b',null,rp(p.price*it.q)));
  add(d,top,el('div','muted','LIGHTHOUSE '+p.cat),el('div','muted',p.color),link('#merch/'+p.id,'u muted',p.onesize?it.size:'Size '+it.size));
  function change(n){if(g.classList.contains('wait'))return;g.classList.add('wait');var gone=it.q+n<1;if(gone)row.classList.add('leave');setTimeout(function(){it.q+=n;if(gone)bag.splice(bag.indexOf(it),1);save();if(g.isConnected)render()},350)}
  var m=btn(null,it.q>1?'\u2212':null,function(){change(-1)});if(it.q<2)add(m,icon('trash'));m.setAttribute('aria-label',it.q>1?'Decrease':'Remove');
  var pl=btn(null,'+',function(){if(it.q<99)change(1)});pl.setAttribute('aria-label','Increase');add(q,m,el('span',null,it.q),pl);
  var h=btn('round',null,function(){toggleFav(p.id);render()}),on=favs.indexOf(p.id)>=0;h.setAttribute('aria-label','Favourite');h.setAttribute('aria-pressed',on);add(h,icon('heart'));
  var act=el('div','acts');add(act,q,h);add(row,a,d,act);add(left,row)});
 if(items.length)add(left,el('p','returns','Returns information coming soon.'));
 add(sum,el('h2',null,'Summary'));
 var has=items.length>0;
 [['Subtotal',has?rp(sub):'\u2014'],['Estimated Delivery & Handling',has?rp(ONGKIR):'\u2014'],['Estimated Duties and Taxes','\u2014'],['Total',has?rp(sub+ONGKIR):'\u2014']].forEach(function(r){var l=el('div',r[0]==='Total'?'line tot':'line');add(l,el('span',null,r[0]),el('span',null,r[1]));add(sum,l)});
 ['Guest Checkout','Member Checkout'].forEach(function(t){var b=btn('co',t,function(){note.textContent='Checkout is not available yet.'});b.disabled=!has;add(sum,b)});
 add(sum,note);add(g,left,sum);add(w,g);
}
function favPage(w){
 add(w,el('h2',null,'Favourites'));var L=favs.map(prod).filter(Boolean);
 if(!L.length){add(w,el('p','empty','Items added to your Favourites will be saved here.'));return}
 var g=el('div','favgrid');L.forEach(function(p){var c=el('div','fc'),a=link('#merch/'+p.id),l=el('div','line');
  add(a,pic(p));zoomLink(a);var timer,toast,h=btn('round',null,function(){
   toggleFav(p.id);var on=favs.indexOf(p.id)>=0;h.setAttribute('aria-pressed',on);c.classList.toggle('gone',!on);clearTimeout(timer);if(toast){toast.remove();toast=null}
   if(on)return;toast=el('div','toast','Removed from favourites ');toast.setAttribute('role','status');add(toast,btn(null,'Undo',function(){h.click()}));add(c,toast);
   timer=setTimeout(function(){if(!c.isConnected||favs.indexOf(p.id)>=0)return;c.classList.add('leave');setTimeout(function(){c.remove();if(!g.children.length&&location.hash==='#merch/favourites')render()},350)},3000)});
  h.setAttribute('aria-label','Toggle favourite');h.setAttribute('aria-pressed','true');add(h,icon('heart'));
  add(l,el('b',null,p.name),el('span',null,rp(p.price)));add(c,a,h,l,el('div','muted','LIGHTHOUSE '+p.cat),btn('outline','Add to Bag',function(){var b=this,pick=el('div','sizes');if(p.onesize){busy(b,function(){addBag(p.id,'One Size');popup('Added to Bag',p,'One Size',[link('#merch/bag','pbtn dark','View Bag ('+total()+')')])});return}pick.setAttribute('role','group');pick.setAttribute('aria-label','Select size');
   SIZES.forEach(function(x){add(pick,btn('',x,function(){pick.replaceWith(b);busy(b,function(){addBag(p.id,x);popup('Added to Bag',p,'Size '+x,[link('#merch/bag','pbtn dark','View Bag ('+total()+')')])})}))});
   b.replaceWith(pick);pick.firstChild.focus({preventScroll:true})}));add(g,c)});
 add(w,g);
}
function render(){
 var h=location.hash.slice(1),on=h==='merch'||h.indexOf('merch/')===0;v.hidden=!on;if(!on)return;
 home.hidden=true;v.textContent='';
 var g=/\/size-guide$/.test(h),k=h.replace(/\/size-guide$/,''),p=MERCH.filter(function(x){return'merch/'+x.id===k})[0],w=el('div','mv'),top=el('div','top');
 add(top,link(g&&p?'#merch/'+p.id:p||h==='merch/bag'||h==='merch/favourites'?'#merch':'#top',null,g&&p?'\u2190 Back to product':p?'\u2190 Merch':'\u2190 Back'),toolbar());
 note=el('p','note');note.setAttribute('role','status');add(w,top);if(h==='merch/bag'){w.classList.add('shop');bagPage(w)}else if(h==='merch/favourites'){w.classList.add('shop');favPage(w)}else if(p&&g){w.classList.add('guide');guide(w)}else if(p)detail(w,p);else list(w);add(v,w);
}
function enter(){render();if(v.hidden)return;var w=v.querySelector('.mv');w.classList.add('in');
 if(location.hash==='#merch/bag'){var g=w.querySelector('.cartgrid'),sk=el('div','skel');for(var i=0;i<6;i++)add(sk,el('i'));g.hidden=true;add(w,sk);setTimeout(function(){sk.remove();g.hidden=false;g.classList.add('in')},600)}}
addEventListener('hashchange',function(){enter();if(!v.hidden)scrollTo({top:0,behavior:'instant'});zoom()});
})();
