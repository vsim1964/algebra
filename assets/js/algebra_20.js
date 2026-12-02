'use strict';
(function lesson20(){
const $=id=>document.getElementById(id);
const set=(id,value)=>{$(id).textContent=String(value);};
const fmt=n=>String(n).replace('-', '−');
const supers=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
const factor=a=>a<0?'('+fmt(a)+')':fmt(a);
const power=(a,n)=>factor(a)+supers(n);
function make(tag,cl,txt){const e=document.createElement(tag);e.className=cl;if(txt!==undefined)e.textContent=txt;return e;}
function group(values){const el=make('span','factor-group');values.forEach(([v,second],i)=>{if(i)el.append(make('span','times','·'));el.append(make('span','factor'+(second?' second':''),factor(v)));});return el;}
function updateProd(){
 const a=Number($('prodA').value),b=Number($('prodB').value),n=Number($('prodN').value);
 set('prodAOut',fmt(a));set('prodBOut',fmt(b));set('prodNOut',n);
 const groups=$('prodGroups'),sorted=$('prodSorted');groups.replaceChildren();sorted.replaceChildren();
 for(let i=0;i<n;i++){if(i)groups.append(make('span','times','·'));groups.append(group([[a,false],[b,true]]));}
 sorted.append(group(Array.from({length:n},()=>[a,false])),make('span','times','·'),group(Array.from({length:n},()=>[b,true])));
 set('prodResult','('+factor(a)+' · '+factor(b)+')'+supers(n)+' = '+power(a,n)+' · '+power(b,n));
 set('prodValue','Левая часть: '+fmt((a*b)**n)+'. Правая часть: '+fmt(a**n)+' · '+factor(b**n)+' = '+fmt(a**n*b**n)+'. По '+n+' множителей каждого вида.');
}
function updateNest(){
 const a=Number($('nestA').value),m=Number($('nestM').value),n=Number($('nestN').value);
 set('nestAOut',fmt(a));set('nestMOut',m);set('nestNOut',n);
 const grid=$('nestGrid');grid.replaceChildren();grid.style.gridTemplateColumns='repeat('+m+',minmax(0,1fr))';
 for(let i=0;i<m*n;i++)grid.append(make('span','factor-cell',factor(a)));
 grid.setAttribute('aria-label',n+' строк, по '+m+' множителей в каждой');
 set('nestResult','('+power(a,m)+')'+supers(n)+' = '+power(a,m*n));
 set('nestValue',m+' · '+n+' = '+(m*n)+' множителей. Значение: '+fmt(a**(m*n))+'.');
}
const cases=[
 ['(ab)³','prod','Каждый множитель возводится в третью степень: a³b³.'],
 ['(x²)⁵','nest','Внутренний и внешний показатели перемножаются: x¹⁰.'],
 ['x⁴ · x³','add','Умножаются степени с одинаковым основанием: x⁷.'],
 ['y⁸ : y³','sub','Делятся степени с одинаковым ненулевым основанием: y⁵ при y ≠ 0.'],
 ['(a + b)²','other','Основание — сумма. Правило степени произведения неприменимо.'],
 ['(−3x)⁴','prod','Возводим в степень каждый множитель: (−3)⁴ · x⁴ = 81x⁴.'],
 ['(p³)²','nest','Возводим степень в степень: p⁶.'],
 ['(a − b)³','other','Основание — разность, а не произведение.']
];
function resetCase(){const item=cases[Number($('caseSelect').value)];set('caseFormula',item[0]);$('caseAnswer').value='';$('caseFeedback').className='feedback';set('caseFeedback','Выберите ответ.');}
function checkCase(){const item=cases[Number($('caseSelect').value)],answer=$('caseAnswer').value;if(!answer){$('caseFeedback').className='feedback';set('caseFeedback','Сначала выберите ответ.');return;}const good=answer===item[1];$('caseFeedback').className='feedback '+(good?'good':'bad');set('caseFeedback',(good?'Верно. ':'Неверно. ')+item[2]);}
const tasks=[
 ['(a³)⁴ = a⁽?⁾',12,'3 · 4 = 12.'],
 ['(3x)² = ? · x²',9,'3² = 9, x возводится в квадрат отдельно.'],
 ['(b²)³ · b⁵ = b⁽?⁾',11,'2 · 3 + 5 = 11.'],
 ['(x²y³)⁴ = x⁸y⁽?⁾',12,'Для y показатель равен 3 · 4 = 12.'],
 ['(−2a)³ = ? · a³',-8,'(−2)³ = −8.'],
 ['(c³)⁽?⁾ = c¹⁵',5,'3 · ? = 15, значит ? = 5.'],
 ['((d²)³)⁴ = d⁽?⁾',24,'2 · 3 · 4 = 24.'],
 ['(k⁵)³ : k⁷ = k⁽?⁾',8,'5 · 3 − 7 = 8 при k ≠ 0.']
];
function resetTask(){const item=tasks[Number($('taskSelect').value)];set('taskFormula',item[0]);set('taskSolution',item[2]);$('taskAnswer').value='';$('taskDetails').open=false;$('taskFeedback').className='feedback';set('taskFeedback','Введите ответ.');}
function checkTask(){const item=tasks[Number($('taskSelect').value)],raw=$('taskAnswer').value.trim().replace(/−/g,'-');if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){$('taskFeedback').className='feedback';set('taskFeedback','Введите целое число.');return;}const good=Number(raw)===item[1];$('taskFeedback').className='feedback '+(good?'good':'bad');set('taskFeedback',good?'Верно. '+item[2]:'Неверно. Проверьте, к чему относится показатель, и выберите правило.');}
for(const id of ['prodA','prodB','prodN'])$(id).addEventListener('input',updateProd);
for(const id of ['nestA','nestM','nestN'])$(id).addEventListener('input',updateNest);
$('caseSelect').addEventListener('change',resetCase);
$('caseAnswer').addEventListener('change',()=>{$('caseFeedback').className='feedback';set('caseFeedback','Нажмите «Проверить».');});
$('caseCheck').addEventListener('click',checkCase);
$('caseNext').addEventListener('click',()=>{$('caseSelect').value=String((Number($('caseSelect').value)+1)%cases.length);resetCase();});
$('taskSelect').addEventListener('change',resetTask);$('taskCheck').addEventListener('click',checkTask);
$('taskAnswer').addEventListener('keydown',e=>{if(e.key==='Enter')checkTask();});
$('taskAnswer').addEventListener('input',()=>{$('taskFeedback').className='feedback';set('taskFeedback','Нажмите «Проверить».');});
$('taskReset').addEventListener('click',resetTask);
$('taskNext').addEventListener('click',()=>{$('taskSelect').value=String((Number($('taskSelect').value)+1)%tasks.length);resetTask();});
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
$('grade').addEventListener('click',()=>{let correct=0;for(const q of questions){const chosen=q.querySelector('input:checked'),good=chosen!==null&&chosen.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(good)correct++;f.className='question-feedback '+(good?'good':'bad');f.textContent=!chosen?'Ответ не выбран.':good?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+correct+' из '+questions.length);count();});
$('reset').addEventListener('click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';q.querySelector('details').open=false;}set('score','Готовы проверить себя?');count();});
updateProd();updateNest();resetCase();resetTask();count();
})();
