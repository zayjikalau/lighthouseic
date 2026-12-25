/* Preview Events jadi roll film. Hanya panel beranda yang bergeser, tiap strip selalu satu arah */
(function(){
function rand(a,b){return a+Math.random()*(b-a)}
[].forEach.call(document.querySelectorAll('#events .evbg,#events-view .mt-prev'),function(box){
  var photos=[].map.call(box.querySelectorAll('img'),function(i){return{src:i.getAttribute('src'),pos:i.style.objectPosition}});
  photos=photos.filter(function(p,i){return photos.findIndex(function(q){return q.src===p.src})===i});
  if(!photos.length)return;
  box.textContent='';box.classList.add('has-film');
  var moving=!!box.closest('#events'),last='';
  function build(){
    var W=box.clientWidth,H=box.clientHeight,size=W+'x'+H;
    if(!W||!H||size===last)return;last=size;
    var h=W<500?80:112,fw=Math.round(h*1.4),step=fw+6,diag=Math.ceil(Math.hypot(W,H));
    var rows=Math.ceil(diag/(h+44))+1,n=Math.ceil(diag/step)+1,period=n*step;
    var film=document.createElement('span');film.className='fm-film';film.style.width=diag+'px';
    for(var r=0;r<rows;r++){
      var strip=document.createElement('span'),reel=document.createElement('span');strip.className='fm-strip';reel.className='fm-reel';
      /* isi ditulis dua kali supaya putarannya tersambung tanpa lompatan */
      for(var k=0;k<n*2;k++){
        var j=k%n,p=photos[(r*4+j)%photos.length],f=document.createElement('span'),img=new Image();
        f.className='fm-frame';f.style.width=fw+'px';f.style.height=h+'px';
        f.dataset.top=(j+1);f.dataset.n=(j+1)+'A \u2192  LIGHTHOUSE 5063 TX';
        img.src=p.src;img.alt='';img.style.objectPosition=p.pos||'50% 35%';
        f.appendChild(img);reel.appendChild(f);
      }
      strip.appendChild(reel);film.appendChild(strip);
      var x=[{transform:'translateX('+period/2+'px)'},{transform:'translateX('+(-period/2)+'px)'}];
      if(moving&&strip.animate){
        var ms=period/rand(28,55)*1000;
        strip.animate(x,{duration:ms,iterations:Infinity,delay:-rand(0,ms),direction:r%2?'reverse':'normal'});
      }else strip.style.transform='translateX('+rand(-period/2,period/2)+'px)';
    }
    box.textContent='';box.appendChild(film);
  }
  if(window.ResizeObserver)new ResizeObserver(build).observe(box);else build();
});
})();
