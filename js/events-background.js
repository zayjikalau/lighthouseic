(function(){var t=document.getElementById('events'),g=document.createElement('span');g.className='evbg';g.setAttribute('aria-hidden','true');
/* ambil acak dari semua galeri acara (.mt-grid), jadi foto baru otomatis ikut */
var all=[].slice.call(document.querySelectorAll('.mt-grid img'));
for(var n=all.length-1;n>0;n--){var r=Math.floor(Math.random()*(n+1)),tmp=all[n];all[n]=all[r];all[r]=tmp}
all=all.slice(0,18);
/* tiap kolom: geser atas, geser bawah (px), lalu perbandingan tinggi tiga fotonya */
[[-70,-20,5,7,4],[-20,-90,7,4,6],[-110,-30,4,6,7],[-40,-70,6,7,4],[-90,-10,5,4,7],[-10,-110,7,6,4]].forEach(function(s,c){
var col=document.createElement('span');col.style.margin=s[0]+'px 0 '+s[1]+'px';
all.slice(c*3,c*3+3).forEach(function(x,k){var i=new Image();i.src=x.src;i.alt='';i.style.objectPosition=x.style.objectPosition;i.style.flexGrow=s[k+2];col.appendChild(i)});g.appendChild(col)});
t.insertBefore(g,t.querySelector('small'))})();
