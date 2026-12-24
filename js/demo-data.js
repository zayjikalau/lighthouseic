/* Data contoh: hanya aktif kalau halaman TIDAK dibuka dari lighthouseic.pages.dev */
if(!/(^|\.)lighthouseic\.pages\.dev$/.test(location.hostname))(function(){window.LH_FILE_MAX=25e6;var store={'lh-chat-key':'0'.repeat(48),'lh-chat-name':'Kamu'},mem={getItem:function(k){return k in store?store[k]:null},setItem:function(k,v){store[k]=String(v)}};
try{window.localStorage.getItem('x')}catch(e){Object.defineProperty(window,'localStorage',{value:mem,configurable:true})}
if(!localStorage.getItem('lh-chat-key'))localStorage.setItem('lh-chat-key',store['lh-chat-key'])
var T=Date.now(),rev=3,id=3,rows=[{id:1,rev:1,t:T-240000,n:'hendri',c:'#ff3b3b',m:'malam ini call?'},{id:2,rev:2,t:T-180000,n:'Flein',c:'#1e90ff',m:'gas'},{id:3,rev:3,t:T-60000,n:'joava',c:'#96cc60',m:'klik ikon telepon di atas'}];
function peer(i,n,c,m){return{id:i,name:n,color:c,mic:m,cam:0,screen:0}}
var others=[peer('!a','hendri','#ff3b3b',1),peer('!b','Flein','#1e90ff',0)],me=null;
function res(d){return Promise.resolve({ok:true,status:200,json:function(){return Promise.resolve(JSON.parse(JSON.stringify(d)))}})}
window.fetch=function(u,o){o=o||{};var b=o.body?JSON.parse(o.body):{},m=o.method||'GET';
if(u.indexOf('/api/call')===0){if(m==='POST')me=b.leave?null:{id:b.id,name:b.name||'Kamu',color:b.color,mic:b.mic,cam:b.cam,screen:b.screen};return res({peers:me?others.concat(me):others,signals:[]})}
if(m==='GET'){var after=+(u.split('after=')[1]||0);return res({rev:rev,rows:rows.filter(function(x){return x.rev>after&&(after||!x.gone)})})}
rev++;var t=rows.filter(function(x){return x.id===b.id})[0];
if(m==='POST'){b.id=++id;b.rev=rev;b.t=Date.now();b.own=true;rows.push(b)}
else if(m==='PATCH'){t.m=b.m;t.ed=1;t.rev=rev}else if(m==='DELETE'){t.gone=true;t.rev=rev}
else rows.forEach(function(x){if(x.own){x.n=b.n;x.c=b.c;x.rev=rev}});
return res({ok:true})}})();
