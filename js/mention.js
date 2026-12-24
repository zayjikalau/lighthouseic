// Tag orang (@nama) dan @everyone di chat. Dimuat setelah chat.js.
(function(){
var root=document.getElementById('lhchat');if(!root)return;
var msg=root.querySelector('.msg'),list=root.querySelector('ol'),pane=root.querySelector('.pane'),form=root.querySelector('form');
function load(k){try{return localStorage.getItem(k)||''}catch(e){return''}}
var people={};try{people=JSON.parse(load('lh-members')||'{}')}catch(e){}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function learn(n,c){if(!n||/^guest/i.test(n)||n.toLowerCase()==='everyone')return false;var fresh=!(n in people);people[n]=c||'#ffffff';return fresh}
function save(){try{localStorage.setItem('lh-members',JSON.stringify(people))}catch(e){}}

var css=el('style');css.textContent=
'#lhchat .at{position:absolute;left:10px;right:10px;z-index:7;max-height:45vh;overflow-y:auto;padding:8px;background:#0b0b0d;border:1px solid #26262b;border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,.7)}'+
'#lhchat .at[hidden]{display:none}'+
'#lhchat .at small{display:block;padding:2px 8px 6px;color:#a2a3aa;font-weight:600}'+
'#lhchat .at button{display:flex;align-items:center;gap:10px;width:100%;padding:7px 8px;border:0;border-radius:6px;background:none;color:#dcdde0;font:inherit;text-align:left;cursor:pointer}'+
'#lhchat .at button.sel{background:#232328;color:#fff}'+
'#lhchat .at i{flex:none;width:24px;height:24px;border-radius:50%;background:#1f1f24;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700}'+
'#lhchat .at em{margin-left:auto;color:#85868d;font-style:normal;font-size:13px}'+
'#lhchat .at .all{margin-top:6px;border-top:1px solid #26262b;border-radius:0 0 6px 6px}'+
'#lhchat .mn{background:rgba(255,255,255,.14);color:#fff;border-radius:4px;padding:0 3px;font-weight:600}'+
'#lhchat li.tagged{background:#171109;box-shadow:inset 3px 0 0 #c9872c}'+
'#lhchat li.tagged:hover{background:#1f170c}';
document.head.appendChild(css);

/* sorot mention di pesan */
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function mark(li,me){var body=li.querySelector(':scope>div:not(.tools)');if(!body)return;
var tx=[].filter.call(body.children,function(c){return c.tagName==='DIV'&&!c.className})[0];if(!tx)return;
var names=['everyone'].concat(Object.keys(people)).sort(function(a,b){return b.length-a.length}),
re=new RegExp('(^|\\s)@('+names.map(esc).join('|')+')(?![A-Za-z0-9_])','gi');
[].slice.call(tx.childNodes).forEach(function(node){if(node.nodeType!==3)return;var s=node.nodeValue,at=0,f=document.createDocumentFragment(),m;re.lastIndex=0;
while((m=re.exec(s))){var start=m.index+m[1].length,who=m[2].toLowerCase();f.appendChild(document.createTextNode(s.slice(at,start)));f.appendChild(el('span','mn','@'+m[2]));at=re.lastIndex;
if(who==='everyone'||who===me)li.classList.add('tagged')}
if(at){f.appendChild(document.createTextNode(s.slice(at)));tx.replaceChild(f,node)}})}
function scan(){var items=[].slice.call(list.querySelectorAll(':scope>li')),fresh=false,me=load('lh-chat-name').toLowerCase();
items.forEach(function(li){var b=li.querySelector(':scope>div>b');if(b&&learn(b.textContent,b.style.color))fresh=true});
if(fresh)save();items.forEach(function(li){if(!li.dataset.mn){li.dataset.mn=1;mark(li,me)}})}
new MutationObserver(scan).observe(list,{childList:true});scan();

/* daftar saran saat mengetik @ */
var box=el('div','at');box.hidden=true;box.setAttribute('role','listbox');pane.appendChild(box);
var items=[],cur=0,from=0,field=msg;
function close(){box.hidden=true}
function pick(name){field.setRangeText('@'+name+' ',from,field.selectionStart,'end');close();field.focus();field.dispatchEvent(new Event('input',{bubbles:true}));close()}
function paint(){items.forEach(function(x,i){x.b.classList.toggle('sel',i===cur);x.b.setAttribute('aria-selected',i===cur)});if(items[cur])items[cur].b.scrollIntoView({block:'nearest'})}
function update(){var before=field.value.slice(0,field.selectionStart),m=/(^|\s)@([^@]{0,24})$/.exec(before);if(!m)return close();
from=before.length-m[2].length-1;var q=m[2].toLowerCase(),me=load('lh-chat-name').toLowerCase();box.textContent='';items=[];cur=0;
function add(name,color,note,cls){var b=el('button',cls),i=el('i',null,cls?'@':name.charAt(0).toUpperCase());b.type='button';b.setAttribute('role','option');i.style.color=color;
b.appendChild(i);b.appendChild(el('span',null,cls?'@'+name:name));if(note)b.appendChild(el('em',null,note));
b.addEventListener('mousedown',function(e){e.preventDefault()});b.addEventListener('click',function(e){e.stopPropagation();pick(name)});box.appendChild(b);items.push({b:b,name:name})}
var found=Object.keys(people).filter(function(n){return n.toLowerCase()!==me&&n.toLowerCase().indexOf(q)===0}).sort().slice(0,8);
if(found.length){box.appendChild(el('small',null,'Members'));found.forEach(function(n){add(n,people[n])})}
if('everyone'.indexOf(q)===0)add('everyone','#ffffff','Tag everyone in this room','all');
if(!items.length)return close();
box.hidden=false;var p=pane.getBoundingClientRect(),a=(field===msg?form:field.parentNode).getBoundingClientRect(),top=a.top-p.top-box.offsetHeight-6;
if(top<6&&field!==msg)top=a.bottom-p.top+6;box.style.bottom=(p.height-top-box.offsetHeight)+'px';paint()}
/* berlaku untuk kolom ketik dan kotak edit */
function on(type,fn){pane.addEventListener(type,function(e){var t=e.target;if(t===msg||(t.tagName==='TEXTAREA'&&t.closest('.edit'))){field=t;fn(e)}},true)}
on('input',update);
on('click',update);
on('blur',function(){setTimeout(function(){if(document.activeElement!==field)close()},150)});
on('keydown',function(e){if(box.hidden||e.isComposing)return;var k=e.key;
if(k==='ArrowDown'||k==='ArrowUp'){cur=(cur+(k==='ArrowDown'?1:items.length-1))%items.length;paint()}
else if(k==='Enter'||k==='Tab')pick(items[cur].name);
else if(k==='Escape')close();else return;
e.preventDefault();e.stopPropagation()});
form.addEventListener('submit',close);

/* orang yang sedang di call juga masuk daftar */
function fromCall(){fetch('/api/call',{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){var f=false;(d.peers||[]).forEach(function(p){if(learn(p.name,p.color))f=true});if(f)save()}).catch(function(){})}
root.querySelector('.tab').addEventListener('click',fromCall);
})();
