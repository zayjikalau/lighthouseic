(function(){
var root=document.getElementById('lhchat'),tab=root.querySelector('.tab'),list=root.querySelector('ol'),form=root.querySelector('form'),nick=root.querySelector('.nick'),msg=root.querySelector('.msg'),log=[];
function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}
try{log=JSON.parse(load('lh-chat'))||[]}catch(e){}
nick.value=load('lh-chat-name')||'';
var gear=root.querySelector('.gear'),set=root.querySelector('.set'),sw=root.querySelector('.sw'),pick=sw.querySelector('input'),file=root.querySelector('.file'),note=root.querySelector('.note'),color=load('lh-chat-color')||'#ffffff';
var sv=root.querySelector('.sv'),dot=sv.firstChild,hue=root.querySelector('.hue'),hex=root.querySelector('.hx input'),drop=root.querySelector('.hx button'),sw=root.querySelector('.sw'),H=0,S=0,V=1;
function toHex(){return'#'+[5,3,1].map(function(n){var k=(n+H/60)%6;return('0'+Math.round(255*(V-V*S*Math.max(0,Math.min(k,4-k,1)))).toString(16)).slice(-2)}).join('')}
function fromHex(c){var n=parseInt(c.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255,x=Math.max(r,g,b),d=x-Math.min(r,g,b);V=x;S=x?d/x:0;
if(d)H=60*(x===r?((g-b)/d+6)%6:x===g?(b-r)/d+2:(r-g)/d+4)}
function show(c){color=c;save('lh-chat-color',c);sv.style.backgroundColor='hsl('+H+',100%,50%)';dot.style.left=S*100+'%';dot.style.top=(1-V)*100+'%';hue.value=Math.round(H);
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
nick.addEventListener('input',function(){save('lh-chat-name',nick.value.trim());draw()});
var smile=root.querySelector('.smile'),emo=root.querySelector('.emo');
function panel(box,btn){var open=box.hidden;set.hidden=emo.hidden=menu.hidden=sheet.hidden=true;att.setAttribute('aria-expanded',false);gear.setAttribute('aria-expanded',false);smile.setAttribute('aria-expanded',false);box.hidden=!open;btn.setAttribute('aria-expanded',open)}
gear.addEventListener('click',function(){panel(set,gear)});
smile.addEventListener('click',function(){panel(emo,smile)});
'😀 😂 🤣 😊 😍 😎 🤔 😅 😭 😡 🥲 😴 👍 👎 🙏 👏 🔥 ❤️ 💀 🎉 🎮 ⚔️ 🏆 👀'.split(' ').forEach(function(c){var b=add('button',null,c);b.type='button';b.addEventListener('click',function(){msg.setRangeText(c,msg.selectionStart,msg.selectionEnd,'end');msg.focus()});emo.appendChild(b)});
var API='/api/chat',lastId=0,busy=false,mine={};
log.forEach(function(m){if(m.id&&m.mine)mine[m.id]=m.mine});log=[];
function pull(){if(busy)return Promise.resolve();busy=true;
return fetch(API+'?after='+lastId,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(a){
if(note.textContent==='Chat server is unreachable.')note.textContent='';
if(!a.length)return;a.forEach(function(m){if(mine[m.id])m.mine=mine[m.id];log.push(m);lastId=m.id});log=log.slice(-100);draw()
}).catch(function(){note.textContent='Chat server is unreachable.'}).then(function(){busy=false})}
function post(x){x.n=nick.value.trim()||'Guest';x.c=color;var s=JSON.stringify(x);
if(s.length>1000000){note.textContent='Too large to send (about 700 KB max).';return}
note.textContent='';fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:s}).then(function(r){if(!r.ok)throw 0;return pull()}).catch(function(){note.textContent='Message was not sent. Try again.';if(x.m&&!msg.value)msg.value=x.m})}
setInterval(function(){if(root.classList.contains('open')&&!document.hidden)pull()},3000);
tab.addEventListener('click',function(){pull()});pull();
function sendImage(f){if(!f||f.type.indexOf('image/')!==0)return;var url=URL.createObjectURL(f),im=new Image();
im.onload=function(){var k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);post({img:c.toDataURL('image/webp',.8)})};
im.onerror=function(){URL.revokeObjectURL(url);note.textContent='That image could not be opened.'};im.src=url}

file.addEventListener('change',function(){sendFile(file.files[0]);file.value=''});
msg.addEventListener('paste',function(e){var f=e.clipboardData&&e.clipboardData.files[0];if(f){e.preventDefault();sendImage(f)}});
function add(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function draw(){list.textContent='';
if(!log.length)list.appendChild(add('li','empty','No messages yet. Say hello!'));
log.forEach(function(m){var li=add('li'),body=add('div'),d=new Date(m.t);
var name=m.n||'Guest',b=add('b',null,name),av=add('span','av',name.charAt(0).toUpperCase());b.style.color=av.style.color=m.c||'#ffffff';
body.appendChild(b);body.appendChild(add('time',null,(d.toDateString()===new Date().toDateString()?'':d.getDate()+'/'+(d.getMonth()+1)+' ')+('0'+d.getHours()).slice(-2)+'.'+('0'+d.getMinutes()).slice(-2)));
if(m.m)body.appendChild(add('div',null,m.m));
if(m.img){var im=new Image();im.alt='Image from '+name;im.onload=function(){list.scrollTop=list.scrollHeight};im.src=m.img;body.appendChild(im)}
extra(m,body);li.appendChild(av);li.appendChild(body);list.appendChild(li)});
list.scrollTop=list.scrollHeight}
function toggle(o){root.classList.toggle('open',o);document.documentElement.classList.toggle('lc-open',o);tab.setAttribute('aria-expanded',o);tab.setAttribute('aria-label',o?'Close chat':'Open chat');if(o)list.scrollTop=list.scrollHeight}
tab.addEventListener('click',function(){toggle(!root.classList.contains('open'))});
root.addEventListener('keydown',function(e){if(e.key==='Escape'){toggle(false);tab.focus()}});
form.addEventListener('submit',function(e){e.preventDefault();var m=msg.value.trim();if(!m)return;msg.value='';post({m:m})});
form.addEventListener('keydown',function(e){if(e.target===msg&&e.key==='Enter'&&!e.isComposing){e.preventDefault();form.requestSubmit()}});
var att=root.querySelector('.att'),menu=root.querySelector('.menu'),sheet=root.querySelector('.sheet');
att.addEventListener('click',function(){panel(menu,att)});
function keep(){try{localStorage.setItem('lh-chat',JSON.stringify(log))}catch(e){note.textContent='Browser storage is full or blocked, so this will be lost on reload.'}}
function readData(blob,done){var r=new FileReader();r.onload=function(){done(r.result)};r.readAsDataURL(blob)}
function sendFile(f){if(!f)return;if(f.type.indexOf('image/')===0){sendImage(f);return}
if(f.size>1500000){note.textContent='Files must be under 1.5 MB.';return}readData(f,function(u){post({file:u,fn:f.name,fs:f.size})})}
function btn(label,fn){var b=add('button','go',label);b.type='button';b.addEventListener('click',fn);return b}
var rec=null;
function voice(){menu.hidden=true;
if(!navigator.mediaDevices||!window.MediaRecorder){note.textContent='Voice recording is not available here.';return}
navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){var parts=[],send=false;rec=new MediaRecorder(st);
rec.ondataavailable=function(e){parts.push(e.data)};
rec.onstop=function(){st.getTracks().forEach(function(t){t.stop()});sheet.hidden=true;clearTimeout(limit);if(send)readData(new Blob(parts,{type:rec.mimeType}),function(u){post({au:u})});rec=null};
var limit=setTimeout(function(){send=true;rec.stop()},60000);
sheet.textContent='';sheet.appendChild(add('span',null,'Recording… (60 seconds max)'));sheet.appendChild(btn('Stop and send',function(){send=true;rec.stop()}));sheet.appendChild(btn('Cancel',function(){rec.stop()}));sheet.hidden=false;rec.start()}).catch(function(){note.textContent='Microphone access was not allowed.'})}
[['Upload a File','M14 3H6v18h12V7zM12 17v-6M9 14l3-3 3 3',function(){menu.hidden=true;file.click()}],
['Create Poll','M4 6h16M4 12h10M4 18h6',function(){menu.hidden=true;att.setAttribute('aria-expanded',false);openPoll()}],
['Record Voice Message','M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3',voice]
].forEach(function(x){var b=add('button');b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+x[1]+'"/></svg>';b.appendChild(add('span',null,x[0]));b.addEventListener('click',function(){note.textContent='';x[2]()});menu.appendChild(b)});
function extra(m,body){
if(m.file){var a=add('a','fc'),t=add('span'),n=m.fs||Math.floor((m.file.length-m.file.indexOf(',')-1)*3/4),zip=/\.(zip|rar|7z|gz|tar)$/i.test(m.fn);a.href=m.file;a.download=m.fn;
a.innerHTML='<svg viewBox="0 0 30 40" aria-hidden="true"><path fill="#f2f2f3" d="M3 0h17l10 10v27a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z"/><path fill="#b4b4ba" d="M20 0l10 10H23a3 3 0 0 1-3-3z"/><path fill="none" stroke="#55555c" stroke-width="'+(zip?'4" stroke-dasharray="3 2" d="M9 2v24M9 29v6':'2.5" d="M7 19h16M7 25h16M7 31h10')+'"/></svg>';
t.appendChild(add('span','fn',m.fn));t.appendChild(add('small',null,n<1024?n+' B':n<1048576?(n/1024).toFixed(2)+' KB':(n/1048576).toFixed(2)+' MB'));a.appendChild(t);body.appendChild(a)}
if(m.au){var au=add('audio');au.controls=true;au.src=m.au;body.appendChild(au)}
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
