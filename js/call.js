(function(){
var API='/api/call',chat=document.getElementById('lhchat');if(!chat)return;
var ICON={phone:'M6 3l3 5-2 2c1.500 3 4 5.500 7 7l2-2 5 3-1 3c-9 1-17-7-17-17z',cam:'M3 6h12v12H3zm13 4 5-3v10l-5-3z',camoff:'M3 6h12v12H3zm13 4 5-3v10l-5-3zM3 3l1.500-1.500 17 19L20 22z',mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 7v3h-2v-3a7 7 0 0 1-6-7z',micoff:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 7v3h-2v-3a7 7 0 0 1-6-7zM3 3l1.500-1.500 17 19L20 22z',screen:'M2 4h20v13H2zm10 2-4 4h3v5h2v-5h3zM8 19h8v2H8z',end:'M12 9c5 0 8 2 10 4l-3 4-4-2v-3a11 11 0 0 0-6 0v3l-4 2-3-4c2-2 5-4 10-4z',min:'M5 17h14v2H5zM8 7l4 4 4-4 1.500 1.500L12 14 6.500 8.500z',full:'M3 3h7v2H5v5H3zm11 0h7v7h-2V5h-5zM3 14h2v5h5v2H3zm16 0h2v7h-7v-2h5z'};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function svg(n){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>'}
function button(c,label,icon,fn){var b=el('button',c);b.type='button';b.title=label;b.setAttribute('aria-label',label);b.innerHTML=svg(icon);b.addEventListener('click',fn);return b}
function look(b,icon,label,on){if(b.dataset.i!==icon){b.dataset.i=icon;b.innerHTML=svg(icon)}b.title=label;b.setAttribute('aria-label',label);b.classList.toggle('on',!!on)}
function load(k){try{return localStorage.getItem(k)||''}catch(e){return''}}

var head=el('div','chead'),title=el('b',null,'THE LIGHTHOUSE'),count=el('small'),err=el('p','cerr');
var info=el('div');info.appendChild(title);info.appendChild(count);head.appendChild(info);
head.appendChild(button('','Start voice call','phone',function(){join(false)}));head.appendChild(button('','Start video call','cam',function(){join(true)}));
var pane=chat.querySelector('.pane');pane.insertBefore(err,pane.firstChild);pane.insertBefore(head,err);

var page=el('div','call'),top_=el('div','ctop','THE LIGHTHOUSE'),grid=el('div','cgrid'),bar=el('div','cbar'),msg=el('div','cmsg'),sound=el('div'),mini=el('div','cmini');
page.hidden=mini.hidden=sound.hidden=true;
var micB=button('','Mute','mic',toggleMic),camB=button('','Turn on camera','camoff',toggleCam),shareB=button('','Share screen','screen',toggleScreen),endB=button('end','Leave call','end',leave);
var side=el('div','cside');var minB=button('','Minimize','min',function(){minimize(true)});minB.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:miter"><path d="M3 3l6 6M9 4v5H4M21 3l-6 6M15 4v5h5M3 21l6-6M4 15h5v5M21 21l-6-6M20 15h-5v5"/></svg>';side.appendChild(minB);
[micB,camB,shareB,endB].forEach(function(b){bar.appendChild(b)});
[top_,msg,grid,bar,side].forEach(function(e){page.appendChild(e)});
var back=el('button','mback','← THE LIGHTHOUSE');back.type='button';back.addEventListener('click',function(){minimize(false)});
var stage=el('div','mstage'),mv=el('video'),mav=el('span','av'),foot=el('div','mfoot'),who=el('span','mwho'),eye=el('span','meye');
mv.autoplay=mv.playsInline=mv.muted=true;stage.appendChild(mv);stage.appendChild(mav);stage.addEventListener('click',function(){minimize(false)});
var miniMic=button('','Mute','mic',toggleMic),miniShare=button('','Share screen','screen',toggleScreen);
[who,eye,miniMic,miniShare,button('end','Leave call','end',leave)].forEach(function(e){foot.appendChild(e)});
[back,stage,foot].forEach(function(e){mini.appendChild(e)});
var drag=null;back.addEventListener('pointerdown',function(e){var r=mini.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,l:r.left,t:r.top,m:false};back.setPointerCapture(e.pointerId)});
back.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.m&&Math.abs(dx)+Math.abs(dy)<6)return;drag.m=true;
mini.style.left=Math.max(4,Math.min(drag.l+dx,innerWidth-mini.offsetWidth-4))+'px';mini.style.top=Math.max(4,Math.min(drag.t+dy,innerHeight-mini.offsetHeight-4))+'px';mini.style.bottom='auto'});
back.addEventListener('click',function(e){if(drag&&drag.m)e.stopImmediatePropagation();drag=null},true);
[page,mini,sound].forEach(function(e){document.body.appendChild(e)});

var me=null,streams={},peers={},list=[],tiles={},queue=[],ICE=null,timer,busy=false,joining=false,failed=0;
function fail(t){msg.textContent=err.textContent=t}
var outT;function minimize(on){if(document.fullscreenElement)document.exitFullscreen();clearTimeout(outT);
if(on){mini.hidden=false;page.classList.add('out');outT=setTimeout(function(){page.hidden=true;page.classList.remove('out')},260);render()}
else{page.classList.remove('out');page.hidden=false;mini.hidden=true}}
function key(){return load('lh-chat-key')}
function track(k){var s=streams[k==='screenAudio'?'screen':k];if(!s)return null;var t=k==='mic'||k==='screenAudio'?s.getAudioTracks()[0]:s.getVideoTracks()[0];return t||null}
var KINDS=['mic','cam','screen','screenAudio'];
function refresh(){Object.keys(peers).forEach(function(id){var p=peers[id];p.tx.forEach(function(t,i){t.sender.replaceTrack(track(KINDS[i])).catch(function(){})})});
var muted=!(track('mic')&&track('mic').enabled);[micB,miniMic].forEach(function(b){look(b,muted?'micoff':'mic',muted?'Unmute':'Mute',muted)});
look(camB,streams.cam?'cam':'camoff',streams.cam?'Turn off camera':'Turn on camera',streams.cam);[shareB,miniShare].forEach(function(x){look(x,'screen',streams.screen?'Stop Sharing':'Share Your Screen',streams.screen)});[micB,camB,shareB].forEach(function(x){x.title=''});miniShare.hidden=!!streams.screen;mGear.hidden=mStop.hidden=!streams.screen;if(!streams.screen&&popBy===mGear)closePop();render();poll()}
function stop(k){if(k==='mic'&&raw){raw.getTracks().forEach(function(t){t.stop()});raw=null}if(streams[k]){streams[k].getTracks().forEach(function(t){t.onended=null;t.stop()});delete streams[k]}}
function media(c){return navigator.mediaDevices.getUserMedia(c)}
function camC(){var h=S.camHD?720:360,v={width:{ideal:h*16/9},height:{ideal:h},frameRate:{max:24}};if(S.cam)v.deviceId={ideal:S.cam};return v}
function getCam(){return media({video:camC()}).then(function(s){if(!me){s.getTracks().forEach(function(t){t.stop()});return}stop('cam');streams.cam=s;refresh()}).catch(function(){fail('Camera access was not allowed.')})}
function toggleMic(){if(S.deaf){S.deaf=false;var d=track('mic');if(d)d.enabled=!S.ptt;refresh();return}var t=track('mic');if(t){t.enabled=!t.enabled;refresh();return}
openMic().then(function(){if(me){fail('');refresh()}}).catch(function(){fail('Microphone access was not allowed.')})}
function toggleCam(){if(streams.cam){stop('cam');refresh()}else getCam()}
function toggleScreen(){if(streams.screen){stop('screen');refresh();return}openShare()}

function join(video){if(me){minimize(false);if(video&&!streams.cam)getCam();return}
if(joining)return;if(!window.RTCPeerConnection||!navigator.mediaDevices){fail('Calls are not supported in this browser.');return}
if(!key()){fail('Reload the page and try again.');return}joining=true;fail('');
openMic().catch(function(){msg.textContent='Microphone is off: access was not allowed.'}).then(function(){
joining=false;me=Array.from(crypto.getRandomValues(new Uint8Array(12)),function(b){return b.toString(16).padStart(2,'0')}).join('');failed=0;page.hidden=false;mini.hidden=true;refresh();timer=setInterval(poll,1500);if(video)getCam()})}
function leave(){if(!me)return;closePop();closeShare();send({id:me,leave:true}).catch(function(){});me=null;clearInterval(timer);Object.keys(peers).forEach(drop);['mic','cam','screen'].forEach(stop);list=[];queue=[];ICE=null;grid.textContent='';tiles={};sound.textContent='';if(document.fullscreenElement)document.exitFullscreen();page.hidden=mini.hidden=true;watch()}
addEventListener('pagehide',leave);
function send(body){return fetch(API,{method:'POST',keepalive:!!body.leave,headers:{'Content-Type':'application/json','X-Key':key()},body:JSON.stringify(body)})}

function connect(id){var pc=new RTCPeerConnection({iceServers:ICE||[{urls:['stun:stun.cloudflare.com:3478','stun:stun.l.google.com:19302']}]}),p=peers[id]={pc:pc,tx:[],ice:[],chain:Promise.resolve()};
pc.onicecandidate=function(e){if(e.candidate)queue.push({to:id,data:{ice:e.candidate}})};
pc.ontrack=function(){render()};pc.onconnectionstatechange=function(){if(pc.connectionState==='failed')msg.textContent='Could not connect to someone. Their network may block direct calls.';render()};
if(me<id){KINDS.forEach(function(k,i){var t=pc.addTransceiver(i===0||i===3?'audio':'video',{direction:'sendrecv'});p.tx.push(t);t.sender.replaceTrack(track(k))});
p.chain=pc.createOffer().then(function(o){return pc.setLocalDescription(o)}).then(function(){queue.push({to:id,data:{sdp:pc.localDescription}})})}
return p}
function signal(from,d){var p=peers[from]||connect(from),pc=p.pc;p.chain=p.chain.then(function(){
if(d.ice){if(!pc.remoteDescription){p.ice.push(d.ice);return}return pc.addIceCandidate(d.ice)}
return pc.setRemoteDescription(d.sdp).then(function(){p.ice.splice(0).forEach(function(c){pc.addIceCandidate(c)});if(d.sdp.type!=='offer')return;
p.tx=pc.getTransceivers();return Promise.all(p.tx.map(function(t,i){t.direction='sendrecv';return t.sender.replaceTrack(track(KINDS[i]))})).then(function(){return pc.createAnswer()}).then(function(a){return pc.setLocalDescription(a)}).then(function(){queue.push({to:from,data:{sdp:pc.localDescription}})})})}).catch(function(e){console.warn(e)})}
function drop(id){peers[id].pc.close();delete peers[id]}
function poll(){if(!me||busy)return;busy=true;var id=me,out=queue.splice(0,100),t=track('mic');
send({id:id,name:load('lh-chat-name'),color:load('lh-chat-color'),mic:!!(t&&t.enabled),cam:!!streams.cam,screen:!!streams.screen,send:out,needIce:!ICE}).then(function(r){return r.json().then(function(d){if(!r.ok)throw{stop:r.status===409,text:d.error};return d})}).then(function(d){
if(me!==id)return;failed=0;if(d.ice){ICE=d.ice;console.log('TURN',d.turn?'aktif':'belum aktif')}list=d.peers;var ids=list.map(function(p){return p.id});
Object.keys(peers).forEach(function(k){if(ids.indexOf(k)<0)drop(k)});ids.forEach(function(k){if(k!==me&&!peers[k]&&me<k)connect(k)});
d.signals.forEach(function(s){if(ids.indexOf(s.from)>=0)signal(s.from,s.data)});badge(list);render()}).catch(function(e){queue=out.concat(queue);
if(e.stop){var text=e.text;leave();fail(text)}else if(++failed>3)msg.textContent='Connection to the server was lost. Retrying…'}).then(function(){busy=false})}

function show(v,t){var cur=v.srcObject&&v.srcObject.getTracks()[0];if(cur!==t){v.srcObject=t?new MediaStream([t]):null}if(t&&v.paused)v.play().catch(function(){})}
function tile(id){var t=tiles[id];if(t)return t;t=tiles[id]={box:el('div','tl'),v:el('video'),av:el('span','av'),n:el('span','nm'),a:[]};
t.v.autoplay=t.v.playsInline=t.v.muted=true;[t.v,t.av,t.n].forEach(function(e){t.box.appendChild(e)});t.box.addEventListener('dblclick',function(){t.box.classList.toggle('big')});grid.appendChild(t.box);
for(var i=0;i<2;i++){var a=el('audio');a.autoplay=true;sound.appendChild(a);t.a.push(a)}return t}
function render(){if(!me)return;var seen={};
list.forEach(function(p){var mine=p.id===me,c=peers[p.id];
function remote(i){return c&&c.tx[i]?c.tx[i].receiver.track:null}
['cam','screen'].forEach(function(kind){var on=mine?!!streams[kind]:!!p[kind];if(kind==='screen'&&!on)return;
var id=p.id+kind,t=tile(id);seen[id]=1;var v=on?(mine?track(kind):remote(kind==='cam'?1:2)):null;
if(mine&&kind==='screen'&&S.hide)v=null;show(t.v,v);t.v.hidden=!v;t.av.hidden=!!v;t.av.textContent=p.name.charAt(0).toUpperCase();t.av.style.color=p.color;
t.box.style.setProperty('--c',p.color||'#777');t.box.classList.toggle('scr',kind==='screen');t.box.classList.toggle('self',mine&&kind==='cam');
var muted=mine?!(track('mic')&&track('mic').enabled):!p.mic;
t.n.textContent=p.name+(mine?' (you)':'')+(kind==='screen'?' · screen':muted?' · muted':'')+(!mine&&c&&c.pc.connectionState!=='connected'?' · connecting…':'');
if(!mine){show(t.a[0],remote(kind==='cam'?0:3));out(t.a[0])}})});
Object.keys(tiles).forEach(function(id){if(!seen[id]){tiles[id].box.remove();tiles[id].a.forEach(function(a){a.remove()});delete tiles[id]}});
grid.style.setProperty('--cols',Object.keys(seen).length>4?3:Object.keys(seen).length>1?2:1);preview()}
function preview(){var pick_=null;list.forEach(function(p){var mine=p.id===me,c=peers[p.id],k=(mine?streams.screen:p.screen)?2:(mine?streams.cam:p.cam)?1:0,
tr=k?(mine?track(k===2?'screen':'cam'):c&&c.tx[k]&&c.tx[k].receiver.track):null,score=(tr?k*2:0)+(mine?0:1);
if(!pick_||score>pick_.s)pick_={s:score,p:p,t:tr}});if(!pick_)return;
if(pick_.p.id===me&&streams.screen&&S.hide)pick_.t=null;show(mv,pick_.t);mv.hidden=!pick_.t;mav.hidden=!!pick_.t;mav.textContent=pick_.p.name.charAt(0).toUpperCase();mav.style.color=pick_.p.color;
mini.style.setProperty('--c',pick_.p.color||'#777');who.textContent=pick_.p.name;
eye.textContent='👁 '+Math.max(0,list.length-1);eye.title='Others in call'}
function badge(p){count.textContent=p.length?p.length+' in call: '+p.map(function(x){return x.name}).join(', '):'No one in call';head.classList.toggle('busy',!!p.length)}
function watch(){if(me||document.hidden||!chat.classList.contains('open'))return;fetch(API,{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){if(d.peers)badge(d.peers)}).catch(function(){})}
/* ---- pengaturan stream, mic, kamera ---- */
var S={mic:'',spk:'',cam:'',prof:'iso',ec:true,ns:true,ag:true,iv:100,ov:100,ptt:false,deaf:false,mode:'game',hd:false,res:720,fps:30,sa:false,hide:false,mirror:true,camHD:false};
try{var sv_=JSON.parse(load('lh-call-set')||'{}');for(var k_ in sv_)S[k_]=sv_[k_]}catch(e){}S.deaf=false;
function store(){try{localStorage.setItem('lh-call-set',JSON.stringify(S))}catch(e){}}
var raw,ac,gain,an;
function audioC(){var on=S.prof==='iso',c=S.prof==='custom',v={echoCancellation:c?S.ec:on,noiseSuppression:c?S.ns:on,autoGainControl:c?S.ag:on,voiceIsolation:on};if(S.mic)v.deviceId={ideal:S.mic};return v}
function openMic(){return media({audio:audioC()}).then(function(s){if(!me&&!joining){s.getTracks().forEach(function(t){t.stop()});return}
var old=track('mic'),was=old?old.enabled:!S.ptt&&!S.deaf;stop('mic');var AC=window.AudioContext||window.webkitAudioContext;
if(AC){ac=ac||new AC();ac.resume();var src=ac.createMediaStreamSource(s),dst=ac.createMediaStreamDestination();gain=ac.createGain();an=ac.createAnalyser();an.fftSize=256;gain.gain.value=S.iv/100;src.connect(gain);gain.connect(an);gain.connect(dst);raw=s;streams.mic=dst.stream}else streams.mic=s;
track('mic').enabled=was})}
function newMic(){store();if(me&&streams.mic)openMic().then(refresh).catch(function(){fail('That microphone could not be opened.')})}
function out(a){a.volume=S.ov/100;a.muted=S.deaf;if(a.setSinkId&&a.dataset.s!==S.spk){a.dataset.s=S.spk;a.setSinkId(S.spk).catch(function(){})}}
function setDeaf(v){S.deaf=v;var t=track('mic');if(t)t.enabled=!v&&!S.ptt;refresh()}
function typing(e){return/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)}
function talk(on){var t=track('mic');if(S.ptt&&!S.deaf&&t&&t.enabled!==on){t.enabled=on;refresh()}}
addEventListener('keydown',function(e){if(e.code==='Space'&&S.ptt&&me&&!page.hidden&&!typing(e)){e.preventDefault();talk(true)}if(e.key==='Escape'){closePop();closeShare()}});
addEventListener('keyup',function(e){if(e.code==='Space'&&S.ptt&&!typing(e)){e.preventDefault();talk(false)}});
addEventListener('blur',function(){talk(false)});

function quality(){var st=streams.screen;if(!st)return Promise.resolve();var v=st.getVideoTracks()[0],a=st.getAudioTracks()[0],c;if(a)a.enabled=!S.sa;
if(S.mode==='text'){c={frameRate:{max:5}};v.contentHint='detail'}else{var h=S.mode==='game'?(S.hd?1080:720):S.res;c={height:{max:h},width:{max:Math.round(h*16/9)},frameRate:{max:S.mode==='game'?30:S.fps}};v.contentHint='motion'}
return v.applyConstraints(c).catch(function(){})}
function modeText(){return S.mode==='text'?'Screenshare · Source · 5fps':(S.mode==='game'?'Gaming · '+(S.hd?1080:720)+'p · 30fps':'Custom · '+S.res+'p · '+S.fps+'fps')}

var pop=el('div','pm'),sub=el('div','pm psub'),popBy=null,raf=0;pop.hidden=sub.hidden=true;
function closePop(){pop.hidden=sub.hidden=true;popBy=null;cancelAnimationFrame(raf)}
function row(box,label,note,cls,fn){var b=el('button',cls),t=el('span');b.type='button';t.appendChild(el('b',null,label));if(note)t.appendChild(el('small',null,note));b.appendChild(t);b.appendChild(el('i'));b.addEventListener('click',function(e){e.stopPropagation();fn(b)});box.appendChild(b);return b}
function check(box,label,on,fn){row(box,label,'','ck'+(on?' sel':''),function(b){fn(b.classList.toggle('sel'));store()})}
function radios(box,items,cur,fn){items.forEach(function(x){row(box,x[1],x[2],'rd'+(x[0]===cur?' sel':''),function(){fn(x[0]);store()})})}
function flyout(box,label,note,fill){var gi=label.indexOf('⚙ ')===0;var r=row(box,gi?label.slice(2):label,note,'go',function(b){sub.textContent='';fill(sub);sub.hidden=false;place(sub,b,true)});if(gi)r.firstChild.firstChild.insertAdjacentHTML('afterbegin',gsvg())}
function gsvg(){return'<svg class="gsv" viewBox="101 98 316 316" aria-hidden="true"><path fill-rule="evenodd" d="M235 99H282L291 136Q307 141 320 149L353 128L386 162L366 193Q374 208 378 224L415 232V279L378 287Q374 304 366 318L386 350L354 383L321 361Q307 370 291 375L282 413H236L227 375Q211 370 197 361L165 383L132 350L152 318Q143 304 140 288L102 279V232L140 224Q143 208 152 193L132 162L165 129L197 149Q211 141 227 136ZM186 256a73 73 0 1 0 146 0a73 73 0 1 0-146 0Z"/></svg>'}
function slider(label,val,fn){var l=el('label',null,label),i=el('input');i.type='range';i.min=0;i.max=100;i.value=val;i.addEventListener('input',function(){fn(+i.value);store()});l.appendChild(i);pop.appendChild(l)}
function place(box,by,side){var a=by.getBoundingClientRect(),w=box.offsetWidth,h=box.offsetHeight,x=side?a.right+8:a.left+a.width/2-w/2,y=side?a.top-8:a.top-h-10;
if(side&&x+w>innerWidth-8)x=a.left-w-8;box.style.left=Math.max(8,Math.min(x,innerWidth-w-8))+'px';box.style.top=Math.max(8,Math.min(y,innerHeight-h-8))+'px'}
function openPop(by,fill){var same=popBy===by;closePop();if(same)return;popBy=by;var host=by.closest('.call')||document.body;host.appendChild(pop);host.appendChild(sub);fill();pop.hidden=false;place(pop,by)}
function devices(kind,cur,then){return function(box){box.appendChild(el('p',null,'Loading…'));navigator.mediaDevices.enumerateDevices().then(function(d){box.textContent='';var l=d.filter(function(x){return x.kind===kind&&x.deviceId});
if(!l.length)box.appendChild(el('p',null,kind==='audiooutput'?'This browser uses the system output.':'No device found. Allow access first.'));
radios(box,l.map(function(x,i){return[x.deviceId,x.label||'Device '+(i+1)]}),cur,function(v){then(v);closePop()});place(box,popBy,false)})}}
function micMenu(){var names={iso:'Voice Isolation',studio:'Studio',custom:'Custom'};pop.textContent='';
flyout(pop,'Input Device',S.mic?'Selected device':'Default',devices('audioinput',S.mic,function(v){S.mic=v;newMic()}));
flyout(pop,'Input Profile',names[S.prof],function(b){radios(b,[['iso','Voice Isolation'],['studio','Studio'],['custom','Custom']],S.prof,function(v){S.prof=v;newMic();closePop()})});
flyout(pop,'Output Device',S.spk?'Selected device':'Default',devices('audiooutput',S.spk,function(v){S.spk=v;render()}));
slider('Input Volume',S.iv,function(v){S.iv=v;if(gain)gain.gain.value=v/100});
var m=el('div','lvl');for(var i=0;i<22;i++)m.appendChild(el('i'));pop.appendChild(el('label',null,'Input Level'));pop.appendChild(m);
slider('Output Volume',S.ov,function(v){S.ov=v;render()});
check(pop,'Push to Talk (hold Space)',S.ptt,function(v){S.ptt=v;var t=track('mic');if(t)t.enabled=!v&&!S.deaf;refresh()});
check(pop,'Deafen',S.deaf,setDeaf);
flyout(pop,'⚙ Voice Settings','',function(b){[['ec','Echo cancellation'],['ns','Noise suppression'],['ag','Automatic gain']].forEach(function(x){check(b,x[1],S[x[0]],function(v){S[x[0]]=v;S.prof='custom';newMic()})})});
var buf=new Uint8Array(128);(function tick(){var v=0,t=track('mic');if(an&&t&&t.enabled){an.getByteTimeDomainData(buf);for(var i=0;i<buf.length;i++)v=Math.max(v,Math.abs(buf[i]-128))}[].forEach.call(m.children,function(c,i){c.classList.toggle('lit',i<v/64*22)});raf=requestAnimationFrame(tick)})()}
function camMenu(){pop.textContent='';
flyout(pop,'Camera',S.cam?'Selected camera':'Default',devices('videoinput',S.cam,function(v){S.cam=v;store();if(streams.cam)getCam()}));
row(pop,'👁 Preview Camera','','',function(){closePop();preCam()});
flyout(pop,'⚙ Video Settings','',function(b){check(b,'Mirror my video',S.mirror,function(v){S.mirror=v;page.classList.toggle('nomirror',!v)});check(b,'720p camera',S.camHD,function(v){S.camHD=v;if(streams.cam)getCam()})})}
function streamMenu(){pop.textContent='';pop.appendChild(el('p',null,'Stream Mode'));
radios(pop,[['game','Gaming','Smoother video (720p, 30fps)'],['text','Screenshare','Clearer text (Source, 5fps)'],['custom','Custom','Choose resolution and frame rate']],S.mode,function(v){S.mode=v;store();quality();var by=popBy;popBy=null;openPop(by,streamMenu)});
if(S.mode==='custom')[['res',[480,720,1080],'p'],['fps',[15,30,60],'fps']].forEach(function(x){var q=el('select');x[1].forEach(function(n){var o=el('option',null,n+x[2]);o.value=n;q.appendChild(o)});q.value=S[x[0]];q.addEventListener('change',function(){S[x[0]]=+q.value;store();quality()});pop.appendChild(q)});
check(pop,'Mute stream audio',S.sa,function(v){S.sa=v;quality()});
flyout(pop,'Advanced','',function(b){check(b,'Hide stream preview',S.hide,function(v){S.hide=v;render()})})}

var sheet_=el('div','shr');sheet_.hidden=true;var pv=null;
function closeShare(){sheet_.hidden=true;sheet_.textContent='';if(pv){pv.getTracks().forEach(function(t){t.stop()});pv=null}}
function dialog_(){closePop();closeShare();(page.hidden?document.body:page).appendChild(sheet_);var box=el('div','sbox');sheet_.appendChild(box);sheet_.hidden=false;return box}
sheet_.addEventListener('click',function(e){if(e.target===sheet_)closeShare()});
function begin(p){p.then(function(s){if(!me){s.getTracks().forEach(function(t){t.stop()});return}stop('screen');streams.screen=s;s.getVideoTracks()[0].onended=function(){stop('screen');refresh()};fail('');quality().then(refresh)}).catch(function(e){if(e&&e.name!=='NotAllowedError')fail('Screen sharing could not start.')})}
function capture(surface){closeShare();if(!navigator.mediaDevices.getDisplayMedia){fail('Screen sharing is not available on this device.');return}begin(navigator.mediaDevices.getDisplayMedia({video:{displaySurface:surface},audio:true}))}
function openShare(){var box=dialog_(),tabs=el('div','stabs'),body=el('div','sbody'),foot=el('div','sfoot'),info=el('span');box.appendChild(tabs);box.appendChild(body);box.appendChild(foot);
function tab(label,fill){var b=el('button',null,label);b.type='button';tabs.appendChild(b);b.addEventListener('click',function(){[].forEach.call(tabs.children,function(x){x.classList.toggle('sel',x===b)});body.textContent='';fill()});return b}
function card(label,note,fn){var b=el('button','scard');b.type='button';b.appendChild(el('b',null,label));b.appendChild(el('small',null,note));b.addEventListener('click',fn);body.appendChild(b)}
tab('Applications',function(){card('Choose a window','Your browser will list your open apps',function(){capture('window')});card('Choose a browser tab','Best for video with sound',function(){capture('browser')})}).click();
tab('Entire Screen',function(){card('Share entire screen','Pick which monitor to show',function(){capture('monitor')})});
tab('Devices',function(){navigator.mediaDevices.enumerateDevices().then(function(d){var l=d.filter(function(x){return x.kind==='videoinput'});if(!l.length)body.appendChild(el('p',null,'No camera or capture card found.'));l.forEach(function(x,i){card(x.label||'Device '+(i+1),'Camera or capture card',function(){closeShare();begin(media({video:x.deviceId?{deviceId:{exact:x.deviceId}}:true}))})})})});
var q=el('div','seg');[['SD',false],['HD',true]].forEach(function(x){var b=el('button',S.hd===x[1]?'sel':'',x[0]);b.type='button';b.addEventListener('click',function(){S.hd=x[1];S.mode='game';store();info.textContent=modeText();[].forEach.call(q.children,function(c){c.classList.toggle('sel',c===b)})});q.appendChild(b)});
var g=el('button','sgear');g.innerHTML=gsvg();g.type='button';g.setAttribute('aria-label','Stream settings');g.addEventListener('click',function(e){e.stopPropagation();openPop(g,streamMenu)});
info.textContent=modeText();foot.appendChild(info);foot.appendChild(q);foot.appendChild(g)}
function preCam(){var box=dialog_(),v=el('video'),x=el('button','scard','Close preview');v.autoplay=v.playsInline=v.muted=true;if(S.mirror)v.style.transform='scaleX(-1)';x.type='button';x.addEventListener('click',closeShare);box.appendChild(v);box.appendChild(x);
media({video:camC()}).then(function(s){if(!v.isConnected){s.getTracks().forEach(function(t){t.stop()});return}pv=s;v.srcObject=s}).catch(function(){box.insertBefore(el('p',null,'Camera access was not allowed.'),x)})}

function chev(label,menu){var b=el('button','chev');b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round"><path d="M6 9l6 6 6-6"/></svg>';b.setAttribute('aria-label',label);b.addEventListener('click',function(e){e.stopPropagation();openPop(b,menu)});return b}
function group(){var g=el('div','grp');[].forEach.call(arguments,function(x){g.appendChild(x)});bar.insertBefore(g,endB)}
group(micB,chev('Voice options',micMenu),camB,chev('Camera options',camMenu));group(shareB,chev('Stream options',streamMenu));
page.classList.toggle('nomirror',!S.mirror);
document.addEventListener('click',function(e){if(!pop.contains(e.target)&&!sub.contains(e.target))closePop()},true);
/* ---- menu stream di pop up ---- */
function ico(d){return'<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'}
var MON='M3 4h18v13H3zM8 21h8M12 17v4',XS=MON+'M9 7.500l6 6M15 7.500l-6 6';
function stopStream(){closePop();stop('screen');refresh()}
var mGear=button('','Stream options','screen',function(){openPop(mGear,miniMenu)}),mStop=button('','Stop streaming','screen',stopStream);
mGear.innerHTML=gsvg();mStop.innerHTML=ico(XS);mGear.hidden=mStop.hidden=true;
foot.insertBefore(mGear,miniShare);foot.insertBefore(mStop,miniShare);
function miniMenu(){pop.textContent='';
function item(label,d,cls,fn){var b=row(pop,label,'',cls,fn);b.insertAdjacentHTML('afterbegin',ico(d));return b}
item('Stop Streaming',XS,'act red',stopStream);
item('Change Stream',MON+'M9 13l6-5M11 8h4v4','act',openShare);
pop.appendChild(el('hr'));
flyout(pop,'Stream Quality',modeText(),function(b){radios(b,[['sd','SD','720p, 30fps'],['hd','HD','1080p, 30fps'],['text','Clearer text','Source, 5fps']],S.mode==='text'?'text':S.mode==='game'?(S.hd?'hd':'sd'):'',function(v){S.mode=v==='text'?'text':'game';if(v!=='text')S.hd=v==='hd';quality();closePop()})});
var has=streams.screen&&streams.screen.getAudioTracks().length;
check(pop,'Share Stream Audio',has&&!S.sa,function(v){S.sa=!v;quality()});
if(!has){var c=pop.lastChild;c.disabled=true;c.querySelector('span').appendChild(el('small',null,'This stream has no audio'))}
pop.appendChild(el('hr'));
item('Report Problem','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v6M12 16.500v.5','act red',report)}
function report(){var box=dialog_(),t=el('textarea'),info=el('p',null,'Describe the problem, copy the report, then send it to an admin.'),c=el('button','scard','Copy report'),x=el('button',null,'Close');
t.rows=5;t.placeholder='What went wrong?';t.setAttribute('aria-label','Problem description');c.type=x.type='button';
c.addEventListener('click',function(){var r='LIGHTHOUSE call report\n'+t.value+'\n\nStream: '+modeText()+'\nTime: '+new Date().toString()+'\nBrowser: '+navigator.userAgent;
function manual(){t.value=r;t.select();info.textContent='Copy the selected text by hand.'}
if(navigator.clipboard)navigator.clipboard.writeText(r).then(function(){info.textContent='Report copied.'},manual);else manual()});
x.addEventListener('click',closeShare);[info,t,c,x].forEach(function(e){box.appendChild(e)})}
/* ---- sorot orang yang sedang bicara ---- */
var last={},tb=new Uint8Array(256);
setInterval(function(){if(!me)return;var now=Date.now();list.forEach(function(p){var t=tiles[p.id+'cam'];if(!t)return;var v=0;
if(p.id===me){var m=track('mic');if(an&&m&&m.enabled){an.getByteTimeDomainData(tb);for(var i=0;i<tb.length;i++)v=Math.max(v,Math.abs(tb[i]-128)/128)}}
else{var c=peers[p.id],r=c&&c.tx[0]&&c.tx[0].receiver;if(p.mic&&r&&r.getSynchronizationSources){var x=r.getSynchronizationSources()[0];v=x&&x.audioLevel||0}}
if(v>0.04)last[p.id]=now;t.box.classList.toggle('talk',now-(last[p.id]||0)<400)})},120);
badge([]);setInterval(watch,8000);chat.querySelector('.tab').addEventListener('click',watch);
})();
