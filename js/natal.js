/* Salju Natal: hanya aktif tanggal 25 Desember (waktu perangkat). Untuk pratinjau, tambahkan ?natal di alamat. */
(function(){
var preview=/[?&]natal\b/.test(location.search),on=false,cv,cx,raf,flakes=[],w,h,last=0;
var calm=matchMedia('(prefers-reduced-motion:reduce)');
var TARGETS='.tile,.evx,.ev,#memberbtn,.evx button';
function today(){var d=new Date();return d.getMonth()===11&&d.getDate()===25}
function flake(y){return{x:Math.random()*w,y:y,r:1+Math.random()*2.6,v:25+Math.random()*45,p:Math.random()*6.28}}
function size(){var r=devicePixelRatio||1;w=innerWidth;h=innerHeight;cv.width=w*r;cv.height=h*r;cx.setTransform(r,0,0,r,0,0);
flakes=[];for(var i=0,m=Math.min(170,Math.round(w/8));i<m;i++)flakes.push(flake(Math.random()*h))}
function tick(t){var s=Math.min(.05,(t-last)/1000||0);last=t;cx.clearRect(0,0,w,h);cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();
flakes.forEach(function(f,i){f.y+=f.v*s;f.p+=s;f.x+=Math.sin(f.p)*12*s;if(f.y>h+4)flakes[i]=flake(-4);cx.moveTo(f.x+f.r,f.y);cx.arc(f.x,f.y,f.r,0,7)});
cx.fill();raf=requestAnimationFrame(tick)}
function start(){on=true;
[].forEach.call(document.querySelectorAll(TARGETS),function(el){var c=document.createElement('snow-cap'),btn=el.id==='memberbtn'||el.matches('.evx button');
c.setAttribute('aria-hidden','true');if(btn)c.className='small';if(getComputedStyle(el).position==='static')el.classList.add('snow-host');el.appendChild(c)});
var f=document.querySelector('footer'),g=document.createElement('snow-drift');g.setAttribute('aria-hidden','true');f.classList.add('snow-floor');f.appendChild(g);
if(calm.matches)return;
cv=document.createElement('canvas');cv.className='snow-sky';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);cx=cv.getContext('2d');
size();addEventListener('resize',size);raf=requestAnimationFrame(tick)}
function stop(){on=false;cancelAnimationFrame(raf);removeEventListener('resize',size);
[].forEach.call(document.querySelectorAll('snow-cap,snow-drift,.snow-sky'),function(x){x.remove()});
[].forEach.call(document.querySelectorAll('.snow-host,.snow-floor'),function(x){x.classList.remove('snow-host','snow-floor')})}
function check(){var want=preview||today();if(want!==on)want?start():stop()}
check();setInterval(check,60000)})();
