'use strict';
const get=id=>document.getElementById(id);
const format=n=>Number.isFinite(n)?String(Number(n.toFixed(6))).replace('-', '−').replace('.', ','):'не определено';
function same(a,b){return Math.abs(a-b)<1e-8*Math.max(1,Math.abs(a),Math.abs(b))}
function status(id,msg,isOk){const e=get(id);e.textContent=msg;e.className='status'+(isOk?'':' warn')}
// Лаборатория 1: тип и число корней у ax+b=0
function coeffUpdate(){
 const a=Number(get('aInput').value),b=Number(get('bInput').value);
 get('aValue').textContent=format(a);get('bValue').textContent=format(b);
 get('liveEquation').textContent=`${format(a)}x ${b<0?'−':'+'} ${format(Math.abs(b))} = 0`;
 const kind=a!==0?'one':b!==0?'none':'all';
 for(const c of document.querySelectorAll('.class-item')){c.classList.toggle('active',c.dataset.kind===kind);c.classList.toggle('good',c.dataset.kind===kind&&kind!=='none');c.classList.toggle('warn',c.dataset.kind===kind&&kind==='none')}
 const text=kind==='one'?`a = ${format(a)} не равно нулю. Переносим b и делим на a: x = ${format(-b/a)}. Один корень.`:kind==='none'?`a = 0, b = ${format(b)} ≠ 0. Получаем ${format(b)} = 0 — неверное равенство. Корней нет.`:'a = 0 и b = 0. Получаем 0 = 0 — верное равенство для любого x. Бесконечно много корней.';
 status('coeffStatus',text,kind!=='none');get('coeffAnswer').textContent=kind==='one'?`x = ${format(-b/a)}`:kind==='none'?'Решений нет':'Любое действительное x';
}
for(const id of ['aInput','bInput'])get(id).addEventListener('input',coeffUpdate);
// Лаборатория 2: равносильные переходы для 3x-9=6; анимация шагов через кнопки
const steps=[
 ['3x − 9 = 6','Искомое число скрыто в исходном уравнении.'],
 ['3x − 9 + 9 = 6 + 9','Прибавляем 9 к ОБЕИМ частям равенства.'],
 ['3x = 15','Выполняем арифметические действия.'],
 ['3x / 3 = 15 / 3','Делим обе части на одно и то же ненулевое число 3.'],
 ['x = 5','Получаем единственный корень. Проверка: 3 · 5 − 9 = 6.']
];let stepIndex=0;
function showStep(){get('stepEquation').textContent=steps[stepIndex][0];get('stepDesc').textContent=steps[stepIndex][1];get('stepCount').textContent=`Шаг ${stepIndex} из 4`;get('prevStep').disabled=stepIndex===0;get('nextStep').disabled=stepIndex===4;get('stepProgress').style.width=(stepIndex/4*100)+'%'}
get('prevStep').addEventListener('click',()=>{stepIndex=Math.max(0,stepIndex-1);showStep()});
get('nextStep').addEventListener('click',()=>{stepIndex=Math.min(4,stepIndex+1);showStep()});
get('restartSteps').addEventListener('click',()=>{stepIndex=0;showStep()});
// Лаборатория 3: решить предложенную задачу с проверкой числа
const cases=[
 {eq:'2x + 7 = 17',a:2,b:7,c:17},
 {eq:'−4x + 5 = 17',a:-4,b:5,c:17},
 {eq:'3(x − 2) = 15',a:3,b:-6,c:15},
 {eq:'x / 4 + 2 = 5',a:.25,b:2,c:5},
 {eq:'5x − 10 = 2x + 8',a:3,b:-10,c:8},
 {eq:'0x + 4 = 0',a:0,b:4,c:0},
 {eq:'2(x + 1) = 2x + 2',a:0,b:2,c:2}
];let currentCase=0;
function updateChallenge(){currentCase=Number(get('caseSelect').value);const task=cases[currentCase];get('challengeEquation').textContent=task.eq;get('challengeInput').value='';status('challengeStatus','Введите число и проверьте его подстановкой. Для особых случаев используйте кнопки ниже.',true);get('challengeInput').disabled=false;get('challengeInput').focus()}
function challengeCheck(kind){const t=cases[currentCase], all=t.a===0&&t.b===t.c, none=t.a===0&&t.b!==t.c;
 let ok=false,desc='';
 if(kind==='all'){ok=all;desc=all?'Верно: обе части равны при любом действительном x.':'Неверно: это не тождество.'}
 else if(kind==='none'){ok=none;desc=none?'Верно: равенство превращается в противоречие.':'Неверно: уравнение имеет решения.'}
 else {const raw=get('challengeInput').value.trim();if(raw===''||!Number.isFinite(Number(raw))){status('challengeStatus','Введите число в поле ответа.',false);return}
 const x=Number(raw),left=t.a*x+t.b,right=t.c;
 ok=t.a!==0&&same(left,right);desc=`Подстановка x = ${format(x)}: ${format(left)} ${same(left,right)?'=':'≠'} ${format(right)}. ${ok?'Число является единственным корнем.':'Это число не является единственным корнем данного уравнения.'}`;
 if(all)desc+= ' Здесь подходит любое число, выберите «Любое число».';
 if(none)desc+=' Здесь решений нет, выберите «Нет корней».';
 }
 status('challengeStatus',(ok?'Верно. ':'Пока неверно. ')+desc,ok);
}
get('caseSelect').addEventListener('change',updateChallenge);
get('challengeCheck').addEventListener('click',()=>challengeCheck('number'));
get('challengeInput').addEventListener('keydown',e=>{if(e.key==='Enter')challengeCheck('number')});
get('allCase').addEventListener('click',()=>challengeCheck('all'));
get('noCase').addEventListener('click',()=>challengeCheck('none'));
// Лаборатория 4: графическая интерпретация ax+b=0 в реальном времени
const graph=get('linearGraph');const ns='http://www.w3.org/2000/svg';
function drawGraph(){const a=Number(get('graphA').value),b=Number(get('graphB').value);get('graphAv').textContent=format(a);get('graphBv').textContent=format(b);graph.replaceChildren();
 const xPx=x=>40+(x+6)*41.5,yPx=y=>161-y*9;
 const add=(tag,attrs,content)=>{const e=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,String(v));if(content!==undefined)e.textContent=content;graph.appendChild(e);return e};
 for(let x=-6;x<=6;x+=2){add('line',{x1:xPx(x),y1:15,x2:xPx(x),y2:305,stroke:'#e6edf6'});add('text',{x:xPx(x),y:182,'text-anchor':'middle',fill:'#59718b','font-size':12},x)}
 for(let y=-14;y<=14;y+=7){add('line',{x1:30,y1:yPx(y),x2:560,y2:yPx(y),stroke:'#e6edf6'});add('text',{x:28,y:yPx(y)+4,'text-anchor':'end',fill:'#59718b','font-size':12},y)}
 add('line',{x1:32,y1:yPx(0),x2:565,y2:yPx(0),stroke:'#566c91','stroke-width':2.3});add('line',{x1:xPx(0),y1:8,x2:xPx(0),y2:310,stroke:'#566c91','stroke-width':2.3});
 const x1=-6,x2=6,y1=a*x1+b,y2=a*x2+b;
 add('line',{x1:xPx(x1),y1:yPx(y1),x2:xPx(x2),y2:yPx(y2),stroke:'#6552d5','stroke-width':4,'stroke-linecap':'round'});
 let out='';
 if(a!==0){const root=-b/a;if(root>=-6&&root<=6){add('circle',{cx:xPx(root),cy:yPx(0),r:8,fill:'#14a17f',stroke:'white','stroke-width':3});add('text',{x:xPx(root),y:yPx(0)-16,'text-anchor':'middle','font-size':15,'font-weight':900,fill:'#007454'},`x = ${format(root)}`)}out=`График y = ${format(a)}x ${b<0?'−':'+'} ${format(Math.abs(b))} пересекает ось x при x = ${format(root)}.${root<-6||root>6?' Точка пересечения находится за видимыми границами рисунка.':''}`}
 else if(b!==0)out=`При a = 0 и b = ${format(b)} прямая горизонтальна и не пересекает ось x. Корней нет.`;
 else out='При a = 0 и b = 0 график совпадает с осью x. Любая точка оси — решение.';
 get('graphStatus').textContent=out;
}
get('graphA').addEventListener('input',drawGraph);get('graphB').addEventListener('input',drawGraph);
// Викторина: все вопросы уже присутствуют в HTML и доступны без скриптов.
const qs=[...document.querySelectorAll('.question')],picked=Array(qs.length).fill(null),verified=Array(qs.length).fill(false);
const explanations=JSON.parse(get('quizExplanations').textContent);
function score(){let checked=0,correct=0;qs.forEach((q,i)=>{if(verified[i]){checked++;if(picked[i]===Number(q.dataset.correct))correct++}});get('scoreValue').textContent=correct+' из '+qs.length;get('scoreHint').textContent=`Проверено ${checked} из ${qs.length}. Правильных ответов: ${correct}.`}
function check(i){verified[i]=true;const q=qs[i],v=picked[i],correct=Number(q.dataset.correct),f=q.querySelector('.feedback');f.className='feedback '+(v===null?'neutral':v===correct?'good':'bad');f.textContent=(v===null?'Ответ не выбран. ':v===correct?'Верно. ':'Неверно. ')+explanations[i];score()}
qs.forEach((q,i)=>{const options=[...q.querySelectorAll('.answer')];options.forEach((btn,j)=>{btn.setAttribute('aria-pressed','false');btn.addEventListener('click',()=>{picked[i]=j;verified[i]=false;options.forEach((other,k)=>{other.classList.toggle('selected',k===j);other.setAttribute('aria-pressed',String(k===j))});const f=q.querySelector('.feedback');f.textContent='';f.className='feedback';score()})});const btn=document.createElement('button');btn.type='button';btn.className='btn';btn.textContent='Проверить этот ответ';btn.addEventListener('click',()=>check(i));q.insertBefore(btn,q.querySelector('.fallback-answer'))});
get('gradeAll').addEventListener('click',()=>qs.forEach((q,i)=>check(i)));
get('resetAll').addEventListener('click',()=>{picked.fill(null);verified.fill(false);for(const q of qs){for(const b of q.querySelectorAll('.answer')){b.classList.remove('selected');b.setAttribute('aria-pressed','false')}const f=q.querySelector('.feedback');f.textContent='';f.className='feedback';q.querySelector('details').open=false}score()});
coeffUpdate();showStep();updateChallenge();drawGraph();score();
get('scriptNotice').textContent='Интерактивные лаборатории и проверка ответов включены. Работают локально без интернета. В Google Drive нужно скачать HTML, а не использовать предварительный просмотр.';
