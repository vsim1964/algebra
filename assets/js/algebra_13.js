'use strict';
(() => {
 const sets = {
  linear:{name:'f',formula:'f(x) = 2x + 3',value:x=>2*x+3,explain:x=>`2 · (${x}) + 3 = ${2*x+3}`,note:'При увеличении x на 1 значение функции увеличивается на 2.',range:[-13,15]},
  square:{name:'f',formula:'f(x) = x² + 3x',value:x=>x*x+3*x,explain:x=>`(${x})² + 3 · (${x}) = ${x*x+3*x}`,note:'Значения функции могут сначала уменьшаться, а затем увеличиваться.',range:[-6,42]},
  inverse:{name:'f',formula:'f(x) = 18 / x',value:x=>x===0?null:18/x,explain:x=>x===0?'Нельзя делить на ноль. При x = 0 функция не определена.':`18 / (${x}) = ${format(18/x)}`,note:'При x = 0 функция не определена. Линия графика состоит из двух отдельных ветвей.',range:[-21,21]}
 };
 const $=id=>document.getElementById(id);
 const format=n=>n===null?'не определено':Number.isInteger(n)?String(n):String(Math.round(n*10000)/10000).replace('.',',');
 const vInput=$('x-number'), vSlider=$('x-slider'), chart=$('fn-graph');
 let active='linear',x=2;
 const svgNS='http://www.w3.org/2000/svg';
 function el(tag,attrs={},content){const node=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));if(content!==undefined)node.textContent=content;return node;}
 function draw(){
  chart.replaceChildren();const f=sets[active];const l=48,r=625,t=19,b=323;const xmin=-6,xmax=6,ymin=f.range[0],ymax=f.range[1];
  const X=z=>l+(z-xmin)/(xmax-xmin)*(r-l),Y=z=>b-(z-ymin)/(ymax-ymin)*(b-t);
  const grid=el('g',{}); const stepY=(ymax-ymin)>35?5:4;
  for(let xx=-6;xx<=6;xx+=2){grid.append(el('line',{x1:X(xx),x2:X(xx),y1:t,y2:b,stroke:xx===0?'#8d9fbf':'#e8edf7','stroke-width':xx===0?1.7:1}));grid.append(el('text',{x:X(xx),y:b+20,'text-anchor':'middle',class:'graphlabel'},String(xx)));}
  for(let yy=Math.ceil(ymin/stepY)*stepY;yy<=ymax;yy+=stepY){grid.append(el('line',{x1:l,x2:r,y1:Y(yy),y2:Y(yy),stroke:yy===0?'#8d9fbf':'#e8edf7','stroke-width':yy===0?1.7:1}));grid.append(el('text',{x:l-10,y:Y(yy)+4,'text-anchor':'end',class:'graphlabel'},String(yy)));}
  chart.append(grid);chart.append(el('text',{x:r+6,y:Math.min(b-5,Math.max(t+17,Y(0)-8)),'font-size':14,'font-weight':700,fill:'#64748b'},'x'));chart.append(el('text',{x:X(0)+9,y:t+11,'font-size':14,'font-weight':700,fill:'#64748b'},'y'));
  let d='',drawing=false,prevY=null;
  for(let i=0;i<=900;i++){
   const xx=xmin+(xmax-xmin)*i/900;const yy=f.value(xx);
   if(yy===null||!Number.isFinite(yy)||yy<ymin-5||yy>ymax+5){drawing=false;prevY=null;continue;}
   const sx=X(xx),sy=Y(yy);
   if(!drawing||prevY!==null&&Math.abs(sy-prevY)>110){d+=` M ${sx.toFixed(2)} ${sy.toFixed(2)}`;}else{d+=` L ${sx.toFixed(2)} ${sy.toFixed(2)}`;}
   drawing=true;prevY=sy;
  }
  chart.append(el('path',{d,class:'graphcurve'}));
  const val=f.value(x);if(val!==null&&val>=ymin&&val<=ymax){const px=X(x),py=Y(val);chart.append(el('line',{x1:px,x2:px,y1:py,y2:b,stroke:'#eea62b','stroke-width':1.5,'stroke-dasharray':'5 5'}));chart.append(el('circle',{cx:px,cy:py,r:7.5,class:'graphmarker'}));chart.append(el('text',{x:Math.min(r-10,px+12),y:Math.max(t+14,py-11),'font-size':14,'font-weight':800,fill:'#d17c0b'},`(${format(x)}; ${format(val)})`));}
  chart.setAttribute('aria-label',`${f.formula}. Аргумент ${x}, значение ${format(val)}.`);
 }
 function setX(n){const a=Number(n);if(!Number.isFinite(a))return;x=Math.min(5,Math.max(-5,Math.round(a)));vInput.value=x;vSlider.value=x;refresh();}
 function refresh(){const f=sets[active];$('live-formula').textContent=f.formula;$('live-result').textContent=`${f.name}(${x}) = ${format(f.value(x))}`;$('live-work').textContent=`Подстановка: ${f.explain(x)}`;$('lab-note').textContent=f.note;
 const xt=$('dynamic-x'),yt=$('dynamic-y');xt.replaceChildren();yt.replaceChildren();let th=document.createElement('th');th.textContent='x';xt.append(th);th=document.createElement('th');th.textContent='f(x)';yt.append(th);
 for(let n=-3;n<=3;n++){const cell=document.createElement('td'),btn=document.createElement('button');btn.className='dynamic-cell'+(x===n?' active':'');btn.textContent=n;btn.type='button';btn.setAttribute('aria-label',`Установить x равным ${n}`);btn.addEventListener('click',()=>setX(n));cell.append(btn);xt.append(cell);const td=document.createElement('td');const value=f.value(n);td.textContent=value===null?'н/о':format(value);if(value===null){td.className='invalid';td.title='Не определено';}yt.append(td);}
 draw();}
 document.querySelectorAll('[data-fn]').forEach(btn=>btn.addEventListener('click',()=>{active=btn.dataset.fn;document.querySelectorAll('[data-fn]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));refresh();}));
 vSlider.addEventListener('input',e=>setX(e.target.value));vInput.addEventListener('input',e=>{if(e.target.value!=='')setX(e.target.value)});vInput.addEventListener('blur',()=>{vInput.value=x});refresh();
 const exercises=[...document.querySelectorAll('.exercise')];
 function norm(s){return String(s).trim().replace(/\s/g,'').replace('−','-').replace(',','.');}
 function updateScore(){const solved=exercises.filter(ex=>ex.dataset.solved==='true').length;const tried=exercises.filter(ex=>ex.dataset.tried==='true').length;$('score').textContent=`${solved} из ${exercises.length}`;$('score-detail').textContent=tried===0?'Ответьте на задания, чтобы получить результат.':solved===exercises.length?'Все задачи решены верно. Можно перейти к уроку 14.':`Проверено заданий: ${tried} из ${exercises.length}.`}
 exercises.forEach(ex=>{const input=ex.querySelector('input'),btn=ex.querySelector('button'),feedback=ex.querySelector('.feedback');const check=()=>{const text=norm(input.value);if(!text){feedback.textContent='Введите ответ.';feedback.className='feedback bad';return;}ex.dataset.tried='true';const correct=Number(text)===Number(norm(ex.dataset.answer));if(correct){ex.dataset.solved='true';feedback.textContent='Верно. '+ex.dataset.explain;feedback.className='feedback good';}else{feedback.textContent='Пока неверно. Подсказка: '+ex.dataset.explain;feedback.className='feedback bad';}updateScore()};btn.addEventListener('click',check);input.addEventListener('keydown',e=>{if(e.key==='Enter')check()});input.addEventListener('input',()=>{if(ex.dataset.solved!=='true'){feedback.className='feedback';feedback.textContent=''}})});
 $('reset-quiz').addEventListener('click',()=>{exercises.forEach(ex=>{delete ex.dataset.solved;delete ex.dataset.tried;ex.querySelector('input').value='';ex.querySelector('.feedback').className='feedback';ex.querySelector('.feedback').textContent='';});updateScore()});
})();
