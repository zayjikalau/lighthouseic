[['meetup-view','mekumo4k','#events/mekumo'],['empatrio-view','empatrio','#events/empatrio'],['karaoke-view','karaoke','#events/karaoke'],['blokm-view','blok m','#events/blokm'],['comifuro23-view','comifuro 23','#events/comifuro23'],['comifuro19-view','comifuro 19','#events/comifuro19']].forEach(function(cfg){var m=document.getElementById(cfg[0]),ev=document.getElementById('events-view'),home=document.getElementById('top'),busy=false,calm=matchMedia('(prefers-reduced-motion: reduce)');
var card=[].filter.call(ev.querySelectorAll('.evx'),function(a){return a.querySelector('h2').textContent.toLowerCase().indexOf(cfg[1])>-1})[0];card.classList.add('mt-card');
var prev=document.createElement('span');prev.className='mt-prev';
/* kolom acak atas-bawah seperti panel Events di halaman awal: geser atas, geser bawah (px), lalu perbandingan tinggi tiga fotonya */
var pics=[].slice.call(m.querySelectorAll('img'),-9);
[[-50,-10,5,7,4],[-10,-60,7,4,6],[-70,-25,4,6,7]].forEach(function(s,c){var col=document.createElement('span');col.style.margin=s[0]+'px 0 '+s[1]+'px';
pics.slice(c*3,c*3+3).forEach(function(x,k){var i=new Image();i.src=x.src;i.alt='';i.style.flexGrow=s[k+2];col.appendChild(i)});prev.appendChild(col)});
card.insertBefore(prev,card.firstChild);
function sync(){var on=location.hash===cfg[2],was=!m.hidden;m.hidden=!on;if(!on)return;home.hidden=true;ev.hidden=true;if(was)return;scrollTo({top:0,behavior:'instant'});
 if(!calm.matches&&m.animate)[].forEach.call(m.querySelectorAll('img'),function(x,i){x.animate([{opacity:0,transform:'translateY(100vh)'},{opacity:1,transform:'none'}],{duration:850,delay:250+i*60,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})}
card.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(busy)return;
 if(calm.matches||!card.animate){location.hash=cfg[2];return}
 busy=true;var r=card.getBoundingClientRect(),g=card.cloneNode(true);g.classList.add('mt-ghost');
 var from={left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:'26px'},to={left:'0px',top:'0px',width:document.documentElement.clientWidth+'px',height:innerHeight+'px',borderRadius:'0px'};
 Object.assign(g.style,from,{minHeight:'0',maxWidth:'none',aspectRatio:'auto',zIndex:1000});
 document.body.appendChild(g);card.style.visibility='hidden';
 g.animate([from,to],{duration:550,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'}).onfinish=function(){
  location.hash=cfg[2];
  g.animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],{duration:700,delay:200,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=function(){g.remove();card.style.visibility='';busy=false}}});
addEventListener('hashchange',sync);sync()});
