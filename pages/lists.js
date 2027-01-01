const $=id=>document.getElementById(id),root=document.documentElement;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function toast(m){const t=$('toast');t.textContent=m;clearTimeout(t.x);t.x=setTimeout(()=>t.textContent='',2500)}
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){toast('Could not save on this device')}};
const blank=(type='todo',title='To-do list',cat='general')=>({id:'l'+Date.now(),type,title,cat,items:[{t:'',d:0}]});
let lists=load('lists.items',[]),cats=load('lists.cats',[{id:'general',name:'General',color:'#ffe66d'}]),cur=load('lists.draft',blank()),filter='';
const NAMES={todo:'To-do list',bullet:'Bulleted list',number:'Numbered list'};
[cur,...lists].forEach(l=>{if(l.title==='Untitled list')l.title=NAMES[l.type]});
const cat=id=>cats.find(c=>c.id===id)||cats[0],draft=()=>put('lists.draft',cur),written=()=>cur.items.some(i=>i.t.trim());
const opts=(s,v,all)=>{s.textContent='';if(all)s.add(new Option('All categories',''));cats.forEach(c=>s.add(new Option(c.name,c.id)));s.value=v};
const end=(a,i)=>{let j=i+1;while(j<a.length&&a[j].d>a[i].d)j++;return j};
const mark=(l,i)=>{if(l.type==='bullet')return'•';let n=1;for(let j=i-1;j>=0&&l.items[j].d>=l.items[i].d;j--)if(l.items[j].d===l.items[i].d)n++;return n+'.'};

/* rows, shared by the notebook (edit) and the popup (read) */
function render(box,l,edit,changed){box.textContent='';let hide=99;
l.items.forEach((it,i,a)=>{if(it.d>hide)return;hide=it.closed?it.d:99;
const r=el('div','row'+(it.done&&l.type==='todo'?' done':''));r.style.paddingLeft=it.d*24+'px';
const f=el('button','fold',end(a,i)>i+1?(it.closed?'▸':'▾'):'');f.setAttribute('aria-label','Collapse or open sub-list');
f.onclick=()=>{it.closed=!it.closed;changed();render(box,l,edit,changed)};r.append(f);
let box1,text;const set=v=>{it.done=v;if(box1)box1.checked=v;r.classList.remove('done');r.querySelector('.slash')?.remove();changed();if(v)strike(r,text,it)};
if(l.type==='todo'){box1=el('input');box1.type='checkbox';box1.checked=!!it.done;box1.setAttribute('aria-label','Done');box1.onchange=()=>set(box1.checked);r.append(box1)}else r.append(el('span','mark',mark(l,i)));
if(!edit){text=el('span','t',it.t);r.append(text);if(l.type==='todo'){text.title='Tap to strike off';text.tabIndex=0;text.onclick=()=>set(!it.done);text.onkeydown=e=>{if(e.key==='Enter')set(!it.done)}}}else{const n=text=el('input');n.type='text';n.value=it.t;n.dataset.i=i;n.setAttribute('aria-label','List item');
n.oninput=()=>{it.t=n.value;changed();follow(n)};n.onclick=n.onkeyup=()=>follow(n);n.onkeydown=e=>key(e,i);r.append(n)}
box.append(r)})}
const draw=()=>render($('rows'),cur,true,draft);
const focus=i=>{draw();const n=$('rows').querySelector(`[data-i="${i}"]`);if(n){n.focus();follow(n)}};
function key(e,i){const a=cur.items,it=a[i];
if(e.key==='Enter'){e.preventDefault();const j=it.closed?end(a,i):i+1;a.splice(j,0,{t:'',d:it.d});draft();focus(j)}
else if(e.key==='Tab'){e.preventDefault();const j=end(a,i);
if(e.shiftKey){if(!it.d)return;for(let k=i;k<j;k++)a[k].d--;draft();focus(i)}
else if(it.t.trim()){it.closed=false;a.splice(j,0,{t:'',d:it.d+1});draft();focus(j)}
else if(i&&it.d<=a[i-1].d){it.d++;a[i-1].closed=false;draft();focus(i)}}
else if(e.key==='Backspace'&&!it.t&&a.length>1){e.preventDefault();a.splice(i,1);a.forEach((x,k)=>x.d=Math.min(x.d,k?a[k-1].d+1:0));draft();focus(Math.max(0,i-1))}
else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();const all=[...$('rows').querySelectorAll('input[type=text]')];all[all.indexOf(e.target)+(e.key==='ArrowUp'?-1:1)]?.focus()}}
function page(){$('title').value=cur.title;$('title').placeholder='Untitled '+NAMES[cur.type].toLowerCase();opts($('tag'),cat(cur.cat).id);$('tag').style.background=cat(cur.cat).color;draw();draft()}
$('title').oninput=()=>{cur.title=$('title').value;draft()};$('title').onfocus=$('rname').onfocus=e=>e.target.select();
$('tag').onchange=()=>{cur.cat=$('tag').value;page()};

/* pencil follows the caret */
const pen=$('pencil'),ctx=el('canvas').getContext('2d');let idle;
const tip=(x,y)=>{pen.style.left=x-15+'px';pen.style.top=y-217+'px'};
const rest=()=>{pen.classList.remove('writing');const r=$('book').getBoundingClientRect();tip(r.right+45,r.bottom-40)};
function follow(n){const r=n.getBoundingClientRect();ctx.font=getComputedStyle(n).font;tip(r.left+Math.min(n.clientWidth,ctx.measureText(n.value.slice(0,n.selectionEnd)).width-n.scrollLeft),r.bottom-6);pen.classList.add('writing');clearTimeout(idle);idle=setTimeout(rest,1500)}
addEventListener('resize',rest);
function strike(r,n,it){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return r.classList.add('done');
ctx.font=getComputedStyle(n).font;const w=Math.min(n.offsetWidth,ctx.measureText(n.value??n.textContent).width)||20,line=el('i','slash');line.style.left=n.offsetLeft+'px';r.append(line);
clearTimeout(idle);pen.classList.add('striking','writing');let start;
const step=t=>{start??=t;const p=Math.min(1,(t-start)/700),b=n.getBoundingClientRect();line.style.width=w*p+'px';tip(b.left+w*p,b.top+b.height/2);
if(p<1&&it.done&&line.isConnected)return requestAnimationFrame(step);
if(it.done&&line.isConnected)r.classList.add('done');line.remove();pen.classList.remove('striking');rest()};requestAnimationFrame(step)}

/* save and turn the page */
function keepList(){if(!written())return false;const i=lists.findIndex(l=>l.id===cur.id),c=structuredClone(cur);i<0?lists.unshift(c):lists[i]=c;put('lists.items',lists);return true}
$('save').onclick=()=>{if(!keepList())return toast('Write something first');
const g=$('paper').cloneNode(true);g.querySelectorAll('input[type=text]').forEach((n,k)=>n.value=$('rows').querySelectorAll('input[type=text]')[k].value);g.inert=true;
Object.assign(g.style,{position:'absolute',inset:0,zIndex:5});$('book').append(g);
cur=blank(cur.type,NAMES[cur.type],cur.cat);page();
g.animate([{transform:'rotateX(0)',opacity:1},{transform:'rotateX(110deg)',opacity:1,offset:.7},{transform:'rotateX(175deg)',opacity:0}],{duration:matchMedia('(prefers-reduced-motion:reduce)').matches?1:900,easing:'ease-in'}).onfinish=()=>g.remove();rest();toast('Saved to My Lists')};

/* the table opens on a blank page; anything written is saved to My Lists first */
function fresh(){keepList();cur=blank('todo','');page()}

/* popups and the + menu */
function fancy(s){const show=()=>{shut();const m=el('div');m.id='menu';m.onclick=e=>e.stopPropagation();
[...s.options].forEach(o=>{const b=el('button',o.value===s.value?'on':''),dot=el('i','dot');dot.style.background=cats.find(c=>c.id===o.value)?.color||'#f2c9cc';b.append(dot,o.text);
b.onclick=()=>{s.value=o.value;shut();s.dispatchEvent(new Event('change'));s.focus()};m.append(b)});
document.body.append(m);const r=s.getBoundingClientRect();m.style.left=Math.max(8,Math.min(r.left,innerWidth-m.offsetWidth-8))+'px';m.style.top=Math.max(8,Math.min(r.bottom+8,innerHeight-m.offsetHeight-8))+'px';(m.querySelector('.on')||m.firstChild).focus()};
const take=e=>{e.preventDefault();e.stopPropagation()};
s.addEventListener('mousedown',e=>{take(e);show()});s.addEventListener('touchend',e=>{take(e);show()});s.addEventListener('click',take);
s.addEventListener('keydown',e=>{if(['Enter',' ','ArrowDown','ArrowUp'].includes(e.key)){take(e);show()}})}
const shut=()=>document.querySelectorAll('#menu,.menu').forEach(m=>m.remove());addEventListener('click',shut);
const popup=()=>{const p=$('pop'),b=p.firstElementChild;b.textContent='';p.hidden=false;return b};
const btn=(t,f,c='b')=>{const b=el('button',c,t);b.onclick=f;return b};
const field=(type,v,label)=>{const i=el('input');i.type=type;i.value=v;i.setAttribute('aria-label',label);i.placeholder=label;return i};
const sure=(t,f)=>{const b=btn(t,e=>{e.stopPropagation();if(b.textContent==='✔')return f();b.textContent='✔';setTimeout(()=>b.textContent=t,2500)},'');b.setAttribute('aria-label','Delete');return b};
function ask(type){const b=popup(),n=field('text','','List name'),s=el('select');opts(s,'general');fancy(s);
const go=()=>{const kept=keepList();cur=blank(type,n.value.trim()||NAMES[type],s.value);$('pop').hidden=true;show(false);page();focus(0);if(kept)toast('Your previous page was saved first')};
n.onkeydown=e=>{if(e.key==='Enter')go()};const acts=el('div','actions');acts.append(btn('Cancel',()=>$('pop').hidden=true),btn('Create',go));b.append(el('h2','','Name your new list'),n,s,acts);n.focus()}
function manage(){const b=popup();b.append(el('h2','','Categories'));
cats.forEach(c=>{const r=el('div','line'),n=field('text',c.name,'Category name'),k=field('color',c.color,'Colour');
n.onchange=k.onchange=()=>{c.name=n.value.trim()||c.name;c.color=k.value;put('lists.cats',cats);page();show(true)};
r.append(n,k,btn('View',()=>{filter=c.id;$('pop').hidden=true;show(true)},''));
if(c.id!=='general')r.append(sure('🗑️',()=>{cats=cats.filter(x=>x!==c);[...lists,cur].forEach(l=>{if(l.cat===c.id)l.cat='general'});if(filter===c.id)filter='';put('lists.cats',cats);put('lists.items',lists);page();show(true);manage()}));b.append(r)});
const r=el('div','line'),n=field('text','','New category'),k=field('color','#6fa8ff','Colour');
r.append(n,k,btn('Add',()=>{if(!n.value.trim())return n.focus();cats.push({id:'c'+Date.now(),name:n.value.trim(),color:k.value});put('lists.cats',cats);page();show(true);manage()},''));
b.append(r,btn('Done',()=>$('pop').hidden=true))}

/* list view */
function show(list){shut();clearTimeout(idle);$('desk').hidden=pen.style.display=list;pen.style.display=list?'none':'';['dumps','back','catbtn','sort','find','head'].forEach(i=>$(i).hidden=!list);$('folder').hidden=$('add').hidden=list;document.body.classList.toggle('list',list);if(list)cards();else rest()}
function cards(){opts($('sort'),filter,true);$('head').style.background=filter?cat(filter).color:'#ffe66d';$('head').textContent=`${filter?cat(filter).name:'My Lists'}`;const L=$('dumps');L.textContent='';
const q=$('find').value.trim().toLowerCase(),found=lists.filter(l=>(!filter||l.cat===filter)&&(l.title+' '+l.items.map(i=>i.t).join(' ')).toLowerCase().includes(q));
if(!found.length)L.append(el('p','b',lists.length?'No lists match.':'No lists yet. Go back to the table and save one.'));
found.forEach(l=>{const w=el('div','wrap'),s=el('article','sheet'),read=btn('',()=>open(l),'read'),c=cat(l.cat),tag=el('small','',c.name);tag.style.background=c.color;
read.append(el('b','',l.title||NAMES[l.type]),tag);l.items.filter(i=>i.t.trim()).slice(0,3).forEach(i=>read.append(el('div','','  '.repeat(i.d)+'• '+i.t)));s.append(read);
const act=el('div','act'),mv=btn('↗',e=>{e.stopPropagation();shut();const m=el('div','menu'),sel=el('select');m.onclick=e=>e.stopPropagation();['Move to…','Habit','Goal','Diary'].forEach(t=>sel.add(new Option(t)));
sel.onchange=()=>{toast(`Preview only: nothing was moved to ${sel.value}`);shut()};m.append(btn('✨ Magic move',()=>{shut();toast('Magic move needs the AI to be set up first')},''),sel);w.append(m)},'');mv.setAttribute('aria-label','Move');
const ed=btn('✏️',()=>{if(cur.id!==l.id)keepList();cur=structuredClone(l);show(false);page()},'');ed.setAttribute('aria-label','Edit');
const cp=btn('📋',()=>copy(l),'');cp.title='Copy list';cp.setAttribute('aria-label','Copy list');act.append(mv,cp,ed,sure('🗑️',()=>{lists.splice(lists.indexOf(l),1);put('lists.items',lists);if(cur.id===l.id){cur=blank();page()}cards()}));w.append(s,act);L.append(w)})}
const reader=(title,c)=>{$('rname').value=title;$('rtag').hidden=!c;if(c){$('rtag').textContent=c.name;$('rtag').style.background=c.color}$('rname').readOnly=!c;$('reader').hidden=false};
function copy(l){const text=`${l.title||NAMES[l.type]} | ${cat(l.cat).name}\n`+l.items.map((it,i)=>it.t.trim()?'  '.repeat(it.d)+(l.type==='todo'?(it.done?'[x]':'[ ]'):mark(l,i))+' '+it.t:null).filter(x=>x!==null).join('\n');
const old=()=>{const a=el('textarea');a.value=text;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();toast(ok?'List copied':'Could not copy')};
navigator.clipboard?navigator.clipboard.writeText(text).then(()=>toast('List copied'),old):old()}
function open(l){const changed=()=>{put('lists.items',lists);if(cur.id===l.id){cur=structuredClone(l);page()}};render($('full'),l,false,changed);reader(l.title,cat(l.cat));$('rname').oninput=()=>{l.title=$('rname').value;changed()}}
const close=()=>{$('reader').hidden=true;if(!$('dumps').hidden)cards()};$('x').onclick=close;$('reader').onclick=e=>{if(e.target===$('reader'))close()};
addEventListener('keydown',e=>{if(e.key==='Escape'){shut();$('pop').hidden=true;if(!$('reader').hidden)close()}});
$('folder').onclick=()=>show(true);$('back').onclick=()=>{fresh();show(false)};$('catbtn').onclick=manage;$('find').oninput=cards;$('sort').onchange=()=>{filter=$('sort').value;cards()};

/* craft decor (drag to move, double-click to remove) */
const svg=b=>`<svg viewBox="0 0 100 100">${b}</svg>`,P=(d,f)=>`<path d="${d}" fill="${f}"/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const ART={star:svg(P('M50 5l12 31 33 2-26 21 9 34-28-19-28 19 9-34L5 38l33-2z','#f6d365')+P('M50 5v69L22 93l9-34L5 38l33-2z','#fff4')),
heart:svg(P('M50 88L10 48C-2 22 30 2 50 28 70 2 102 22 90 48z','#e8708a')+P('M50 28v60L10 48C-2 22 30 2 50 28','#fff3')),
crane:svg(P('M4 30l38 26L58 8l8 52 30-28-18 48-34 12-22-18z','#a8d8c8')+P('M42 56l24 4-22 32z','#7fbfae')),
flower:svg([0,60,120,180,240,300].map(a=>`<ellipse cx="50" cy="24" rx="18" ry="24" fill="#cdb4f0" transform="rotate(${a} 50 50)"/>`).join('')+C(50,50,14,'#ffe08a')),
tape:svg(C(50,50,46,'#9fc5e8')+C(50,50,34,'none" stroke="#fff" stroke-width="5" stroke-dasharray="6 8')+C(50,50,20,'#6b4a35')),
pens:svg(P('M30 50L20 6l10-3 10 47z','#e8708a')+P('M46 50V4h11v46z','#7fbfae')+P('M62 50L74 8l10 4-12 40z','#f6b73c')+P('M22 45h58l-6 52H28z','#b79ce0')+C(42,70,4,'#333')+C(60,70,4,'#333')+P('M44 78q7 7 14 0z','#333')),
paint:svg(C(50,50,46,'#fbf5ea')+C(30,32,11,'#e8708a')+C(58,24,11,'#f6d365')+C(76,48,11,'#7fbfae')+C(64,75,11,'#6fa8ff')+C(30,66,11,'#b79ce0'))};
const E=(x,y,rx,ry,f,a=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`,L=(d,c,w=5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const tulip=(x,y,f)=>P(`M${x-11} ${y-14}l6 8 5-10 5 10 6-8v16q-11 14-22 0z`,f);
Object.assign(ART,{daisy:svg([0,45,90,135].map(a=>E(50,50,9,42,'#fff',a)).join('')+C(50,50,13,'#f6b73c')),
rose:svg(E(22,70,20,9,'#7fae7a',30)+E(78,70,20,9,'#7fae7a',-30)+C(50,46,32,'#e8708a')+L('M50 46q10 0 6 9q-14 7-18-7q0-19 21-17q19 5 13 27','#b84a68',4)),
blossom:svg([0,72,144,216,288].map(a=>`<circle cx="50" cy="26" r="20" fill="#ffc2d1" transform="rotate(${a} 50 50)"/>`).join('')+C(50,50,11,'#f6d365')),
vase:svg(L('M50 65V28M43 66L28 36M57 66L72 36','#6f9f6a')+tulip(50,22,'#e8708a')+tulip(27,32,'#f6b73c')+tulip(73,32,'#b79ce0')+P('M34 58h32q-6 10 4 22 2 18-20 18t-20-18q10-12 4-22z','#9fc5e8')+E(42,78,4,10,'#fff8')),
brush:svg(L('M12 90L62 40','#f6a5b8',9)+L('M60 42l10-10','#cfd3dc',13)+P('M66 26q8-18 28-22-2 22-20 30z','#8a5a3b')+P('M80 12l14-8-6 16z','#6fa8ff')),
flatbrush:svg(L('M10 88L55 43','#d9a66c',10)+L('M55 43l10-10','#cfd3dc',20)+P('M57 25l18-19 20 20-19 18z','#f3e0b5')+P('M68 13l7-7 20 20-7 7z','#b79ce0')),
scissors:svg(L('M30 70L78 8M70 70L22 8','#c9ced8',8)+C(25,80,14,'none" stroke="#e8708a" stroke-width="8')+C(75,80,14,'none" stroke="#e8708a" stroke-width="8')+C(50,44,4,'#555')),
ribbon:svg(P('M50 45L12 22v40zM50 45l38-23v40z','#f28ca8')+P('M47 48L26 92l14-5 7 11 8-46zM53 48l21 44-14-5-7 11-8-46z','#e8708a')+C(50,45,11,'#c9567a')),
pin:svg(L('M48 52L24 92','#aab0bc')+E(62,36,20,25,'#ef6f6c',40)+C(67,28,6,'#fff9')),
clip:svg(L('M35 36v39a15 15 0 0030 0V31a23 23 0 00-46 0v46','#6fc3b0',7))});
let deco=load('lists.deco',[]);
/* one-time demo content: tidies the table and adds sample lists beside your own */
if(!load('lists.demo',0)){
deco=[['pens',13,24,100],['ribbon',25,21,64],['crane',18,47,76],['star',27,46,34],['rose',24,66,76],['brush',12,73,96],['paint',82,22,96],['heart',71,25,40],['daisy',73,43,60],['vase',80,56,130],['scissors',79,80,72]].map(([k,x,y,w])=>({k,x,y,w}));
[['demo-college','College','#8ea6ff'],['demo-home','Home','#a8e0b0']].forEach(([id,name,color])=>{if(!cats.some(c=>c.id===id))cats.push({id,name,color})});
const demo=(id,type,title,cat,items)=>({id,type,title,cat,items:items.map(([t,d=0,more])=>({t,d,...more}))});
lists.push(demo('demo1','todo','Today','general',[['Water the plants',0,{done:true}],['Craft corner tidy-up'],['Sort the washi tapes',1],['Wash the paintbrushes',1],['Call Aai']]),
demo('demo2','number','Exam prep','demo-college',[['Revise optics'],['Ray diagrams',1],['Practice numericals',1],['Biomolecules notes'],['Mock test on Sunday']]),
demo('demo3','bullet','Craft supplies','demo-home',[['Origami paper',0,{closed:true}],['Pastel shades',1],['Gold foil',1],['Glue stick'],['Jute twine']]),
demo('demo4','todo','Weekend','demo-home',[['Make paper stars',0,{done:true}],['Paint the pen holder'],['Movie night']]));
put('lists.deco',deco);put('lists.cats',cats);put('lists.items',lists);put('lists.demo',1)}
function decor(){$('craft').textContent='';deco=deco.filter(d=>ART[d.k]);deco.forEach((d,i)=>{const b=el('div','deco');b.tabIndex=0;b.innerHTML=ART[d.k];const x=btn('×',()=>{deco.splice(i,1);put('lists.deco',deco);decor()},'del');x.setAttribute('aria-label','Delete decoration');b.append(x);b.setAttribute('aria-label',d.k);Object.assign(b.style,{left:d.x+'%',top:d.y+'%'});b.style.setProperty('--w',d.w+'px');
b.onpointerdown=e=>{if(e.target===x)return;b.setPointerCapture(e.pointerId);const dx=e.clientX-b.offsetLeft,dy=e.clientY-b.offsetTop;b.onpointermove=m=>{d.x=(m.clientX-dx)/innerWidth*100;d.y=(m.clientY-dy)/innerHeight*100;b.style.left=d.x+'%';b.style.top=d.y+'%'};b.onpointerup=()=>{b.onpointermove=null;put('lists.deco',deco)}};
$('craft').append(b)})}
function addDecor(){const b=popup(),r=el('div','line');r.style.flexWrap='wrap';Object.keys(ART).forEach(k=>{const o=btn('',()=>{deco.push({k,x:12,y:35,w:70});put('lists.deco',deco);decor();$('pop').hidden=true},'o');o.innerHTML=ART[k].replace('<svg','<svg width="36"');o.setAttribute('aria-label',k);r.append(o)});b.append(el('h2','','Add a decoration'),r,btn('Cancel',()=>$('pop').hidden=true))}
$('add').onclick=e=>{e.stopPropagation();if($('menu'))return shut();const m=el('div');m.id='menu';[['☑️ To-do list',()=>ask('todo')],['• Bulleted list',()=>ask('bullet')],['1. Numbered list',()=>ask('number')],['✂️ Decoration',addDecor]].forEach(([t,f])=>m.append(btn(t,f,'')));
const r=$('add').getBoundingClientRect();m.style.left=r.left+'px';m.style.top=r.bottom+8+'px';document.body.append(m)};

/* day / night and side tools */
const paint=()=>{const n=root.dataset.theme==='night';$('sky').textContent=n?'☀️':'🌙';$('sky').setAttribute('aria-label',n?'Switch to day':'Switch to night')};
$('sky').onclick=()=>{root.dataset.theme=root.dataset.theme==='night'?'day':'night';try{localStorage.setItem('room.theme',root.dataset.theme)}catch(e){}paint()};
$('tab').onclick=()=>{const t=$('tools');t.hidden=!t.hidden;$('tab').textContent=t.hidden?'<':'>'};
[['profile','Profile','icon_profile'],['resources','Resource Library','icon_book'],['reset','Reset Corner','icon_mood'],['ai','AI Assistant','icon_tools'],['','How Lists works']].forEach(([id,name,img])=>{const b=btn('',()=>{if(id)return location.href=id+'.html';reader(name);$('full').textContent='Type on the notebook. Enter adds an item, Tab adds a sub-item, Shift+Tab moves it back. ▾ collapses. Save turns the page.'},'o');b.title=name;b.setAttribute('aria-label',name);b.innerHTML=img?`<img src="../components/${img}.png" alt="">`:'<i>i</i>';$('tools').append(b)});
fancy($('tag'));fancy($('sort'));paint();decor();fresh();rest();addEventListener('load',rest);
