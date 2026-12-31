const $=id=>document.getElementById(id),root=document.documentElement;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){toast('Could not save on this device')}};
function toast(m){const t=$('toast');t.textContent=m;clearTimeout(t.x);t.x=setTimeout(()=>t.textContent='',2500)}
const DUMMY=['Call Aai about the weekend plan.\nAsk if the parcel reached.\nBuy sweets on the way.\nAlso check the train timings.',
'App idea: a tiny plant that grows every time I finish a focus session.\nMaybe it wilts if I skip a week?',
'Why am I so behind on the assignment?\nStart with the intro only, 20 minutes, then take a break.',
'Money stuff:\nsplit dinner bill\ncancel the music trial before it renews\nsave for headphones',
'Drink more water. Stretch after lunch. Sleep before 12 for once.',
'Team meeting notes to sort later: design review moved, need final screens, ask who is presenting.'];
let dumps;try{dumps=JSON.parse(get('dump.items'))}catch(e){}
if(!Array.isArray(dumps))dumps=DUMMY.map((text,i)=>({id:'d'+i,text}));
const save=()=>put('dump.items',JSON.stringify(dumps)),count=()=>$('count').textContent=dumps.length;
let editing=null;const box=$('text');box.value=get('dump.draft')||'';
box.oninput=()=>{const d=dumps.find(d=>d.id===editing);if(d){d.text=box.value;save()}else put('dump.draft',box.value)};

function show(list){$('dumps').hidden=!list;$('desk').hidden=list;$('back').hidden=!list;$('home').hidden=false;$('find').hidden=!list;$('find').value='';document.body.classList.toggle('list',list);if(list)draw()}
function draw(){const L=$('dumps');L.textContent='';
if(!dumps.length)L.innerHTML='<p class="b">No dumps yet. Go back to the table and write one.</p>';
const q=$('find').value.trim().toLowerCase(),found=dumps.filter(d=>d.text.toLowerCase().includes(q));
if(dumps.length&&!found.length)L.innerHTML='<p class="b">No dumps match your search.</p>';
found.forEach(d=>{const s=document.createElement('article');s.className='sheet';
s.innerHTML='<button class="read"><span></span></button><div class="act"><button title="Move" aria-label="Move">↗</button><button title="Edit" aria-label="Edit">✏️</button><button title="Delete" aria-label="Delete">🗑️</button></div>';
s.querySelector('span').textContent=d.text;
s.querySelector('.read').onclick=()=>{$('full').textContent=d.text;$('reader').hidden=false;$('x').focus()};
const [mv,ed,del]=s.querySelectorAll('.act button');
mv.onclick=e=>{e.stopPropagation();const open=s.querySelector('.menu');shut();if(open)return;
const m=document.createElement('div');m.className='menu';m.onclick=e=>e.stopPropagation();
m.innerHTML='<button>✨ Magic move</button><select aria-label="Move to"><option value="">Move to…</option>'+['Diary','Journal','Finance','Wellness','Health','Teams','Timer'].map(n=>`<option>${n}</option>`).join('')+'</select>';
m.firstChild.onclick=()=>{shut();toast('Magic move needs the AI to be set up first')};
m.lastChild.onchange=e=>{toast(`Preview only: nothing was moved to ${e.target.value}`);shut()};s.append(m)};
ed.onclick=()=>{editing=d.id;box.value=d.text;show(false);box.focus()};
del.onclick=()=>{const i=dumps.indexOf(d);if(!del.dataset.sure){del.dataset.sure=1;del.textContent='✔';toast('Tap ✔ to delete this dump');setTimeout(()=>{delete del.dataset.sure;del.textContent='🗑️'},2500);return}
dumps.splice(i,1);if(editing===d.id){editing=null;box.value=''}save();count();draw()};
L.append(s)})}
$('find').oninput=draw;
const shut=()=>document.querySelectorAll('.menu').forEach(m=>m.remove());
addEventListener('click',shut);
const close=()=>$('reader').hidden=true;$('x').onclick=close;$('reader').onclick=e=>e.target===$('reader')&&close();
addEventListener('keydown',e=>{if(e.key==='Escape'){close();shut()}});
$('back').onclick=()=>{editing=null;box.value=get('dump.draft')||'';show(false)};

/* drag, crumple, bin */
const ghost=(x,y)=>{const g=document.createElement('div');g.className='ghost';g.textContent=box.value;g.style.left=x+'px';g.style.top=y+'px';document.body.append(g);return g};
const mouth=()=>{const r=$('bin').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.2]};
const poly=a=>`polygon(${a})`;
const SHAPES=['0 0,25% 0,50% 0,75% 0,100% 0,100% 50%,100% 100%,50% 100%,0 100%,0 50%',
'8% 12%,22% 3%,48% 18%,70% 2%,88% 16%,80% 48%,96% 88%,52% 80%,10% 94%,20% 52%',
'26% 30%,38% 14%,50% 28%,66% 16%,84% 34%,70% 52%,80% 76%,54% 70%,24% 82%,34% 54%',
'34% 38%,42% 28%,52% 36%,62% 30%,72% 42%,64% 51%,70% 66%,50% 62%,32% 68%,38% 50%'].map(poly);
let busy=false;
function crumple(g){if(busy)return;busy=true;const [x,y]=mouth(),slow=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const crease=root.dataset.theme==='night'?'#ffffff30':'#0003';
/* layer the creases over the paper, so it keeps its colour and grain */
g.style.backgroundImage=`repeating-conic-gradient(from 20deg,#0000 0 25deg,${crease} 45deg,#0000 60deg),${getComputedStyle(g).backgroundImage}`;
const here={left:g.style.left,top:g.style.top};
g.animate([{...here,clipPath:SHAPES[0],scale:1,rotate:'0deg'},{...here,clipPath:SHAPES[1],scale:.85,rotate:'-14deg',offset:.25},{...here,clipPath:SHAPES[2],scale:.75,rotate:'22deg',offset:.45},{left:x+'px',top:y-120+'px',clipPath:SHAPES[3],scale:.7,rotate:'200deg',offset:.72},{left:x+'px',top:y+'px',clipPath:SHAPES[3],scale:.3,rotate:'380deg'}],{duration:slow?1200:1,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{g.remove();
$('bin').animate([{rotate:'0deg'},{rotate:'-7deg'},{rotate:'6deg'},{rotate:'0deg'}],slow?350:1);
const d=dumps.find(d=>d.id===editing);if(d)d.text=box.value;else dumps.unshift({id:'d'+Date.now(),text:box.value});
editing=null;box.value='';put('dump.draft','');save();count();$('paper').style.visibility='';busy=false;toast('Dumped. Open the bin to see it.')}}
const empty=()=>!box.value.trim()&&(toast('Write something first'),box.focus(),true);
$('crumple').onclick=()=>{if(busy||empty())return;const r=$('paper').getBoundingClientRect(),g=ghost(r.left+r.width/2,r.top+r.height/2);$('paper').style.visibility='hidden';crumple(g)};
$('paper').onpointerdown=e=>{if(busy||e.button||e.target.closest('textarea,button')||empty())return;e.preventDefault();
const g=ghost(e.clientX,e.clientY),p=$('paper');p.style.visibility='hidden';
const over=e=>{const r=$('bin').getBoundingClientRect();return e.clientX>r.left-30&&e.clientX<r.right+30&&e.clientY>r.top-40&&e.clientY<r.bottom+30};
const move=e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';$('bin').classList.toggle('over',over(e))};
const up=e=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);$('bin').classList.remove('over');
if(e.type==='pointerup'&&over(e))crumple(g);else{g.remove();p.style.visibility=''}};
addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up)};
$('paper').style.touchAction='none';
$('bin').onclick=()=>{if(!busy)show(true)};

/* day / night and side tools, as on the shelf */
const paint=()=>{const n=root.dataset.theme==='night',s=$('sky');s.textContent=n?'☀️':'🌙';s.title=n?'Switch to day':'Switch to night';s.setAttribute('aria-label',s.title)};
$('sky').onclick=()=>{root.dataset.theme=root.dataset.theme==='night'?'day':'night';put('room.theme',root.dataset.theme);paint()};
$('tab').onclick=()=>{const t=$('tools');t.hidden=!t.hidden;$('tab').textContent=t.hidden?'<':'>'};
[['profile','Profile','icon_profile'],['resources','Resource Library','icon_book'],['reset','Reset Corner','icon_mood'],['ai','AI Assistant','icon_tools'],['','How Brain Dump works']].forEach(([id,name,img])=>{const b=document.createElement('button');b.className='o';b.title=name;b.setAttribute('aria-label',name);
b.innerHTML=img?`<img src="../components/${img}.png" alt="">`:'<i>i</i>';
b.onclick=()=>{if(id)return location.href=id+'.html';$('full').textContent='Write on the paper.\n\nDrag the paper (by its top or edges) into the bin.\n\nTap the bin to see your dumps. Hover one to move, edit or delete it.';$('reader').hidden=false};$('tools').append(b)});
paint();count();

/* the pencil follows the text cursor, then rests beside the board */
const pen=$('pencil');let idle;
const tip=(x,y)=>{pen.style.left=x-15+'px';pen.style.top=y-217+'px'};
function rest(){pen.classList.remove('writing');const r=$('slot').getBoundingClientRect();tip(r.left+r.width/2,r.bottom-r.height*.2)}
function follow(){const s=getComputedStyle(box),r=box.getBoundingClientRect(),m=document.createElement('div'),c=document.createElement('span');
for(const p of['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','padding'])m.style[p]=s[p];
Object.assign(m.style,{position:'fixed',top:0,left:0,visibility:'hidden',boxSizing:'border-box',width:box.clientWidth+'px',whiteSpace:'pre-wrap',overflowWrap:'break-word'});
m.textContent=box.value.slice(0,box.selectionEnd);c.textContent='\u200b';m.append(c);document.body.append(m);
tip(r.left+c.offsetLeft,r.top+Math.max(26,Math.min(box.clientHeight,c.offsetTop-box.scrollTop+26)));m.remove();
pen.classList.add('writing');clearTimeout(idle);idle=setTimeout(rest,1500)}
['input','keyup','click'].forEach(t=>box.addEventListener(t,follow));addEventListener('resize',rest);
new MutationObserver(()=>{clearTimeout(idle);if(!$('desk').hidden)rest()}).observe($('desk'),{attributes:true});
addEventListener('load',rest);rest();
