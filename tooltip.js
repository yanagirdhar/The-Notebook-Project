window.Tooltip={show(el,o){const t=document.getElementById('tip');t.innerHTML=`<strong></strong><span></span>`;t.firstChild.textContent=o.name;t.lastChild.textContent=o.desc;t.hidden=false;
const r=el.getBoundingClientRect(),w=t.offsetWidth,h=t.offsetHeight,cl=(v,m)=>Math.max(8,Math.min(v,m-8));
let y=r.top-h-8;if(y<8)y=r.bottom+8;t.style.left=cl(r.left+r.width/2-w/2,innerWidth-w)+'px';t.style.top=cl(y,innerHeight-h)+'px';el.setAttribute('aria-describedby','tip')},
hide(){document.getElementById('tip').hidden=true}};
