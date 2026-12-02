'use strict';
(() => {
const $ = id => document.getElementById(id);
const fmt = n => String(n).replace('-', '−').replace('.', ',');
const supers = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
const factor = a => a < 0 ? '(' + fmt(a) + ')' : fmt(a);
const powText = (a,n) => factor(a) + supers(n);
const chain = (a,n) => Array.from({length:n}, () => factor(a)).join(' · ');
const set = (id,t) => { $(id).textContent = t; };
function updatePower(){
 const a=Number($('base').value), n=Number($('exp').value);
 set('baseOut',fmt(a));set('expOut',n);set('powerResult',powText(a,n)+' = '+fmt(a**n));
 const row=$('factors'), steps=$('steps');row.replaceChildren();steps.replaceChildren();
 let product=1;
 for(let i=0;i<n;i++){
  if(i){const dot=document.createElement('span');dot.className='times';dot.textContent='·';row.append(dot);}
  const el=document.createElement('span');el.className='factor';el.textContent=factor(a);row.append(el);
  product*=a; const step=document.createElement('div');step.className='power-step';const label=document.createElement('small');label.textContent='Множителей: '+(i+1);step.append(label,fmt(product));steps.append(step);
 }
 set('powerHint',n===1?'Один множитель: степень равна основанию.':n+' множителей, '+(n-1)+' действий умножения.');
}
function updateSigns(){
 const a=Number($('absBase').value),n=Number($('signExp').value),b=(-a)**n,m=-(a**n);
 set('absOut',a);set('signOut',n);set('bracketResult',powText(-a,n)+' = '+fmt(b));set('minusResult','−'+powText(a,n)+' = '+fmt(m));set('bracketChain',chain(-a,n));set('minusChain','−('+chain(a,n)+')');
 set('signHint',n%2===0?'Показатель чётный: значения различаются по знаку.':'Показатель нечётный: оба результата отрицательны и равны.');
}
const NS='http://www.w3.org/2000/svg';
function svg(parent,tag,attrs){const el=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));parent.append(el);return el;}
function drawSquare(n){
 const g=$('squareSvg');g.replaceChildren();const size=174,x=63,y=25;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)svg(g,'rect',{x:x+i*size/n,y:y+j*size/n,width:size/n,height:size/n,fill:'#dfd8ff',stroke:'#6850d9','stroke-width':1.5});
}
function drawCube(n){
 const g=$('cubeSvg');g.replaceChildren();
 const front=(i,j)=>[45+140*i/n,68+140*j/n];
 const top=(i,j)=>[45+140*i/n+65*j/n,68-48*j/n];
 const right=(i,j)=>[185+65*i/n,68+140*j/n-48*i/n];
 for(const [project,fill] of [[top,'#d9f4eb'],[right,'#90d9c5'],[front,'#bde9dd']]){
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const points=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([u,v])=>project(u,v).join(',')).join(' ');
   svg(g,'polygon',{points,fill,stroke:'#0b958d','stroke-width':1.25,'stroke-linejoin':'round'});
  }
 }
}
function updateGeometry(){
 const a=Number($('side').value);set('sideOut',a);drawSquare(a);drawCube(a);
 set('area','S = '+powText(a,2)+' = '+a*a+' см²');set('volume','V = '+powText(a,3)+' = '+a*a*a+' см³');
 set('geoHint','Квадрат: '+a+' рядов по '+a+' единичных квадратов. Куб: '+a+' слоёв по '+a*a+' единичных кубиков.');
}
const tasks=[
 ['2⁶',64,'2 · 2 · 2 · 2 · 2 · 2 = 64.'],
 ['(−3)³',-27,'(−3) · (−3) · (−3) = −27.'],
 ['−5²',-25,'−(5 · 5) = −25.'],
 ['(−4)²',16,'(−4) · (−4) = 16.'],
 ['7¹',7,'При показателе 1 степень равна основанию: 7.'],
 ['0⁷',0,'Семь нулевых множителей дают 0.'],
 ['(0,5)³',0.125,'0,5 · 0,5 · 0,5 = 0,125.'],
 ['2 + 3² · 2',20,'3² = 9; 9 · 2 = 18; 2 + 18 = 20.']
];
function resetTask(){
 const task=tasks[Number($('taskSelect').value)];set('taskFormula',task[0]);set('taskSolution',task[2]);$('taskAnswer').value='';$('taskDetails').open=false;$('taskFeedback').className='feedback';set('taskFeedback','Введите ответ.');
}
function checkTask(){
 const task=tasks[Number($('taskSelect').value)],raw=$('taskAnswer').value.trim().replace(/−/g,'-').replace(',','.'),value=Number(raw);
 const valid=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Number.isFinite(value);
 if(!valid){$('taskFeedback').className='feedback';set('taskFeedback','Введите число. Например, −27 или 0,125.');return;}
 const good=Math.abs(value-task[1])<1e-10;
 $('taskFeedback').className='feedback '+(good?'good':'bad');set('taskFeedback',good?'Верно. '+task[2]:'Пока неверно. Проверьте основание, показатель, скобки и порядок действий.');
}
for(const id of ['base','exp'])$(id).addEventListener('input',updatePower);
for(const id of ['absBase','signExp'])$(id).addEventListener('input',updateSigns);
$('side').addEventListener('input',updateGeometry);$('taskSelect').addEventListener('change',resetTask);
$('taskCheck').addEventListener('click',checkTask);$('taskAnswer').addEventListener('keydown',e=>{if(e.key==='Enter')checkTask();});
$('taskAnswer').addEventListener('input',()=>{$('taskFeedback').className='feedback';set('taskFeedback','Нажмите «Проверить».');});
$('taskReset').addEventListener('click',resetTask);$('taskNext').addEventListener('click',()=>{$('taskSelect').value=String((Number($('taskSelect').value)+1)%tasks.length);resetTask();});
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
$('grade').addEventListener('click',()=>{let correct=0;for(const q of questions){const chosen=q.querySelector('input:checked'),good=chosen!==null&&chosen.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(good)correct++;f.className='question-feedback '+(good?'good':'bad');f.textContent=!chosen?'Ответ не выбран.':good?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+correct+' из '+questions.length);count();});
$('reset').addEventListener('click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';q.querySelector('details').open=false;}set('score','Готовы проверить себя?');count();});
updatePower();updateSigns();updateGeometry();resetTask();count();
})();
