const svg=b=>`<svg viewBox="0 0 80 100" preserveAspectRatio="xMidYMax meet" stroke="#3b2418" stroke-width="3" stroke-linejoin="round">${b}</svg>`;
const TRINKETS={
globe:['Globe',80,.8,svg('<path d="M58 14A36 36 0 0 1 22 74" fill="none"/><circle cx="38" cy="43" r="28" fill="#7fc3e0"/><path d="M22 28q16-8 22 4t-10 16q-14 2-12-20M46 52q14-4 12 8t-14 8z" fill="#8fc177"/><path d="M38 78v12M18 96q20-14 40 0z" fill="#d9a05b"/>')],
pens:['Pen stand',60,.66,svg('<path d="M22 50L14 8l10-2 8 42" fill="#f4c542"/><path d="M38 48V4h11v44" fill="#7481c4"/><path d="M50 50l12-38 9 4-10 36" fill="#e8786a"/><path d="M14 46h52l-5 52H19z" fill="#a9c9a4"/>')],
lamp:['Lamp',70,.82,svg('<path d="M22 8h36l16 40H6z" fill="#f6c56b"/><path d="M40 48v40" fill="none" stroke-width="6"/><ellipse cx="40" cy="92" rx="24" ry="7" fill="#d05d80"/>')],
plant:['Plant',76,.78,svg('<path d="M40 56Q8 50 8 22q30 2 32 34Q42 6 66 4q8 36-26 52q10-24 34-22q-4 26-34 22" fill="#8fc177"/><path d="M16 56h48v10H16zM21 66h38l-6 32H27z" fill="#e0895a"/>')],
teddy:['Teddy',72,.72,svg('<circle cx="21" cy="20" r="12" fill="#c68a55"/><circle cx="59" cy="20" r="12" fill="#c68a55"/><ellipse cx="40" cy="74" rx="25" ry="23" fill="#c68a55"/><circle cx="40" cy="38" r="25" fill="#c68a55"/><ellipse cx="40" cy="47" rx="12" ry="9" fill="#f6dcb4"/><path d="M31 34h1M48 34h1M37 44h6" stroke-width="6" stroke-linecap="round"/><ellipse cx="14" cy="69" rx="8" ry="15" transform="rotate(30 14 69)" fill="#c68a55"/><ellipse cx="66" cy="69" rx="8" ry="15" transform="rotate(-30 66 69)" fill="#c68a55"/><ellipse cx="19" cy="88" rx="13" ry="10" fill="#f6dcb4"/><ellipse cx="61" cy="88" rx="13" ry="10" fill="#f6dcb4"/>')],
vase:['Flower vase',66,.9,svg('<path d="M40 60V28M36 60L18 34M44 60l18-24" fill="none" stroke="#5f8f55"/><g fill="#f2a0b5"><circle cx="18" cy="28" r="11"/><circle cx="62" cy="30" r="11"/><circle cx="40" cy="18" r="13"/></g><path d="M38 17h4M16 28h4M60 30h4" stroke="#f4c542" stroke-width="7" stroke-linecap="round"/><path d="M30 56h20q-4 9 6 18q8 16-4 24H28q-12-8-4-24q10-9 6-18z" fill="#9fb4e0"/>')],
cactus:['Cactus',54,.66,svg('<path d="M30 66V22q10-16 20 0v44z" fill="#78a46f"/><path d="M30 52q-18 0-16-22h8q0 12 8 12M50 46q18 0 16-22h-8q0 12-8 12" fill="#78a46f"/><circle cx="40" cy="12" r="6" fill="#f2a0b5"/><path d="M18 66h44l-6 32H24z" fill="#f4c542"/>')],
candle:['Candle',46,.6,svg('<path d="M40 8q16 20 0 30q-16-10 0-30" fill="#ffc24d"/><path d="M26 42h28v50H26z" fill="#fff3d6"/><ellipse cx="40" cy="93" rx="32" ry="5" fill="#cdb7e8"/>')],
clock:['Clock',66,.6,svg('<path d="M18 86l-8 12M62 86l8 12" stroke-width="7"/><circle cx="40" cy="58" r="34" fill="#e8786a"/><circle cx="40" cy="58" r="25" fill="#fffbea"/><path d="M40 42v16l12 8" fill="none" stroke-width="5"/><circle cx="14" cy="28" r="10" fill="#f4c542"/><circle cx="66" cy="28" r="10" fill="#f4c542"/>')],
frame:['Photo frame',68,.66,svg('<rect x="6" y="20" width="68" height="78" rx="6" fill="#d9a05b"/><g stroke="none"><path d="M16 30h48v26H16z" fill="#f6a06a"/><path d="M16 30h48v11H16z" fill="#c98bc0"/><path d="M28 58a12 12 0 0 1 24 0z" fill="#ffd45c"/><path d="M16 57h48v18H16z" fill="#4f8fc0"/><path d="M31 61h18M35 66h10M38 71h5" stroke="#ffd45c" stroke-width="2"/><path d="M16 74q20-8 48 2v12H16z" fill="#f3d69a"/></g><rect x="16" y="30" width="48" height="58" fill="none"/>')],
mug:['Cocoa mug',62,.46,svg('<path d="M28 34q-8-10 0-20M46 34q-8-10 0-20" fill="none"/><path d="M58 56q22 0 14 18q-5 10-18 8" fill="none" stroke-width="7"/><path d="M10 44h50v40q-4 14-18 14H28q-14 0-18-14z" fill="#f2a0b5"/><path d="M35 82q-22-14-9-22q6-3 9 4q3-7 9-4q13 8-9 22" fill="#fffbea"/>')]};
let decor=[];try{decor=JSON.parse(get('diary.decor'))}catch(e){}
const keep=()=>{save();try{localStorage.setItem('diary.decor',JSON.stringify(decor))}catch(e){}};
if(!decor){decor=[['globe',0,.62],['lamp',0,.88],['plant',1,.9],['teddy',2,.84],['pens',2,.7]].map(([kind,r,x],i)=>({id:'d'+i,kind,r,x,parent:null}));keep()}
let grab=0,dragged=null;
const base=draw;
draw=function(){if(grid)return base();
const q=$('q').value.toLowerCase(),f=items.find(i=>i.id===cur()),L=$('list'),scroll=L.scrollTop;$('title').textContent=f?f.name:'My Shelf';
$('bk').disabled=!at;$('fw').disabled=at>=trail.length-1;$('bk').hidden=$('fw').hidden=trail.length<2;L.textContent='';
const probe=el('div','shelf');L.append(probe);const W=probe.clientWidth||1000,H=probe.clientHeight||220,left=28,span=W-56;probe.remove();
const mine=items.filter(i=>i.parent===cur()&&i.name.toLowerCase().includes(q)),deco=q?[]:decor.filter(d=>d.parent===cur());
const box=o=>{if(o.kind){const t=TRINKETS[o.kind];return{o,w:t[1],h:(H-56)*t[2]}}const big=o.size==='big';return{o,w:big?68:52,h:(H-60)*(big?.95:.85)}};
const free=(row,b)=>{let x=0;for(const p of [...row].sort((a,c)=>a.x-c.x)){if(x+b.w+10<=p.x)break;x=Math.max(x,p.x+p.w+10)}return x+b.w<=span?x:null};
const section=(list,trinkets)=>{const rows=[[]];const put=(r,b)=>{while(rows.length<=r)rows.push([]);rows[r].push(b)};
list.filter(o=>o.x!=null).forEach(o=>{const b=box(o);b.x=o.x*span;put(o.r||0,b)});
trinkets.forEach(([d,r])=>{const b=box(d);b.x=d.x*span;put(r,b)});
list.filter(o=>o.x==null).forEach(o=>{const b=box(o);let r=0,x;while((x=free(rows[r]||[],b))===null)r++;b.x=x;put(r,b)});return rows};
/* narrow screens: ignore desktop positions and re-flow so nothing overlaps */
const compact=innerWidth<=1100,key=o=>o.m??((o.r??90)*10+(o.x??1));
const flow=()=>{const max=span,shrink=W<600?.82:1,size=o=>{const b=box(o);if(o.kind)b.w*=shrink,b.h*=shrink;return b};
const rows=[],wide=r=>r.reduce((a,b)=>a+b.w+8,-8);
for(const type of['folder','file']){let row=null;for(const o of mine.filter(i=>i.type===type).sort((a,c)=>key(a)-key(c))){const b=size(o);if(!row||wide(row)+b.w+8>max-(W<600?70:150))rows.push(row=[]);row.push(b)}}
while(rows.length<3)rows.push([]);
deco.forEach((d,n)=>{const b=size(d);let r=rows.map((row,i)=>[wide(row),i]).filter(([w])=>w+b.w+8<=max).sort((a,c)=>a[0]-c[0])[0]?.[1];if(r===undefined)r=rows.push([])-1;n%2?rows[r].push(b):rows[r].unshift(b)});
rows.forEach(row=>{const gap=Math.min(28,8+(max-wide(row))/(row.length+1));let x=(max-row.reduce((a,b)=>a+b.w+gap,-gap))/2;row.forEach(b=>{b.x=x;x+=b.w+gap})});return rows};
const top=compact?[]:section(mine.filter(i=>i.type==='folder'),deco.filter(d=>!d.r).map(d=>[d,0])),split=top.length;
const rows=compact?flow():top.concat(section(mine.filter(i=>i.type==='file'),deco.filter(d=>d.r>=split).map(d=>[d,d.r-split])));while(rows.length<3)rows.push([]);
rows.forEach((row,r)=>{const s=el('div','shelf');row.sort((a,c)=>a.x-c.x);
if(!compact){let end=0;row.forEach(b=>{b.x=Math.max(b.x,end);end=b.x+b.w+10});let start=span;[...row].reverse().forEach(b=>{b.x=Math.max(0,Math.min(b.x,start-b.w));start=b.x-10});}
row.forEach(b=>{const o=b.o;let w;
if(o.kind){w=el('div','w decor');w.dataset.id=o.id;w.dataset.kind=o.kind;w.innerHTML=TRINKETS[o.kind][3];const a=el('span','act'),x=el('button','','🗑');x.setAttribute('aria-label','Remove '+TRINKETS[o.kind][0]);x.onclick=()=>{decor=decor.filter(d=>d!==o);keep();draw()};a.append(x);w.append(a);w.tabIndex=0;w.draggable=true;w.ondragstart=e=>e.dataTransfer.setData('text',o.id)}
else{w=thing(o,'spine');w.ondragover=w.ondragleave=w.ondrop=null}
const set=w.ondragstart;w.ondragstart=e=>{grab=e.clientX-w.getBoundingClientRect().left;dragged=o.id;set(e)};
Object.assign(w.style,{left:left+b.x+'px',width:b.w+'px',height:b.h+'px'});s.append(w)});
const into=e=>{const w=e.target.closest('.w.folder');if(!w||w.dataset.id===dragged)return null;const k=w.getBoundingClientRect(),p=(e.clientX-k.left)/k.width;return p>.2&&p<.8?w:null};
const clear=()=>s.querySelectorAll('.over').forEach(n=>n.classList.remove('over'));
s.ondragover=e=>{e.preventDefault();clear();into(e)?.classList.add('over')};s.ondragleave=clear;
s.ondrop=e=>{e.preventDefault();const id=e.dataTransfer.getData('text'),t=into(e),d=decor.find(n=>n.id===id);
const ids=picked.has(id)?[...picked]:[id];if(t&&!d)return move(ids,t.dataset.id);
if(compact){const o=items.find(i=>i.id===id);if(!o||o.parent!==cur())return;
const all=items.filter(i=>i.parent===cur()&&i.type===o.type&&i!==o).sort((a,c)=>key(a)-key(c));
const next=[...s.querySelectorAll('.w.'+o.type)].find(n=>n.dataset.id!==id&&e.clientX<n.getBoundingClientRect().left+n.offsetWidth/2);
let k=next?all.findIndex(i=>i.id===next.dataset.id):-1;if(k<0){const prev=[...s.querySelectorAll('.w.'+o.type)].filter(n=>n.dataset.id!==id).pop();k=prev?all.findIndex(i=>i.id===prev.dataset.id)+1:all.length}
all.splice(k,0,o);all.forEach((i,n)=>i.m=n);keep();return draw()}
let x=Math.max(0,e.clientX-s.getBoundingClientRect().left-left-grab)/span;
if(d){d.r=r;d.x=x}else ids.forEach(n=>{const o=items.find(i=>i.id===n);if(!o||o.parent!==cur())return;o.r=o.type==='folder'?Math.min(r,split-1):Math.max(0,r-split);o.x=x;x+=(box(o).w+10)/span});
keep();draw()};
L.append(s)});L.scrollTop=scroll};
/* moving into another folder forgets the old shelf spot */
const moveBase=move;move=(ids,to)=>{items.forEach(i=>{if(ids.includes(i.id)){delete i.x;delete i.m}});moveBase(ids,to)};
$('q').oninput=()=>draw();
const trink=el('button','o','🧸');trink.onclick=()=>{if(grid){grid=false;draw()}const s=el('div','shield dim'),c=el('div','card pop'),p=el('div');c.innerHTML='<h2>Pick a trinket</h2>';p.id='picks';const end=()=>{s.remove();c.remove()};
Object.entries(TRINKETS).forEach(([kind,t])=>{const b=el('button','decor');b.innerHTML=t[3];b.title=t[0];b.setAttribute('aria-label',t[0]);b.onclick=()=>{decor.push({id:'d'+Date.now().toString(36),kind,parent:cur(),r:0,x:1});keep();end();draw()};p.append(b)});
c.append(p);s.onclick=end;document.body.append(s,c)};
/* page curl: the leaf is made of 8 hinged strips, so it bends like paper */
flip=function(to){if(busy||to<0||to===spread)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches){spread=to;return show()}busy=true;
const f=to>spread,a=spread*2,z=to*2,still=half(f?a:a+1),leaf=el('div','curl'),strips=[];still.style.left=f?0:'600px';leaf.style.left=f?'600px':0;
let parent=leaf;for(let i=0;i<8;i++){const s=el('div','strip');s.style.left=i?(f?75:-75)+'px':(f?0:525)+'px';s.style.transformOrigin=f?'left':'right';
[[f?a+1:a,f?i*75:525-i*75,''],[f?z:z+1,f?525-i*75:i*75,' back']].forEach(([page,off,c])=>{const face=el('div','face'+c),h=half(page);h.style.left=-off+'px';face.append(h);s.append(face)});
parent.append(s);parent=s;strips.push(s)}
spread=to;show();book.append(still,leaf);let t0;
const step=t=>{t0??=t;const p=Math.min(1,(t-t0)/1200),e=(1-Math.cos(Math.PI*p))/2,bend=Math.sin(Math.PI*e),dir=f?-1:1;
strips.forEach((s,i)=>{const own=i?-dir*7*bend:dir*Math.min(180,180*e+24*bend);s.style.transform=`rotateY(${own}deg)`;s.style.setProperty('--s',(bend*(.04+i*.022)).toFixed(3))});
if(p<1)requestAnimationFrame(step);else{leaf.remove();still.remove();busy=false}};step(performance.now())};
draw();

/* a few more trinkets, placed once */
if(!get('diary.decor2')){[['vase',0,.48],['frame',0,.74],['cactus',2,.58],['candle',2,.94],['clock',2,.47]].forEach(([kind,r,x],i)=>decor.push({id:'e'+i,kind,r,x,parent:null}));keep();try{localStorage.setItem('diary.decor2','1')}catch(e){}draw()}
/* + opens a small menu */
let plusMenu;const shut=()=>{plusMenu?.remove();plusMenu=null};
const make=type=>{dialog();const c=document.querySelector('.card.pop');c.querySelector(`input[value=${type}]`).checked=true;c.querySelector('p').hidden=true;c.querySelector('h2').textContent='Name your new '+type};
$('add').onclick=e=>{e.stopPropagation();if(plusMenu)return shut();Tooltip.hide();plusMenu=el('div');plusMenu.id='menu';
[['📄 File',()=>make('file')],['📁 Folder',()=>make('folder')],['🧸 Trinket',()=>trink.onclick()]].forEach(([t,f])=>{const b=el('button','',t);b.onclick=()=>{shut();f()};plusMenu.append(b)});
const r=$('add').getBoundingClientRect();plusMenu.style.left=r.left+'px';plusMenu.style.top=r.bottom+8+'px';document.body.append(plusMenu);plusMenu.firstChild.focus()};
addEventListener('click',shut);addEventListener('keydown',e=>e.key==='Escape'&&shut());
/* day and night, shared with the room */
const sky=el('button','o');sky.id='sky';$('add').after(sky);const paint=()=>{const n=document.documentElement.dataset.theme==='night';sky.textContent=n?'☀️':'🌙';tip(sky,n?'Switch to day':'Switch to night','Changes your shelf, notebook and room.')};
sky.onclick=()=>{const t=document.documentElement.dataset.theme==='night'?'day':'night';document.documentElement.dataset.theme=t;try{localStorage.setItem('room.theme',t)}catch(e){}paint();Tooltip.hide()};paint();
/* editor top row: back, day/night, text toolbar */
const row=el('div');row.id='toprow';$('editor').prepend(row);
const sky2=el('button','o');row.append($('close'),sky2,$('bar'));
const sync=()=>{sky2.textContent=sky.textContent;tip(sky2,sky.getAttribute('aria-label'),'Changes your shelf, notebook and room.')};
sky2.onclick=()=>{sky.click();sync();Tooltip.hide()};sync();sky.addEventListener('click',sync);
/* side tools stay available, folded, while writing */
const fold=()=>{$('tools').hidden=true;$('tab').textContent='<'};
const openBase=openDoc;openDoc=it=>{fold();sync();openBase(it)};
$('tools').addEventListener('click',e=>{if(e.target.closest('button')?.getAttribute('aria-label')==='Shelf Tour'&&!$('editor').hidden)$('close').click()},true);
/* tidy dummy layout: 3 folders, 5 files, trinkets around. Your own and edited items are kept. */
if(!get('diary.layout2')){
const untouched=i=>/^f\d+$/.test(i.id)&&!['f0','f1','f2','f3','f4'].includes(i.id)&&i.html===`<h2>${i.name}</h2><p>A few thoughts for today…</p>`;
items=items.filter(i=>!untouched(i)&&!(['s3','s4'].includes(i.id)&&!items.some(c=>c.parent===i.id)));
const at3=(id,r,x)=>{const i=items.find(n=>n.id===id&&!n.parent);if(i){i.r=r;i.x=x}};
[['s0',0,.23],['s1',0,.285],['s2',0,.34],['f0',0,.36],['f1',0,.415],['f2',0,.47],['f3',1,.20],['f4',1,.255]].forEach(a=>at3(...a));
decor=decor.filter(d=>d.parent||!/^[de]\d$/.test(d.id));
[['lamp','vase','globe','frame','plant','cactus'],['teddy','mug','clock','candle','pens'],['cactus','vase','lamp','teddy','mug','candle']].forEach((row,r)=>row.forEach((kind,i)=>decor.push({id:'g'+r+i,kind,r,parent:null,x:[[.02,.11,.52,.67,.82,.95],[.03,.16,.63,.76,.90],[.04,.43,.58,.71,.84,.96]][r][i]})));
keep();try{localStorage.setItem('diary.layout2','1')}catch(e){}draw()}
/* more sample folders and files showing the editor, and fewer repeated trinkets */
if(!get('diary.demo3')){
const pic='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="220"><rect width="420" height="220" rx="14" fill="#1d4463"/><circle cx="320" cy="60" r="32" fill="#f7efd8"/><path d="M0 170q100-70 210-10t210-30v90H0z" fill="#78a46f"/></svg>');
const add=(id,type,name,r,x,html='')=>{if(!items.some(i=>i.id===id))items.push({id,type,name,parent:null,r,x,html})};
add('s7','folder','Projects',0,.39);add('s8','folder','Wishlist',0,.445);
add('r1','file','Text styles',0,.525,'<h1>Heading 1</h1><h2>Heading 2</h2><h3>Heading 3</h3><div><b>Bold</b>, <i>italic</i>, <u>underline</u>, <s>strikethrough</s> and <code>inline code</code>.</div><div><font face="Caveat" size="5">Caveat, large.</font> <font face="Playfair Display">Playfair Display.</font> <font face="Courier New" size="2">Courier New, small.</font></div><div><font color="#d9534f">Text colour</font> and <span style="background-color: rgb(246, 227, 161);">highlight</span>.</div><div><a href="https://example.com">A link</a></div>');
add('r2','file','Lists and quotes',0,.58,'<h2>Bulleted list</h2><ul><li>Fresh flowers</li><li>New bookmarks</li></ul><h2>Numbered list</h2><ol><li>Wake up</li><li>Make chai</li></ol><blockquote>A quote sits apart from the rest.</blockquote><hr><div style="text-align:left">Left</div><div style="text-align:center">Centred</div><div style="text-align:right">Right</div><div style="text-align:justify">Justified text stretches each full line so both edges of the column stay even and tidy.</div><div>A footnote mark<sup>*</sup></div>');
add('r3','file','Tables and code',1,.31,'<h2>Table</h2><table><tr><td><b>Day</b></td><td><b>Read</b></td><td><b>Mood</b></td></tr><tr><td>Mon</td><td>20 pages</td><td>Calm</td></tr><tr><td>Tue</td><td>35 pages</td><td>Happy</td></tr></table><h2>Code block</h2><pre>const shelf = ["books", "plants"];\nshelf.push("teddy");</pre>');
add('r4','file','Poems and pictures',1,.365,`<h2>Poetry</h2><div class="poem">The lamp is low, the pages wait,<br>the moon keeps watch, the hour is late.</div><h2>Collapsed content</h2><details><summary>Tap to reveal</summary><div>A hidden note to your future self.</div></details><h2>Image</h2><img alt="Moonlit hills" src="${pic}"><div><br></div>`);
add('r5','file','Recipe card',1,.42,'<h3>Recipe: masala chai</h3><b>Ingredients</b><ul><li>1 cup water</li><li>1 cup milk</li><li>Tea, ginger, cardamom</li></ul><b>Method</b><ol><li>Boil water with the spices.</li><li>Add tea and milk, then simmer.</li><li>Strain and pour.</li></ol>');
decor=decor.filter(d=>!['g20','g21','g22','g23','g24'].includes(d.id));
keep();try{localStorage.setItem('diary.demo3','1')}catch(e){}draw()}
/* one lamp is enough on the top shelf */
if(!get('diary.lamp1')){const lamps=decor.filter(d=>!d.parent&&!d.r&&d.kind==='lamp').sort((a,b)=>a.x-b.x).slice(1);decor=decor.filter(d=>!lamps.includes(d));keep();try{localStorage.setItem('diary.lamp1','1')}catch(e){}draw()}
/* portrait screens: size the book so one page fills the width, and pan to the other */
const stage=$('stage');
fit=function(){const r=stage.getBoundingClientRect();if(!r.width)return;const pan=r.width<=900&&r.width/r.height<1.3;stage.classList.toggle('pan',pan);
if(!pan){Object.assign(book.style,{left:'',top:'',transformOrigin:'',transform:`translate(-50%,-50%) scale(${Math.min(r.width/1250,r.height/800)||1})`});return}
const k=Math.min((r.height-12)/792,(r.width-12)/616);Object.assign(book.style,{left:'6px',top:Math.max(6,(r.height-792*k)/2)+'px',transformOrigin:'0 0',transform:`scale(${k})`})};
$('prev').addEventListener('click',()=>stage.scrollLeft=stage.scrollWidth);$('next').addEventListener('click',()=>stage.scrollLeft=0);
const openPan=openDoc;openDoc=it=>{openPan(it);stage.scrollLeft=0};
/* first visit: show around */
if(!get('diary.tourSeen'))tour();
/* arched wooden bookcase behind the shelves, with fairy lights (night only) following its outline */
const NS='http://www.w3.org/2000/svg',make2=id=>{const e=document.createElementNS(NS,'svg');e.id=id;e.setAttribute('aria-hidden','true');document.body.append(e);return e},board=make2('case'),fairy=make2('fairy');
function frame(){const r=$('list').getBoundingClientRect(),L=Math.max(12,innerWidth*.05-24),R=innerWidth-L,T=Math.max(22,r.top-66),S=r.top+62,B=innerHeight+20;
const arch=(l,r2,t)=>`M${l} ${B}V${S}A${(r2-l)/2} ${S-t} 0 0 1 ${r2} ${S}V${B}`,d=arch(L,R,T);
const W=Math.min(34,L*.75),A=Math.min(7,L*.15);
board.innerHTML='<path/>';const base=board.firstChild;base.setAttribute('d',d);const len=base.getTotalLength();
/* a point s along the arch, pushed off it sideways (positive = outwards) */
const at=(s,off)=>{const p=base.getPointAtLength(s),a=base.getPointAtLength(Math.max(0,s-2)),b=base.getPointAtLength(Math.min(len,s+2)),dx=b.x-a.x,dy=b.y-a.y,n=Math.hypot(dx,dy)||1;return[p.x+dy/n*off,p.y-dx/n*off]};
const wave=s=>A*Math.sin(s/250*2*Math.PI),line=(pts)=>pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');
const edge=off=>{const pts=[];for(let s=0;s<=len;s+=6)pts.push(at(s,wave(s)+off));return line(pts)};
const curve=edge(0),stroke=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
/* ivy tucked over the two shoulders */
let ivy='';const leaf=(x,y,r,k,c)=>ivy+=`<path transform="translate(${x} ${y}) rotate(${r}) scale(${k})" d="M0 0C7-11 20-9 25 0C18 9 7 10 0 0Z" fill="${c}" stroke="#2f4a26" stroke-width="1.5"/>`;
for(const s0 of[(B-S)+40,len-(B-S)-40])for(let i=-7;i<=7;i++){const s=s0+i*17,[x,y]=at(s,wave(s)+(i%2?9:-7));leaf(x,y,i*47+(s0>len/2?180:0),(1-Math.abs(i)/14)*Math.min(1,W/30),['#6f9455','#86a862','#557a43'][(i+9)%3])}
board.innerHTML=`<defs><pattern id="wood" width="76" height="420" patternUnits="userSpaceOnUse"><rect width="76" height="420" fill="#8f5230"/><rect width="38" height="420" fill="#98592f"/><path d="M12 0q8 105 0 210t0 210M27 0q-6 130 2 240t-2 180M55 0q9 90 0 200t0 220M66 0v420" fill="none" stroke="#6a371c" stroke-width="1.4" opacity=".55"/><ellipse cx="20" cy="96" rx="5" ry="12" fill="#6a371c" opacity=".6"/><ellipse cx="57" cy="300" rx="4" ry="9" fill="#6a371c" opacity=".6"/><path d="M1 0v420M38 0v420" stroke="#4a2412" stroke-width="2.5"/></pattern><radialGradient id="shade" cx=".5" cy=".45" r=".7"><stop offset=".5" stop-color="#2a1006" stop-opacity="0"/><stop offset="1" stop-color="#2a1006" stop-opacity=".6"/></radialGradient></defs>
<path d="${curve}" fill="url(#wood)"/><path d="${curve}" fill="url(#shade)"/>${stroke(curve,'#2e1508',W+7)}${stroke(curve,'#8a4a24',W)}${stroke(edge(W*.08),'#a9602f',W*.55)}${stroke(edge(W*.22),'#cf8a4c',W*.16)}${stroke(edge(-W*.14),'#6b3417',2.5,'opacity=".8"')}${stroke(edge(W*.02),'#7a3d1b',1.5,'stroke-dasharray="90 22 40 16"')}${ivy}`;
/* the string coils round the frame: only the half passing in front of the wood is drawn */
const R2=W*.5+6,turn=118,coil=s=>at(s,wave(s)+R2*Math.sin(s/turn*2*Math.PI));
let wires='',bulbs='';for(let s0=-turn/4;s0<len;s0+=turn){const pts=[];for(let s=s0;s<=s0+turn/2+4;s+=4)if(s>=0&&s<=len)pts.push(coil(s));if(pts.length>1)wires+=line(pts);
for(const k of[.04,.25,.46]){const s=s0+turn*k;if(s<0||s>len)continue;const[x,y]=coil(s);if(y<innerHeight)bulbs+=`<circle cx="${x}" cy="${y}" r="${W*.65}" fill="url(#halo)"/><ellipse cx="${x}" cy="${y}" rx="3.2" ry="4.8" transform="rotate(${k===.25?0:k<.25?-35:35} ${x} ${y})" fill="#ffeaa8"/>`}}
fairy.innerHTML=`<defs><radialGradient id="halo"><stop offset="0" stop-color="#ffd98a" stop-opacity=".95"/><stop offset=".3" stop-color="#ffb347" stop-opacity=".5"/><stop offset="1" stop-color="#ff9d2e" stop-opacity="0"/></radialGradient></defs>${stroke(wires,'#241008',2)}${bulbs}`}
addEventListener('resize',frame);document.fonts.ready.then(frame);frame();
