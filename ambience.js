window.Ambience={
// The leaves are bent by a smooth warp of the whole picture, so nothing is ever cut apart.
// vines: [left, right, anchor y, tip y, reach px, seconds] ; leaves: [x, y, radius, reach px, seconds]
plants:{plant_shelf:{vines:[[-40,52,95,290,10,4.6],[118,190,195,285,8,3.9]],leaves:[[105,32,24,3,3],[178,55,24,3.5,3.4],[38,78,22,3,2.8]]},
plant_table:{vines:[[-40,66,100,290,10,4.8]],leaves:[[100,22,24,3,3.2],[180,52,26,3.5,3.7],[50,85,26,3,2.9]]}},
plant(id,src){const P=this.plants[id],pad=14,box=document.createElement('div'),c=document.createElement('canvas');box.append(c);
const img=new Image();img.onload=()=>{const w=img.width,h=img.height,W=w+2*pad,H=h+2*pad;c.width=W;c.height=H;
Object.assign(c.style,{position:'absolute',left:-pad/w*100+'%',top:-pad/h*100+'%',width:W/w*100+'%',height:H/h*100+'%'});
const g=c.getContext('2d');g.drawImage(img,pad,pad);
const from=g.getImageData(0,0,W,H),to=g.createImageData(W,H),s=from.data,o=to.data;
for(let i=0;i<s.length;i+=4)for(let k=0;k<3;k++)s[i+k]=s[i+k]*s[i+3]/255; // premultiply: no dark fringes
const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
// each moving part: weight per pixel, plus a phase delay that grows down the vine
const parts=[];const add=(sec,fn)=>{const x=new Float32Array(W*H),y=new Float32Array(W*H),lag=new Float32Array(W*H);
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const n=j*W+i,v=fn(i-pad,j-pad);x[n]=v[0];y[n]=v[1];lag[n]=v[2]}parts.push({sec,x,y,cos:lag.map(Math.cos),sin:lag.map(Math.sin)})};
P.vines.forEach(([l,r,y0,y1,A,sec])=>add(sec,(x,y)=>{const k=Math.max(0,Math.min(1,(y-y0)/(y1-y0)));
return[A*Math.pow(k,1.4)*ease((x-l+22)/22)*ease((r+22-x)/22),0,k*1.6]}));
P.leaves.forEach(([cx,cy,r,A,sec],n)=>add(sec,(x,y)=>{const f=A*Math.exp(-((x-cx)**2+(y-cy)**2)/(r*r));return[f,f*.6,n*2]}));
let last=0,seen=false;
const frame=now=>{if(box.isConnected)seen=true;else if(seen)return; // stops after a theme switch
requestAnimationFrame(frame);if(now-last<33)return;last=now;
const ph=parts.map(p=>{const a=now/1000*2*Math.PI/p.sec;return[Math.sin(a),Math.cos(a)]});
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const n=j*W+i;let x=i,y=j;
for(let q=0;q<parts.length;q++){const p=parts[q],v=ph[q][0]*p.cos[n]-ph[q][1]*p.sin[n];x-=p.x[n]*v;y-=p.y[n]*v}
x=x<0?0:x>W-2?W-2:x;y=y<0?0:y>H-2?H-2:y;
const x0=x|0,y0=y|0,fx=x-x0,fy=y-y0,a=(y0*W+x0)*4,b=a+4,d=a+W*4,e=d+4,m=n*4,
wa=(1-fx)*(1-fy),wb=fx*(1-fy),wd=(1-fx)*fy,we=fx*fy,al=s[a+3]*wa+s[b+3]*wb+s[d+3]*wd+s[e+3]*we;
for(let k=0;k<3;k++)o[m+k]=al?(s[a+k]*wa+s[b+k]*wb+s[d+k]*wd+s[e+k]*we)*255/al:0;o[m+3]=al}
g.putImageData(to,0,0)};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)requestAnimationFrame(frame)};
img.src=PLANT_DATA[src];return box},
butterflies(room){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
// empty wall areas only: [x1,x2,y1,y2]
[[[180,1350,500,610],'#9a96f0'],[[980,1330,90,200],'#ff82b0']].forEach(([z,c])=>{const e=document.createElement('div');e.className='fly';
e.innerHTML=`<svg viewBox="0 0 40 32"><path fill="${c}" stroke="#6b3b2a" stroke-width="2" d="M20 14C12 0 0 3 4 13c2 5 9 4 16 3C9 17 7 30 14 29c4-1 6-6 6-11 0 5 2 10 6 11 7 1 5-12-6-13 7 1 14 2 16-3C40 3 28 0 20 14Z"/></svg>`;room.append(e);
const rnd=()=>[z[0]+Math.random()*(z[1]-z[0]),z[2]+Math.random()*(z[3]-z[2])];let a=rnd(),b,c1,t0,dur,wait=0;
const next=()=>{b=rnd();c1=[(a[0]+b[0])/2+(Math.random()-.5)*240,Math.random()<.5?z[2]:z[3]];dur=Math.max(3000,Math.hypot(b[0]-a[0],b[1]-a[1])*11);t0=null};next();
const step=now=>{requestAnimationFrame(step);if(now<wait)return;e.classList.remove('rest');t0??=now;let k=Math.min(1,(now-t0)/dur),s=k*k*(3-2*k),p=[0,1].map(i=>(1-s)**2*a[i]+2*(1-s)*s*c1[i]+s*s*b[i]);
e.style.left=p[0]/19.2+'%';e.style.top=(p[1]+Math.sin(now/180)*4)/10.8+'%';e.style.rotate=(b[0]>a[0]?12:-12)+'deg';
if(k===1){a=b;next();if(Math.random()<.35){wait=now+1500+Math.random()*2500;e.classList.add('rest')}}};requestAnimationFrame(step)})}};
