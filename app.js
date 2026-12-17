// Interaction logic: hover, click, search
const NS='http://www.w3.org/2000/svg',m=document.getElementById('m'),tip=document.getElementById('tip'),
nm=document.getElementById('nm'),ty=document.getElementById('ty'),l=document.getElementById('l'),q=document.getElementById('q');
const P=[],B=[],det=document.getElementById('det');
const kind=n=>UT.has(n)?'Union territory':'State';
let sel=-1;
function clr(){if(sel>=0)P[sel].classList.remove('sel');sel=-1;det.textContent='';nm.textContent='Pick a region';ty.textContent='28 states and 8 union territories'}
function pick(i){if(sel===i)return clr();if(sel>=0)P[sel].classList.remove('sel');sel=i;P[i].classList.add('sel');
 nm.textContent=D[i][0];ty.textContent=kind(D[i][0]);det.textContent='';const x=G[D[i][0]];
 const blk=(t,a,b)=>{const e=document.createElement('div');e.className='blk';const s=document.createElement('small');s.textContent=t;const n=document.createElement('b');n.textContent=a;e.append(s,n);if(b){const sp=document.createElement('span');sp.textContent=b;e.append(sp)}det.append(e)};
 const pp=t=>{const p=document.createElement('p');p.textContent=t;det.append(p)};
 if(typeof x==='string'){blk('Government',x)}else{blk('Ruling party',x[0],'Chief Minister: '+x[1]);blk('Opposition',x[2],x[3][0]==='~'?x[3].slice(1):'Leader of Opposition: '+x[3]);if(x[4])pp(x[4])}
 pp('As of 15 Dec 2026, from public sources. Check official sites for the latest.')}
m.addEventListener('click',e=>{if(e.target===m)clr()});
let cur=-1;
function on(i,show){
 if(!show){P[i].classList.remove('on');B[i].classList.remove('on');if(cur===i)cur=-1;return}
 if(cur>=0&&cur!==i){P[cur].classList.remove('on');B[cur].classList.remove('on')}
 cur=i;P[i].classList.add('on');B[i].classList.add('on');if(sel<0){nm.textContent=D[i][0];ty.textContent=kind(D[i][0])}}
m.addEventListener('pointerleave',()=>{if(cur>=0)on(cur,false);tip.classList.remove('show')});
D.forEach(([n,d],i)=>{
 const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('class','c'+(i*7%4));
 p.setAttribute('tabindex','0');p.setAttribute('aria-label',n);
 p.addEventListener('pointerenter',()=>on(i,true));
 p.addEventListener('pointerleave',()=>{on(i,false);tip.classList.remove('show')});
 p.addEventListener('pointermove',e=>{tip.textContent=n;tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px';tip.classList.add('show')});
 p.addEventListener('focus',()=>on(i,true));p.addEventListener('blur',()=>on(i,false));
 p.addEventListener('click',()=>pick(i));p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)}});
 m.appendChild(p);P.push(p);
 const li=document.createElement('li'),b=document.createElement('button');b.textContent=n;
 b.addEventListener('pointerenter',()=>on(i,true));b.addEventListener('pointerleave',()=>on(i,false));
 b.addEventListener('focus',()=>on(i,true));b.addEventListener('blur',()=>on(i,false));b.addEventListener('click',()=>pick(i));
 li.appendChild(b);l.appendChild(li);B.push(b);
});
q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();let c=0;
 B.forEach((b,i)=>{const h=b.textContent.toLowerCase().includes(v);b.parentNode.hidden=!h;c+=h;P[i].classList.toggle('hit',!!v&&h)});
 if(v&&c===1){const i=B.findIndex(b=>!b.parentNode.hidden);nm.textContent=D[i][0];ty.textContent=kind(D[i][0])}
 let e=document.getElementById('e');if(!c){if(!e){e=document.createElement('div');e.id='e';e.className='empty';e.textContent='No match. Try another name.';l.after(e)}}else if(e)e.remove()});
