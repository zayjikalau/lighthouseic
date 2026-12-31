/* Kembang api ulang tahun, hanya di halaman pertama.
   TANGGAL = null: selalu tampil. Isi [bulan, hari], mis. [3, 15], agar hanya tampil pada tanggal itu.
   Pratinjau di tanggal lain: tambahkan ?ultah di alamat. */
(function(){
var TANGGAL=null;
var home=document.getElementById('top'),calm=matchMedia('(prefers-reduced-motion:reduce)');
var WARNA=['#ffe3a1','#ffffff','#ff6b8b','#6bd5ff','#b892ff','#8dffb0'];
var preview=/[?&]ultah\b/.test(location.search),cv,cx,raf=0,w,h,last=0,wait=0,rockets=[],sparks=[];
function today(){if(!TANGGAL)return true;var d=new Date();return d.getMonth()+1===TANGGAL[0]&&d.getDate()===TANGGAL[1]}
function rand(a,b){return a+Math.random()*(b-a)}
function size(){var r=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;cv.width=w*r;cv.height=h*r;cx.setTransform(r,0,0,r,0,0)}
function launch(){var x=rand(.1,.9)*w;rockets.push({x:x,y:h,ty:rand(.12,.45)*h,v:h*rand(.75,1),c:WARNA[Math.random()*WARNA.length|0]})}
function burst(r){var n=w<760?45:80,power=Math.min(w,h)*rand(.28,.45);
for(var i=0;i<n;i++){var a=i/n*6.283+rand(-.08,.08),s=power*(i%4?rand(.75,1):rand(.3,.55));
sparks.push({x:r.x,y:r.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rand(1,1.7),c:r.c})}}
function line(x,y,px,py,c,a,t){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=t;cx.beginPath();cx.moveTo(px,py);cx.lineTo(x,y);cx.stroke()}
function tick(t){var s=Math.min(.05,(t-last)/1000||0);last=t;
/* memudarkan bingkai lama supaya ada jejak, latar tetap tembus pandang */
cx.globalCompositeOperation='destination-out';cx.globalAlpha=1;cx.fillStyle='rgba(0,0,0,'+Math.min(1,s*11)+')';cx.fillRect(0,0,w,h);
cx.globalCompositeOperation='lighter';cx.lineCap='round';
wait-=s;if(wait<=0){launch();if(Math.random()<.3)launch();wait=rand(.45,1.1)}
rockets=rockets.filter(function(r){var py=r.y;r.y-=r.v*s;line(r.x,r.y,r.x,py+8,r.c,.9,2.5);if(r.y>r.ty)return true;burst(r);return false});
sparks=sparks.filter(function(p){var px=p.x,py=p.y,drag=Math.pow(.2,s);p.vx*=drag;p.vy=p.vy*drag+90*s;p.x+=p.vx*s;p.y+=p.vy*s;p.life-=s;
if(p.life<=0)return false;line(p.x,p.y,px,py,p.c,Math.min(1,p.life),2.2);return true});
raf=requestAnimationFrame(tick)}
function start(){cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:15';
document.body.appendChild(cv);cx=cv.getContext('2d');size();addEventListener('resize',size);last=0;wait=0;raf=requestAnimationFrame(tick)}
function stop(){cancelAnimationFrame(raf);removeEventListener('resize',size);cv.remove();cv=null;rockets=[];sparks=[]}
function check(){var want=(preview||today())&&!home.hidden&&!calm.matches;if(want&&!cv)start();else if(!want&&cv)stop()}
new MutationObserver(check).observe(home,{attributes:true,attributeFilter:['hidden']});
if(calm.addEventListener)calm.addEventListener('change',check);
/* tunggu animasi intro selesai */
setTimeout(function(){check();setInterval(check,60000)},2200)})();
