'use strict';
(() => {
const $=id=>document.getElementById(id);
const set=(id,value)=>{$(id).textContent=String(value);};
const fmt=n=>String(n).replace('-', '−').replace('.', ',');
const supers=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
const factor=a=>a<0?'('+fmt(a)+')':fmt(a);
const power=(a,n)=>factor(a)+supers(n);
function drawFactors(id,a,n,style){
 const row=$(id);row.replaceChildren();
 for(let i=0;i<n;i++){
  if(i){const dot=document.createElement('span');dot.className='times';dot.textContent='·';row.append(dot);}
  const el=document.createElement('span');el.className='factor '+style(i);el.textContent=factor(a);
  if(el.classList.contains('cancelled'))el.setAttribute('aria-label',factor(a)+' — сокращённый множитель');
  row.append(el);
 }
}
function updateMul(){
 const a=Number($('mulBase').value),m=Number($('mulM').value),n=Number($('mulN').value);
 set('mulBaseOut',fmt(a));set('mulMOut',m);set('mulNOut',n);
 drawFactors('mulFactors',a,m+n,i=>i<m?'':'second');
 set('mulResult',power(a,m)+' · '+power(a,n)+' = '+power(a,m+n));
 set('mulValue',m+' + '+n+' = '+(m+n)+' множителей. Значение: '+fmt(a**(m+n))+'.');
}
function updateDiv(){
 const a=Number($('divBase').value),m=Number($('divM').value),n=Number($('divN').value),pairs=a===0?0:Math.min(m,n);
 set('divBaseOut',fmt(a));set('divMOut',m);set('divNOut',n);
 drawFactors('divTop',a,m,i=>i<pairs?'cancelled':'');
 drawFactors('divBottom',a,n,i=>i<pairs?'cancelled':'second');
 const start=power(a,m)+' : '+power(a,n)+' = ';
 if(a===0){set('divResult',start+'не определено');set('divValue','Знаменатель равен нулю. Сокращение на ноль запрещено.');return;}
 if(m>n){set('divResult',start+power(a,m-n)+' = '+fmt(a**(m-n)));set('divValue','Сокращено пар: '+pairs+'. В числителе осталось '+(m-n)+' множителей; знаменатель равен 1.');}
 else if(m===n){set('divResult',start+'1');set('divValue','Все '+pairs+' пар сокращены. Числитель и знаменатель равны 1 после сокращения.');}
 else{const d=a**(n-m),exact=d<0?'−1/'+Math.abs(d):d===1?'1':'1/'+d;set('divResult',start+'1/'+power(a,n-m)+' = '+exact);set('divValue','Сокращено пар: '+pairs+'. В числителе 1, в знаменателе осталось '+(n-m)+' множителей.');}
}
const cases=[
 ['5³ · 5⁴','add','Одинаковые основания и умножение: 5⁷.'],
 ['7⁶ : 7²','sub','Одинаковое ненулевое основание и деление: 7⁴.'],
 ['2³ + 2⁴','other','Это сумма, а не произведение: 8 + 16 = 24.'],
 ['3² · 4²','other','Основания разные. Правило сложения показателей неприменимо непосредственно.'],
 ['0⁵ : 0²','zero','Делитель равен нулю. Выражение не определено.'],
 ['(−2)³ · (−2)⁴','add','Одинаковое отрицательное основание: (−2)⁷.'],
 ['x⁵ : x²','sub','При x ≠ 0 результат x³. Ограничение сохраняется.'],
 ['0² · 0³','add','При умножении нулевое основание допустимо: 0⁵ = 0.']
];
function resetCase(){const item=cases[Number($('caseSelect').value)];set('caseFormula',item[0]);$('caseAnswer').value='';$('caseFeedback').className='feedback';set('caseFeedback','Выберите ответ.');}
function checkCase(){const item=cases[Number($('caseSelect').value)],answer=$('caseAnswer').value;if(!answer){$('caseFeedback').className='feedback';set('caseFeedback','Сначала выберите ответ.');return;}const good=answer===item[1];$('caseFeedback').className='feedback '+(good?'good':'bad');set('caseFeedback',(good?'Верно. ':'Неверно. ')+item[2]);}
const tasks=[
 ['a³ · a⁷ = a⁽?⁾',10,'3 + 7 = 10.'],
 ['x⁹ : x⁴ = x⁽?⁾',5,'9 − 4 = 5 при x ≠ 0.'],
 ['b · b⁵ = b⁽?⁾',6,'b = b¹, поэтому 1 + 5 = 6.'],
 ['(c⁸ · c²) : c³ = c⁽?⁾',7,'8 + 2 − 3 = 7 при c ≠ 0.'],
 ['y⁴ : y⁴ = y⁽?⁾',0,'4 − 4 = 0, а y⁰ = 1 при y ≠ 0.'],
 ['p² : p⁶ = 1/p⁽?⁾',4,'В знаменателе после сокращения остаётся 6 − 2 = 4 множителя при p ≠ 0.'],
 ['d⁽?⁾ · d³ = d¹¹',8,'Искомое число плюс 3 равно 11; 11 − 3 = 8.'],
 ['k¹² : k⁽?⁾ = k⁵',7,'Из 12 вычитаем искомое число и получаем 5; 12 − 5 = 7 при k ≠ 0.']
];
function resetTask(){const item=tasks[Number($('taskSelect').value)];set('taskFormula',item[0]);set('taskSolution',item[2]);$('taskAnswer').value='';$('taskDetails').open=false;$('taskFeedback').className='feedback';set('taskFeedback','Введите ответ.');}
function checkTask(){const item=tasks[Number($('taskSelect').value)],raw=$('taskAnswer').value.trim();if(!/^\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){$('taskFeedback').className='feedback';set('taskFeedback','Введите целое неотрицательное число.');return;}const good=Number(raw)===item[1];$('taskFeedback').className='feedback '+(good?'good':'bad');set('taskFeedback',good?'Верно. '+item[2]:'Неверно. Проверьте действие над показателями.');}
for(const id of ['mulBase','mulM','mulN'])$(id).addEventListener('input',updateMul);
for(const id of ['divBase','divM','divN'])$(id).addEventListener('input',updateDiv);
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

updateMul();updateDiv();resetCase();resetTask();count();
})();
