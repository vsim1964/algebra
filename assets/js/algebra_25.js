'use strict';
(function(){
const examples=[{"terms":[[3,2,0],[2,1,0],[-1,2,0],[5,0,0],[-4,1,0]],"explanation":"Группируем члены с x², члены с x и постоянный член."},{"terms":[[4,1,1],[-2,2,0],[3,1,1],[1,2,0],[-6,0,0]],"explanation":"Буквенные части xy и x² различны. Складываем коэффициенты внутри каждой группы."},{"terms":[[2,3,0],[-2,3,0],[5,1,0],[-1,1,0],[7,0,0]],"explanation":"Члены третьей степени взаимно уничтожаются; после этого степень равна 1."},{"terms":[[3,2,1],[-4,1,2],[2,2,1],[4,1,2]],"explanation":"x²y и xy² не подобны, хотя обе буквенные части имеют степень 3."},{"terms":[[5,1,0],[-5,1,0],[2,0,0],[-2,0,0]],"explanation":"Все группы имеют нулевой коэффициент: получается нулевой многочлен."}];
const tasks=[["Степень 7x⁴ − 2x + 6",4,"Наибольшая степень ненулевого члена — 4."],["Коэффициент при x² в 3x² − 8x² + 6x",-5,"3 − 8 = −5."],["Число членов после упрощения 2x + 3 − 2x",1,"Остаётся только 3."],["Степень 5x²y³ − 7xy",5,"2 + 3 = 5; степень второго члена — 2."],["Коэффициент при xy в −xy + 8yx",7,"−1 + 8 = 7."],["Степень 9x⁵ − 9x⁵ + 3x²",2,"Члены пятой степени взаимно уничтожаются."],["Степень постоянного многочлена 12",0,"Ненулевая постоянная имеет степень 0."],["Значение x² − 3x + 2 при x = −1",6,"1 + 3 + 2 = 6."]];
function termText(t,first=true){const [c,x,y]=t;const sup=n=>n===1?"":String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]);const l=(x?"x"+sup(x):"")+(y?"y"+sup(y):"");return (c<0?(first?"−":" − "):(first?"":" + "))+(Math.abs(c)===1&&l?"":Math.abs(c))+l;}
function expression(ts){return ts.length?ts.map((t,i)=>termText(t,i===0)).join(""):"0";}
function groups(ts){const m=new Map();for(const [c,x,y] of ts){const k=x+","+y;if(!m.has(k))m.set(k,{x,y,cs:[]});m.get(k).cs.push(c);}return [...m.values()].sort((a,b)=>(b.x+b.y)-(a.x+a.y)||b.x-a.x||b.y-a.y);}
function standard(ts){return groups(ts).map(g=>[g.cs.reduce((a,c)=>a+c,0),g.x,g.y]).filter(t=>t[0]!==0);}
function degree(ts){const s=standard(ts);return s.length?Math.max(...s.map(t=>t[1]+t[2])):null;}
function evaluate(ts,x,y){return ts.reduce((a,[c,p,q])=>a+c*x**p*y**q,0);}

const $=id=>document.getElementById(id);
const set=(id,v)=>{$(id).textContent=String(v);};
const num=id=>Number($(id).value);
const bind=(id,event,fn)=>$(id).addEventListener(event,fn);
const coefIds=['coefA','coefB','coefC','coefD'];
function updateCoef(){
 const cs=coefIds.map(num),ts=cs.map((c,i)=>[c,3-i,0]).filter(t=>t[0]!==0),d=degree(ts);
 coefIds.forEach((id,i)=>set(id+'Out',cs[i]));
 set('coefPoly',expression(ts));set('coefInfo','Ненулевых членов: '+ts.length+'. Степень: '+(d===null?'не определена':d)+'.'+(d!==null?' Старший коэффициент: '+ts[0][0]+'.':''));
 let svg='<path d="M20 110H340" stroke="#8b98ad" stroke-width="2"/>';
 cs.forEach((c,i)=>{const x=35+i*82,h=Math.abs(c)*16,y=c>=0?110-h:110;svg+='<rect x="'+x+'" y="'+y+'" width="43" height="'+Math.max(1,h)+'" rx="4" fill="'+(c<0?'#be425c':'#6850d9')+'"/><text x="'+(x+21.5)+'" y="'+(c>=0?Math.max(15,y-7):y+h+16)+'" text-anchor="middle" font-size="15" fill="#17223d">'+c+'</text><text x="'+(x+21.5)+'" y="228" text-anchor="middle" font-size="15" fill="#52617c">'+['x³','x²','x','1'][i]+'</text>';});$('coefBars').innerHTML=svg;
}
coefIds.forEach(id=>bind(id,'input',updateCoef));bind('coefReset','click',()=>{[2,-3,1,4].forEach((v,i)=>{$(coefIds[i]).value=v;});updateCoef();});
let step=0;
function updateStep(){
 const e=examples[num('example')],gs=groups(e.terms);set('stepRaw',expression(e.terms));
 $('stepGroups').replaceChildren();
 if(step>=1)gs.forEach(g=>{const box=document.createElement('div');box.className='poly-group';const label=document.createElement('strong');label.textContent='Буквенная часть: '+(g.x||g.y?termText([1,g.x,g.y]):'1');box.append(label);const p=document.createElement('p');p.textContent=expression(g.cs.map(c=>[c,g.x,g.y]));box.append(p);if(step>=2){const sum=g.cs.reduce((a,c)=>a+c,0);const line=document.createElement('p');line.textContent='Коэффициенты: '+g.cs.map(c=>c<0?'('+c+')':String(c)).join(' + ')+' = '+sum+(sum===0?' (член исчезает)':'');box.append(line);} $('stepGroups').append(box);});
 set('stepInfo',['Начните с группировки буквенных частей.',e.explanation,'Сложите коэффициенты каждой группы.','Стандартный вид получен. Степень: '+(degree(e.terms)??'не определена')+'.'][step]);
 set('stepResult',step===3?expression(standard(e.terms)):'');$('stepNext').disabled=step===3;$('stepAll').disabled=step===3;
}
bind('example','change',()=>{step=0;updateStep();});bind('stepNext','click',()=>{step=Math.min(3,step+1);updateStep();});bind('stepAll','click',()=>{step=3;updateStep();});bind('stepReset','click',()=>{step=0;updateStep();});
function updateEval(){const e=examples[num('evalExample')],x=num('evalX'),y=num('evalY'),st=standard(e.terms),a=evaluate(e.terms,x,y),b=evaluate(st,x,y);set('evalXOut',x);set('evalYOut',y);set('evalRaw','Исходное: '+expression(e.terms));set('evalStandard','Стандартное: '+expression(st));set('evalBefore',a);set('evalAfter',b);set('evalDifference',a-b);set('evalDetail','При x = '+x+', y = '+y+' значения совпадают: '+a+'.');}
bind('evalExample','change',updateEval);['evalX','evalY'].forEach(id=>bind(id,'input',updateEval));bind('evalReset','click',()=>{$('evalX').value=2;$('evalY').value=-1;updateEval();});
function feedback(message,cls=''){set('taskFeedback',message);$('taskFeedback').className='feedback'+(cls?' '+cls:'');}
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskAnswer').value='';$('taskDetails').open=false;feedback('Введите ответ.');}
function checkTask(){const raw=$('taskAnswer').value.trim().replace(/−/g,'-');if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){feedback('Введите целое число.');return;}const t=tasks[num('taskSelect')];const ok=Number(raw)===t[1];feedback(ok?'Верно. '+t[2]:'Неверно. Попробуйте ещё раз или откройте разбор.',ok?'good':'bad');}
bind('taskSelect','change',resetTask);bind('taskCheck','click',checkTask);bind('taskAnswer','input',()=>feedback('Нажмите «Проверить».'));bind('taskAnswer','keydown',e=>{if(e.key==='Enter')checkTask();});bind('taskNext','click',()=>{$('taskSelect').value=(num('taskSelect')+1)%tasks.length;resetTask();});bind('taskReset','click',resetTask);
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
bind('grade','click',()=>{let score=0;for(const q of questions){const a=q.querySelector('input:checked'),ok=a&&a.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(ok)score++;f.className='question-feedback '+(ok?'good':'bad');f.textContent=!a?'Ответ не выбран.':ok?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+score+' из '+questions.length);count();});
bind('reset','click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);q.querySelector('details').open=false;const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';}set('score','Готовы проверить себя?');count();});
updateCoef();updateStep();updateEval();resetTask();count();
})();
