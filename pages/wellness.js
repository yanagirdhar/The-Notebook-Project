(()=>{const root=document.documentElement,lamp=document.getElementById('lamp');
function theme(t){root.dataset.theme=t;lamp.firstChild.src=t==='night'?'../components_night/lamp.png':'../components/lamp.png';
try{localStorage.setItem('room.theme',t)}catch(e){}}
let saved;try{saved=localStorage.getItem('room.theme')}catch(e){}
theme(saved==='night'?'night':'day');
lamp.onclick=()=>theme(root.dataset.theme==='day'?'night':'day');
let armed;
document.querySelectorAll('.zone').forEach(z=>{let touch=false;const show=()=>Tooltip.show(z,{name:z.dataset.name,desc:''});
z.onpointerdown=e=>touch=e.pointerType!=='mouse';
z.onpointerenter=e=>e.pointerType==='mouse'&&show();z.onpointerleave=Tooltip.hide;
z.onfocus=show;z.onblur=()=>{Tooltip.hide();if(armed===z)armed=null};
z.onclick=e=>{if(touch&&armed!==z){e.preventDefault();armed=z;z.focus();show()}}});
const s=document.getElementById('scroller');s.scrollLeft=(s.scrollWidth-s.clientWidth)/2})();
(()=>{const tab=document.getElementById('tab'),tools=document.getElementById('tools');
tab.onclick=()=>{tools.hidden=!tools.hidden;tab.textContent=tools.hidden?'<':'>';tab.setAttribute('aria-expanded',!tools.hidden)};
[['profile','Profile','icon_profile'],['resources','Resource Library','icon_book'],['reset','Reset Corner','icon_mood'],['ai','AI Assistant','icon_tools']].forEach(([id,name,img])=>{
const b=document.createElement('button'),m=new Image();b.type='button';b.className='o';b.title=name;b.setAttribute('aria-label',name);m.src=`../components/${img}.png`;m.alt='';b.append(m);b.onclick=()=>location.href=id+'.html';tools.append(b)})})();
(()=>{const b=document.createElement('button');b.type='button';b.className='o';b.title='Wellness Tour';b.setAttribute('aria-label',b.title);b.innerHTML='<i>i</i>';b.onclick=()=>pageTour();document.getElementById('tools').append(b)})();
