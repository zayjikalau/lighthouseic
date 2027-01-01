/* Kembang api Tahun Baru: hanya tanggal 1 Januari (waktu perangkat) dan hanya di halaman pertama.
   Untuk pratinjau di hari lain, tambahkan ?tahunbaru di alamat. */
(function(){
var home=document.getElementById('top'),preview=/[?&]tahunbaru\b/.test(location.search),
calm=matchMedia('(prefers-reduced-motion:reduce)'),COLORS=['#ffe3a1','#ff6b8a','#6fd3ff','#b98cff','#7dffb0','#ff9f5a','#ffffff'],
on=false,cv,cx,raf,w,h,last,wait,rockets,sparks;
function today(){var d=new Date();return d.getMonth()===0&&d.getDate()===1}
function rand(a,b){return a+Math.random()*(b-a)}
function size(){var r=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;cv.width=w*r;cv.height=h*r;cv.style.height=h+'px';cx.setTransform(r,0,0,r,0,0)}
function launch(){var top=rand(h*.12,h*.45);
rockets.push({tail:[],x:rand(w*.1,w*.9),y:h,top:top,v:Math.sqrt(2*420*(h-top)),c:COLORS[Math.random()*COLORS.length|0]})}
function burst(r){var n=calm.matches?30:w<600?55:90,power=Math.min(320,Math.max(170,w*.28));
for(var i=0;i<n;i++){var a=i/n*6.283+rand(-.06,.06),v=power*(i%3?rand(.8,1):rand(.35,.6));
sparks.push({tail:[],x:r.x,y:r.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rand(1,1.7),c:r.c})}}
/* ekor digambar ulang dari posisi terakhir, jadi tidak meninggalkan bekas samar di layar */
function draw(p,a,t){p.tail.push(p.x,p.y);if(p.tail.length>16)p.tail.splice(0,2);
var q=p.tail,n=q.length;cx.strokeStyle=p.c;cx.lineWidth=t;
for(var i=2;i<n;i+=2){cx.globalAlpha=a*i/(n-2);cx.beginPath();cx.moveTo(q[i-2],q[i-1]);cx.lineTo(q[i],q[i+1]);cx.stroke()}}
function tick(t){var s=Math.min(.033,last?(t-last)/1000:0);last=t;raf=requestAnimationFrame(tick);
cx.clearRect(0,0,w,h);if(scrollY>=h)return; /* sudah ter-scroll lewat: tidak perlu digambar */
cx.globalCompositeOperation='lighter';cx.lineCap='butt';
wait-=s;if(wait<=0){launch();if(!calm.matches&&Math.random()<.3)launch();wait=calm.matches?rand(2.5,3.5):rand(.5,1.2)}
rockets=rockets.filter(function(r){r.v-=420*s;r.y-=r.v*s;draw(r,.9,2.5);
if(r.y<=r.top||r.v<=0){burst(r);return false}return true});
var drag=Math.pow(.2,s);
sparks=sparks.filter(function(p){p.vx*=drag;p.vy=p.vy*drag+110*s;p.x+=p.vx*s;p.y+=p.vy*s;p.life-=s;
if(p.life<=0)return false;draw(p,Math.min(1,p.life),2.2);return true})}
function start(){on=true;rockets=[];sparks=[];last=0;
/* tunggu animasi pembuka selesai */
wait=document.getElementById('intro')&&performance.now()<2600?(2600-performance.now())/1000:.2;
cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:absolute;left:0;top:0;width:100%;pointer-events:none;z-index:15';
document.body.appendChild(cv);cx=cv.getContext('2d');size();addEventListener('resize',size);raf=requestAnimationFrame(tick)}
function stop(){on=false;cancelAnimationFrame(raf);removeEventListener('resize',size);cv.remove()}
function check(){var want=(preview||today())&&!home.hidden;if(want!==on)want?start():stop()}
/* ikut muncul/hilang saat pindah halaman, dan saat tanggal berganti */
new MutationObserver(check).observe(home,{attributes:true,attributeFilter:['hidden']});
addEventListener('hashchange',check);check();setInterval(check,1000)})();
