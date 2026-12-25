/* Latar panel Events: kolom foto bergulir terus, bergantian ke atas dan ke bawah */
(function(){var t=document.getElementById('events'),g=document.createElement('span');g.className='evbg';g.setAttribute('aria-hidden','true');
/* ambil acak dari semua galeri acara (.mt-grid), jadi foto baru otomatis ikut */
var all=[].slice.call(document.querySelectorAll('.mt-grid img'));
for(var n=all.length-1;n>0;n--){var r=Math.floor(Math.random()*(n+1)),tmp=all[n];all[n]=all[r];all[r]=tmp}
var per=Math.min(8,Math.floor(all.length/6));
for(var c=0;c<6;c++){var col=document.createElement('span'),track=document.createElement('i'),set=all.slice(c*per,(c+1)*per);
/* isi ditulis dua kali supaya putarannya tersambung tanpa jeda */
set.concat(set).forEach(function(x){var i=new Image();i.src=x.src;i.alt='';i.style.objectPosition=x.style.objectPosition;track.appendChild(i)});
track.style.animationDuration=(per*[7,8.5,6.5,9,7.5,8][c])+'s';if(c%2)track.className='down';
col.appendChild(track);g.appendChild(col)}
t.insertBefore(g,t.querySelector('small'))})();
