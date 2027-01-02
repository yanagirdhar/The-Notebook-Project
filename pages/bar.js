/* gives the simple pages the same top-left bar and right toolbar as the rest */
(()=>{const back=document.querySelector('main>a.btn,body>a.btn');
if(back&&!document.querySelector('header')){const h=document.createElement('header');back.className='b';back.removeAttribute('style');h.append(back);document.body.prepend(h)}
if(document.getElementById('side'))return;
const s=document.createElement('aside');s.id='side';s.innerHTML='<button id="tab" type="button" aria-label="Tools" aria-expanded="false">&lt;</button><div id="tools" hidden></div>';document.body.append(s);
const [tab,tools]=s.children;tab.onclick=()=>{tools.hidden=!tools.hidden;tab.textContent=tools.hidden?'<':'>';tab.setAttribute('aria-expanded',!tools.hidden)};
[['profile','Profile','icon_profile'],['resources','Resource Library','icon_book'],['reset','Reset Corner','icon_mood'],['ai','AI Assistant','icon_tools']].forEach(([id,name,img])=>{
const b=document.createElement('button'),m=new Image();b.type='button';b.className='o';b.title=name;b.setAttribute('aria-label',name);m.src=`../components/${img}.png`;m.alt='';b.append(m);b.onclick=()=>location.href=id+'.html';tools.append(b)})})();
