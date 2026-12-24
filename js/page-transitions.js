(function(){var v=document.getElementById('events-view'),home=document.getElementById('top'),busy=false,calm=matchMedia('(prefers-reduced-motion: reduce)');
function rise(n){n=n||v;if(!calm.matches&&n.animate)n.animate([{transform:'translateY(100vh)'},{transform:'none'}],{duration:850,easing:'cubic-bezier(.22,.8,.24,1)',fill:'backwards'})}
function sync(){var on=location.hash==='#events',was=!v.hidden;v.hidden=!on;if(!on)return;home.hidden=true;scrollTo({top:0,behavior:'instant'});if(!was&&!busy)rise()}
document.addEventListener('click',function(e){var t=e.target.closest('.tile[data-k="events"],.tile[data-k="merch"]');if(!t||calm.matches||!t.animate)return;
e.preventDefault();e.stopPropagation();if(busy)return;busy=true;
var r=t.getBoundingClientRect(),o=document.createElement('div');o.className='evgx';var k=t.dataset.k;o.textContent=k==='merch'?'Merch':'Events';document.body.appendChild(o);
o.animate([{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:'14px'},{left:'0px',top:'0px',width:innerWidth+'px',height:innerHeight+'px',borderRadius:'0px'}],{duration:650,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=function(){
location.hash=k;setTimeout(function(){sync();if(k==='merch'){scrollTo({top:0,behavior:'instant'});rise(document.getElementById('merch-view'))}else rise(v);o.animate({opacity:[1,0]},{duration:550,fill:'forwards'}).onfinish=function(){o.remove();busy=false}},60)}},true);
/* Back from Merch / Events: kebalikan persis dari transisi buka */
document.addEventListener('click',function(e){var a=e.target.closest('#merch-view a[href="#top"],#events-view a[href="#top"]');if(!a)return;var k=a.closest('#merch-view')?'merch':'events',t=document.getElementById(k),m=document.getElementById(k+'-view');if(calm.matches||!m.animate||e.ctrlKey||e.metaKey||e.shiftKey)return;
e.preventDefault();e.stopPropagation();if(busy)return;busy=true;
var o=document.createElement('div');o.className='evgx';o.textContent=k==='merch'?'Merch':'Events';o.style.cssText='left:0;top:0;width:'+innerWidth+'px;height:'+innerHeight+'px;pointer-events:auto';document.body.appendChild(o);
var drop=m.animate([{transform:'none'},{transform:'translateY(100vh)'}],{duration:850,easing:'cubic-bezier(.76,0,.78,.2)',fill:'forwards'});
o.animate({opacity:[0,1]},{duration:550,delay:300,fill:'both'}).onfinish=function(){
location.hash='top';setTimeout(function(){drop.cancel();t.classList.remove('wait');t.scrollIntoView({block:'center',behavior:'instant'});var r=t.getBoundingClientRect();
o.animate([{left:'0px',top:'0px',width:innerWidth+'px',height:innerHeight+'px',borderRadius:'0px'},{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:'14px'}],{duration:650,easing:'cubic-bezier(.8,0,.3,1)',fill:'forwards'}).onfinish=function(){o.remove();busy=false}},60)}},true);
v.addEventListener('click',function(e){var b=e.target.closest('button');if(b)b.textContent='Details coming soon'});
addEventListener('hashchange',sync);sync()})();
