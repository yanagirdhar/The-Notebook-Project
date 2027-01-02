/* room tour for Brain Dump and Lists: same spotlight and card as the shelf tour, across both views */
(()=>{const isWell=!!document.getElementById('stage'),isList=!!document.getElementById('book'),KEY=isWell?'wellness.tourSeen':isList?'lists.tourSeen':'dump.tourSeen';
const T=(list,sel,title,text)=>({list,sel,title,text});
const STEPS=isWell?[
T(false,'.zone[data-name="Relax zone"]','Relax zone','The cat on the yoga mat. Click it for the calm side of Wellness.'),
T(false,'.zone[data-name="Fun zone"]','Fun zone','The dancing cat. Click it when you want something playful.'),
T(false,'#lamp','Day and night','Click the lamp to switch. At night the candles light up.'),
T(false,'#tools','Your tools','Profile, resources, reset corner, AI assistant and this tour.')
]:isList?[
T(false,'#book','Welcome to your lists','This is your spiral notebook. It opens on a blank page every time.'),
T(false,'#title','Name your list','Click the title to type a name.'),
T(false,'#tag','Category sticky note','Pick where this list belongs. General is the default.'),
T(false,'#rows','Write it down','Enter adds an item. Tab adds a sub-item and Shift+Tab moves it back. ▾ folds sub-lists. Tick a to-do and the pencil strikes it off.'),
T(false,'#save','Save and turn the page','Your list goes to My Lists and a fresh page appears.'),
T(false,'#add','Something new','Start a to-do, bulleted or numbered list, or add a decoration.'),
T(false,'.deco','Your craft table','Drag decorations around. Hover one and press × to remove it.'),
T(false,'#sky','Day and night','Changes the light here and in your room.'),
T(false,'#folder','My Lists','Opens every list you have saved. Let’s look inside.'),
T(true,'.wrap','Your saved lists','Click a page to open it. You can rename it there and tick off to-dos.'),
T(true,'.wrap .act','Quick actions','Move, copy, edit or delete a list.'),
T(true,'#catbtn','Categories','Add, rename, recolour, view or delete categories.'),
T(true,'#sort','Sort by category','Show only the lists from one category.'),
T(true,'#find','Search','Find a list by its name or anything written in it.'),
T(true,'#back','Back to the table','Returns you to a blank page.'),
T(false,'#tools','Your tools','Profile, resources, reset corner, AI assistant and this tour.')
]:[
T(false,'#paper','Welcome to Brain Dump','Write whatever is on your mind. The pencil follows along.'),
T(false,'#grab','Drag it away','Drag the page by its top or edges into the bin.'),
T(false,'#crumple','Or crumple it','One tap crumples the page and bins it for you.'),
T(false,'#sky','Day and night','Changes the light here and in your room.'),
T(false,'#bin','The bin keeps them','Tap the bin to read your dumps. Let’s look inside.'),
T(true,'.sheet','Your dumps','Click a note to open it in full.'),
T(true,'.sheet .act','Quick actions','Move, edit or delete a dump.'),
T(true,'#find','Search','Find a dump by what you wrote.'),
T(true,'#back','Back to the table','Returns you to your writing board.'),
T(false,'#tools','Your tools','Profile, resources, reset corner, AI assistant and this tour.')];
const css=document.createElement('style');css.textContent=`.tshield{position:fixed;inset:0;z-index:80}
.tspot{position:fixed;z-index:81;pointer-events:none;border:3px solid #f2c9cc;border-radius:16px;box-shadow:0 0 0 200vmax #0009;transition:all .25s}
.tcard{position:fixed;z-index:82;width:min(330px,88vw);box-sizing:border-box;padding:16px 20px;background:#fffbea;color:#6b3b2a;border:3px solid #f2c9cc;border-radius:18px;box-shadow:0 8px 24px #0005}
.tcard h2{margin:0 0 6px;font-size:22px}.tcard p{margin:0 0 12px}.tcard div{display:flex;gap:8px}.tcard button{padding:6px 14px}.touring .act{opacity:1!important}`;document.head.append(css);
let k=0,els=[];const $=id=>document.getElementById(id);
const tools=open=>{$('tools').hidden=!open;$('tab').textContent=open?'>':'<'};
function end(){els.forEach(e=>e.remove());els=[];document.querySelector('.touring')?.classList.remove('touring');tools(false);if($('dumps')&&!$('dumps').hidden)show(false);try{localStorage.setItem(KEY,'1')}catch(e){}}
function place(){const [,spot,card]=els;if(!card)return;const s=STEPS[k],t=document.querySelector(s.sel)||$('dumps'),r=t.getBoundingClientRect(),P=6,W=innerWidth,H=innerHeight;
Object.assign(spot.style,{left:r.left-P+'px',top:r.top-P+'px',width:r.width+P*2+'px',height:r.height+P*2+'px'});
const w=card.offsetWidth,h=card.offsetHeight,cx=v=>Math.max(8,Math.min(v,W-w-8)),cy=v=>Math.max(8,Math.min(v,H-h-8));
const p=[[r.right+18,cy(r.top)],[r.left-w-18,cy(r.top)],[cx(r.left),r.bottom+18],[cx(r.left),r.top-h-18]].find(([x,y])=>x>=8&&y>=8&&x+w<=W-8&&y+h<=H-8)||[cx(W-w),cy(H-h)];
card.style.left=p[0]+'px';card.style.top=p[1]+'px'}
function step(){const s=STEPS[k],card=els[2];if($('dumps')&&s.list===$('dumps').hidden)show(s.list);if(isWell)document.querySelector(s.sel).scrollIntoView({block:'nearest',inline:'center'});tools(s.sel==='#tools');
document.querySelector('.touring')?.classList.remove('touring');if(s.sel.endsWith('.act'))document.querySelector(s.sel)?.parentElement.classList.add('touring');
card.innerHTML=`<h2>${s.title}</h2><p>${s.text}</p><div>${k?'<button class="b" data-a="-1">Back</button>':''}<button class="b" data-a="1">${k<STEPS.length-1?'Next':'Done'}</button><button class="b" data-a="0">Skip</button></div>`;
place();setTimeout(place,300);card.querySelector('[data-a="1"]').focus()}
window.pageTour=()=>{if(els.length)return;k=0;els=['tshield','tspot','tcard'].map(c=>{const d=document.createElement('div');d.className=c;document.body.append(d);return d});
els[2].setAttribute('role','dialog');els[2].onclick=e=>{e.stopPropagation();const a=e.target.dataset.a;if(a===undefined)return;if(a==='0'||(a==='1'&&k===STEPS.length-1))return end();k+=+a;step()};step()};
addEventListener('resize',place);addEventListener('keydown',e=>{if(e.key==='Escape'&&els.length)end()});
addEventListener('load',()=>{let seen;try{seen=localStorage.getItem(KEY)}catch(e){}if(!seen)pageTour()})})();
