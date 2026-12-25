/* panel Music: background foto diganti acak dengan fade */
(function(){
var box=document.getElementById('reel-music'),photos=[["assets/images/music/music-1.webp", 55], ["assets/images/music/music-2.webp", 30], ["assets/images/music/music-3.webp", 40]],queue=[],last=null;
function next(){
 if(!queue.length){queue=photos.slice();for(var i=queue.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=queue[i];queue[i]=queue[j];queue[j]=t}
  if(queue[queue.length-1]===last)queue.unshift(queue.pop())}
 return last=queue.pop()}
function show(){var p=next(),im=new Image();im.alt='';im.style.objectPosition='50% '+p[1]+'%';
 im.onload=function(){box.appendChild(im);void im.offsetWidth;im.classList.add('on');
  setTimeout(function(){while(box.children.length>1)box.firstElementChild.remove()},1500)};im.src=p[0]}
show();
setInterval(function(){if(!document.hidden&&box.offsetParent)show()},4600);
})();
