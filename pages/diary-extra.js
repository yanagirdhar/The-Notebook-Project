/* sample content, added once and never over your own */
if(!get('diary.seeded')){const add=(id,type,name,parent=null,html='')=>items.push({id,type,name,parent,html});
['Travel','Recipes','School'].forEach((n,i)=>add('s'+i,'folder',n));
add('s5','folder','Semester 1','s2');add('s6','folder','Goa trip','s0');
const long='<h1>A slow Sunday</h1><p><i>Turn the page with the arrows.</i></p>'+'<p>I woke up late, made chai and watched the rain from the window. Nothing was urgent, and that felt like a small gift I want to remember.</p>'.repeat(14)+'<h2>Little wins</h2><ul><li>Watered the plants</li><li>Called home</li></ul><table><tr><td><b>Habit</b></td><td><b>Done</b></td></tr><tr><td>Water</td><td>Yes</td></tr><tr><td>Walk</td><td>Yes</td></tr></table><blockquote>Small days count too.</blockquote>';
'My Sunday,Gratitude,Monday,Ideas,Letters'.split(',').forEach((n,i)=>add('f'+i,'file',n,null,i?`<h2>${n}</h2><p>A few thoughts for today…</p>`:long));
add('t1','file','Packing list','s0','<h2>Packing list</h2><ul><li>Sunscreen</li><li>Camera</li></ul>');add('t2','file','Day one','s6','<p>We reached the beach by noon.</p>');add('t3','file','Banana bread','s1','<h2>Banana bread</h2><ol><li>Mash</li><li>Mix</li><li>Bake 45 minutes</li></ol>');add('t4','file','Physics','s5','<p>Revise chapter 3.</p>');
save();try{localStorage.setItem('diary.seeded','1')}catch(e){}}
/* select, drag, rename, delete */
const picked=new Set();let selecting=false;
const bar2=el('div');bar2.id='picked';bar2.hidden=true;document.body.append(bar2);
function mark(){document.querySelectorAll('.w').forEach(w=>w.classList.toggle('sel',picked.has(w.dataset.id)));bar2.hidden=!selecting;bar2.textContent='';if(!selecting)return;
const b=(t,f)=>{const x=el('button','b',t);x.onclick=f;bar2.append(x)};bar2.append(el('span','',picked.size+' selected'));b('Delete',()=>remove([...picked]));if(cur())b('Move out',()=>move([...picked],items.find(i=>i.id===cur()).parent));b('Done',stop)}
function stop(){selecting=false;picked.clear();mark()}
function inside(id,root){for(;id;id=items.find(i=>i.id===id)?.parent)if(id===root)return true;return false}
function move(ids,to){items.forEach(i=>{if(ids.includes(i.id)&&!inside(to,i.id))i.parent=to});save();stop();draw()}
function ask(title,value,ok){const s=el('div','shield dim'),c=el('div','card pop');c.innerHTML='<h2></h2><input type="text" maxlength="40"><button class="b">OK</button> <button class="b">Cancel</button>';c.firstChild.textContent=title;
const i=c.querySelector('input'),[y,n]=c.querySelectorAll('button'),end=()=>{s.remove();c.remove()};if(value===null)i.hidden=true;else i.value=value;
y.onclick=()=>{if(value!==null&&!i.value.trim())return;end();ok(i.value.trim())};n.onclick=s.onclick=end;i.onkeydown=e=>e.key==='Enter'&&y.click();document.body.append(s,c);(value===null?n:i).focus()}
function edit(it){const s=el('div','shield dim'),c=el('div','card pop');c.innerHTML=`<h2>Edit ${it.type}</h2><input type="text" maxlength="40" aria-label="Name">${sizePick(it.size||'small')}<button class="b">Save</button> <button class="b">Cancel</button>`;
const i=c.querySelector('input'),[y,n]=c.querySelectorAll('button'),end=()=>{s.remove();c.remove()};i.value=it.name;
y.onclick=()=>{const name=i.value.trim();if(!name)return i.focus();it.name=name;it.size=pickedSize(c);save();end();draw()};
n.onclick=s.onclick=end;c.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')y.click();if(e.key==='Escape')end()};document.body.append(s,c);i.focus()}
function remove(ids){if(!ids.length)return;ask(`Delete ${ids.length} item(s) and everything inside?`,null,()=>{items=items.filter(i=>!ids.some(d=>inside(i.id,d)));trail=trail.filter(t=>!t||items.some(i=>i.id===t));at=Math.min(at,trail.length-1);save();stop();draw()})}
function drop(node,to){node.ondragover=e=>{e.preventDefault();node.classList.add('over')};node.ondragleave=()=>node.classList.remove('over');
node.ondrop=e=>{e.preventDefault();node.classList.remove('over');const id=e.dataTransfer.getData('text');if(id)move(picked.has(id)?[...picked]:[id],to())}}
function thing(it,c){const w=el('div','w '+it.type+(it.size==='big'?' big':'')),b=el('button',c+' '+it.type),a=el('span','act');w.dataset.id=it.id;b.setAttribute('aria-label',it.name);
if(c==='item')b.append(el('i'),el('span','',it.name));else{b.append(el('span','',it.name));b.style.background=['#d5e39c','#efb6a0','#cdb7e8','#f6d57c','#b4cdea'][items.indexOf(it)%5]}
let timer,held=false,x,y;const cancel=()=>clearTimeout(timer);
b.onpointerdown=e=>{held=false;x=e.clientX;y=e.clientY;timer=setTimeout(()=>{held=selecting=true;picked.add(it.id);mark()},500)};
b.onpointerup=b.onpointerleave=b.onpointercancel=cancel;b.onpointermove=e=>Math.hypot(e.clientX-x,e.clientY-y)>8&&cancel();b.oncontextmenu=e=>e.preventDefault();
b.onclick=()=>{if(held){held=false;return}if(selecting){picked.has(it.id)?picked.delete(it.id):picked.add(it.id);return mark()}it.type==='folder'?go(it.id):openDoc(it)};
w.draggable=true;w.ondragstart=e=>{cancel();e.dataTransfer.setData('text',it.id)};if(it.type==='folder')drop(w,()=>it.id);
[['✎','Edit name and size',()=>edit(it)],['🗑','Delete',()=>remove([it.id])]].forEach(([t,l,f])=>{const q=el('button','',t);q.setAttribute('aria-label',l);q.title=l;q.onclick=f;a.append(q)});
if(picked.has(it.id))w.classList.add('sel');w.append(b,a);return w}
drop($('bk'),()=>items.find(i=>i.id===cur())?.parent??null);
addEventListener('keydown',e=>e.key==='Escape'&&stop());
/* home-style buttons with hover names */
$('mode').innerHTML='<img src="../components/icon_folder_view.png" alt="">';
const tip=(b,name,desc)=>{if(!b)return;b.removeAttribute('title');b.setAttribute('aria-label',name);b.onpointerenter=e=>e.pointerType==='mouse'&&Tooltip.show(b,{name,desc});b.onpointerleave=b.onblur=()=>Tooltip.hide();b.onfocus=()=>Tooltip.show(b,{name,desc});b.addEventListener('click',()=>Tooltip.hide())};
tip($('mode'),'Folder view','Switch between the bookshelf and simple icons.');tip($('add'),'Add to your shelf','Create a file, folder or trinket.');tip($('tab'),'Your tools','Profile, resources, AI assistant and the shelf tour.');
[...$('tools').children].forEach(b=>tip(b,b.getAttribute('aria-label'),{'Profile':'Manage your account and personal information.','Resource Library':'Explore guides, articles and blogs.','Reset Corner':'Find encouragement and take a moment to reset.','AI Assistant':'Get help organising your thoughts and plans.','Shelf Tour':'Take a guided tour of your shelf.'}[b.getAttribute('aria-label')]));
/* smoother page turn: right-hand pages now show their text while turning */
function half(page){const d=el('div','turn'),v=el('div','view'),c=T.cloneNode(true);c.removeAttribute('id');c.contentEditable=false;c.style.transform=`translateX(${-page*600}px)`;v.append(c);d.append(v);return d}
function flip(to){if(busy||to<0||to===spread)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches){spread=to;return show()}busy=true;
const f=to>spread,a=spread*2,z=to*2,leaf=el('div','leaf'),still=half(f?a:a+1);still.style.left=f?0:'600px';leaf.style.left=f?'600px':0;leaf.style.transformOrigin=f?'left':'right';
leaf.append(half(f?a+1:a),half(f?z:z+1));book.append(still,leaf);spread=to;show();
requestAnimationFrame(()=>requestAnimationFrame(()=>leaf.style.transform=`rotateY(${f?-180:180}deg)`));setTimeout(()=>{leaf.remove();still.remove();busy=false},1220)}
/* toolbar */
const bar=$('bar'),close=$('close'),[font,size]=bar.querySelectorAll('select');close.textContent='Back to Shelf';$('editor').append(close);bar.textContent='';
const btn=(l,n,f,to=bar)=>{const b=el('button');b.type='button';b.innerHTML=l;b.title=n;b.onmousedown=e=>e.preventDefault();b.onclick=()=>{f();to.closest('details')?.removeAttribute('open')};to.append(b)};
const cmd=(l,n,c,v,to)=>btn(l,n,()=>run(c,v),to),html=h=>()=>run('insertHTML',h+'<div><br></div>'),sep=()=>bar.append(el('hr'));
const menu=(label,list)=>{const d=el('details'),m=el('div');d.append(el('summary','',label+' ▾'),m);bar.append(d);list.forEach(([l,f])=>btn(l,l.replace(/<[^>]+>/g,''),f,m));d.ontoggle=()=>d.open&&bar.querySelectorAll('details').forEach(o=>o!==d&&(o.open=false))};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),text=()=>esc(range?.toString()||'code');
cmd('↶','Undo','undo');cmd('↷','Redo','redo');sep();
menu('Style',[['Normal text',()=>run('formatBlock','div')],...[1,2,3,4,5,6].map(n=>['Heading '+n,()=>run('formatBlock','h'+n)])]);bar.append(font,size);sep();
cmd('<b>B</b>','Bold','bold');cmd('<i>I</i>','Italic','italic');cmd('<u>U</u>','Underline','underline');cmd('<s>S</s>','Strikethrough','strikeThrough');btn('&lt;&gt;','Inline code',()=>run('insertHTML',`<code>${text()}</code>&nbsp;`));
for(const[n,c,v]of[['Text colour','foreColor','#c0392b'],['Highlight','hiliteColor','#f6e3a1']]){const i=el('input');i.type='color';i.value=v;i.title=n;i.onchange=()=>run(c,i.value);bar.append(i)}sep();
btn('🔗','Link',()=>{const keep=range;ask('Link address','https://',u=>{if(/^https?:\/\//.test(u)){range=keep;run('createLink',u)}})});btn('🖼','Image',()=>$('pic').click());cmd('❝','Quote','formatBlock','blockquote');sep();
cmd('•≡','Bulleted list','insertUnorderedList');cmd('1≡','Numbered list','insertOrderedList');
menu('≡',[['Align left','Left'],['Align centre','Center'],['Align right','Right'],['Justify','Full']].map(([l,v])=>[l,()=>run('justify'+v)]));sep();
menu('More',[['— Divider',html('<hr>')],['✱ Footnote',()=>run('insertHTML','<sup>*</sup>&nbsp;')],['{ } Code block',html('<pre>code</pre>')],['▦ Table',html('<table>'+('<tr>'+'<td><br></td>'.repeat(3)+'</tr>').repeat(3)+'</table>')],
['Add table row',()=>{const r=cell()?.parentNode;if(r){const n=r.cloneNode(true);[...n.cells].forEach(c=>c.innerHTML='<br>');r.after(n);changed()}}],['Add table column',()=>{const c=cell();if(c){[...c.closest('table').rows].forEach(r=>r.insertCell(c.cellIndex+1).innerHTML='<br>');changed()}}],
['⌄ Collapsed content',html('<details open><summary>Title</summary><div>Hidden text</div></details>')],['✒ Poetry',html('<div class="poem">Write your poem here</div>')],['🍴 Recipe',html('<h3>Recipe</h3><b>Ingredients</b><ul><li></li></ul><b>Method</b><ol><li></li></ol>')]]);
draw();
