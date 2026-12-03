'use strict';
(function(){
const cases=[{"p":[[1,1,0],[2,0,0]],"q":[[1,1,0],[3,0,0]],"note":"Два двучлена дают четыре попарных произведения; 3x и 2x подобны."},{"p":[[2,1,0],[-3,0,0]],"q":[[1,1,0],[4,0,0]],"note":"Учитываем знаки всех членов. −3·4 = −12."},{"p":[[1,1,0],[-5,0,0]],"q":[[1,1,0],[5,0,0]],"note":"Члены −5x и 5x взаимно уничтожаются."},{"p":[[1,1,0],[2,0,0]],"q":[[2,2,0],[-1,1,0],[3,0,0]],"note":"Два члена первого многочлена и три второго дают шесть произведений."},{"p":[[2,1,0],[-1,0,1]],"q":[[1,1,0],[3,0,1]],"note":"Члены xy и yx подобны, так как xy = yx."},{"p":[[1,2,0],[1,1,0],[-1,0,0]],"q":[[1,1,0],[-2,0,0]],"note":"После умножения объединяем члены второй и первой степени."},{"p":[[0,0,0]],"q":[[3,2,0],[-1,1,0]],"note":"Если один множитель равен нулю, произведение равно нулю."}];
const tasks=[["Коэффициент при x в (x + 4)(x + 7)",11,"7x + 4x = 11x."],["Свободный член в (2x − 3)(x + 5)",-15,"(−3)·5 = −15."],["Коэффициент при x² в (3x + 2)(−2x + 1)",-6,"3·(−2) = −6."],["Коэффициент при xy в (2x − y)(x + 3y)",5,"6xy − xy = 5xy."],["Число попарных произведений при умножении трёхчлена на трёхчлен",9,"3·3 = 9 до приведения подобных членов."],["Степень произведения (x⁴ + x)(2x³ − 1)",7,"4 + 3 = 7."],["Число ненулевых членов после раскрытия (x − 3)(x + 3)",2,"x² − 9: два ненулевых члена."],["Значение (2x + 1)(x − 4) при x = 2",-10,"5·(−2) = −10."]];
function term(t,first=true){const [c,x,y]=t;const sup=n=>n===1?"":String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]);const l=(x?"x"+sup(x):"")+(y?"y"+sup(y):"");return(c<0?(first?"−":" − "):(first?"":" + "))+(Math.abs(c)===1&&l?"":Math.abs(c))+l;}
function expr(ts){const a=ts.filter(t=>t[0]!==0);return a.length?a.map((t,i)=>term(t,i===0)).join(""):"0";}
function standard(ts){const m=new Map();for(const [c,x,y] of ts){const k=x+","+y;m.set(k,[(m.get(k)?.[0]||0)+c,x,y]);}return [...m.values()].filter(t=>t[0]!==0).sort((a,b)=>b[1]+b[2]-a[1]-a[2]||b[1]-a[1]);}
function mul(a,b){return [a[0]*b[0],a[1]+b[1],a[2]+b[2]];}
function pairs(p,q){return p.flatMap(a=>q.map(b=>mul(a,b)));}
function product(p,q){return standard(pairs(p,q));}
function value(ts,x,y){return ts.reduce((a,[c,p,q])=>a+c*x**p*y**q,0);}
function degree(ts){const a=standard(ts);return a.length?Math.max(...a.map(t=>t[1]+t[2])):null;}
function raw(p,q){return "("+expr(p)+")("+expr(q)+")";}

const $=id=>document.getElementById(id),set=(id,v)=>{$(id).textContent=String(v);},num=id=>Number($(id).value),bind=(id,event,fn)=>$(id).addEventListener(event,fn);
const controls=['a','b','c','d'];
function table(id,p,q,n,highlight=false){
 const head='<thead><tr><th scope="col">×</th>'+q.map(t=>'<th scope="col">'+expr([t])+'</th>').join('')+'</tr></thead>';
 const body='<tbody>'+p.map((a,i)=>'<tr><th scope="row">'+expr([a])+'</th>'+q.map((b,j)=>{const k=i*q.length+j;return '<td'+(highlight&&k===n-1?' class="active-product"':'')+'>'+(k<n?expr([mul(a,b)]):'<span class="pending-product">?</span>')+'</td>';}).join('')+'</tr>').join('')+'</tbody>';
 $(id).innerHTML=head+body;
}
function updateConstruct(){
 const p=[[num('a'),1,0],[num('b'),0,0]],q=[[num('c'),1,0],[num('d'),0,0]],r=product(p,q),d=degree(r);
 controls.forEach(id=>set(id+'Out',num(id)));
 set('constructRaw',raw(p,q));table('constructTable',p,q,4);
 set('constructExpanded','Сумма четырёх клеток: '+expr(pairs(p,q)));
 set('constructResult','= '+expr(r));
 set('constructInfo','Коэффициент при x²: '+(num('a')*num('c'))+'; при x: '+(num('a')*num('d')+num('b')*num('c'))+'; постоянный: '+(num('b')*num('d'))+'. Степень: '+(d===null?'не определена':d)+'.');
}
controls.forEach(id=>bind(id,'input',updateConstruct));bind('constructReset','click',()=>{[1,2,1,3].forEach((v,i)=>{$(controls[i]).value=v;});updateConstruct();});
let step=0;
function updateStep(){
 const e=cases[num('example')],p=e.p,q=e.q,all=pairs(p,q),n=all.length;
 set('stepRaw',raw(p,q));table('stepTable',p,q,Math.min(step,n),step<=n);
 if(step===0)set('stepInfo','Начните с первой клетки: умножьте первый член P на первый член Q.');
 else if(step<=n){const i=Math.floor((step-1)/q.length),j=(step-1)%q.length;set('stepInfo','Шаг '+step+' из '+n+': ('+expr([p[i]])+') · ('+expr([q[j]])+') = '+expr([all[step-1]])+'.'+(step===n?' Все клетки заполнены. Теперь приведите подобные члены.':''));}
 else set('stepInfo','Стандартный вид получен. '+e.note);
 set('stepExpanded',step>0?'Полученная сумма: '+expr(all.slice(0,Math.min(step,n))):'');
 set('stepResult',step===n+1?'= '+expr(product(p,q)):'');$('stepNext').disabled=step===n+1;$('stepAll').disabled=step===n+1;
}
function maxStep(){const e=cases[num('example')];return e.p.length*e.q.length+1;}
bind('example','change',()=>{step=0;updateStep();});bind('stepNext','click',()=>{step=Math.min(maxStep(),step+1);updateStep();});bind('stepAll','click',()=>{step=maxStep();updateStep();});bind('stepReset','click',()=>{step=0;updateStep();});
function updateEval(){
 const e=cases[num('evalExample')],x=num('evalX'),y=num('evalY'),p=value(e.p,x,y),q=value(e.q,x,y),r=product(e.p,e.q),a=p*q,b=value(r,x,y);
 set('evalXOut',x);set('evalYOut',y);set('evalRaw',raw(e.p,e.q));set('evalPoly','= '+expr(r));set('evalP',p);set('evalQ',q);set('evalBefore',a);set('evalAfter',b);set('evalDetail','При x = '+x+', y = '+y+' разность результатов: '+(a-b)+'.');
}
bind('evalExample','change',updateEval);['evalX','evalY'].forEach(id=>bind(id,'input',updateEval));bind('evalReset','click',()=>{$('evalX').value=2;$('evalY').value=-1;updateEval();});
function feedback(message,cls=''){set('taskFeedback',message);$('taskFeedback').className='feedback'+(cls?' '+cls:'');}
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskAnswer').value='';$('taskDetails').open=false;feedback('Введите ответ.');}
function checkTask(){const raw=$('taskAnswer').value.trim().replace(/−/g,'-');if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){feedback('Введите целое число.');return;}const t=tasks[num('taskSelect')],ok=Number(raw)===t[1];feedback(ok?'Верно. '+t[2]:'Неверно. Проверьте попарные произведения и знаки или откройте разбор.',ok?'good':'bad');}
bind('taskSelect','change',resetTask);bind('taskCheck','click',checkTask);bind('taskAnswer','input',()=>feedback('Нажмите «Проверить».'));bind('taskAnswer','keydown',e=>{if(e.key==='Enter')checkTask();});bind('taskNext','click',()=>{$('taskSelect').value=(num('taskSelect')+1)%tasks.length;resetTask();});bind('taskReset','click',resetTask);
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
bind('grade','click',()=>{let score=0;for(const q of questions){const a=q.querySelector('input:checked'),ok=a&&a.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(ok)score++;f.className='question-feedback '+(ok?'good':'bad');f.textContent=!a?'Ответ не выбран.':ok?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+score+' из '+questions.length);count();});
bind('reset','click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);q.querySelector('details').open=false;const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';}set('score','Готовы проверить себя?');count();});
updateConstruct();updateStep();updateEval();resetTask();count();
})();
