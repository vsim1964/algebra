'use strict';
(function(){
const cases=[{"p":[5,3,1],"d":[1,1],"note":"Остаток 3 — постоянный многочлен, его степень меньше степени делителя."},{"p":[-6,1,1],"d":[-2,1],"note":"Остаток нулевой: делимое делится на x − 2 без остатка."},{"p":[4,0,-2,1],"d":[-1,1],"note":"В делимом нет члена первой степени. Учитываем его нулевой коэффициент."},{"p":[3,2,0,1],"d":[1,0,1],"note":"Делитель второй степени; остаток может содержать x."},{"p":[2,3],"d":[1,0,1],"note":"Степень делимого уже меньше степени делителя. Частное равно нулю, остаток равен делимому."},{"p":[1,3,1],"d":[1,2],"note":"Старший коэффициент делителя равен 2, поэтому частное и остаток могут иметь дробные коэффициенты."},{"p":[-3,6,9],"d":[3],"note":"При делении на ненулевое число делим каждый коэффициент; остаток нулевой."},{"p":[],"d":[-2,1],"note":"Нулевое делимое при ненулевом делителе даёт нулевые частное и остаток."}];
const tasks=[["Остаток при делении 47 на 8",7,"47 = 8·5 + 7."],["Неполное частное при делении −19 на 6 с неотрицательным остатком",-4,"−19 = 6·(−4) + 5."],["Свободный член частного при делении x² + 3x + 5 на x + 1",2,"Частное x + 2."],["Остаток при делении x² + x − 6 на x − 2",0,"Деление точное: частное x + 3."],["Коэффициент при x в остатке от деления x³ + 2x + 3 на x² + 1",1,"Остаток x + 3."],["Степень частного при делении x⁵ + 1 на x² + 1",3,"Разность степеней 5 − 2 = 3."],["Остаток при делении x³ − 2x + 4 на x − 1",3,"При x = 1 делимое равно 1 − 2 + 4 = 3."],["Остаток при делении 2x² + 5x + 1 на x + 2",-1,"При x = −2: 2·4 + 5·(−2) + 1 = −1."]];
function trim(p){const a=p.slice();while(a.length&&a[a.length-1]===0)a.pop();return a;}
function add(p,q,s=1){return trim(Array.from({length:Math.max(p.length,q.length)},(_,i)=>(p[i]||0)+s*(q[i]||0)));}
function multiply(p,q){if(!p.length||!q.length)return [];const r=Array(p.length+q.length-1).fill(0);p.forEach((a,i)=>q.forEach((b,j)=>r[i+j]+=a*b));return trim(r);}
function value(p,x){return p.reduceRight((a,c)=>a*x+c,0);}
function poly(p){const a=trim(p);if(!a.length)return "0";const sup=n=>String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]);let out="";for(let i=a.length-1;i>=0;i--){const c=a[i];if(!c)continue;const l=i===0?"":i===1?"x":"x"+sup(i),n=Math.abs(c),t=n===1&&i?"":n%1===0?String(n):n*2%1===0?String(n*2)+"/2":String(n);out+=(out?(c<0?" − ":" + "):(c<0?"−":""))+(i&&t.includes("/")?"("+t+")":t)+l;}return out;}
function divide(p,d){let r=trim(p),divisor=trim(d),q=[],steps=[];if(!divisor.length)throw Error("Zero divisor");while(r.length>=divisor.length){const k=r.length-divisor.length,c=r[r.length-1]/divisor[divisor.length-1],t=Array(k+1).fill(0);t[k]=c;const m=multiply(t,divisor),next=add(r,m,-1);if(next.length>=r.length)throw Error("Nondecreasing degree");steps.push({before:r,t,m,after:next});q=add(q,t);r=next;}return {q,r,steps};}
function integerDivision(a,d){if(!Number.isInteger(a)||!Number.isInteger(d)||d<=0)throw Error("Expected integer a and positive integer d");const q=Math.floor(a/d);return {q,r:a-d*q};}

const $=id=>document.getElementById(id),set=(id,v)=>{$(id).textContent=String(v);},num=id=>Number($(id).value),bind=(id,event,fn)=>$(id).addEventListener(event,fn);
function updateInteger(){
 const a=num('intA'),d=num('intB'),{q,r}=integerDivision(a,d);set('intAOut',a);set('intBOut',d);
 set('intResult',a+' = '+d+' · ('+q+') + '+r);set('intInfo','Неполное частное: '+q+'. Остаток: '+r+'. Условие: 0 ≤ '+r+' < '+d+'.');
 const box=$('intGroups');box.replaceChildren();if(a<0)return;
 for(let i=0;i<q+(r?1:0);i++){const part=document.createElement('div');part.className='division-group'+(i===q?' remainder':'');part.setAttribute('aria-label',i===q?'Остаток: '+r:'Полная группа: '+d);for(let j=0;j<(i===q?r:d);j++){const dot=document.createElement('span');dot.className='division-dot';dot.setAttribute('aria-hidden','true');part.append(dot);}box.append(part);}
}
['intA','intB'].forEach(id=>bind(id,'input',updateInteger));bind('intReset','click',()=>{$('intA').value=29;$('intB').value=6;updateInteger();});
let step=0;
function updateStep(){
 const e=cases[num('example')],z=divide(e.p,e.d),n=z.steps.length;
 set('stepRaw','('+poly(e.p)+') : ('+poly(e.d)+')');$('stepCards').replaceChildren();
 let partial=[];
 for(let i=0;i<Math.min(step,n);i++){const s=z.steps[i];partial=add(partial,s.t);const card=document.createElement('div');card.className='division-step';const h=document.createElement('strong');h.textContent='Шаг '+(i+1);const lines=[['Текущий остаток',poly(s.before)],['Член частного',poly(s.t)],['Вычитаем',poly(s.m)],['Новый остаток',poly(s.after)]];card.append(h);for(const [label,text] of lines){const row=document.createElement('div');row.className='division-line';const k=document.createElement('span');k.textContent=label;const v=document.createElement('b');v.textContent=text;row.append(k,v);card.append(row);}$('stepCards').append(card);}
 set('stepInfo',step===n+1?'Деление завершено. '+e.note:step===0?(n?'Разделите старшие члены делимого и делителя.':'Деление не требует шагов вычитания. Нажмите «Следующий шаг».'):step===n?'Последний остаток допустим. Проверьте результат.':'Продолжайте деление текущего остатка.');
 set('stepResult',step===n+1?'Q = '+poly(z.q)+'; R = '+poly(z.r):step>0?'Найденная часть частного: '+poly(partial):'');
 set('stepCheck',step===n+1?'Проверка: ('+poly(e.d)+')('+poly(z.q)+') + ('+poly(z.r)+') = '+poly(add(multiply(e.d,z.q),z.r))+'. '+(z.r.length?'Степень остатка '+(z.r.length-1)+' < '+(trim(e.d).length-1)+'.':'Остаток равен нулю.'):'');
 $('stepNext').disabled=step===n+1;$('stepAll').disabled=step===n+1;
}
function maxStep(){const e=cases[num('example')];return divide(e.p,e.d).steps.length+1;}
bind('example','change',()=>{step=0;updateStep();});bind('stepNext','click',()=>{step=Math.min(maxStep(),step+1);updateStep();});bind('stepAll','click',()=>{step=maxStep();updateStep();});bind('stepReset','click',()=>{step=0;updateStep();});
const controls=['a','b','c','d','k','evalX'];
function updateConstruct(){
 const p=trim([num('d'),num('c'),num('b'),num('a')]),k=num('k'),d=[-k,1],x=num('evalX'),z=divide(p,d),r=z.r[0]||0;
 controls.forEach(id=>set(id+'Out',num(id)));
 set('constructRaw','('+poly(p)+') : ('+poly(d)+')');
 set('constructResult','Q = '+poly(z.q)+'; R = '+poly(z.r));
 set('constructRemainder','P('+k+') = '+value(p,k)+'; остаток = '+r+'. '+(r===0?'Деление без остатка.':'Остаток не равен нулю.'));
 set('constructCheck','При x = '+x+': P(x) = '+value(p,x)+'; D(x) · Q(x) + R = '+(value(d,x)*value(z.q,x)+r)+'.');
}
controls.forEach(id=>bind(id,'input',updateConstruct));bind('constructReset','click',()=>{[1,0,-2,4,1,2].forEach((v,i)=>{$(controls[i]).value=v;});updateConstruct();});
function feedback(message,cls=''){set('taskFeedback',message);$('taskFeedback').className='feedback'+(cls?' '+cls:'');}
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskAnswer').value='';$('taskDetails').open=false;feedback('Введите ответ.');}
function checkTask(){const raw=$('taskAnswer').value.trim().replace(/−/g,'-');if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){feedback('Введите целое число.');return;}const t=tasks[num('taskSelect')],ok=Number(raw)===t[1];feedback(ok?'Верно. '+t[2]:'Неверно. Проверьте частное, остаток и знаки или откройте разбор.',ok?'good':'bad');}
bind('taskSelect','change',resetTask);bind('taskCheck','click',checkTask);bind('taskAnswer','input',()=>feedback('Нажмите «Проверить».'));bind('taskAnswer','keydown',e=>{if(e.key==='Enter')checkTask();});bind('taskNext','click',()=>{$('taskSelect').value=(num('taskSelect')+1)%tasks.length;resetTask();});bind('taskReset','click',resetTask);
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
bind('grade','click',()=>{let score=0;for(const q of questions){const a=q.querySelector('input:checked'),ok=a&&a.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(ok)score++;f.className='question-feedback '+(ok?'good':'bad');f.textContent=!a?'Ответ не выбран.':ok?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+score+' из '+questions.length);count();});
bind('reset','click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);q.querySelector('details').open=false;const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';}set('score','Готовы проверить себя?');count();});
updateInteger();updateStep();updateConstruct();resetTask();count();
})();
