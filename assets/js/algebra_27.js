'use strict';
(function(){
const cases=[{"m":[2,1,0],"p":[[3,2,0],[-4,1,0],[5,0,0]],"note":"Положительный множитель сохраняет знаки коэффициентов."},{"m":[-3,2,0],"p":[[2,3,0],[-4,1,0],[5,0,0]],"note":"Отрицательный множитель меняет знак каждого ненулевого коэффициента."},{"m":[-2,1,1],"p":[[3,2,0],[-1,0,2],[4,0,0]],"note":"Показатели складываются отдельно для x и для y."},{"m":[1,2,0],"p":[[1,2,0],[-3,1,0],[2,0,0]],"note":"Коэффициент множителя равен 1. У постоянного члена показатели переменных равны нулю."},{"m":[3,1,0],"p":[[2,2,0],[-2,2,0],[5,0,0]],"note":"В исходной сумме есть подобные члены. Их произведения также подобны и взаимно уничтожаются."},{"m":[0,0,0],"p":[[3,2,0],[-5,1,0],[1,0,0]],"note":"Умножение на ноль даёт нулевой многочлен."}];
const tasks=[["Коэффициент при x² в 3x(4x − 2)",12,"3·4 = 12."],["Коэффициент при x³ в −2x²(5x − 4)",-10,"−2·5 = −10."],["Коэффициент при xy в −3x(2x − 4y)",12,"−3·(−4) = 12."],["Показатель x в произведении x³ · x⁴",7,"3 + 4 = 7."],["Степень произведения 2x²y(x² + y)",5,"Степени множителей: 3 и 2. Сумма 5."],["Коэффициент при x в ½x(6x − 8)",-4,"½·(−8) = −4."],["Число ненулевых членов в 2x(x² − x² + 3)",1,"После упрощения остаётся 6x."],["Значение 3x(x − 2) при x = −2",24,"3·(−2)·(−4) = 24."]];
function term(t,first=true){const [c,x,y]=t;const sup=n=>n===1?"":String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]);const l=(x?"x"+sup(x):"")+(y?"y"+sup(y):"");return (c<0?(first?"−":" − "):(first?"":" + "))+(Math.abs(c)===1&&l?"":Math.abs(c))+l;}
function expr(ts){const a=ts.filter(t=>t[0]!==0);return a.length?a.map((t,i)=>term(t,i===0)).join(""):"0";}
function standard(ts){const m=new Map();for(const [c,x,y] of ts){const k=x+","+y;m.set(k,[(m.get(k)?.[0]||0)+c,x,y]);}return [...m.values()].filter(t=>t[0]!==0).sort((a,b)=>b[1]+b[2]-a[1]-a[2]||b[1]-a[1]);}
function multiply(a,b){return [a[0]*b[0],a[1]+b[1],a[2]+b[2]];}
function product(m,p){return standard(p.map(t=>multiply(m,t)));}
function val(ts,x,y){return ts.reduce((a,[c,p,q])=>a+c*x**p*y**q,0);}
function degree(ts){const p=standard(ts);return p.length?Math.max(...p.map(t=>t[1]+t[2])):null;}
function raw(m,p){return (m[0]===0?"0":term(m))+" · ("+expr(p)+")";}

const $=id=>document.getElementById(id),set=(id,v)=>{$(id).textContent=String(v);},num=id=>Number($(id).value),bind=(id,event,fn)=>$(id).addEventListener(event,fn);
const controls=['a','k','b','c','d'];
function updateConstruct(){
 const m=[num('a'),num('k'),0],p=[num('b'),num('c'),num('d')].map((c,i)=>[c,2-i,0]).filter(t=>t[0]!==0),r=product(m,p);
 controls.forEach(id=>set(id+'Out',num(id)));
 set('constructRaw',raw(m,p));
 $('constructRows').innerHTML=p.length?p.map(t=>'<tr><td>'+expr([t])+'</td><td>'+m[0]+' · ('+t[0]+') = '+m[0]*t[0]+'</td><td>'+m[1]+' + '+t[1]+' = '+(m[1]+t[1])+'</td><td>'+expr([multiply(m,t)])+'</td></tr>').join(''):'<tr><td colspan="4">Многочлен равен нулю.</td></tr>';
 set('constructResult','= '+expr(r));const dm=degree([m]),dp=degree(p),dr=degree(r);
 set('constructDegree',dr===null?'Результат равен нулю. Степень не определена.':'Степень: '+dm+' + '+dp+' = '+dr+'. Число ненулевых членов: '+r.length+'.');
}
controls.forEach(id=>bind(id,'input',updateConstruct));bind('constructReset','click',()=>{[2,1,3,-4,5].forEach((v,i)=>{$(controls[i]).value=v;});updateConstruct();});
let step=0;
function updateStep(){
 const e=cases[num('example')],n=e.p.length,r=product(e.m,e.p);
 set('stepRaw',raw(e.m,e.p));$('stepGroups').replaceChildren();
 for(let i=0;i<Math.min(step,n);i++){
 const t=e.p[i],z=multiply(e.m,t),box=document.createElement('div');box.className='poly-group';
 const h=document.createElement('strong');h.textContent='Член '+(i+1)+': '+expr([t]);
 const p=document.createElement('p');p.textContent=expr([e.m])+' · ('+expr([t])+') = '+expr([z]);
 const q=document.createElement('p');q.textContent='Коэффициент: '+e.m[0]+' · ('+t[0]+') = '+z[0]+'.'+(z[0]===0?' Произведение равно нулю.':' Показатели: x — '+e.m[1]+' + '+t[1]+' = '+z[1]+'; y — '+e.m[2]+' + '+t[2]+' = '+z[2]+'.');
 box.append(h,p,q);$('stepGroups').append(box);
 }
 set('stepInfo',step===0?'Умножьте одночлен на первый член многочлена.':step<n?e.note+' Обработано '+step+' из '+n+'.':step===n?'Все члены умножены. Осталось объединить подобные слагаемые.':'Стандартный вид получен. '+e.note);
 set('stepResult',step===n+1?'= '+expr(r):'');$('stepNext').disabled=step===n+1;$('stepAll').disabled=step===n+1;
}
bind('example','change',()=>{step=0;updateStep();});bind('stepNext','click',()=>{step=Math.min(cases[num('example')].p.length+1,step+1);updateStep();});bind('stepAll','click',()=>{step=cases[num('example')].p.length+1;updateStep();});bind('stepReset','click',()=>{step=0;updateStep();});
function updateEval(){const e=cases[num('evalExample')],x=num('evalX'),y=num('evalY'),m=val([e.m],x,y),p=val(e.p,x,y),r=product(e.m,e.p),a=m*p,b=val(r,x,y);set('evalXOut',x);set('evalYOut',y);set('evalRaw',raw(e.m,e.p));set('evalPoly','= '+expr(r));set('evalM',m);set('evalP',p);set('evalBefore',a);set('evalAfter',b);set('evalDetail','При x = '+x+', y = '+y+' результаты совпадают: '+a+'. Разность результатов: '+(a-b)+'.');}
bind('evalExample','change',updateEval);['evalX','evalY'].forEach(id=>bind(id,'input',updateEval));bind('evalReset','click',()=>{$('evalX').value=2;$('evalY').value=-1;updateEval();});
function feedback(message,cls=''){set('taskFeedback',message);$('taskFeedback').className='feedback'+(cls?' '+cls:'');}
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskAnswer').value='';$('taskDetails').open=false;feedback('Введите ответ.');}
function checkTask(){const raw=$('taskAnswer').value.trim().replace(/−/g,'-');if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){feedback('Введите целое число.');return;}const t=tasks[num('taskSelect')],ok=Number(raw)===t[1];feedback(ok?'Верно. '+t[2]:'Неверно. Проверьте коэффициенты и показатели или откройте разбор.',ok?'good':'bad');}
bind('taskSelect','change',resetTask);bind('taskCheck','click',checkTask);bind('taskAnswer','input',()=>feedback('Нажмите «Проверить».'));bind('taskAnswer','keydown',e=>{if(e.key==='Enter')checkTask();});bind('taskNext','click',()=>{$('taskSelect').value=(num('taskSelect')+1)%tasks.length;resetTask();});bind('taskReset','click',resetTask);
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
bind('grade','click',()=>{let score=0;for(const q of questions){const a=q.querySelector('input:checked'),ok=a&&a.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(ok)score++;f.className='question-feedback '+(ok?'good':'bad');f.textContent=!a?'Ответ не выбран.':ok?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+score+' из '+questions.length);count();});
bind('reset','click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);q.querySelector('details').open=false;const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';}set('score','Готовы проверить себя?');count();});
updateConstruct();updateStep();updateEval();resetTask();count();
})();
