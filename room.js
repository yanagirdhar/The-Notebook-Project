(()=>{const room=document.getElementById('room'),art={},hits={},DECOR=['wall','floor','bunting','shadow_bunting','string_lights']; // drawn full-screen by #bg
const box=(e,x,y,w,h)=>Object.assign(e.style,{left:x/19.2+'%',top:y/10.8+'%',width:w/19.2+'%',height:h/10.8+'%'});
function draw(theme){Object.values(art).forEach(e=>e.remove());
LAYOUTS[theme].filter(l=>!DECOR.includes(l.id)).forEach(l=>{let e;if(Ambience.plants[l.id]){const d=document.createElement('div');d.innerHTML=Ambience.plant(l.id,l.file);e=d.firstChild;e.classList.add('plant')}else{e=new Image();e.src=l.file;e.alt=''}
box(e,l.x,l.y,l.width,l.height);e.style.zIndex=l.z;art[l.id]=e;room.append(e)})}
const tb=document.createElement('div');tb.className='tourbtn';tb.innerHTML='<img alt=""><b>i</b>';box(tb,1784,504,96,96);room.append(tb);
const glow=new Image();glow.src='bg/glow.png';glow.alt='';glow.className='glow';
function tick(){const d=new Date(),m=d.getMinutes()+d.getSeconds()/60;
art.clock_hand_hour.style.rotate=(d.getHours()%12*30+m/2)+'deg';art.clock_hand_minute.style.rotate=m*6+'deg'}
function setTheme(theme){document.documentElement.dataset.theme=theme;draw(theme);
tb.firstChild.src=theme==='night'?'components_night/icon_button_1.png':'components/icon_button.png';art.tour_btn=tb;
theme==='night'?room.append(glow):glow.remove();tick();
try{localStorage.setItem('room.theme',theme)}catch(e){}}
let saved;try{saved=localStorage.getItem('room.theme')}catch(e){}
setTheme(saved==='night'?'night':'day');
setInterval(tick,1000);document.addEventListener('visibilitychange',tick);
LAYOUTS.night.forEach(l=>new Image().src=l.file); // preload so the switch doesn't flicker
function toast(m){const t=document.getElementById('toast');t.textContent=m;clearTimeout(t.x);t.x=setTimeout(()=>t.textContent='',2500)}
function open(o){if(o.id==='tour')return Tour.start(hits);
if(o.id==='lamp')return setTheme(document.documentElement.dataset.theme==='day'?'night':'day');
location.href=`pages/${o.id}.html`}
let armed=null;
OBJECTS.forEach(o=>{hits[o.id]=o.hit.map((h,n)=>{const b=document.createElement('button');b.type='button';b.className='hit';b.setAttribute('aria-label',`${o.name}. ${o.desc}`);if(n)b.tabIndex=-1;box(b,...h);room.append(b);
const on=()=>{Tooltip.show(b,o);o.art.forEach(a=>art[a]?.classList.add('lit'))},off=()=>{Tooltip.hide();o.art.forEach(a=>art[a]?.classList.remove('lit'))};
let touch=false;
b.onpointerdown=e=>touch=e.pointerType!=='mouse';
b.onpointerenter=e=>e.pointerType==='mouse'&&on();b.onpointerleave=e=>e.pointerType==='mouse'&&off();
b.onfocus=on;b.onblur=()=>{off();if(armed===o)armed=null};
b.onclick=e=>{if(touch&&e.detail&&armed!==o){armed=o;b.focus();on();return}armed=null;off();open(o)};return b})});
document.getElementById('scroller').addEventListener('scroll',Tooltip.hide);
addEventListener('keydown',e=>e.key==='Escape'&&Tooltip.hide());
Ambience.butterflies(room);
if(!Tour.seen())Tour.start(hits)})();
