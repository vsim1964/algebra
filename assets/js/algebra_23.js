'use strict';
(function lesson23(tasks,plotMarkup,doc){
 const $=id=>doc.getElementById(id);
 const set=(id,v)=>{$(id).textContent=String(v);};
 const fmt=n=>String(Number(n.toFixed(8))).replace('-','−').replace('.',',');
 const num=id=>Number($(id).value);
 const point=(x,y)=>'('+fmt(x)+'; '+fmt(y)+')';
 function updateSq(){
  const x=num('sqX'),y=x*x,mirror=$('sqMirror').checked;
  set('sqXOut',fmt(x));$('sqPlot').innerHTML=plotMarkup('square',x,{mirror});
  set('sqRead','x² = '+fmt(y)+'; точка '+point(x,y));
  set('sqHint',mirror?'Противоположный аргумент '+fmt(-x)+' даёт '+point(-x,y)+'. '+(x===0?'Обе точки совпадают с вершиной.':'Обе точки находятся на одной высоте.'):(x===0?'Вершина параболы.':'При x ≠ 0 квадрат положителен.'));
 }
 function updateCu(){
  const x=num('cuX'),y=x*x*x,mirror=$('cuMirror').checked;
  set('cuXOut',fmt(x));$('cuPlot').innerHTML=plotMarkup('cube',x,{mirror});
  set('cuRead','x³ = '+fmt(y)+'; точка '+point(x,y));
  set('cuHint',mirror?'Противоположный аргумент '+fmt(-x)+' даёт '+point(-x,-y)+'. '+(x===0?'Обе точки совпадают с началом координат.':'Обе координаты меняют знак.'):'Куб '+(x<0?'отрицателен.':x>0?'положителен.':'равен нулю.'));
 }
 function updateCmp(){
  const x=num('cmpX'),a=x*x,b=x*x*x;
  set('cmpXOut',fmt(x));set('cmpLine',fmt(x));set('cmpSquare',fmt(a));set('cmpCube',fmt(b));
  const opts={square:$('showSquare').checked,cube:$('showCube').checked,line:$('showLine').checked};
  $('cmpPlot').innerHTML=plotMarkup('compare',x,opts);
  set('cmpHint',(a===b?'x² = x³: значения совпадают.':a>b?'x² > x³: квадрат больше куба.':'x³ > x²: куб больше квадрата.')+(!opts.square&&!opts.cube&&!opts.line?' Включите хотя бы одну кривую, чтобы увидеть график.':''));
 }
 function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskAnswer').value='';$('taskDetails').open=false;$('taskFeedback').className='feedback';set('taskFeedback','Введите ответ.');}
 function checkTask(){const t=tasks[num('taskSelect')],raw=$('taskAnswer').value.trim().replace(/−/g,'-').replace(',','.'),v=Number(raw);if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Number.isFinite(v)){$('taskFeedback').className='feedback';set('taskFeedback','Введите число.');return;}const good=Math.abs(v-t[1])<1e-10;$('taskFeedback').className='feedback '+(good?'good':'bad');set('taskFeedback',good?'Верно. '+t[2]:'Неверно. Проверьте формулу, знак и условие задачи.');}
 $('sqX').addEventListener('input',updateSq);$('sqMirror').addEventListener('change',updateSq);
 $('cuX').addEventListener('input',updateCu);$('cuMirror').addEventListener('change',updateCu);
 $('cmpX').addEventListener('input',updateCmp);for(const id of ['showSquare','showCube','showLine'])$(id).addEventListener('change',updateCmp);
 $('taskSelect').addEventListener('change',resetTask);$('taskCheck').addEventListener('click',checkTask);
 $('taskAnswer').addEventListener('keydown',e=>{if(e.key==='Enter')checkTask();});$('taskAnswer').addEventListener('input',()=>{$('taskFeedback').className='feedback';set('taskFeedback','Нажмите «Проверить».');});
 $('taskReset').addEventListener('click',resetTask);$('taskNext').addEventListener('click',()=>{$('taskSelect').value=String((num('taskSelect')+1)%tasks.length);resetTask();});
 const questions=[...doc.querySelectorAll('.question')];
 function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
 questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
 $('grade').addEventListener('click',()=>{let correct=0;for(const q of questions){const chosen=q.querySelector('input:checked'),good=chosen!==null&&chosen.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(good)correct++;f.className='question-feedback '+(good?'good':'bad');f.textContent=!chosen?'Ответ не выбран.':good?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+correct+' из '+questions.length);count();});
 $('reset').addEventListener('click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';q.querySelector('details').open=false;}set('score','Готовы проверить себя?');count();});
 updateSq();updateCu();updateCmp();resetTask();count();
})([["y = x²; x = −2. Найдите y.",4,"(−2)² = 4."],["y = x³; x = −2. Найдите y.",-8,"(−2)³ = −8."],["y = x²; x = 0,5. Найдите y.",0.25,"0,5·0,5 = 0,25."],["y = x³; x = 0,5. Найдите y.",0.125,"0,5·0,5·0,5 = 0,125."],["x² = 9. Найдите отрицательное решение.",-3,"(−3)² = 9. Второе решение 3, но требуется отрицательное."],["x³ = −8. Найдите x.",-2,"(−2)³ = −8. Куб строго возрастает, решение единственное."],["x² = 0. Найдите x.",0,"Квадрат числа равен нулю только при x = 0."],["Найдите ненулевое значение x, при котором x² = x³.",1,"При x ≠ 0 делим обе части на x²: 1 = x."]],function plotMarkup(kind,selected=null,opts={}){
 const W=620,H=390,L=56,R=22,T=22,B=40;
 const xmax=kind==="square"?3:2,ymax=kind==="square"?10:9,ymin=kind==="square"?-1:-9;
 const X=x=>L+(x+xmax)/(2*xmax)*(W-L-R),Y=y=>T+(ymax-y)/(ymax-ymin)*(H-T-B);
 const f={square:x=>x*x,cube:x=>x*x*x,line:x=>x};
 const color={square:"#6850d9",cube:"#0b958d",line:"#2670c6"};
 const fmt=n=>String(Number(n.toFixed(8))).replace('-','−').replace('.',',');
 const kinds=kind==="compare"?["square","cube","line"].filter(k=>opts[k]!==false):[kind];
 let s=`<rect x="0" y="0" width="${W}" height="${H}" rx="14" fill="#fff"/>`;
 for(let x=-xmax;x<=xmax;x++){s+=`<line x1="${X(x)}" y1="${T}" x2="${X(x)}" y2="${H-B}" stroke="#e5ebf5"/><text x="${X(x)}" y="${Y(0)+18}" font-size="13" text-anchor="middle" fill="#52617c">${x===0?"":fmt(x)}</text>`;}
 const ys=kind==="square"?[0,1,2,3,4,5,6,7,8,9,10]:[-8,-6,-4,-2,0,2,4,6,8];
 for(const y of ys){s+=`<line x1="${L}" y1="${Y(y)}" x2="${W-R}" y2="${Y(y)}" stroke="#e5ebf5"/><text x="${X(0)-9}" y="${Y(y)+4}" text-anchor="end" font-size="12" fill="#52617c">${y===0?"":fmt(y)}</text>`;}
 s+=`<path d="M${L} ${Y(0)}H${W-R}m-7 -4 7 4 -7 4 M${X(0)} ${H-B}V${T}m-4 7 4 -7 4 7" stroke="#52617c" stroke-width="1.6" fill="none"/><text x="${W-R-2}" y="${Y(0)-9}" font-size="15" text-anchor="end" fill="#17223d">x</text><text x="${X(0)+9}" y="${T+5}" font-size="15" fill="#17223d">y</text><text x="${X(0)-8}" y="${Y(0)+16}" text-anchor="end" font-size="12" fill="#52617c">0</text>`;
 for(const k of kinds){
  let path="";
  for(let i=0;i<=240;i++){const x=-xmax+2*xmax*i/240,y=f[k](x);path+=(i===0?"M":"L")+X(x).toFixed(2)+" "+Y(y).toFixed(2)+" ";}
  s+=`<path d="${path}" fill="none" stroke="${color[k]}" stroke-width="3.3" stroke-linecap="round"${k==="line"?' stroke-dasharray="7 5"':''}/>`;
  if(kind!=="compare"&&selected===null)for(let x=-xmax;x<=xmax;x++)s+=`<circle cx="${X(x)}" cy="${Y(f[k](x))}" r="4.3" fill="${color[k]}" stroke="white" stroke-width="1.2"/>`;
  if(selected!==null){
    const vals=kind==="square"&&opts.mirror?[selected,-selected]:kind==="cube"&&opts.mirror?[selected,-selected]:[selected];
    for(const x of new Set(vals)){const y=f[k](x);s+=`<path d="M${X(x)} ${Y(0)}V${Y(y)}H${X(0)}" fill="none" stroke="${color[k]}" opacity=".6" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${color[k]}" stroke="white" stroke-width="2"/>`;}
  }
 }
 if(kind==="compare"&&opts.square!==false&&opts.cube!==false)for(const x of [0,1])s+=`<circle cx="${X(x)}" cy="${Y(x*x)}" r="5" fill="#17223d" stroke="white" stroke-width="1.5"/>`;
 return s;
},document);
