(function(){
var root=document.getElementById('lhchat'),tab=root.querySelector('.tab'),list=root.querySelector('ol'),form=root.querySelector('form'),nick=root.querySelector('.nick'),msg=root.querySelector('.msg'),log=[];
/* profil diingat per perangkat: localStorage, dengan cookie sebagai cadangan */
var KEEP=/^lh-chat-(name|color|key)$/;
function bake(k,v){if(KEEP.test(k))document.cookie=k+'='+encodeURIComponent(v)+';max-age=34560000;path=/;SameSite=Lax'+(location.protocol==='https:'?';Secure':'')}
function crumb(k){var m=document.cookie.match('(?:^|; )'+k+'=([^;]*)');try{return m?decodeURIComponent(m[1]):null}catch(e){return null}}
function load(k){var v=null;try{v=localStorage.getItem(k)}catch(e){}
if(KEEP.test(k)){if(v===null){v=crumb(k);if(v!==null)save(k,v)}else bake(k,v)}return v}
function save(k,v){try{localStorage.setItem(k,v)}catch(e){}bake(k,v)}
try{log=JSON.parse(load('lh-chat'))||[]}catch(e){}
nick.value=load('lh-chat-name')||'';
var gear=root.querySelector('.gear'),set=root.querySelector('.set'),sw=root.querySelector('.sw'),pick=sw.querySelector('input'),file=root.querySelector('.file'),note=root.querySelector('.note'),color=load('lh-chat-color')||'#ffffff';
var sv=root.querySelector('.sv'),dot=sv.firstChild,hue=root.querySelector('.hue'),hex=root.querySelector('.hx input'),drop=root.querySelector('.hx button'),sw=root.querySelector('.sw'),H=0,S=0,V=1;
function toHex(){return'#'+[5,3,1].map(function(n){var k=(n+H/60)%6;return('0'+Math.round(255*(V-V*S*Math.max(0,Math.min(k,4-k,1)))).toString(16)).slice(-2)}).join('')}
function fromHex(c){var n=parseInt(c.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255,x=Math.max(r,g,b),d=x-Math.min(r,g,b);V=x;S=x?d/x:0;
if(d)H=60*(x===r?((g-b)/d+6)%6:x===g?(b-r)/d+2:(r-g)/d+4)}
function show(c){color=c;save('lh-chat-color',c);syncProfile();sv.style.backgroundColor='hsl('+H+',100%,50%)';dot.style.left=S*100+'%';dot.style.top=(1-V)*100+'%';hue.value=Math.round(H);
if(document.activeElement!==hex)hex.value=c.slice(1);}
function setColor(c){fromHex(c);show(c)}
function fromSv(){show(toHex())}
function point(e){var r=sv.getBoundingClientRect();S=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));V=1-Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));fromSv()}
sv.addEventListener('pointerdown',function(e){sv.setPointerCapture(e.pointerId);point(e)});
sv.addEventListener('pointermove',function(e){if(sv.hasPointerCapture(e.pointerId))point(e)});
sv.addEventListener('keydown',function(e){var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!d)return;e.preventDefault();S=Math.max(0,Math.min(1,S+d[0]*.02));V=Math.max(0,Math.min(1,V+d[1]*.02));fromSv()});
hue.addEventListener('input',function(){H=+hue.value;fromSv()});
hex.addEventListener('input',function(){var v=hex.value.replace('#','');if(/^[0-9a-f]{6}$/i.test(v))setColor('#'+v.toLowerCase())});
hex.addEventListener('blur',function(){hex.value=color.slice(1)});
if(!window.EyeDropper)drop.hidden=true;else drop.addEventListener('click',function(){new EyeDropper().open().then(function(r){setColor(r.sRGBHex)}).catch(function(){})});
['#cc555a','#312626','#9157c9','#62cccc','#96cc60','#ffffff'].forEach(function(c){var b=add('button');b.type='button';b.style.background=c;b.setAttribute('aria-label','Name color '+c);b.addEventListener('click',function(){setColor(c)});sw.appendChild(b)});
nick.addEventListener('change',function(){var n=nick.value.trim();if(!validName(n)){nick.value=load('lh-chat-name')||'';return}save('lh-chat-name',n);syncProfile()});
var smile=root.querySelector('.smile'),emo=root.querySelector('.emo');
function panel(box,btn){var open=box.hidden;set.hidden=emo.hidden=menu.hidden=sheet.hidden=true;att.setAttribute('aria-expanded',false);gear.setAttribute('aria-expanded',false);smile.setAttribute('aria-expanded',false);box.hidden=!open;btn.setAttribute('aria-expanded',open);if(open&&(box===menu||box===emo))box.style.bottom=(box.offsetParent.clientHeight-form.offsetTop+6)+'px'}
document.addEventListener('click',function(e){[[menu,att],[emo,smile]].forEach(function(x){if(x[0]===emo&&ed&&ed.smile.contains(e.target))return;if(!x[0].hidden&&!x[0].contains(e.target)&&!x[1].contains(e.target)){x[0].hidden=true;x[1].setAttribute('aria-expanded',false)}})},true);
gear.addEventListener('click',function(){panel(set,gear)});
smile.addEventListener('click',function(){if(emoFor!==msg)emo.hidden=true;emoFor=msg;panel(emo,smile)});
'😀 😂 🤣 😊 😍 😎 🤔 😅 😭 😡 🥲 😴 👍 👎 🙏 👏 🔥 ❤️ 💀 🎉 🎮 ⚔️ 🏆 👀'.split(' ').forEach(function(c){var b=add('button',null,c);b.type='button';b.addEventListener('click',function(){var f=ed&&emoFor===ed.input?ed.input:msg;if(f.value.length+c.length<=f.maxLength)f.setRangeText(c,f.selectionStart,f.selectionEnd,'end');f.focus();if(f!==msg)fit()});emo.appendChild(b)});
var API='/api/chat',rev=0,busy=false,again=false,mine={},editing=null,ed=null,emoFor=msg,pt,
key=load('lh-chat-key');if(!key){key=Array.from(crypto.getRandomValues(new Uint8Array(24)),function(b){return b.toString(16).padStart(2,'0')}).join('');save('lh-chat-key',key)}
log.forEach(function(m){if(m.id&&m.mine)mine[m.id]=m.mine});log=[];
var stick=true,catching=false,read=+load('lh-chat-read')||0;
function atBottom(){return list.scrollHeight-list.scrollTop-list.clientHeight<60}
function redraw(bottom){var y=list.scrollTop,end=bottom||atBottom();stick=end;draw();if(!end)list.scrollTop=y}
/* slide up untuk pesan baru, slide down untuk pesan yang dihapus */
function animated(fn){if(!root.classList.contains('open')||document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches){fn();return}
var old={};list.querySelectorAll(':scope>li[data-id]').forEach(function(li){old[li.dataset.id]={li:li,r:li.getBoundingClientRect()}});
fn();var ease={duration:260,easing:'cubic-bezier(.2,.8,.2,1)'};
list.querySelectorAll(':scope>li[data-id]').forEach(function(li){var o=old[li.dataset.id];delete old[li.dataset.id];
if(!o){li.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],ease);return}
var dy=o.r.top-li.getBoundingClientRect().top;if(Math.abs(dy)>1)li.animate([{transform:'translateY('+dy+'px)'},{transform:'none'}],ease)});
var box=list.getBoundingClientRect(),base=root.getBoundingClientRect();
Object.keys(old).forEach(function(id){var o=old[id];
if(!log.every(function(m){return String(m.id)!==id})||o.r.bottom<box.top||o.r.top>box.bottom)return;
var clip=add('div','ghost'),li=o.li;clip.setAttribute('aria-hidden','true');li.removeAttribute('data-id');li.classList.remove('show','flash');
clip.style.cssText='left:'+(box.left-base.left)+'px;top:'+(box.top-base.top)+'px;width:'+box.width+'px;height:'+box.height+'px';
li.style.top=(o.r.top-box.top)+'px';clip.appendChild(li);root.querySelector('.pane').appendChild(clip);
li.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(36px)'}],ease).onfinish=function(){clip.remove()}})}
/* bar "new messages" */
var ubar=add('div','unread'),uin=add('div'),ujump=add('button','ujump'),umark=add('button','umark');ubar.hidden=true;ujump.type=umark.type='button';
umark.innerHTML='<span>Mark As Read</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.2 1.1 4.2 3 5.600V21l4-2.300c1 .200 2 .300 3 .300 5.500 0 10-3.600 10-8S17.500 3 12 3z"/><path class="ck" d="M8 11l3 3 5-6"/></svg>';
uin.appendChild(ujump);uin.appendChild(umark);ubar.appendChild(uin);list.parentNode.insertBefore(ubar,list);
function lastId(){return log.reduce(function(a,m){return Math.max(a,m.id||0)},0)}
function unread(){return log.filter(function(m){return m.id>read&&!m.own&&parse(m).k!=='rx'})}
function badge(){var u=unread();ubar.hidden=!u.length;if(!u.length)return;var d=new Date(u[0].t);
ujump.textContent=u.length+' new message'+(u.length>1?'s':'')+' since '+(d.toDateString()===new Date().toDateString()?'':d.getDate()+'/'+(d.getMonth()+1)+' ')+('0'+d.getHours()).slice(-2)+'.'+('0'+d.getMinutes()).slice(-2)}
function markRead(){read=lastId();save('lh-chat-read',read);badge()}
umark.addEventListener('click',markRead);
ujump.addEventListener('click',function(){var u=unread()[0],li=u&&list.querySelector('li[data-id="'+u.id+'"]');if(!li)return;li.scrollIntoView({block:'start',behavior:'smooth'});li.classList.remove('flash');void li.offsetWidth;li.classList.add('flash')});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&root.classList.contains('open')){catching=true;pull()}});
function pull(){if(busy){again=true;return}busy=true;
fetch(API+'?after='+rev,{cache:'no-store',headers:{'X-Key':key}}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
if(note.textContent==='Chat server is unreachable.')note.textContent='';
var first=!rev;rev=d.rev;if(!d.rows.length)return;
var seen=!catching&&!document.hidden&&root.classList.contains('open')&&atBottom()&&!unread().length;
d.rows.forEach(function(m){var i=log.findIndex(function(o){return o.id===m.id});
if(m.gone){if(i>=0)log.splice(i,1);if(editing===m.id)dropEdit();return}
if(i>=0){m.mine=log[i].mine;log[i]=m}else{if(mine[m.id])m.mine=mine[m.id];log.push(m)}});
log.sort(function(a,b){return a.id-b.id});log=log.slice(-100);
if(first){if(!load('lh-chat-read')||read>lastId())markRead()}else if(seen)markRead();
if(first)redraw(true);else animated(redraw);badge()
}).catch(function(){note.textContent='Chat server is unreachable.'}).then(function(){busy=false;if(again){again=false;pull()}else catching=false})}
function send(method,x,fail){var s=JSON.stringify(x);
if(s.length>(window.LH_FILE_MAX?window.LH_FILE_MAX*1.4:1000000)){note.textContent='Too large to send (about 700 KB max).';if(x.m&&!msg.value)msg.value=x.m;return Promise.resolve(false)}
note.textContent='';return fetch(API,{method:method,headers:{'Content-Type':'application/json','X-Key':key},body:s}).then(function(r){if(r.ok){pull();return true}return r.json().then(function(d){throw d.error})}).catch(function(e){note.textContent=typeof e==='string'?e:fail;if(method==='POST'&&x.m&&!msg.value)msg.value=x.m;return false})}
function post(x){x.n=nick.value.trim()||'Guest';x.c=color;return send('POST',x,'Message was not sent. Try again.')}
function syncProfile(){clearTimeout(pt);pt=setTimeout(function(){var n=nick.value.trim()||'Guest';
send('PUT',{n:n,c:color},'Profile was not updated.')},600)}
/* edit pesan langsung di daftar chat */
function fit(){var t=ed.input;t.style.height='auto';t.style.height=t.scrollHeight+'px'}
function dropEdit(){if(ed&&emoFor===ed.input){emo.hidden=true;emoFor=msg}editing=null;ed=null;note.textContent=''}
function stopEdit(){dropEdit();redraw();msg.focus()}
function startEdit(m,text){setReply(null);dropEdit();emo.hidden=menu.hidden=set.hidden=true;
var p=parse(m),box=add('div','edit'),row=add('div','ebox'),t=add('textarea'),s=add('button','esm'),hint=add('div','ehint');
editing=m.id;editHead=p.k?MK+p.k+':'+p.v+'\n':'';
t.rows=1;t.maxLength=500;t.value=text==null?p.t:text;t.setAttribute('aria-label','Edit message');t.setAttribute('enterkeyhint','done');
s.type='button';s.setAttribute('aria-label','Emoji');s.innerHTML=smile.innerHTML;
function link(label,fn){var b=add('button',null,label);b.type='button';b.addEventListener('click',fn);return b}
[document.createTextNode('escape to '),link('cancel',stopEdit),document.createTextNode(' \u2022 enter to '),link('save',saveEdit)].forEach(function(n){hint.appendChild(n)});
row.appendChild(t);row.appendChild(s);box.appendChild(row);box.appendChild(hint);ed={box:box,input:t,smile:s,was:p.t};
t.addEventListener('input',fit);
t.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();saveEdit()}});
s.addEventListener('click',function(){if(emoFor!==t)emo.hidden=true;emoFor=t;emo.hidden=!emo.hidden;if(emo.hidden)return;
var pane=emo.offsetParent.getBoundingClientRect(),a=row.getBoundingClientRect(),top=a.top-pane.top-emo.offsetHeight-6;
if(top<6)top=a.bottom-pane.top+6;emo.style.bottom=(pane.height-top-emo.offsetHeight)+'px'});
redraw();t.focus();t.setSelectionRange(t.value.length,t.value.length);box.scrollIntoView({block:'nearest'})}
function find(id){return log.filter(function(x){return x.id===id})[0]}
function saveEdit(){var text=ed.input.value.trim(),id=editing,m=find(id);
if(!text){note.textContent='Message cannot be empty. Press Esc to cancel.';return}
if(!m||text===ed.was){stopEdit();return}
var next=editHead+text,old=m.m,oldEd=m.ed;m.m=next;m.ed=1;stopEdit();
send('PATCH',{id:id,m:next},'Message was not edited.').then(function(ok){if(ok)return;var x=find(id);if(!x)return;
var why=note.textContent;x.m=old;x.ed=oldEd;if(editing===null){startEdit(x,text);note.textContent=why}else redraw()})}
var replying=null,editHead='',pending={},opened=null;
var MK='\u2063',RX=/^\u2063(re|fw|rx):([^\n]*)(?:\n([\s\S]*))?$/;
function parse(m){var r=RX.exec(m.m||'');return r?{k:r[1],v:r[2],t:r[3]||''}:{k:'',v:'',t:m.m||''}}
function snip(m){var t=parse(m).t;return t?t.slice(0,80):m.img?'Image':m.au?'Voice message':m.file?m.fn:m.q?'Poll: '+m.q:''}
var rbar=add('div','rbar'),rtxt=add('span'),rx0=add('button',null,'✕');rx0.type='button';rx0.setAttribute('aria-label','Cancel reply');rbar.hidden=true;rbar.appendChild(rtxt);rbar.appendChild(rx0);form.parentNode.insertBefore(rbar,form);
function setReply(m){if(m&&editing!==null)stopEdit();replying=m?m.id:null;rbar.hidden=!m;if(m){rtxt.textContent='Replying to '+(m.n||'Guest');msg.focus()}}
rx0.addEventListener('click',function(){setReply(null)});
function forward(m,b){if(!b.dataset.sure){b.dataset.sure=1;note.textContent='Click forward again to send it to this room.';return}
note.textContent='';delete b.dataset.sure;var p=parse(m);
if(p.t)post({m:MK+'fw:'+(p.k==='fw'?p.v:m.n||'Guest')+'\n'+p.t});else if(m.img)post({img:m.img});else if(m.au)post({au:m.au});else if(m.file)post({file:m.file,fn:m.fn,fs:m.fs});if(p.t&&(m.img||m.file))post(m.img?{img:m.img}:{file:m.file,fn:m.fn,fs:m.fs})}
function react(id,e){var k=id+e;if(pending[k])return;
var mine=log.filter(function(x){return x.own&&x.m===MK+'rx:'+id+':'+e})[0];
pending[k]=1;setTimeout(function(){delete pending[k]},900);
if(mine)send('DELETE',{id:mine.id},'Reaction was not removed.');else post({m:MK+'rx:'+id+':'+e})}
var pick=add('div','pick');pick.hidden=true;root.appendChild(pick);
'❤️ 🔥 🤮 😂 😭 👍 👎 🖕 😍 😮 😡 💀 🎉 👀 🙏 👏'.split(' ').forEach(function(c){var b=add('button',null,c);b.type='button';b.addEventListener('click',function(){react(+pick.dataset.id,c);pick.hidden=true});pick.appendChild(b)});
function openPick(id,at){var r=root.getBoundingClientRect(),a=at.getBoundingClientRect();pick.dataset.id=id;pick.hidden=false;
pick.style.left=Math.max(6,Math.min(a.right-r.left-pick.offsetWidth,r.width-pick.offsetWidth-6))+'px';
pick.style.top=Math.max(6,Math.min(a.bottom-r.top+6,r.height-pick.offsetHeight-6))+'px'}
document.addEventListener('click',function(e){if(!pick.contains(e.target))pick.hidden=true});
function tools(m,li){var bar=add('div','tools');
function t(txt,label,fn){var b=add('button',null,txt);b.type='button';b.title=label;b.setAttribute('aria-label',label);b.addEventListener('click',function(e){e.stopPropagation();fn(b)});bar.appendChild(b)}
['❤️','🔥','🤮'].forEach(function(c){t(c,'React '+c,function(){react(m.id,c)})});
t('☺','Add reaction',function(b){openPick(m.id,b)});
t('↩','Reply',function(){setReply(m)});
if(!m.q)t('↪','Forward',function(b){forward(m,b)});
if(m.own)t('⋯','Edit or delete',function(b){var r=b.getBoundingClientRect();openCtx(m,r.left,r.bottom)});
li.appendChild(bar)}
list.addEventListener('click',function(e){if(e.target.closest('button,a,input,textarea,.edit'))return;var li=e.target.closest('li[data-id]');if(!li)return;var was=li.classList.contains('show');list.querySelectorAll('li.show').forEach(function(x){x.classList.remove('show')});opened=was?null:li.dataset.id;if(!was)li.classList.add('show')});
function submitText(text){markRead();if(replying!==null){text=MK+'re:'+replying+'\n'+text;setReply(null)}post({m:text})}
var ctx=add('div','ctx');ctx.hidden=true;root.appendChild(ctx);
function openCtx(m,x,y){ctx.textContent='';
function item(label,fn){var b=add('button',null,label);b.type='button';b.addEventListener('click',function(e){e.stopPropagation();fn(b)});ctx.appendChild(b)}
if(parse(m).t)item('Edit message',function(){ctx.hidden=true;startEdit(m)});
item('Delete message',function(b){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Click again to delete';return}ctx.hidden=true;send('DELETE',{id:m.id},'Message was not deleted.')});
ctx.hidden=false;var r=root.getBoundingClientRect();
ctx.style.left=Math.max(4,Math.min(x-r.left,r.width-ctx.offsetWidth-8))+'px';ctx.style.top=Math.max(4,Math.min(y-r.top,r.height-ctx.offsetHeight-8))+'px'}
document.addEventListener('click',function(e){if(!ctx.contains(e.target))ctx.hidden=true});
list.addEventListener('scroll',function(){ctx.hidden=true},{passive:true});
root.addEventListener('keydown',function(e){if(e.key==='Escape'&&(editing!==null||replying!==null||!ctx.hidden||!pick.hidden)){e.stopImmediatePropagation();if(editing!==null&&!emo.hidden&&emoFor!==msg){emo.hidden=true;ed.input.focus();return}ctx.hidden=pick.hidden=true;setReply(null);if(editing!==null)stopEdit()}});
setInterval(function(){if(root.classList.contains('open')&&!document.hidden)pull()},3000);
tab.addEventListener('click',function(){catching=true;pull()});pull();
var FMAX=window.LH_FILE_MAX||700000,MAXN=10,staged=[],sending=false;
var tray=add('div','tray');tray.hidden=true;form.parentNode.insertBefore(tray,form);
function sizeText(n){return n<1024?n+' B':n<1048576?(n/1024).toFixed(2)+' KB':(n/1048576).toFixed(2)+' MB'}
function shrink(f,done){var url=URL.createObjectURL(f),im=new Image();
im.onload=function(){var k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);done(c.toDataURL('image/webp',.8))};
im.onerror=function(){URL.revokeObjectURL(url);done(null)};im.src=url}
function stage(files,now){var jobs=[];note.textContent='';
[].slice.call(files).forEach(function(f){
if(staged.length>=MAXN){note.textContent='Up to '+MAXN+' files per message.';return}
var img=/^image\/(png|jpe?g|webp|gif|bmp|avif)$/.test(f.type);
if(!img&&f.size>FMAX){note.textContent=f.name+' is too large (max '+sizeText(FMAX)+').';return}
var it={name:f.name,size:f.size,img:img,data:null};staged.push(it);
jobs.push(new Promise(function(ok){function got(u){if(u)it.data=u;else{var i=staged.indexOf(it);if(i>=0)staged.splice(i,1);note.textContent=f.name+' could not be opened.'}drawTray();ok()}
if(img&&f.type!=='image/gif')shrink(f,got);else readData(f,got)}))});
drawTray();it0();if(now)Promise.all(jobs).then(function(){form.requestSubmit()})}
function it0(){msg.focus()}
var look=add('dialog','lb');root.appendChild(look);look.addEventListener('click',function(e){if(e.target===look||e.target.tagName==='IMG')look.close()});look.addEventListener('close',function(){players.forEach(function(o){if(look.contains(o))o.au.pause()})});look.addEventListener('keydown',function(e){e.stopPropagation()});
function tb(label,path,fn,cls){var b=add('button',cls);b.type='button';b.title=label;b.setAttribute('aria-label',label);b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';b.addEventListener('click',fn);return b}
function fileIcon(audio){return '<svg class="fi" viewBox="0 0 30 40" aria-hidden="true"><path class="f1" d="M3 0h17l10 10v27a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z"/><path class="f2" d="M20 0l10 10h-7a3 3 0 0 1-3-3z"/>'+(audio?'<path class="f3" d="M6 20h4l6-5v18l-6-5H6z"/><path class="w" d="M19 20q3 4 0 8M22 17q5 7 0 14"/>':'<path class="w" d="M7 19h16M7 25h16M7 31h10"/>')+'</svg>'}
function isAudio(n,u){return /^data:audio\//.test(u||'')||/\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i.test(n)}
function peek(it){look.textContent='';if(it.img){var b=new Image();b.src=it.data;b.alt=it.name;look.appendChild(b)}
else if(isAudio(it.name,it.data))look.appendChild(audioCard({file:it.data,fn:it.name,fs:it.size}));
else{var c=add('div','au');c.appendChild(add('b',null,it.name));c.appendChild(add('div',null,sizeText(it.size)));look.appendChild(c)}
look.showModal()}
function drawTray(){tray.textContent='';tray.hidden=!staged.length;
staged.forEach(function(it){var card=add('div','tc'),bar=add('div','tb'),th=add('div','tprev');
if(it.img&&it.data){var im=new Image();im.src=it.data;im.alt=it.name;th.appendChild(im);
}
else th.innerHTML=fileIcon(isAudio(it.name,it.data));
bar.appendChild(tb('Preview','M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',function(){if(it.data)peek(it)}));
var name=add('span','tn',it.name);
bar.appendChild(tb('Rename','M4 20h4L19 9l-4-4L4 16zM13 7l4 4',function(){var inp=add('input','tn');inp.value=it.name;inp.setAttribute('aria-label','File name');
function ok(){it.name=inp.value.trim()||it.name;drawTray()}
inp.addEventListener('blur',ok);inp.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Enter'){e.preventDefault();inp.blur()}});card.replaceChild(inp,name);inp.focus()}));
bar.appendChild(tb('Remove','M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',function(){staged.splice(staged.indexOf(it),1);drawTray()},'rm'));
card.appendChild(bar);card.appendChild(th);card.appendChild(name);tray.appendChild(card)})}
function sendStaged(text){if(staged.some(function(i){return!i.data})){note.textContent='Still loading the files. Press Enter again.';return false}
if(sending)return false;sending=true;var list0=staged.splice(0);drawTray();markRead();
if(replying!==null){text=MK+'re:'+replying+'\n'+text;setReply(null)}
(function next(i){if(i>=list0.length){sending=false;return}var it=list0[i],x=it.img?{img:it.data}:{file:it.data,fn:it.name,fs:it.size};
if(!i&&text)x.m=text;
post(x).then(function(ok){if(ok){next(i+1);return}sending=false;staged=list0.slice(i).concat(staged);drawTray()})})(0);return true}
var drop2=add('div','dz');drop2.hidden=true;var inner=add('div');drop2.appendChild(inner);
inner.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h9l5 5v15H6zM14 2v6h6M9 18l3-4 2 2 1-1 2 3z"/></svg><b>Upload to THE LIGHTHOUSE</b><span>You can add comments before uploading.<br>Hold shift to upload directly.</span>';
root.querySelector('.pane').appendChild(drop2);
function hasFiles(e){return e.dataTransfer&&[].indexOf.call(e.dataTransfer.types,'Files')>=0}
['dragenter','dragover'].forEach(function(n){root.addEventListener(n,function(e){if(!hasFiles(e))return;e.preventDefault();e.dataTransfer.dropEffect='copy';drop2.hidden=!gate.hidden})});
root.addEventListener('dragleave',function(e){if(!root.contains(e.relatedTarget))drop2.hidden=true});
root.addEventListener('drop',function(e){if(!hasFiles(e))return;e.preventDefault();drop2.hidden=true;if(gate.hidden)stage(e.dataTransfer.files,e.shiftKey)});
document.addEventListener('dragend',function(){drop2.hidden=true});
file.multiple=true;file.removeAttribute('accept');
file.addEventListener('change',function(){stage(file.files);file.value=''});
msg.addEventListener('paste',function(e){var f=e.clipboardData&&e.clipboardData.files;if(f&&f.length){e.preventDefault();stage(f)}});
function add(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function draw(){var typing=ed&&document.activeElement===ed.input;list.textContent='';
var vis=[],rs={};log.forEach(function(m){var p=parse(m);if(p.k!=='rx'){vis.push(m);return}var a=p.v.split(':'),g=rs[a[0]]||(rs[a[0]]={});(g[a[1]]||(g[a[1]]=[])).push(m)});
if(!vis.length)list.appendChild(add('li','empty','No messages yet. Say hello!'));
var prev=null;vis.forEach(function(m){var p=parse(m),li=add('li'),body=add('div'),d=new Date(m.t);
var name=m.n||'Guest',b=add('b',null,name),av=add('span','av',name.charAt(0).toUpperCase());b.style.color=av.style.color=m.c||'#ffffff';
if(p.k==='re'){var o=log.filter(function(x){return String(x.id)===p.v})[0],q=add('button','quote');q.type='button';q.appendChild(add('i'));li.classList.add('reply');
if(o){if(o.own&&!m.own)li.classList.add('tagged');var on=o.n||'Guest',mi=add('span','mini',on.charAt(0).toUpperCase()),who=add('b',null,'@'+on);mi.style.color=who.style.color=o.c||'#ffffff';q.appendChild(mi);q.appendChild(who);q.appendChild(add('span','qt',snip(o)))}else q.appendChild(add('span','qt','Original message was deleted'));
q.addEventListener('click',function(){var t=list.querySelector('li[data-id="'+p.v+'"]');if(!t)return;t.scrollIntoView({block:'center',behavior:'smooth'});t.classList.remove('flash');void t.offsetWidth;t.classList.add('flash')});li.appendChild(q)}
body.appendChild(b);body.appendChild(add('time',null,(d.toDateString()===new Date().toDateString()?'':d.getDate()+'/'+(d.getMonth()+1)+' ')+('0'+d.getHours()).slice(-2)+'.'+('0'+d.getMinutes()).slice(-2)));
if(m.id)li.dataset.id=m.id;
if(p.k==='fw')body.appendChild(add('small','fwd','↪ Forwarded from '+p.v));
if(ed&&m.id===editing){li.classList.add('editing');body.appendChild(ed.box)}
else if(p.t){var tx=add('div',null,p.t);if(m.ed)tx.appendChild(add('small','ed',' (edited)'));body.appendChild(tx)}
if(m.img){var im=new Image();im.alt='Image from '+name;im.onload=function(){if(stick)list.scrollTop=list.scrollHeight};im.src=m.img;body.appendChild(im)}
extra(m,body);
var g=rs[m.id];if(g){var row=add('div','rx');Object.keys(g).forEach(function(e){var c=add('button',g[e].some(function(x){return x.own})?'me':'',e+' '+g[e].length);c.type='button';c.title=g[e].map(function(x){return x.n}).join(', ');c.addEventListener('click',function(){react(m.id,e)});row.appendChild(c)});body.appendChild(row)}
if(prev&&!p.t&&!p.k&&(m.img||m.file)&&prev.n===m.n&&prev.c===m.c&&!!prev.own===!!m.own&&m.t-prev.t<20000){li.classList.add('cont');b.remove();var tm=body.querySelector('time');if(tm)tm.remove()}prev=m;
li.appendChild(av);li.appendChild(body);if(m.id&&m.id!==editing){tools(m,li);if(opened===String(m.id))li.classList.add('show')}list.appendChild(li)});
if(ed&&ed.box.isConnected){fit();if(typing)ed.input.focus({preventScroll:true})}
list.scrollTop=list.scrollHeight}
/* wajib isi nickname sebelum bisa chat */
function validName(n){return !!n&&n.toLowerCase()!=='guest'}
var pane=root.querySelector('.pane'),gate=add('form','gate'),gin=add('input'),gbtn=add('button',null,'Join chat'),ghead=add('b',null,'THE LIGHTHOUSE'),glab=add('label',null,'Choose a nickname so others know who you are.');
gin.id=glab.htmlFor='lhgate';gin.maxLength=24;gin.placeholder='Nickname';gin.autocomplete='off';gbtn.type='submit';gbtn.disabled=true;
[ghead,glab,gin,gbtn].forEach(function(e){gate.appendChild(e)});gate.hidden=validName(nick.value.trim());pane.appendChild(gate);
if(gate.hidden&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});
/* nama yang diisi di tab lain langsung dipakai di sini */
window.addEventListener('storage',function(e){if(e.key!=='lh-chat-name'||!validName(e.newValue))return;nick.value=e.newValue;gate.hidden=true;lock()});
function lock(){[].forEach.call(pane.children,function(c){if(c!==gate)c.inert=!gate.hidden})}
gin.addEventListener('input',function(){gbtn.disabled=!validName(gin.value.trim())});
gate.addEventListener('submit',function(e){e.preventDefault();var n=gin.value.trim();if(!validName(n))return;nick.value=n;save('lh-chat-name',n);if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});gate.hidden=true;lock();syncProfile();msg.focus()});
function toggle(o){root.classList.toggle('open',o);lock();if(o&&!gate.hidden)setTimeout(function(){gin.focus()},320);document.documentElement.classList.toggle('lc-open',o);tab.setAttribute('aria-expanded',o);tab.setAttribute('aria-label',o?'Close chat':'Open chat');if(o)list.scrollTop=list.scrollHeight}
tab.addEventListener('click',function(){toggle(!root.classList.contains('open'))});
root.addEventListener('keydown',function(e){if(e.key==='Escape'){toggle(false);tab.focus()}});
form.addEventListener('submit',function(e){e.preventDefault();var m=msg.value.trim();if(staged.length){if(sendStaged(m))msg.value='';return}if(!m)return;msg.value='';note.textContent='';submitText(m)});
form.addEventListener('keydown',function(e){if(e.target===msg&&e.key==='Enter'&&!e.isComposing){e.preventDefault();form.requestSubmit()}});
var att=root.querySelector('.att'),menu=root.querySelector('.menu'),sheet=root.querySelector('.sheet');
att.addEventListener('click',function(){panel(menu,att)});
function keep(){try{localStorage.setItem('lh-chat',JSON.stringify(log))}catch(e){note.textContent='Browser storage is full or blocked, so this will be lost on reload.'}}
function readData(blob,done){var r=new FileReader();r.onload=function(){done(r.result)};r.readAsDataURL(blob)}
function btn(label,fn){var b=add('button','go',label);b.type='button';b.addEventListener('click',fn);return b}
var rec=null,actx=null,players=new Map();
var ICON={play:'M8 5v14l11-7z',pause:'M7 5h4v14H7zM13 5h4v14h-4z',stop:'M6 6h12v12H6z',trash:'M9 3h6l1 2h4v2H4V5h4zM6 9h12l-1 12H7zm4 2v8h1v-8zm3 0v8h1v-8z',send:'M3 4l19 8-19 8 3-8zm3 8h8',vol:'M4 9v6h4l5 4V5L8 9zm12-1a5 5 0 0 1 0 8z',off:'M4 9v6h4l5 4V5L8 9zm11 1 1-1 2 2 2-2 1 1-2 2 2 2-1 1-2-2-2 2-1-1 2-2z'};
function icon(b,n){b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>'}
function vbtn(cls,label,name,fn){var b=add('button',cls);b.type='button';b.setAttribute('aria-label',label);icon(b,name);b.addEventListener('click',fn);return b}
function audio(){return actx||(actx=new(window.AudioContext||window.webkitAudioContext)())}
function clock(s){s=Math.floor(s||0);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function player(src){var ui=players.get(src);if(ui)return ui;
var au=new Audio(src),len=0,rates=[1,1.5,2],r=0;ui=add('div','vp');players.set(src,ui);
var play=vbtn('pl','Play voice message','play',function(){if(au.paused){players.forEach(function(o){if(o!==ui)o.au.pause()});au.play()}else au.pause()});
var wave=add('span','wv'),time=add('span','tm','0:00'),bars=[];for(var i=0;i<28;i++){var s=add('i');s.style.height='3px';wave.appendChild(s);bars.push(s)}
var speed=add('button','sp','1X');speed.type='button';speed.setAttribute('aria-label','Playback speed');speed.addEventListener('click',function(){r=(r+1)%3;au.playbackRate=au.defaultPlaybackRate=rates[r];speed.textContent=rates[r]+'X'});
var vol=vbtn('vl','Mute','vol',function(){au.muted=!au.muted;icon(vol,au.muted?'off':'vol');vol.setAttribute('aria-label',au.muted?'Unmute':'Mute')});
function paint(){var total=len||(isFinite(au.duration)?au.duration:0),done=total?au.currentTime/total:0;bars.forEach(function(s,i){s.classList.toggle('on',i/bars.length<done)});time.textContent=clock(au.paused&&!au.currentTime?total:au.currentTime)}
au.addEventListener('play',function(){icon(play,'pause')});au.addEventListener('pause',function(){icon(play,'play')});
['timeupdate','loadedmetadata','ended'].forEach(function(n){au.addEventListener(n,function(){if(n==='ended')au.currentTime=0;paint()})});
wave.addEventListener('click',function(e){var x=wave.getBoundingClientRect();if(len)au.currentTime=len*(e.clientX-x.left)/x.width});
[play,wave,time,speed,vol].forEach(function(e){ui.appendChild(e)});ui.au=au;
try{var raw=atob(src.slice(src.indexOf(',')+1)),buf=new Uint8Array(raw.length);for(var j=0;j<raw.length;j++)buf[j]=raw.charCodeAt(j);
audio().decodeAudioData(buf.buffer,function(d){len=d.duration;var c=d.getChannelData(0),step=Math.floor(c.length/bars.length),peaks=bars.map(function(_,i){var m=0;for(var k=i*step;k<(i+1)*step;k+=50)m=Math.max(m,Math.abs(c[k]));return m}),top=Math.max.apply(null,peaks)||1;
bars.forEach(function(s,i){s.style.height=3+Math.round(peaks[i]/top*17)+'px'});paint()},function(){})}catch(e){}
return ui}
function voice(){menu.hidden=true;att.setAttribute('aria-expanded',false);if(rec)return;
if(!navigator.mediaDevices||!window.MediaRecorder){note.textContent='Voice recording is not available here.';return}
navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){var parts=[],then='drop',raf,start=Date.now(),last=0;rec=new MediaRecorder(st,{audioBitsPerSecond:32000});
var ctx=audio(),src=ctx.createMediaStreamSource(st),an=ctx.createAnalyser();ctx.resume();an.fftSize=512;src.connect(an);var data=new Uint8Array(an.fftSize);
var wave=add('span','wv live'),dot=add('span','dot'),time=add('span','tm','0:00'),bars=[];for(var i=0;i<36;i++){var s=add('i');s.style.height='3px';wave.appendChild(s);bars.push(s)}
function close(){sheet.hidden=true;sheet.classList.remove('rec');sheet.textContent='';form.style.display='';rec=null}
function end(what){then=what;clearTimeout(limit);if(rec&&rec.state!=='inactive')rec.stop()}
function tick(){var now=Date.now();time.textContent=clock((now-start)/1000);
if(now-last>80){last=now;an.getByteTimeDomainData(data);var m=0;data.forEach(function(v){m=Math.max(m,Math.abs(v-128))});
bars.forEach(function(s,i){s.style.height=i<bars.length-1?bars[i+1].style.height:3+Math.min(19,Math.round(m/3))+'px'})}
raf=requestAnimationFrame(tick)}
rec.ondataavailable=function(e){parts.push(e.data)};
rec.onstop=function(){cancelAnimationFrame(raf);src.disconnect();st.getTracks().forEach(function(t){t.stop()});
if(then==='drop'){close();return}
readData(new Blob(parts,{type:rec.mimeType}),function(u){if(then==='send'){close();post({au:u});return}
var p=player(u);function done(){p.au.pause();players.delete(u);close()}
sheet.textContent='';sheet.appendChild(p);sheet.appendChild(vbtn('tr','Delete recording','trash',done));sheet.appendChild(vbtn('sd','Send voice message','send',function(){done();post({au:u})}))})};
var limit=setTimeout(function(){end('keep')},60000);
sheet.textContent='';[vbtn('st','Stop recording','stop',function(){end('keep')}),wave,dot,time,vbtn('tr','Delete recording','trash',function(){end('drop')}),vbtn('sd','Send voice message','send',function(){end('send')})].forEach(function(e){sheet.appendChild(e)});
set.hidden=emo.hidden=true;sheet.classList.add('rec');sheet.hidden=false;form.style.display='none';rec.start();tick()}).catch(function(){note.textContent='Microphone access was not allowed.'})}
[['Upload a File','M14 3H6v18h12V7zM12 17v-6M9 14l3-3 3 3',function(){menu.hidden=true;file.click()}],
['Create Poll','M4 6h16M4 12h10M4 18h6',function(){menu.hidden=true;att.setAttribute('aria-expanded',false);openPoll()}],
['Record Voice Message','M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3',voice]
].forEach(function(x){var b=add('button');b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+x[1]+'"/></svg>';b.appendChild(add('span',null,x[0]));b.addEventListener('click',function(){note.textContent='';x[2]()});menu.appendChild(b)});
function audioCard(m){var key='a:'+m.file,ui=players.get(key);if(ui)return ui;
var au=new Audio(m.file);au.preload='metadata';ui=add('div','au');ui.au=au;players.set(key,ui);
var head=add('div','ah'),a=add('a','',m.fn),info=add('div');a.href=m.file;a.download=m.fn;info.appendChild(a);info.appendChild(add('small',null,sizeText(m.fs||Math.floor(m.file.length*3/4))));head.innerHTML=fileIcon(true);head.appendChild(info);
var row=add('div','ac'),play=vbtn('pl','Play '+m.fn,'play',function(){if(au.paused){players.forEach(function(o){if(o!==ui)o.au.pause()});au.play().catch(function(){note.textContent='This audio format cannot be played here.'})}else au.pause()}),time=add('span','tm','-:-- / -:--'),seek=add('input');
seek.type='range';seek.min=0;seek.max=1000;seek.value=0;seek.setAttribute('aria-label','Seek');
var vol=vbtn('vl','Mute','vol',function(){au.muted=!au.muted;icon(vol,au.muted?'off':'vol');vol.setAttribute('aria-label',au.muted?'Unmute':'Mute')});
function paint(){var d=isFinite(au.duration)?au.duration:0;time.textContent=d?clock(au.currentTime)+' / '+clock(d):'-:-- / -:--';seek.value=d?au.currentTime/d*1000:0;seek.style.setProperty('--p',seek.value/10+'%')}
seek.addEventListener('input',function(){if(isFinite(au.duration))au.currentTime=au.duration*seek.value/1000;paint()});
au.addEventListener('play',function(){icon(play,'pause')});au.addEventListener('pause',function(){icon(play,'play')});
['timeupdate','loadedmetadata','durationchange','ended'].forEach(function(n){au.addEventListener(n,paint)});
[play,time,seek,vol].forEach(function(e){row.appendChild(e)});ui.appendChild(head);ui.appendChild(row);return ui}
function extra(m,body){
if(m.file&&(/^data:audio\//.test(m.file)||/\.(mp3|wav|ogg|m4a|aac|flac|opus)$/i.test(m.fn)))body.appendChild(audioCard(m));
else if(m.file){var a=add('a','fc'),t=add('span'),n=m.fs||Math.floor((m.file.length-m.file.indexOf(',')-1)*3/4),zip=/\.(zip|rar|7z|gz|tar)$/i.test(m.fn);a.href=m.file;a.download=m.fn;
a.innerHTML='<svg viewBox="0 0 30 40" aria-hidden="true"><path fill="#f2f2f3" d="M3 0h17l10 10v27a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z"/><path fill="#b4b4ba" d="M20 0l10 10H23a3 3 0 0 1-3-3z"/><path fill="none" stroke="#55555c" stroke-width="'+(zip?'4" stroke-dasharray="3 2" d="M9 2v24M9 29v6':'2.5" d="M7 19h16M7 25h16M7 31h10')+'"/></svg>';
t.appendChild(add('span','fn',m.fn));t.appendChild(add('small',null,n<1024?n+' B':n<1048576?(n/1024).toFixed(2)+' KB':(n/1048576).toFixed(2)+' MB'));a.appendChild(t);body.appendChild(a)}
if(m.au)body.appendChild(player(m.au));
if(m.q)body.appendChild(pollCard(m))}
log=log.filter(function(m){return !m.th});
log.forEach(function(m){if(m.q&&typeof m.o[0]==='string'){m.mine=m.v>=0?[m.v]:null;m.o=m.o.map(function(t){return{t:t}});m.end=m.t+864e5;delete m.v}});
var views=new WeakMap();
function pollCard(m){var st=views.get(m)||{sel:(m.mine||[]).slice(),show:false};views.set(m,st);
var card=add('div','poll'),left=m.end-Date.now(),done=left<=0,res=done||!!m.mine||st.show,total=m.mine?m.mine.length:0;
card.appendChild(add('b','pq',m.q));card.appendChild(add('small',null,m.multi?'Select one or more answers':'Select one answer'));
var opts=m.o.map(function(o,i){var b=add('button','po'),on=st.sel.indexOf(i)>=0,pct=m.mine&&m.mine.indexOf(i)>=0?Math.round(100/total):0;b.type='button';b.setAttribute('aria-pressed',on);b.disabled=res;
if(res)b.style.backgroundImage='linear-gradient(90deg,#3a3a40 '+pct+'%,transparent '+pct+'%)';
b.appendChild(add('span',null,(o.e?o.e+' ':'')+o.t));b.appendChild(res?add('span',null,pct+'%'):add('i',m.multi?'sq':null));
b.addEventListener('click',function(){var at=st.sel.indexOf(i);if(at>=0)st.sel.splice(at,1);else{if(!m.multi)st.sel=[];st.sel.push(i)}draw0()});card.appendChild(b);return b});
var foot=add('div','pf');foot.appendChild(add('small',null,(m.mine?'1 vote':'0 votes')+'  •  '+(done?'Poll closed':left>=36e5?Math.floor(left/36e5)+'h left':Math.ceil(left/6e4)+'m left')));
function act(label,cls,fn){var b=add('button',cls,label);b.type='button';b.addEventListener('click',fn);foot.appendChild(b);return b}
if(!done){if(m.mine)act('Remove vote','lk',function(){m.mine=null;st.sel=[];keep();draw0()});
else{act(st.show?'Back to vote':'Show results','lk',function(){st.show=!st.show;draw0()});if(!st.show)act('Vote','vt',function(){if(Date.now()<m.end){m.mine=st.sel.slice();keep()}draw0()}).disabled=!st.sel.length}}
card.appendChild(foot);return card}
function draw0(){var y=list.scrollTop;draw();list.scrollTop=y}
var dlg=add('dialog','pd');
dlg.innerHTML='<div class="hd"><b>Create a Poll</b><button type="button" class="x" aria-label="Close">✕</button></div><label>Question<input class="q" maxlength="300" placeholder="What question do you want to ask?"></label><small class="cnt"></small><span>Answers</span><div class="ans"></div><button type="button" class="more">+ Add another answer</button><label>Duration<select><option value="1">1 hour</option><option value="4">4 hours</option><option value="8">8 hours</option><option value="24" selected>24 hours</option><option value="72">3 days</option><option value="168">1 week</option></select></label><div class="er" role="alert"></div><div class="pf"><label class="mu"><input type="checkbox"> Allow Multiple Answers</label><button type="button" class="post">Post</button></div>';
root.appendChild(dlg);
function q(x){return dlg.querySelector(x)}
var ans=q('.ans');
function answer(){if(ans.children.length>=10)return;var row=add('div','ar'),e=add('button',null,'☺'),i=add('input'),del=add('button',null,'🗑'),pick=add('div','ep');
e.type=del.type='button';e.setAttribute('aria-label','Choose emoji');del.setAttribute('aria-label','Delete answer');i.placeholder='Type your answer';i.setAttribute('aria-label','Answer');i.maxLength=55;pick.hidden=true;
'👍 👎 😂 😍 🔥 ❤️ 🎮 ✅ ❌'.split(' ').forEach(function(c){var b=add('button',null,c);b.type='button';b.addEventListener('click',function(){e.textContent=c;e.dataset.e=c;pick.hidden=true;i.focus()});pick.appendChild(b)});
e.addEventListener('click',function(){pick.hidden=!pick.hidden});
del.addEventListener('click',function(){if(ans.children.length>2){row.remove();q('.more').disabled=false}else{i.value='';e.textContent='☺';delete e.dataset.e}});
row.appendChild(e);row.appendChild(i);row.appendChild(del);row.appendChild(pick);ans.appendChild(row);q('.more').disabled=ans.children.length>=10}
function count(){q('.cnt').textContent=q('.q').value.length+' / 300'}
function openPoll(){q('.q').value='';q('select').value='24';q('[type=checkbox]').checked=false;q('.er').textContent='';ans.textContent='';answer();answer();count();dlg.showModal();q('.q').focus()}
q('.q').addEventListener('input',count);
q('.more').addEventListener('click',answer);
q('.x').addEventListener('click',function(){dlg.close()});
dlg.addEventListener('keydown',function(e){e.stopPropagation()});
q('.post').addEventListener('click',function(){var t=q('.q').value.trim(),o=[];ans.querySelectorAll('.ar').forEach(function(r){var v=r.querySelector('input').value.trim();if(v)o.push({t:v,e:r.querySelector('button').dataset.e||''})});
if(!t||o.length<2){q('.er').textContent='Add a question and at least two answers.';return}
post({q:t,o:o,multi:q('[type=checkbox]').checked,end:Date.now()+q('select').value*36e5,mine:null});dlg.close()});
draw();setColor(color);
})();

/* ketuk tombol kirim tanpa menutup keyboard HP */
(function(){var b=document.querySelector('#lhchat form .kirim');if(b)b.addEventListener('pointerdown',function(e){e.preventDefault()})})();
