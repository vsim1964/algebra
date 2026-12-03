'use strict';
(function(){
const cases=[{"p":[[6,2,0],[9,1,0]],"note":"НОД чисел 6 и 9 равен 3; наименьший показатель x равен 1."},{"p":[[12,3,0],[-18,2,0],[6,1,0]],"note":"НОД модулей коэффициентов равен 6. Общая степень x — первая."},{"p":[[12,3,2],[-18,2,3],[6,2,1]],"note":"Наименьший показатель x равен 2, а y — 1. Сравниваем показатели отдельно."},{"p":[[-8,3,0],[12,2,0],[-4,1,0]],"note":"Положительный общий множитель 4x допустим. Если вынести −4x, первый член в скобках будет положительным."},{"p":[[10,2,0],[-15,1,0],[5,0,0]],"note":"Свободный член не содержит x. Общий буквенный множитель отсутствует."},{"p":[[3,2,0],[2,0,1]],"note":"НОД коэффициентов равен 1, общей переменной нет. Нетривиального общего одночлена с целыми коэффициентами нет."}];
const tasks=[["Коэффициент наибольшего положительного общего одночлена в 18x³ − 24x²",6,"НОД(18, 24) = 6."],["Показатель x в наибольшем общем одночлене для 12x⁵ − 8x³",3,"Минимум показателей 5 и 3 равен 3."],["Показатель y в общем одночлене для 15x²y³ + 25xy⁴",3,"Минимум показателей 3 и 4 равен 3."],["Свободный член в скобках после вынесения 5x из 10x² − 15x",-3,"−15x : 5x = −3."],["Коэффициент при x после вынесения −4x из −8x² + 12x",2,"−8x² : (−4x) = 2x."],["Свободный член после вынесения 3x²y из 9x³y + 6x²y",2,"6x²y : 3x²y = 2."],["Коэффициент общего множителя 14x² + 21x − 7 при полном вынесении положительного целого числа",7,"НОД(14, 21, 7) = 7; общих букв нет."],["Ненулевой корень уравнения 3x² − 15x = 0",5,"3x(x − 5) = 0. Ненулевой корень равен 5."]];
function term(t,first=true){const [c,x,y]=t;const sup=n=>n===1?"":String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]);const l=(x?"x"+sup(x):"")+(y?"y"+sup(y):"");return (c<0?(first?"−":" − "):(first?"":" + "))+(Math.abs(c)===1&&l?"":Math.abs(c))+l;}
function expr(ts){const a=ts.filter(t=>t[0]!==0);return a.length?a.map((t,i)=>term(t,i===0)).join(""):"0";}
function standard(ts){const m=new Map();for(const [c,x,y] of ts){const k=x+","+y;m.set(k,[(m.get(k)?.[0]||0)+c,x,y]);}return [...m.values()].filter(t=>t[0]!==0).sort((a,b)=>b[1]+b[2]-a[1]-a[2]||b[1]-a[1]);}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;}
function common(ts){const a=standard(ts);return a.length?[a.reduce((g,t)=>gcd(g,t[0]),0),Math.min(...a.map(t=>t[1])),Math.min(...a.map(t=>t[2]))]:null;}
function divides(f,ts){return f[0]!==0&&f[1]>=0&&f[2]>=0&&standard(ts).every(t=>t[0]%f[0]===0&&t[1]>=f[1]&&t[2]>=f[2]);}
function divide(ts,f){return standard(ts).map(t=>[t[0]/f[0],t[1]-f[1],t[2]-f[2]]);}
function expand(f,q){return standard(q.map(t=>[f[0]*t[0],f[1]+t[1],f[2]+t[2]]));}
function value(ts,x,y){return ts.reduce((a,[c,p,q])=>a+c*x**p*y**q,0);}
function fact(f,q){return term(f)+"("+expr(q)+")";}

const $=id=>document.getElementById(id),set=(id,v)=>{$(id).textContent=String(v);},num=id=>Number($(id).value),bind=(id,event,fn)=>$(id).addEventListener(event,fn);
const controls=['a','b','c','d'];
function updateConstruct(){
 const p=standard(controls.map((id,i)=>[num(id),3-i,0])),f=common(p);
 controls.forEach(id=>set(id+'Out',num(id)));set('constructRaw',expr(p));
 $('constructRows').innerHTML=p.length?p.map(t=>'<tr><td>'+expr([t])+'</td><td>'+Math.abs(t[0])+'</td><td>'+t[1]+'</td></tr>').join(''):'<tr><td colspan="3">Ненулевых членов нет.</td></tr>';
 if(!f){set('constructInfo','Нулевой многочлен: наибольший общий одночлен не определён.');set('constructResult','0');return;}
 set('constructInfo','НОД = '+f[0]+'. Наименьший показатель x = '+f[1]+'. Общий множитель: '+term(f)+'.');
 set('constructResult',f[0]===1&&f[1]===0?'Нетривиального общего одночлена нет.':fact(f,divide(p,f)));
}
controls.forEach(id=>bind(id,'input',updateConstruct));bind('constructReset','click',()=>{[12,-8,4,0].forEach((v,i)=>{$(controls[i]).value=v;});updateConstruct();});
let step=0;
function updateStep(){
 const e=cases[num('example')],p=standard(e.p),f=common(p),q=divide(p,f);
 set('stepRaw',expr(p));$('stepGroups').replaceChildren();
 const messages=['Найдите НОД модулей коэффициентов.','НОД = '+f[0]+'. Теперь сравните показатели переменных.','Минимальные показатели: x — '+f[1]+', y — '+f[2]+'. Общий множитель: '+term(f)+'.','Делим каждый член на общий множитель.','Записываем произведение и проверяем раскрытием скобок. '+e.note];
 set('stepInfo',messages[step]);
 if(step>=3)p.forEach((t,i)=>{const box=document.createElement('div');box.className='poly-group';const h=document.createElement('strong');h.textContent=expr([t]);const line=document.createElement('p');line.textContent=expr([t])+' = '+term(f)+' · ('+expr([q[i]])+')';box.append(h,line);$('stepGroups').append(box);});
 set('stepResult',step===4?(f[0]===1&&f[1]===0&&f[2]===0?'Общий множитель — 1: '+expr(p):fact(f,q)):'');set('stepCheck',step===4?'Обратное раскрытие: '+expr(expand(f,q))+' — совпадает с исходным многочленом.':'');
 $('stepNext').disabled=step===4;$('stepAll').disabled=step===4;
}
bind('example','change',()=>{step=0;updateStep();});bind('stepNext','click',()=>{step=Math.min(4,step+1);updateStep();});bind('stepAll','click',()=>{step=4;updateStep();});bind('stepReset','click',()=>{step=0;updateStep();});
const choiceIds=['fc','fx','fy'];
function updateChoice(){
 const p=cases[num('choiceExample')].p,f=choiceIds.map(num);
 choiceIds.forEach(id=>set(id+'Out',num(id)));set('choiceFactor','Выбранный множитель: '+expr([f]));set('choiceResult','');set('choiceCheck','');
 if(f[0]===0){set('choiceInfo','Нуль нельзя вынести из ненулевого многочлена: 0·Q всегда равен нулю.');return;}
 if(!divides(f,p)){set('choiceInfo','Выбранный одночлен не делит каждый член с целым коэффициентом и неотрицательными показателями.');return;}
 const q=divide(p,f),g=common(q);
 set('choiceResult',fact(f,q));
 set('choiceInfo',g[0]===1&&g[1]===0&&g[2]===0?'Общий одночлен вынесен полностью (с точностью до знака).':'Разложение верно, но в скобках ещё можно вынести '+term(g)+'.');
 set('choiceCheck','Раскрываем скобки: '+expr(expand(f,q))+'.');
}
choiceIds.forEach(id=>bind(id,'input',updateChoice));bind('choiceExample','change',updateChoice);
bind('choiceAuto','click',()=>{const f=common(cases[num('choiceExample')].p);choiceIds.forEach((id,i)=>{$(id).value=f[i];});updateChoice();});
bind('choiceReset','click',()=>{[3,1,0].forEach((v,i)=>{$(choiceIds[i]).value=v;});updateChoice();});
function feedback(message,cls=''){set('taskFeedback',message);$('taskFeedback').className='feedback'+(cls?' '+cls:'');}
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskAnswer').value='';$('taskDetails').open=false;feedback('Введите ответ.');}
function checkTask(){const raw=$('taskAnswer').value.trim().replace(/−/g,'-');if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){feedback('Введите целое число.');return;}const t=tasks[num('taskSelect')],ok=Number(raw)===t[1];feedback(ok?'Верно. '+t[2]:'Неверно. Проверьте общий множитель и знаки или откройте разбор.',ok?'good':'bad');}
bind('taskSelect','change',resetTask);bind('taskCheck','click',checkTask);bind('taskAnswer','input',()=>feedback('Нажмите «Проверить».'));bind('taskAnswer','keydown',e=>{if(e.key==='Enter')checkTask();});bind('taskNext','click',()=>{$('taskSelect').value=(num('taskSelect')+1)%tasks.length;resetTask();});bind('taskReset','click',resetTask);
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
bind('grade','click',()=>{let score=0;for(const q of questions){const a=q.querySelector('input:checked'),ok=a&&a.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(ok)score++;f.className='question-feedback '+(ok?'good':'bad');f.textContent=!a?'Ответ не выбран.':ok?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+score+' из '+questions.length);count();});
bind('reset','click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);q.querySelector('details').open=false;const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';}set('score','Готовы проверить себя?');count();});
updateConstruct();updateStep();updateChoice();resetTask();count();
})();
