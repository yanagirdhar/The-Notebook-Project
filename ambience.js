window.Ambience={
// leaf clusters in image pixels: [polygon, pivot x, pivot y, seconds]
plants:{plant_shelf:[['0,140 48,140 63,172 66,296 0,296',45,142,4.2],['105,213 140,211 175,282 140,296 105,250',137,213,3.6],['44,18 82,18 82,48 60,50',77,47,3],['96,6 128,6 126,44 100,44',115,44,3.4],['162,36 204,36 204,66 172,68 162,62',166,64,2.8]],
plant_table:[['14,166 66,162 98,180 98,215 70,230 100,296 0,296',62,164,4.4],['0,106 48,106 55,135 25,174 0,174',50,128,3.2],['62,0 135,0 140,33 62,38',128,30,3.8],['174,30 207,30 207,101 186,101 172,66',176,45,3.1]]},
plant(id,src){const P=this.plants[id],im=`<image href="${src}" width="207" height="295"`;
return `<svg viewBox="0 0 207 295" overflow="visible"><mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="207" height="295"><rect width="207" height="295" fill="#fff"/>${P.map(p=>`<polygon points="${p[0]}"/>`).join('')}</mask>${im} mask="url(#${id}m)"/>`+
P.map((p,i)=>`<clipPath id="${id}${i}"><polygon points="${p[0]}"/></clipPath><g class="sway" style="--t:${p[3]}s;transform-origin:${p[1]}px ${p[2]}px;animation-delay:-${i}s">${im} clip-path="url(#${id}${i})"/></g>`).join('')+'</svg>'},
butterflies(room){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
// empty wall areas only: [x1,x2,y1,y2]
[[[180,1350,500,610],'#9a96f0'],[[980,1330,90,200],'#ff82b0']].forEach(([z,c])=>{const e=document.createElement('div');e.className='fly';
e.innerHTML=`<svg viewBox="0 0 40 32"><path fill="${c}" stroke="#6b3b2a" stroke-width="2" d="M20 14C12 0 0 3 4 13c2 5 9 4 16 3C9 17 7 30 14 29c4-1 6-6 6-11 0 5 2 10 6 11 7 1 5-12-6-13 7 1 14 2 16-3C40 3 28 0 20 14Z"/></svg>`;room.append(e);
const rnd=()=>[z[0]+Math.random()*(z[1]-z[0]),z[2]+Math.random()*(z[3]-z[2])];let a=rnd(),b,c1,t0,dur,wait=0;
const next=()=>{b=rnd();c1=[(a[0]+b[0])/2+(Math.random()-.5)*240,Math.random()<.5?z[2]:z[3]];dur=Math.max(3000,Math.hypot(b[0]-a[0],b[1]-a[1])*11);t0=null};next();
const step=now=>{requestAnimationFrame(step);if(now<wait)return;e.classList.remove('rest');t0??=now;let k=Math.min(1,(now-t0)/dur),s=k*k*(3-2*k),p=[0,1].map(i=>(1-s)**2*a[i]+2*(1-s)*s*c1[i]+s*s*b[i]);
e.style.left=p[0]/19.2+'%';e.style.top=(p[1]+Math.sin(now/180)*4)/10.8+'%';e.style.rotate=(b[0]>a[0]?12:-12)+'deg';
if(k===1){a=b;next();if(Math.random()<.35){wait=now+1500+Math.random()*2500;e.classList.add('rest')}}};requestAnimationFrame(step)})}};
