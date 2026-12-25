/* panel Movies: background foto diganti acak dengan fade */
(function(){
var box=document.getElementById('reel'),photos=[["assets/images/movies/movies-1.webp", 30], ["assets/images/movies/movies-2.webp", 62], ["assets/images/movies/movies-3.webp", 65], ["assets/images/movies/movies-4.webp", 80], ["assets/images/movies/movies-5.webp", 70], ["assets/images/movies/movies-6.webp", 45], ["assets/images/movies/movies-7.webp", 55], ["assets/images/movies/movies-8.webp", 45]],queue=[],last=null;
function next(){
 if(!queue.length){queue=photos.slice();for(var i=queue.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=queue[i];queue[i]=queue[j];queue[j]=t}
  if(queue[queue.length-1]===last)queue.unshift(queue.pop())}
 return last=queue.pop()}
function show(){var p=next(),im=new Image();im.alt='';im.style.objectPosition='50% '+p[1]+'%';
 im.onload=function(){box.appendChild(im);void im.offsetWidth;im.classList.add('on');
  setTimeout(function(){while(box.children.length>1)box.firstElementChild.remove()},1500)};im.src=p[0]}
show();
setInterval(function(){if(!document.hidden&&box.offsetParent)show()},4000);
})();
