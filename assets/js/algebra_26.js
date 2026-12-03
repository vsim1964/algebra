'use strict';
(function(){
const cases=[{"p":[[3,2,0],[2,1,0],[-5,0,0]],"q":[[2,2,0],[-4,1,0],[7,0,0]],"s":1,"note":"При сложении сохраняются знаки обоих многочленов."},{"p":[[5,2,0],[-3,1,0],[2,0,0]],"q":[[2,2,0],[-4,1,0],[7,0,0]],"s":-1,"note":"У каждого члена второго многочлена знак меняется на противоположный."},{"p":[[4,3,0],[2,1,0],[-1,0,0]],"q":[[4,3,0],[-3,2,0],[6,0,0]],"s":-1,"note":"Члены с x³ уничтожаются. Не пропускайте отсутствующий в первом многочлене член x²."},{"p":[[2,2,1],[-3,1,2],[4,0,0]],"q":[[5,2,1],[3,1,2],[-2,1,0]],"s":1,"note":"Объединяются члены с одинаковыми показателями каждой переменной, а не просто одинаковой степени."},{"p":[[3,1,0],[-2,0,0]],"q":[[3,1,0],[-2,0,0]],"s":-1,"note":"Разность многочлена с самим собой равна нулю."},{"p":[[1,2,0],[-6,1,0]],"q":[[-2,2,0],[5,0,0]],"s":-1,"note":"Вычитание отрицательного члена превращается в сложение положительного."}];
const tasks=[["Коэффициент при x² в (3x² − 2x) + (4x² + 5x)",7,"3 + 4 = 7."],["Коэффициент при x в (5x − 4) − (−2x + 1)",7,"5 − (−2) = 7."],["Свободный член в (3x² + 2) − (x² + 8)",-6,"2 − 8 = −6."],["Степень суммы (x³ + 2x²) + (−x³ + 5)",2,"Остаётся 2x² + 5."],["Коэффициент при xy в (3xy − x²) − (5xy + x²)",-2,"3 − 5 = −2."],["Коэффициент при x² в (x² + 4x) − (3x² − x)",-2,"1 − 3 = −2."],["Число ненулевых членов в (2x² + x + 7) − (2x² + x + 1)",1,"Остаётся постоянный член 6."],["Значение (x² − 3x) − (x² + 2) при x = −2",4,"−3x − 2 = 6 − 2 = 4."]];
function term(t,first=true){const [c,x,y]=t;const sup=n=>n===1?"":String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]);const l=(x?"x"+sup(x):"")+(y?"y"+sup(y):"");return (c<0?(first?"−":" − "):(first?"":" + "))+(Math.abs(c)===1&&l?"":Math.abs(c))+l;}
function expr(ts){const a=ts.filter(t=>t[0]!==0);return a.length?a.map((t,i)=>term(t,i===0)).join(""):"0";}
function group(ts){const m=new Map();for(const [c,x,y] of ts){const k=x+","+y;if(!m.has(k))m.set(k,{x,y,cs:[]});m.get(k).cs.push(c);}return [...m.values()].sort((a,b)=>b.x+b.y-a.x-a.y||b.x-a.x||b.y-a.y);}
function standard(ts){return group(ts).map(g=>[g.cs.reduce((a,c)=>a+c,0),g.x,g.y]).filter(t=>t[0]!==0);}
function signed(ts,s){return ts.map(([c,x,y])=>[s*c,x,y]);}
function combine(p,q,s){return standard([...p,...signed(q,s)]);}
function val(ts,x,y){return ts.reduce((a,[c,p,q])=>a+c*x**p*y**q,0);}
function deg(ts){const a=standard(ts);return a.length?Math.max(...a.map(t=>t[1]+t[2])):null;}

const $=id=>document.getElementById(id);
const set=(id,v)=>{$(id).textContent=String(v);};
const num=id=>Number($(id).value);
const bind=(id,event,fn)=>$(id).addEventListener(event,fn);
const op=s=>s===1?' + ':' − ';
const raw=e=>'('+expr(e.p)+')'+op(e.s)+'('+expr(e.q)+')';
const pIds=['p2','p1','p0'],qIds=['q2','q1','q0'],allIds=[...pIds,...qIds];
function readPoly(ids){return ids.map((id,i)=>[num(id),2-i,0]);}
function updateConstruct(){
 const p=readPoly(pIds),q=readPoly(qIds),s=num('operation')===0?1:-1,r=combine(p,q,s),d=deg(r);
 allIds.forEach(id=>set(id+'Out',num(id)));
 set('constructRaw',raw({p,q,s}));
 const rows=[['P',...p.map(t=>t[0])],['Q',...q.map(t=>t[0])]];
 if(s===-1)rows.push(['−Q',...q.map(t=>-t[0])]);
 rows.push([s===1?'P + Q':'P − Q',...p.map((t,i)=>t[0]+s*q[i][0])]);
 $('constructRows').innerHTML=rows.map((row,i)=>'<tr'+(i===rows.length-1?' class="sum-row"':'')+'><th scope="row">'+row[0]+'</th>'+row.slice(1).map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('');
 set('constructResult',expr(r));set('constructDegree','Степень: '+(d===null?'не определена (нулевой многочлен)':d)+'.');
}
allIds.forEach(id=>bind(id,'input',updateConstruct));bind('operation','change',updateConstruct);
bind('constructReset','click',()=>{[3,2,-5,2,-4,5].forEach((v,i)=>{$(allIds[i]).value=v;});$('operation').value=0;updateConstruct();});
let step=0;
function updateStep(){
 const e=cases[num('example')],expanded=[...e.p,...signed(e.q,e.s)],r=combine(e.p,e.q,e.s);
 set('stepRaw',raw(e));set('stepInfo',['Раскройте скобки, учитывая знак перед ними.',e.note,'Объедините подобные члены. Сложите их коэффициенты.','Стандартный вид получен. Степень: '+(deg(r)??'не определена')+'.'][step]);
 set('stepExpanded',step>=1?'= '+expr(expanded):'');$('stepGroups').replaceChildren();
 if(step>=2)group(expanded).forEach(g=>{const box=document.createElement('div');box.className='poly-group';const h=document.createElement('strong');h.textContent='Буквенная часть: '+(g.x||g.y?term([1,g.x,g.y]):'1');const line=document.createElement('p');line.textContent=expr(g.cs.map(c=>[c,g.x,g.y]));const sum=document.createElement('p');const result=g.cs.reduce((a,c)=>a+c,0);sum.textContent='Коэффициенты: '+g.cs.map(c=>c<0?'('+c+')':String(c)).join(' + ')+' = '+result+(result===0?' (член исчезает)':'');box.append(h,line,sum);$('stepGroups').append(box);});
 set('stepResult',step===3?'= '+expr(r):'');$('stepNext').disabled=step===3;$('stepAll').disabled=step===3;
}
bind('example','change',()=>{step=0;updateStep();});bind('stepNext','click',()=>{step=Math.min(3,step+1);updateStep();});bind('stepAll','click',()=>{step=3;updateStep();});bind('stepReset','click',()=>{step=0;updateStep();});
function updateEval(){
 const e=cases[num('evalExample')],x=num('evalX'),y=num('evalY'),p=val(e.p,x,y),q=val(e.q,x,y),r=combine(e.p,e.q,e.s),a=p+e.s*q,b=val(r,x,y);
 set('evalXOut',x);set('evalYOut',y);set('evalRaw',raw(e));set('evalPoly','= '+expr(r));set('evalP',p);set('evalQ',q);set('evalBefore',a);set('evalAfter',b);set('evalDetail','При x = '+x+', y = '+y+' результаты совпадают: '+a+'. Разность результатов: '+(a-b)+'.');
}
bind('evalExample','change',updateEval);['evalX','evalY'].forEach(id=>bind(id,'input',updateEval));bind('evalReset','click',()=>{$('evalX').value=2;$('evalY').value=-1;updateEval();});
function feedback(message,cls=''){set('taskFeedback',message);$('taskFeedback').className='feedback'+(cls?' '+cls:'');}
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskAnswer').value='';$('taskDetails').open=false;feedback('Введите ответ.');}
function checkTask(){const raw=$('taskAnswer').value.trim().replace(/−/g,'-');if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){feedback('Введите целое число.');return;}const t=tasks[num('taskSelect')],ok=Number(raw)===t[1];feedback(ok?'Верно. '+t[2]:'Неверно. Проверьте знаки и коэффициенты или откройте разбор.',ok?'good':'bad');}
bind('taskSelect','change',resetTask);bind('taskCheck','click',checkTask);bind('taskAnswer','input',()=>feedback('Нажмите «Проверить».'));bind('taskAnswer','keydown',e=>{if(e.key==='Enter')checkTask();});bind('taskNext','click',()=>{$('taskSelect').value=(num('taskSelect')+1)%tasks.length;resetTask();});bind('taskReset','click',resetTask);
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
bind('grade','click',()=>{let score=0;for(const q of questions){const a=q.querySelector('input:checked'),ok=a&&a.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(ok)score++;f.className='question-feedback '+(ok?'good':'bad');f.textContent=!a?'Ответ не выбран.':ok?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+score+' из '+questions.length);count();});
bind('reset','click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);q.querySelector('details').open=false;const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';}set('score','Готовы проверить себя?');count();});
updateConstruct();updateStep();updateEval();resetTask();count();
})();
