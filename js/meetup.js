(function(){var m=document.getElementById('meetup-view'),ev=document.getElementById('events-view'),home=document.getElementById('top'),busy=false,calm=matchMedia('(prefers-reduced-motion: reduce)');
var card=[].filter.call(ev.querySelectorAll('.evx'),function(a){return /mekumo4k/i.test(a.querySelector('h2').textContent)})[0];card.classList.add('mt-card');
var prev=document.createElement('span');prev.className='mt-prev';
[].slice.call(m.querySelectorAll('img'),-9).forEach(function(x){var i=new Image();i.src=x.src;i.alt='';prev.appendChild(i)});
card.insertBefore(prev,card.firstChild);
function sync(){var on=location.hash==='#events/mekumo',was=!m.hidden;m.hidden=!on;if(!on)return;home.hidden=true;ev.hidden=true;if(was)return;scrollTo({top:0,behavior:'instant'});
 if(!calm.matches&&m.animate)[].forEach.call(m.querySelectorAll('img'),function(x,i){x.animate([{opacity:0,transform:'translateY(100vh)'},{opacity:1,transform:'none'}],{duration:850,delay:250+i*60,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})}
card.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(busy)return;
 if(calm.matches||!card.animate){location.hash='events/mekumo';return}
 busy=true;var r=card.getBoundingClientRect(),g=card.cloneNode(true);g.classList.add('mt-ghost');
 var from={left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:'26px'},to={left:'0px',top:'0px',width:document.documentElement.clientWidth+'px',height:innerHeight+'px',borderRadius:'0px'};
 Object.assign(g.style,from,{minHeight:'0',maxWidth:'none',aspectRatio:'auto',zIndex:1000});
 document.body.appendChild(g);card.style.visibility='hidden';
 g.animate([from,to],{duration:550,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'}).onfinish=function(){
  location.hash='events/mekumo';
  g.animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],{duration:700,delay:200,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=function(){g.remove();card.style.visibility='';busy=false}}});
addEventListener('hashchange',sync);sync()})();
