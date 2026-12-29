window.Tour=(()=>{const KEY='room.tourSeen';let els=[],i=0,hits,opener;
const save=()=>{try{localStorage.setItem(KEY,'1')}catch(e){}},seen=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
function end(){save();els.forEach(e=>e.remove());els=[];removeEventListener('resize',place);document.getElementById('scroller').inert=false;opener?.focus?.()}
function place(){const[s,shield,card]=els;if(!card)return;if(i<0){s.hidden=true;card.style.left=(innerWidth-card.offsetWidth)/2+'px';card.style.top=(innerHeight-card.offsetHeight)/2+'px';return}
const h=hits[OBJECTS[i].id];h[0].scrollIntoView({block:'nearest',inline:'center'});const R=h.map(e=>e.getBoundingClientRect()),P=8;
const x=Math.min(...R.map(r=>r.left))-P,y=Math.min(...R.map(r=>r.top))-P,X=Math.max(...R.map(r=>r.right))+P,Y=Math.max(...R.map(r=>r.bottom))+P;
s.hidden=false;Object.assign(s.style,{left:x+'px',top:y+'px',width:X-x+'px',height:Y-y+'px'});
card.style.maxHeight='';const w=card.offsetWidth,H=card.offsetHeight,cl=(v,m)=>Math.max(8,Math.min(v,m-8));
const spots=[[x-w-12,cl(y,innerHeight-H)],[X+12,cl(y,innerHeight-H)],[cl(x,innerWidth-w),Y+12],[cl(x,innerWidth-w),y-H-12]];
let p=spots.find(([a,b])=>a>=8&&b>=8&&a+w<=innerWidth-8&&b+H<=innerHeight-8);
if(!p){const below=innerHeight-Y>y;card.style.maxHeight=Math.max(120,(below?innerHeight-Y:y)-20)+'px';p=[cl(x,innerWidth-w),below?Y+12:Math.max(8,y-card.offsetHeight-12)]}
card.style.left=p[0]+'px';card.style.top=p[1]+'px'}
function render(){const[,shield,card]=els,last=i===OBJECTS.length-1,o=OBJECTS[i];shield.classList.toggle('dim',i<0);
card.innerHTML=i<0?`<h2>Welcome to your little space!</h2><p>Let's take a quick tour and show you around. Everything has its own little place here, and each object helps you organise a different part of your life.</p><div class="row"><button class="btn" data-a="next">Start Tour</button><button class="btn" data-a="skip">Skip Tour</button></div>`
:`<h2>${o.name}</h2><p>${o.desc}</p>${last?"<p>That's your little space! Everything you need, all in one place. Have fun exploring!</p>":''}<div class="row"><button class="btn" data-a="back">Back</button><button class="btn" data-a="next">${last?'Finish Tour':'Next'}</button><button class="btn" data-a="skip">Skip Tour</button></div>`;
place();card.querySelector('[data-a=next]').focus()}
function start(map){if(els.length)return;hits=map;i=-1;opener=document.activeElement;Tooltip.hide();
els=['spot','shield','card'].map(c=>{const d=document.createElement('div');d.className=c;document.body.append(d);return d});
const card=els[2];card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');document.getElementById('scroller').inert=true;
card.onclick=e=>{const a=e.target.dataset.a;if(!a)return;if(a==='skip'||(a==='next'&&i===OBJECTS.length-1))return end();i+=a==='next'?1:-1;render()};
addEventListener('resize',place);render()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&els.length)end()});
return{start,seen}})();
