'use strict';
const el=id=>document.getElementById(id);
const fmt=n=>String(+Number(n).toFixed(6)).replace(/-/g,'−').replace('.',',');
const models={
 linear:{name:'2x + 1 = 7',l:x=>2*x+1,r:x=>7,L:x=>`2 · (${fmt(x)}) + 1`,R:x=>'7',roots:'{3}',explain:'Подходит только x = 3.'},
 square:{name:'x² = 9',l:x=>x*x,r:x=>9,L:x=>`(${fmt(x)})²`,R:x=>'9',roots:'{−3; 3}',explain:'Подходят два числа: −3 и 3.'},
 impossible:{name:'x + 2 = x + 5',l:x=>x+2,r:x=>x+5,L:x=>`${fmt(x)} + 2`,R:x=>`${fmt(x)} + 5`,roots:'∅',explain:'Правая часть всегда больше левой на 3: решений нет.'},
 universal:{name:'2(x + 1) = 2x + 2',l:x=>2*(x+1),r:x=>2*x+2,L:x=>`2 · (${fmt(x)} + 1)`,R:x=>`2 · ${fmt(x)} + 2`,roots:'ℝ (все действительные числа)',explain:'Это тождество, поэтому подходит любое действительное x.'},
 fraction:{name:'(x² − 9)/(x − 3) = 0',l:x=>(x*x-9)/(x-3),r:x=>0,L:x=>`(${fmt(x)}² − 9) / (${fmt(x)} − 3)`,R:x=>'0',roots:'{−3}',explain:'x = 3 запрещён: знаменатель равен нулю. x = −3 подходит.'}
};
let active='linear';
function verify(){
 const raw=el('tryX').value.trim();const out=el('rootStatus');
 if(raw===''||!Number.isFinite(Number(raw))){out.className='status warn';out.textContent='Введите конечное число в поле x.';return}
 const x=Number(raw),m=models[active];
 if(active==='fraction'&&x===3){el('leftValue').textContent='не определено';el('rightValue').textContent='0';el('leftExpr').textContent='Знаменатель равен нулю';el('rightExpr').textContent='0';out.className='status warn';out.textContent='Подстановка недопустима: делить на нуль нельзя. Число 3 не является корнем.';return}
 const l=m.l(x),r=m.r(x),ok=Math.abs(l-r)<1e-9;
 el('leftExpr').textContent=m.L(x);el('rightExpr').textContent=m.R(x);
 el('leftValue').textContent=fmt(l);el('rightValue').textContent=fmt(r);
 out.className='status'+(ok?'':' warn');
 out.textContent=(ok?'Верное равенство: это корень. ':'Неверное равенство: это не корень. ')+fmt(l)+(ok?' = ':' ≠ ')+fmt(r)+'. '+m.explain;
}
for(const btn of document.querySelectorAll('#modelTabs .tab'))btn.addEventListener('click',()=>{active=btn.dataset.model;for(const b of document.querySelectorAll('#modelTabs .tab'))b.setAttribute('aria-pressed',String(b===btn));el('modelFormula').textContent=models[active].name;el('rootsSet').textContent=models[active].roots;verify()});
el('tryX').addEventListener('input',verify);el('rootCheck').addEventListener('click',verify);
const candidates=[-5,-4,-3,-2,-1,0,1,2,3,4,5];
function drawCandidate(){const x=Number(el('scanX').value);el('scanCurrent').textContent=fmt(x);el('scanLeft').textContent=fmt(x*x);el('scanRight').textContent='9';
 const good=x*x===9;el('scanStatus').textContent=good?`x = ${fmt(x)} — корень: ${fmt(x)}² = 9.`:`x = ${fmt(x)} — не корень: ${fmt(x)}² ≠ 9.`;
 el('scanStatus').className='status'+(good?'':' warn');
 for(const btn of document.querySelectorAll('.candidate')){const is=+btn.dataset.x===x;btn.classList.toggle('active',is);btn.setAttribute('aria-pressed',String(is))}
 const root=el('scanSVG');root.replaceChildren();const svgNS='http://www.w3.org/2000/svg';
 const add=(tag,attrs,content)=>{const o=document.createElementNS(svgNS,tag);for(const [key,value]of Object.entries(attrs))o.setAttribute(key,String(value));if(content!==undefined)o.textContent=content;root.appendChild(o)};
 add('line',{x1:32,y1:100,x2:668,y2:100,stroke:'#778bac','stroke-width':3});
 for(let n=-5;n<=5;n++){let px=350+n*56;add('line',{x1:px,y1:92,x2:px,y2:108,stroke:'#7185a4','stroke-width':2});add('text',{x:px,y:128,'text-anchor':'middle','font-size':15,fill:'#4c5f7b'},n)}
 for(const n of [-3,3]){add('circle',{cx:350+n*56,cy:100,r:12,fill:'#c9efe0',stroke:'#169772','stroke-width':3});add('text',{x:350+n*56,y:65,'text-anchor':'middle','font-size':15,'font-weight':800,fill:'#08785a'},'корень')}
 add('circle',{cx:350+x*56,cy:100,r:7.5,fill:'#6249ce',stroke:'white','stroke-width':2});
 add('text',{x:350+x*56,y:155,'text-anchor':'middle',fill:'#563bc1','font-size':14,'font-weight':800},'проверяем x = '+fmt(x));
}
for(const x of candidates){const btn=document.createElement('button');btn.className='mini candidate';btn.type='button';btn.dataset.x=String(x);btn.textContent=fmt(x);btn.addEventListener('click',()=>{el('scanX').value=String(x);drawCandidate()});el('scanButtons').appendChild(btn)}
el('scanX').addEventListener('input',drawCandidate);
function updateBalance(){const shift=Number(el('shiftSlider').value),x=4;el('shiftCurrent').textContent=fmt(shift);
 const L=2*x+3+shift,R=11+shift;el('balanceBefore').textContent='2x + 3 = 11';
 el('balanceAfter').textContent=`2x + 3 ${shift<0?'−':'+'} ${fmt(Math.abs(shift))} = 11 ${shift<0?'−':'+'} ${fmt(Math.abs(shift))}`;
 el('balanceCalc').textContent=`При x = 4: ${fmt(L)} = ${fmt(R)}. Корень остался тем же.`;
 const s=el('balanceSVG');s.replaceChildren();const ns='http://www.w3.org/2000/svg';
 const add=(tag,a,t)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(a))n.setAttribute(k,String(v));if(t!==undefined)n.textContent=t;s.appendChild(n)};
 add('line',{x1:112,y1:77,x2:588,y2:77,stroke:'#3d68b9','stroke-width':7,'stroke-linecap':'round'});add('polygon',{points:'350,74 329,157 371,157',fill:'#e9b04c',stroke:'#bb822c','stroke-width':2});add('rect',{x:343,y:69,width:14,height:84,rx:5,fill:'#294c85'});add('line',{x1:112,y1:77,x2:112,y2:132,stroke:'#7184ac','stroke-width':3});add('line',{x1:588,y1:77,x2:588,y2:132,stroke:'#7184ac','stroke-width':3});
 for(const [cx,color,value]of[[112,'#dceafe',L],[588,'#e6f8ee',R]]){add('path',{d:`M ${cx-94} 132 L ${cx-70} 177 Q ${cx} 194 ${cx+70} 177 L ${cx+94} 132 Z`,fill:color,stroke:'#6f94bd','stroke-width':2});add('text',{x:cx,y:172,'text-anchor':'middle',fill:'#31537b','font-size':21,'font-weight':800},fmt(value))}
}
el('shiftSlider').addEventListener('input',updateBalance);
const qs=[...document.querySelectorAll('.question')],selected=Array(qs.length).fill(null),verified=Array(qs.length).fill(false);
const explanations=JSON.parse(document.getElementById('quizExplanations').textContent);
function score(){let checked=0,correct=0;qs.forEach((q,i)=>{if(verified[i]){checked++;if(selected[i]===Number(q.dataset.correct))correct++}});el('scoreValue').textContent=correct+' из '+qs.length;el('scoreHint').textContent=`Проверено ${checked} из ${qs.length}. Верных ответов: ${correct}.`}
function check(i){verified[i]=true;const q=qs[i],a=selected[i],correct=Number(q.dataset.correct),fb=q.querySelector('.feedback');fb.className='feedback '+(a===null?'neutral':a===correct?'good':'bad');fb.textContent=(a===null?'Ответ пока не выбран. ':a===correct?'Верно. ':'Неверно. ')+explanations[i];score()}
qs.forEach((q,i)=>{const opts=[...q.querySelectorAll('.answer')];opts.forEach((b,j)=>{b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{selected[i]=j;verified[i]=false;opts.forEach((v,k)=>{v.classList.toggle('selected',k===j);v.setAttribute('aria-pressed',String(k===j))});const fb=q.querySelector('.feedback');fb.textContent='';fb.className='feedback';score()})});const c=document.createElement('button');c.className='btn';c.type='button';c.textContent='Проверить этот ответ';c.addEventListener('click',()=>check(i));q.insertBefore(c,q.querySelector('.fallback-answer'))});
el('gradeAll').addEventListener('click',()=>{qs.forEach((q,i)=>check(i))});
el('resetAll').addEventListener('click',()=>{selected.fill(null);verified.fill(false);qs.forEach(q=>{q.querySelectorAll('.answer').forEach(b=>{b.classList.remove('selected');b.setAttribute('aria-pressed','false')});const f=q.querySelector('.feedback');f.textContent='';f.className='feedback';q.querySelector('details').open=false});score()});
verify();drawCandidate();updateBalance();score();
el('scriptNotice').textContent='Интерактивные лаборатории и проверка ответов включены. Для работы скачайте HTML и откройте в браузере, а не в предварительном просмотре Google Drive.';
