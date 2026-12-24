document.querySelectorAll('#news .vid').forEach(function(a){a.addEventListener('click',function(e){
if(!/^https?:$/.test(location.protocol))return; /* YouTube menolak diputar dari file lokal: buka di tab baru */
e.preventDefault();if(a.querySelector('iframe'))return;
var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.href.split('/').pop()+'?autoplay=1&playsinline=1';
f.title=a.getAttribute('aria-label').replace(/^Watch | on YouTube$/g,'');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
var d=document.createElement('div');d.className='vid';d.appendChild(f);a.replaceWith(d)})});
