'use strict';
(function lesson21(cases,tasks){
const $=id=>document.getElementById(id);
const set=(id,value)=>{$(id).textContent=String(value);};
const num=id=>Number($(id).value);
const fmt=n=>String(n).replace('-','−');
const sup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
const letter=(name,n)=>n===0?'':name+(n===1?'':sup(n));
const letters=(m,n)=>letter('x',m)+letter('y',n);
function mono(c,m,n){if(c===0)return '0';const l=letters(m,n);return !l?fmt(c):(c===1?'':c===-1?'−':fmt(c))+l;}
function node(tag,cl,t){const el=document.createElement(tag);el.className=cl;el.textContent=t;return el;}
function updateMono(){
 const c=num('coef'),m=num('expX'),n=num('expY'),l=letters(m,n);
 set('coefOut',fmt(c));set('expXOut',m);set('expYOut',n);
 set('monoFormula',mono(c,m,n));set('monoCoef',fmt(c));set('monoLetters',c===0?'—':l||'1');set('monoDegree',c===0?'не определена':m+n);
 const row=$('degreeStrip');row.replaceChildren();
 if(c!==0){for(let i=0;i<m;i++)row.append(node('span','','x'));for(let i=0;i<n;i++)row.append(node('span','yletter','y'));}
 set('monoHint',c===0?'Нулевой одночлен: буквенные множители не сохраняются, степень не определена.':m+n===0?'Ненулевая постоянная: степень 0.':m+' + '+n+' = '+(m+n)+' буквенных множителей.');
}
function factors(id,items){const row=$(id);row.replaceChildren();items.forEach(([t,cl],i)=>{if(i)row.append(node('span','times','·'));row.append(node('span','mono-token '+cl,t));});}
function updateStandard(){
 const a=num('facA'),b=num('facB'),m=num('powA'),n=num('powB'),c=a*b;
 for(const [id,v] of [['facA',a],['facB',b],['powA',m],['powB',n]])set(id+'Out',fmt(v));
 const f=v=>v<0?'('+fmt(v)+')':fmt(v);
 const x1=letter('x',m),x2=letter('x',n);
 factors('rawFactors',[[f(a),''],[x1,'letter'],[f(b),''],['y','yletter'],[x2,'letter']]);
 factors('sortedFactors',[[f(a),''],[f(b),''],[x1,'letter'],[x2,'letter'],['y','yletter']]);
 set('standardResult',mono(c,m+n,1));
 set('standardHint',c===0?'Произведение числовых множителей равно нулю, поэтому весь одночлен равен 0.':f(a)+' · '+f(b)+' = '+fmt(c)+'; '+m+' + '+n+' = '+(m+n)+' для x; степень одночлена '+(m+n+1)+'.');
}
function resetCase(){const t=cases[num('caseSelect')];set('caseFormula',t[0]);$('caseAnswer').value='';$('caseFeedback').className='feedback';set('caseFeedback','Выберите ответ.');}
function checkCase(){const t=cases[num('caseSelect')],a=$('caseAnswer').value;if(!a){set('caseFeedback','Сначала выберите ответ.');return;}const good=a===t[1];$('caseFeedback').className='feedback '+(good?'good':'bad');set('caseFeedback',(good?'Верно. ':'Неверно. ')+t[2]);}
const inputs=['taskCoef','taskX','taskY'];
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[4]+' Стандартный вид: '+mono(t[1],t[2],t[3])+'.');inputs.forEach(id=>{$(id).value='';});$('taskDetails').open=false;$('taskFeedback').className='feedback';set('taskFeedback','Введите три числа.');}
function checkTask(){const t=tasks[num('taskSelect')],raw=inputs.map(id=>$(id).value.trim().replace(/−/g,'-'));const v=raw.map(Number);if(raw.some((s,i)=>!(/^[+-]?\d+$/.test(s))||!Number.isSafeInteger(v[i]))||v[1]<0||v[2]<0){$('taskFeedback').className='feedback';set('taskFeedback','Введите целый коэффициент и два целых неотрицательных показателя.');return;}const ok=v.map((x,i)=>x===t[i+1]),good=ok.every(Boolean);$('taskFeedback').className='feedback '+(good?'good':'bad');set('taskFeedback',good?'Верно: '+mono(...v)+'. '+t[4]:'Проверьте: '+['коэффициент','показатель x','показатель y'].filter((_,i)=>!ok[i]).join(', ')+'.');}
for(const id of ['coef','expX','expY'])$(id).addEventListener('input',updateMono);
for(const id of ['facA','facB','powA','powB'])$(id).addEventListener('input',updateStandard);
$('caseSelect').addEventListener('change',resetCase);
$('caseAnswer').addEventListener('change',()=>{$('caseFeedback').className='feedback';set('caseFeedback','Нажмите «Проверить».');});
$('caseCheck').addEventListener('click',checkCase);
$('caseNext').addEventListener('click',()=>{$('caseSelect').value=String((num('caseSelect')+1)%cases.length);resetCase();});
$('taskSelect').addEventListener('change',resetTask);$('taskCheck').addEventListener('click',checkTask);
for(const id of inputs){$(id).addEventListener('keydown',e=>{if(e.key==='Enter')checkTask();});$(id).addEventListener('input',()=>{$('taskFeedback').className='feedback';set('taskFeedback','Нажмите «Проверить».');});}
$('taskReset').addEventListener('click',resetTask);$('taskNext').addEventListener('click',()=>{$('taskSelect').value=String((num('taskSelect')+1)%tasks.length);resetTask();});
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
$('grade').addEventListener('click',()=>{let correct=0;for(const q of questions){const chosen=q.querySelector('input:checked'),good=chosen!==null&&chosen.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(good)correct++;f.className='question-feedback '+(good?'good':'bad');f.textContent=!chosen?'Ответ не выбран.':good?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+correct+' из '+questions.length);count();});
$('reset').addEventListener('click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';q.querySelector('details').open=false;}set('score','Готовы проверить себя?');count();});
updateMono();updateStandard();resetCase();resetTask();count();
})([["3x²y","yes","Число 3 умножается на степени переменных x и y."],["x + 3","no","Это сумма, а не произведение чисел и степеней переменных."],["−8","yes","Любое число является постоянным одночленом."],["1/x","no","Переменная находится в знаменателе; запись не является одночленом."],["2x · 3x²","yes","Это произведение допустимых множителей; стандартный вид 6x³."],["x²/5","yes","Деление на 5 равносильно умножению на 1/5; стандартный вид (1/5)x²."],["(x + y)²","no","Основание степени — сумма, а не отдельная переменная; это не одночлен."],["−a","yes","Это произведение −1 и a; показатель a равен 1."]],[["2x · 3x² · y",6,3,1,"2·3 = 6; x·x² = x³; y имеет показатель 1."],["(−4y²) · 2x · x²",-8,3,2,"−4·2 = −8; x·x² = x³; y² сохраняется."],["x · (−1) · y · y³",-1,1,4,"Коэффициент −1; x¹ и y⁴."],["5x² · 2x",10,3,0,"5·2 = 10; x²·x = x³; y отсутствует."],["(−3y) · (−2y²)",6,0,3,"(−3)·(−2) = 6; y·y² = y³; x отсутствует."],["7 · 2",14,0,0,"7·2 = 14; это постоянный одночлен."],["x² · y³ · x · y",1,3,4,"Числовой множитель 1; 2 + 1 = 3 и 3 + 1 = 4."],["(1/2)x · 6x²y²",3,3,2,"(1/2)·6 = 3; x·x² = x³; y² сохраняется."]]);
