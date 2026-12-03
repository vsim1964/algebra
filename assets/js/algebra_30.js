'use strict';
(function(){
const cases=[{"p":[[1,3,0],[2,2,0],[3,1,0],[6,0,0]],"order":[0,1,2,3],"note":"Обе группы содержат двучлен x + 2."},{"p":[[1,2,0],[-3,1,0],[-2,1,1],[6,0,1]],"order":[0,1,2,3],"note":"Из второй группы выносим −2y, чтобы получить те же скобки x − 3."},{"p":[[2,2,0],[3,0,1],[2,1,1],[3,1,0]],"order":[0,2,3,1],"note":"Переставляем слагаемые: 2x² + 2xy и 3x + 3y."},{"p":[[6,2,0],[9,1,0],[-4,1,1],[-6,0,1]],"order":[0,1,2,3],"note":"После выделения 3x и −2y в обеих группах остаётся 2x + 3."},{"p":[[1,3,0],[-1,2,0],[4,1,0],[-4,0,0]],"order":[0,1,2,3],"note":"Общий двучлен x − 1; второй множитель x² + 4."},{"p":[[1,2,1],[2,2,0],[3,0,1],[6,0,0]],"order":[0,1,2,3],"note":"В обоих случаях после вынесения одночлена остаётся y + 2."},{"p":[[1,2,0],[2,1,1],[3,1,0],[5,0,1]],"order":null,"note":"Ни одна из трёх группировок по два члена не даёт одинаковых остаточных двучленов. Это не доказательство невозможности любого другого разложения."}];
const tasks=[["Свободный член в первом множителе (x² + k)(x + 2) для x³ + 2x² + 3x + 6",3,"Группируем: x²(x + 2) + 3(x + 2)."],["Коэффициент при y в (x + ky)(x − 3) для x² − 3x − 2xy + 6y",-2,"Выносим −2y из второй группы."],["Свободный член в (3x − 2y)(2x + k) для 6x² + 9x − 4xy − 6y",3,"9x : 3x = 3; −6y : (−2y) = 3."],["Коэффициент при x в (kx + 3)(x + y) для 2x² + 3y + 2xy + 3x",2,"2x(x + y) + 3(x + y)."],["Свободный член в (x² + k)(x − 1) для x³ − x² + 4x − 4",4,"Вторая группа 4(x − 1)."],["Общий положительный целый множитель всех коэффициентов 6, 12, −9, −18",3,"НОД(6, 12, 9, 18) = 3."],["Действительный корень x³ − 2x² + x − 2 = 0",2,"(x² + 1)(x − 2) = 0; первый множитель положителен."],["Значение x³ + 2x² + 3x + 6 при x = −2",0,"(x² + 3)(x + 2) = 7·0 = 0."]];
const partitions=[[0,1,2,3],[0,2,1,3],[0,3,1,2]];
const goodCases=cases.filter(e=>e.order);
function term(t,first=true){const [c,x,y]=t;const sup=n=>n===1?"":String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]);const l=(x?"x"+sup(x):"")+(y?"y"+sup(y):"");return(c<0?(first?"−":" − "):(first?"":" + "))+(Math.abs(c)===1&&l?"":Math.abs(c))+l;}
function expr(ts){const a=ts.filter(t=>t[0]!==0);return a.length?a.map((t,i)=>term(t,i===0)).join(""):"0";}
function standard(ts){const m=new Map();for(const [c,x,y] of ts){const k=x+","+y;m.set(k,[(m.get(k)?.[0]||0)+c,x,y]);}return [...m.values()].filter(t=>t[0]!==0).sort((a,b)=>b[1]+b[2]-a[1]-a[2]||b[1]-a[1]);}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function common(ts){const a=standard(ts);return a.length?[(a[0][0]<0?-1:1)*a.reduce((g,t)=>gcd(g,t[0]),0),Math.min(...a.map(t=>t[1])),Math.min(...a.map(t=>t[2]))]:null;}
function quotient(ts,f){return standard(ts).map(t=>[t[0]/f[0],t[1]-f[1],t[2]-f[2]]);}
function mul(a,b){return [a[0]*b[0],a[1]+b[1],a[2]+b[2]];}
function product(p,q){return standard(p.flatMap(a=>q.map(b=>mul(a,b))));}
function value(ts,x,y){return ts.reduce((a,[c,p,q])=>a+c*x**p*y**q,0);}
function equal(a,b){return JSON.stringify(standard(a))===JSON.stringify(standard(b));}
function analyze(ts,order){const a=order.slice(0,2).map(i=>ts[i]),b=order.slice(2).map(i=>ts[i]),f=common(a),g=common(b);if(!f||!g)return null;const u=quotient(a,f),v=quotient(b,g),ok=equal(u,v);return {a,b,f,g,u,v,ok,outside:standard([f,g])};}
function factorText(r){return "("+expr(r.outside)+")("+expr(r.u)+")";}

const $=id=>document.getElementById(id),set=(id,v)=>{$(id).textContent=String(v);},num=id=>Number($(id).value),bind=(id,event,fn)=>$(id).addEventListener(event,fn);
let chosen=[];
function groupCard(container,ts,f,q,label){
 const box=document.createElement('div');box.className='poly-group';
 const h=document.createElement('strong');h.textContent=label;
 const p=document.createElement('p');p.textContent=expr(ts);
 const line=document.createElement('p');line.textContent=f?term(f)+' · ('+expr(q)+')':'0';
 box.append(h,p,line);container.append(box);
}
function signedGroups(r){return '('+expr(r.a)+') + ('+expr(r.b)+')';}
function renderChoices(){
 const e=cases[num('groupExample')];chosen=[];$('termChoices').replaceChildren();
 e.p.forEach((t,i)=>{const label=document.createElement('label');label.className='group-choice';const input=document.createElement('input');input.type='checkbox';input.value=i;const text=document.createElement('span');text.textContent=term(t,i===0);label.append(input,text);$('termChoices').append(label);input.addEventListener('change',()=>{chosen=[...$('termChoices').querySelectorAll('input:checked')].map(x=>Number(x.value));updateGroup();});});
 updateGroup();
}
function updateGroup(){
 const e=cases[num('groupExample')],p=e.p;set('groupRaw',expr(p));$('groupCards').replaceChildren();set('groupResult','');
 $('termChoices').querySelectorAll('input').forEach(el=>{el.disabled=chosen.length===2&&!el.checked;});
 if(chosen.length!==2){set('groupInfo','Выберите два слагаемых. Выбрано: '+chosen.length+' из 2.');return;}
 const r=analyze(p,[...chosen,...[0,1,2,3].filter(i=>!chosen.includes(i))]);
 if(!r){set('groupInfo','Одна из групп равна нулю. Попробуйте другую.');return;}
 groupCard($('groupCards'),r.a,r.f,r.u,'Первая группа');
 groupCard($('groupCards'),r.b,r.g,r.v,'Вторая группа');
 set('groupInfo',r.ok?'Остаточные многочлены совпадают. Выносим общий множитель.':'Остаточные многочлены различаются. Попробуйте другое разбиение.');
 if(r.ok)set('groupResult',factorText(r));
}
bind('groupExample','change',renderChoices);bind('groupReset','click',renderChoices);
bind('groupHint','click',()=>{
 const p=cases[num('groupExample')].p,results=partitions.map(order=>({order,r:analyze(p,order)}));
 const good=results.filter(o=>o.r&&o.r.ok);
 if(!good.length){set('groupInfo','Проверены все три разбиения. Ни одно не даёт одинаковых остаточных скобок при выбранном способе вынесения. Это не доказывает неразложимость.');return;}
 chosen=good[0].order.slice(0,2);$('termChoices').querySelectorAll('input').forEach(el=>{el.checked=chosen.includes(Number(el.value));});updateGroup();set('groupInfo','Удачных разбиений: '+good.length+' из 3. Показано одно из них.');
});
let step=0;
function updateStep(){
 const e=goodCases[num('example')],r=analyze(e.p,e.order);set('stepRaw',expr(e.p));$('stepGroups').replaceChildren();
 const messages=['Выберите группы с общими множителями.','Группируем: '+signedGroups(r),'Выносим общие одночлены внутри групп.','Остаточный многочлен одинаков: '+expr(r.u)+'.','Выносим общий многочлен и раскрываем скобки для проверки. '+e.note];
 set('stepInfo',messages[step]);
 if(step>=2){groupCard($('stepGroups'),r.a,r.f,r.u,'Первая группа');groupCard($('stepGroups'),r.b,r.g,r.v,'Вторая группа');}
 set('stepResult',step===4?'= '+factorText(r):'');set('stepCheck',step===4?'Проверка: '+expr(product(r.outside,r.u))+' — стандартный вид исходного выражения.':'');
 $('stepNext').disabled=step===4;$('stepAll').disabled=step===4;
}
bind('example','change',()=>{step=0;updateStep();});bind('stepNext','click',()=>{step=Math.min(4,step+1);updateStep();});bind('stepAll','click',()=>{step=4;updateStep();});bind('stepReset','click',()=>{step=0;updateStep();});
const controls=['a','b','c','evalX'];
function updateConstruct(){
 const a=num('a'),b=num('b'),c=num('c'),x=num('evalX'),p=[[a,1,0],[b,0,0]],q=[[1,1,0],[c,0,0]],ts=p.flatMap(t=>q.map(u=>mul(t,u)));
 controls.forEach(id=>set(id+'Out',num(id)));set('constructRaw','('+expr(p)+')('+expr(q)+')');set('constructExpanded','Четыре произведения: '+ts.map(t=>'('+expr([t])+')').join(' + '));$('constructGroups').replaceChildren();
 if(a===0||b===0||c===0){set('constructResult','Стандартный вид: '+expr(product(p,q)));set('constructCheck','Один из коэффициентов равен нулю. Для примера с четырьмя ненулевыми слагаемыми выберите ненулевые a, b, c.');return;}
 const r=analyze(ts,[0,1,2,3]);groupCard($('constructGroups'),r.a,r.f,r.u,'Первая группа');groupCard($('constructGroups'),r.b,r.g,r.v,'Вторая группа');
 set('constructResult',factorText(r));set('constructCheck','При x = '+x+': исходное произведение = '+value(p,x,0)*value(q,x,0)+', сумма = '+value(ts,x,0)+', восстановленное произведение = '+value(r.outside,x,0)*value(r.u,x,0)+'.');
}
controls.forEach(id=>bind(id,'input',updateConstruct));bind('constructReset','click',()=>{[2,3,-2,2].forEach((v,i)=>{$(controls[i]).value=v;});updateConstruct();});
function feedback(message,cls=''){set('taskFeedback',message);$('taskFeedback').className='feedback'+(cls?' '+cls:'');}
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskAnswer').value='';$('taskDetails').open=false;feedback('Введите ответ.');}
function checkTask(){const raw=$('taskAnswer').value.trim().replace(/−/g,'-');if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){feedback('Введите целое число.');return;}const t=tasks[num('taskSelect')],ok=Number(raw)===t[1];feedback(ok?'Верно. '+t[2]:'Неверно. Проверьте выбор групп, множители и знаки или откройте разбор.',ok?'good':'bad');}
bind('taskSelect','change',resetTask);bind('taskCheck','click',checkTask);bind('taskAnswer','input',()=>feedback('Нажмите «Проверить».'));bind('taskAnswer','keydown',e=>{if(e.key==='Enter')checkTask();});bind('taskNext','click',()=>{$('taskSelect').value=(num('taskSelect')+1)%tasks.length;resetTask();});bind('taskReset','click',resetTask);
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
bind('grade','click',()=>{let score=0;for(const q of questions){const a=q.querySelector('input:checked'),ok=a&&a.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(ok)score++;f.className='question-feedback '+(ok?'good':'bad');f.textContent=!a?'Ответ не выбран.':ok?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+score+' из '+questions.length);count();});
bind('reset','click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);q.querySelector('details').open=false;const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';}set('score','Готовы проверить себя?');count();});
renderChoices();updateStep();updateConstruct();resetTask();count();
})();
