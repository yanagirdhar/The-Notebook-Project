const $=id=>document.getElementById(id),root=document.documentElement;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const uid=()=>Math.random().toString(36).slice(2,9);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){$('title').textContent='Storage full: change not saved'}};

const note=(text,x,y,o={})=>({id:uid(),type:'note',text,x,y,font:'Caveat',paper:'plain',bg:'#fff7c2',color:'#6b3b2a',...o});
const stick=(art,x,y,size='medium')=>({id:uid(),type:'sticker',art,x,y,size});
const bingo=(name,sub,bg,goals)=>({id:uid(),type:'bingo',name,sub,bg,cells:Array.from({length:25},(_,i)=>{const[icon,...t]=(goals[i]||'⭐ Free space').split(' ');return{icon,text:t.join(' '),done:i===12}})});
const vision=(name,items)=>({id:uid(),type:'vision',name,items});
function seed(){return{boards:[
 vision('Soft life 2027',[note('do it for your\nfuture self',8,12,{bg:'#ffd0d6',paper:'torn'}),note('2027',40,35,{font:'Playfair Display',bg:'#ffffff'}),note('read more,\nscroll less',68,15,{paper:'lined'}),stick('🌷',30,8,'large'),stick('🎀',75,60,'large'),stick('☕',15,62,'large')]),
 vision('Travel dreams',[note('see the mountains',10,20,{bg:'#cfe8ff',paper:'grid'}),note('say yes to\nthe weekend trip',55,50,{font:'Special Elite',paper:'torn'}),stick('✈️',45,10,'large'),stick('🏔️',70,18,'large'),stick('📷',25,60,'large')]),
 bingo('2027 Bingo','the year of trying things','#f7b7c3',['📚 Read 20 books','🎵 Go to a concert','💰 Start savings','🧵 Learn to sew','🍳 Cook more','🧘 Stretch daily','🌳 Visit a park','✍️ Journal weekly','🎨 Paint something','🧳 Weekend trip','☕ Solo date','🌱 Grow a plant']),
 bingo('Cozy winter bingo','small joys only','#b9d4f1',['🍫 Make cocoa','🕯️ Candle night','📖 Finish a book','🧣 Wear a new scarf','🎬 Movie marathon','🍪 Bake cookies','💌 Write a letter','🧩 Do a puzzle'])],
 dash:null}}
let S;try{S=JSON.parse(get('bulletin.v1'))}catch(e){}
if(!S){S=seed();const[v,,b]=S.boards;S.dash=[{id:uid(),type:'quote',x:3,y:6},{id:uid(),type:'focus',period:'week',x:3,y:55},{id:uid(),type:'spent',label:'reading',time:'3h 20m',x:23,y:62},{id:uid(),type:'board',ref:v.id,x:27,y:5},{id:uid(),type:'board',ref:b.id,x:65,y:10},stick('🌸',50,70,'large')]}
const save=()=>put('bulletin.v1',JSON.stringify(S));
let view='dash';
const board=id=>S.boards.find(b=>b.id===id),items=()=>view==='dash'?S.dash:board(view).items;

const QUOTES=['Small steps still move you.','Start before you feel ready.','Rest is part of the plan.','Done is a lovely place to begin.','Be gentle, and keep going.'];
const FOCUS={day:'1h 45m',week:'9h 30m',month:'38h'}; // dummy until the alarm clock exists

function content(it){
 if(it.type==='sticker'){const s={small:4,medium:7,large:11}[it.size];if(it.art.startsWith('data:')){const m=new Image();m.src=it.art;m.alt='';m.draggable=false;m.style.width=s*1.4+'cqw';return m}const e=el('div','',it.art);e.style.fontSize=s+'cqw';return e}
 if(it.type==='board'){const b=board(it.ref),w=el('div','mini');w.append(b.type==='bingo'?card(b):canvas(b.items,true));return w}
 const q=QUOTES[Math.floor(Date.now()/6048e5)%QUOTES.length];
 const d=it.type==='quote'?{text:'Quote of the week\n“'+q+'”',bg:'#ffffff',paper:'torn'}:it.type==='focus'?{text:`Focus this ${it.period}\n${FOCUS[it.period]}`,bg:'#cfe8ff',paper:'grid'}:it.type==='spent'?{text:`Time spent ${it.label}\n${it.time}`,bg:'#d9f2b4'}:it;
 const e=el('div','note '+(d.paper||'plain'),d.text);e.style.backgroundColor=d.bg;e.style.color=d.color||'#6b3b2a';e.style.fontFamily=`"${d.font||'Gochi Hand'}",cursive`;return e}

function canvas(list,mini){const c=el('div','cv');
 for(const it of list){if(it.type==='board'&&(mini||!board(it.ref)))continue;
  const w=el('div','it'),x=el('button','x','×');w.style.left=it.x+'%';w.style.top=it.y+'%';x.setAttribute('aria-label','Remove');
  x.onclick=()=>{list.splice(list.indexOf(it),1);save();draw()};
  w.append(content(it));if(it.type!=='sticker')w.append(el('span','pin'));w.append(x);c.append(w);
  if(mini)continue;
  w.onpointerdown=e=>{if(e.target===x)return;e.preventDefault();const r=c.getBoundingClientRect(),sx=e.clientX,sy=e.clientY,ox=it.x,oy=it.y;let moved=false;w.setPointerCapture(e.pointerId);
   w.onpointermove=m=>{const dx=m.clientX-sx,dy=m.clientY-sy;if(Math.hypot(dx,dy)>4)moved=true;it.x=Math.max(0,Math.min(92,ox+dx/r.width*100));it.y=Math.max(0,Math.min(88,oy+dy/r.height*100));w.style.left=it.x+'%';w.style.top=it.y+'%'};
   w.onpointerup=()=>{w.onpointermove=w.onpointerup=null;if(moved)save();else if(it.type==='board'){view=it.ref;draw()}else if(it.type==='note')editNote(it)}}}
 return c}

function card(b,edit){const d=el('div','bingo'),g=el('div','cells');d.style.background=`radial-gradient(#fff9 12%,#0000 13%) 0 0/24px 24px ${b.bg}`;
 b.cells.forEach(c=>{const t=el('button',c.done?'done':'');t.append(el('i','',c.icon),c.text);t.setAttribute('aria-pressed',c.done);if(edit)t.onclick=()=>{c.done=!c.done;save();draw()};g.append(t)});
 d.append(el('h2','',b.name),el('p','',b.sub),g);return d}

/* generic popup: fields are [key,label,value,options|type] */
function ask(title,fields,done){const d=$('dlg'),f=el('form');f.method='dialog';f.append(el('h3','',title));const inp={};
 for(const[k,label,val,kind]of fields){const l=el('label','',label);let i;if(Array.isArray(kind)){i=el('select');kind.forEach(o=>{const[v,n]=Array.isArray(o)?o:[o,o];i.add(new Option(n,v))})}else{i=el(kind==='area'?'textarea':'input');if(kind&&kind!=='area')i.type=kind}i.value=val;inp[k]=i;l.append(i);f.append(l)}
 const ok=el('button','b','Save'),no=el('button','b','Cancel');no.type='button';no.onclick=()=>d.close();f.append(ok,' ',no);
 f.onsubmit=()=>done(Object.fromEntries(Object.entries(inp).map(([k,i])=>[k,i.value])));d.replaceChildren(f);d.showModal()}
const add=it=>{items().push(it);save();draw()};
function editNote(it){const n=it||note('',40,40);ask(it?'Edit text':'New text',[['text','Words',n.text,'area'],['font','Font',n.font,['Caveat','Gochi Hand','Comic Neue','Playfair Display','Special Elite']],['paper','Paper',n.paper,['plain','lined','grid','torn']],['bg','Paper colour',n.bg,'color'],['color','Text colour',n.color,'color']],v=>{Object.assign(n,v);if(it){save();draw()}else add(n)})}
function addSticker(){ask('Add a sticker',[['art','Sticker','🎀',['🎀','🌸','🌷','⭐','🍒','🦋','☕','📚','✈️',['upload','Upload my own image']]],['size','Size','medium',['small','medium','large']]],v=>{
 if(v.art!=='upload')return add(stick(v.art,45,40,v.size));
 const f=$('file');f.value='';f.onchange=()=>{const m=new Image(),u=URL.createObjectURL(f.files[0]);m.onload=()=>{const k=Math.min(1,400/Math.max(m.width,m.height)),c=el('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);add(stick(c.toDataURL('image/png'),45,40,v.size))};m.src=u};f.click()})}
function pick(type){const list=S.boards.filter(b=>b.type===type);if(!list.length){view='folder';return draw()}
 ask('Pin a '+type+' board',[['ref','Board',list[0].id,list.map(b=>[b.id,b.name])]],v=>add({id:uid(),type:'board',ref:v.ref,x:35,y:20}))}
function editBingo(b){ask(b?'Edit bingo card':'New bingo card',[['name','Title',b?.name||'My bingo'],['sub','Subtitle',b?.sub||''],['bg','Background',b?.bg||'#f7b7c3','color'],['goals','One square per line: icon, space, goal',b?b.cells.map(c=>c.icon+' '+c.text).join('\n'):'','area']],v=>{
 const n=bingo(v.name,v.sub,v.bg,v.goals.split('\n').filter(s=>s.trim()));
 if(b){n.cells.forEach((c,i)=>c.done=b.cells[i].done);Object.assign(b,n,{id:b.id})}else{S.boards.push(n);view=n.id}save();draw()})}
const newVision=()=>ask('New vision board',[['name','Name','My vision board']],v=>{const b=vision(v.name,[]);S.boards.push(b);view=b.id;save();draw()});

$('add').onclick=()=>{const m=$('menu');if(!m.hidden)return m.hidden=true;
 const basic=[['Sticker',addSticker],['Text',()=>editNote()]];
 const list=view==='folder'?[['New vision board',newVision],['New bingo card',()=>editBingo()]]:view!=='dash'?(board(view).type==='bingo'?[['Edit title and squares',()=>editBingo(board(view))]]:basic):[
 ['Vision board',()=>pick('vision')],['Bingo card',()=>pick('bingo')],...basic,['Quote of the week',()=>add({id:uid(),type:'quote',x:40,y:40})],
 ['Focus time',()=>ask('Focus time',[['period','Show','week',['day','week','month']]],v=>add({id:uid(),type:'focus',period:v.period,x:40,y:40}))],
 ['Time spent post-it',()=>ask('Time spent',[['label','Doing what?','reading'],['time','Time (sample for now)','2h']],v=>add({id:uid(),type:'spent',...v,x:40,y:40}))]];
 m.replaceChildren(...list.map(([n,fn])=>{const b=el('button','',n);b.onclick=()=>{m.hidden=true;fn()};return b}));m.style.left=$('add').offsetLeft+'px';m.style.top=$('add').offsetTop+58+'px';m.hidden=false};

function draw(){$('menu').hidden=true;const main=$('main'),b=board(view);
 $('title').textContent=view==='dash'?'':view==='folder'?'My boards':b.name;$('back').textContent=view==='dash'?'Back to Room':'Back to board';
 if(view==='folder'){const l=el('div');l.id='list';S.boards.forEach(b=>{const c=el('div','card'),m=el('div','mini'),del=el('button','b','Delete');m.append(b.type==='bingo'?card(b):canvas(b.items,true));c.tabIndex=0;c.onclick=c.onkeydown=e=>{if(e.type==='click'||e.key==='Enter'){view=b.id;draw()}};
  del.onclick=e=>{e.stopPropagation();ask('Delete “'+b.name+'”? Press Save to confirm.',[],()=>{S.boards=S.boards.filter(x=>x!==b);S.dash=S.dash.filter(i=>i.ref!==b.id);save();draw()})};c.append(m,el('h3','',b.name),del);l.append(c)});return main.replaceChildren(l)}
 const w=el('div','wrap');w.append(b?.type==='bingo'?card(b,true):canvas(items()));
 if(b?.type==='bingo')w.style.width='min(640px,88vw,75vh)';
 else w.insertAdjacentHTML('beforeend','<svg class="lights" aria-hidden="true"><rect width="100%" height="100%" rx="12"/></svg>');
 if(view==='dash'){const c=new Image();c.src='../components/clock_face.png';c.alt='';c.className='clk';w.append(c)}main.replaceChildren(w)}

$('back').onclick=()=>{if(view==='dash')location.href='../index.html';else{view='dash';draw()}};
$('folder').onclick=()=>{view='folder';draw()};
const theme=t=>{root.dataset.theme=t;$('mode').textContent=t==='night'?'☀️':'🌙'};
theme(get('room.theme')==='night'?'night':'day');
$('mode').onclick=()=>{const t=root.dataset.theme==='night'?'day':'night';put('room.theme',t);theme(t)};
$('tab').onclick=()=>{const t=$('tools');t.hidden=!t.hidden;$('tab').textContent=t.hidden?'<':'>'};
[['profile','Profile','icon_profile'],['resources','Resource Library','icon_book'],['reset','Reset Corner','icon_mood'],['ai','AI Assistant','icon_tools']].forEach(([id,name,img])=>{const b=el('button','o'),m=new Image();b.title=name;b.setAttribute('aria-label',name);m.src=`../components/${img}.png`;m.alt='';b.append(m);b.onclick=()=>location.href=id+'.html';$('tools').append(b)});
draw();
