/* Tampilan foto besar: panah, thumbnail, tombol keyboard, dan geser di HP */
var openLightbox=(function(){
var d=document.createElement('dialog');d.className='lbx';d.setAttribute('aria-label','Lihat foto');
d.innerHTML='<div class="lbx-stage"><img alt=""></div><div class="lbx-thumbs"></div><button type="button" class="lbx-btn lbx-prev" aria-label="Foto sebelumnya">&#8249;</button><button type="button" class="lbx-btn lbx-next" aria-label="Foto berikutnya">&#8250;</button><button type="button" class="lbx-btn lbx-close" aria-label="Tutup">&times;</button>';
document.body.appendChild(d);
var stage=d.firstChild,pic=stage.firstChild,thumbs=d.children[1],list=[],n=0,title='',x0=null;
function go(i){n=(i+list.length)%list.length;pic.src=list[n];pic.alt=title+' foto '+(n+1);
[].forEach.call(thumbs.children,function(t,k){t.setAttribute('aria-current',k===n)});
var t=thumbs.children[n];thumbs.scrollLeft=t.offsetLeft-thumbs.offsetLeft-thumbs.clientWidth/2+t.offsetWidth/2}
function close(){if(d.open)d.close()}
d.querySelector('.lbx-prev').onclick=function(){go(n-1)};
d.querySelector('.lbx-next').onclick=function(){go(n+1)};
d.querySelector('.lbx-close').onclick=close;
d.addEventListener('click',function(e){if(e.target===d||e.target===stage)close()});
d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(n-1);if(e.key==='ArrowRight')go(n+1)});
stage.addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
stage.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)go(n+(dx<0?1:-1))});
d.addEventListener('close',function(){document.documentElement.style.overflow=''});
addEventListener('hashchange',close);
return function(photos,i,name){list=photos;title=name||'';thumbs.textContent='';
list.forEach(function(src,k){var b=document.createElement('button'),im=new Image();b.type='button';b.setAttribute('aria-label','Foto '+(k+1));im.src=src;im.alt='';b.appendChild(im);b.onclick=function(){go(k)};thumbs.appendChild(b)});
document.documentElement.style.overflow='hidden';d.showModal();go(i)}})();
