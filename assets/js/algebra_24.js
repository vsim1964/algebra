'use strict';
(function lesson24(tasks,isPrime,divisors,factorize,sieveState,doc){
 const $=id=>doc.getElementById(id);
 const set=(id,v)=>{$(id).textContent=String(v);};
 const num=id=>Number($(id).value);
 const sup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
 const groupFactors=a=>{const counts=new Map();for(const p of a)counts.set(p,(counts.get(p)||0)+1);return [...counts].map(([p,k])=>p+(k===1?'':sup(k))).join(' · ');};
 function updateDiv(){
  const n=num('divN'),ds=divisors(n),pairs=ds.filter(d=>d*d<=n).map(d=>[d,n/d]);
  set('divNOut',n);set('divTitle',n+' = '+pairs.at(-1).join(' · '));
  set('divStatus',n===1?'Единица — ни простое, ни составное':isPrime(n)?'Простое число':'Составное число');
  $('divPairs').innerHTML=pairs.map(([a,b])=>'<span class="prime-pair">'+a+' · '+b+'</span>').join('');
  $('divList').innerHTML=ds.map(d=>'<span>'+d+'</span>').join('');
  set('divHint','Положительных делителей: '+ds.length+'. '+(n===1?'У единицы только один делитель.':isPrime(n)?'Нет делителей, кроме 1 и самого числа.':'Есть делитель '+pairs[1][0]+', отличный от 1 и '+n+'.'));
  const [r,c]=pairs.at(-1),gap=Math.min(32,540/c,160/r),radius=Math.min(10,gap*.36);
  let s='<rect x="0" y="0" width="600" height="210" rx="10" fill="#fff"/>';
  for(let i=0;i<n;i++)s+='<circle cx="'+(300+(i%c-(c-1)/2)*gap)+'" cy="'+(93+(Math.floor(i/c)-(r-1)/2)*gap)+'" r="'+radius+'" class="prime-dot"/>';
  s+='<text x="300" y="197" text-anchor="middle" font-size="19" fill="#52617c">'+r+' × '+c+' = '+n+'</text>';
  $('divPicture').innerHTML=s;
 }
 let sieveStep=0;
 function renderSieve(){
  const {crossed,found,current,done}=sieveState(100,sieveStep);
  $('sieveGrid').innerHTML=Array.from({length:100},(_,i)=>{const n=i+1,cls=n===1?'unit':crossed.has(n)?'crossed':found.includes(n)?'prime':'';return '<span class="prime-cell '+cls+(n===current?' active':'')+'" aria-label="'+n+(cls==='unit'?', единица':cls==='crossed'?', составное':cls==='prime'?', простое':', не проверено')+'">'+n+'</span>';}).join('');
  $('sieveNext').disabled=done;$('sieveAll').disabled=done;
  set('sieveStatus',done?'Решето завершено. Все оставшиеся числа больше единицы — простые.':sieveStep===0?'Сначала исключена единица. Следующий шаг — число 2.':'Обработано простое число '+current+'. Вычеркнуты его составные кратные.');
  set('sieveCount','Установлено простых: '+found.length+'. Вычеркнуто составных: '+crossed.size+'.');
 }
 let factStep=0;
 function renderFact(){
  const n=num('factN'),fs=factorize(n),steps=Math.min(factStep,fs.length),done=steps===fs.length,used=fs.slice(0,steps);let remainder=n,rows='';
  for(const p of used){rows+='<tr><td>'+remainder+'</td><td>'+p+'</td></tr>';remainder/=p;}
  rows+='<tr><td>'+remainder+'</td><td></td></tr>';$('factRows').innerHTML=rows;
  set('factNOut',n);
  set('factExpanded',n+' = '+(steps===0?String(n):used.join(' · ')+(done?'':' · '+remainder)));
  set('factStatus',done?'Разложение закончено: частное равно 1.':steps===0?'Найдите наименьший простой делитель числа '+n+'.':'Следующее частное: '+remainder+'.');
  set('factPower',done?n+' = '+groupFactors(used):'');
  $('factNext').disabled=done;$('factAll').disabled=done;
 }
 function resetTask(){const t=tasks[num('taskSelect')],classification=num('taskSelect')<4;set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskClassBox').hidden=!classification;$('taskNumberBox').hidden=classification;$('taskClass').value='';$('taskAnswer').value='';$('taskDetails').open=false;$('taskFeedback').className='feedback';set('taskFeedback',classification?'Выберите ответ.':'Введите число.');}
 function checkTask(){const i=num('taskSelect'),t=tasks[i],raw=i<4?$('taskClass').value:$('taskAnswer').value.trim();if(!raw||(i>=4&&(!/^\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))))){$('taskFeedback').className='feedback';set('taskFeedback',i<4?'Сначала выберите ответ.':'Введите целое неотрицательное число.');return;}const good=i<4?raw===t[1]:Number(raw)===Number(t[1]);$('taskFeedback').className='feedback '+(good?'good':'bad');set('taskFeedback',good?'Верно. '+t[2]:'Неверно. Проверьте делители или разложение числа.');}
 $('divN').addEventListener('input',updateDiv);doc.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',()=>{$('divN').value=b.dataset.preset;updateDiv();}));
 $('sieveNext').addEventListener('click',()=>{sieveStep=Math.min(4,sieveStep+1);renderSieve();});$('sieveAll').addEventListener('click',()=>{sieveStep=4;renderSieve();});$('sieveReset').addEventListener('click',()=>{sieveStep=0;renderSieve();});
 $('factN').addEventListener('input',()=>{factStep=0;renderFact();});$('factNext').addEventListener('click',()=>{factStep++;renderFact();});$('factAll').addEventListener('click',()=>{factStep=factorize(num('factN')).length;renderFact();});$('factReset').addEventListener('click',()=>{factStep=0;renderFact();});
 $('taskSelect').addEventListener('change',resetTask);$('taskCheck').addEventListener('click',checkTask);$('taskAnswer').addEventListener('keydown',e=>{if(e.key==='Enter')checkTask();});
 for(const [id,event] of [['taskClass','change'],['taskAnswer','input']])$(id).addEventListener(event,()=>{$('taskFeedback').className='feedback';set('taskFeedback','Нажмите «Проверить».');});
 $('taskReset').addEventListener('click',resetTask);$('taskNext').addEventListener('click',()=>{$('taskSelect').value=String((num('taskSelect')+1)%tasks.length);resetTask();});
 const questions=[...doc.querySelectorAll('.question')];
 function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
 questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
 $('grade').addEventListener('click',()=>{let correct=0;for(const q of questions){const chosen=q.querySelector('input:checked'),good=chosen!==null&&chosen.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(good)correct++;f.className='question-feedback '+(good?'good':'bad');f.textContent=!chosen?'Ответ не выбран.':good?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+correct+' из '+questions.length);count();});
 $('reset').addEventListener('click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';q.querySelector('details').open=false;}set('score','Готовы проверить себя?');count();});
 updateDiv();renderSieve();renderFact();resetTask();count();
})([["Определите, является ли число 1 простым, составным или ни тем ни другим.","unit","У числа 1 всего один положительный делитель."],["Классифицируйте число 2.","prime","Делители 1 и 2; это единственное чётное простое число."],["Классифицируйте число 39.","composite","39 = 3·13."],["Классифицируйте число 53.","prime","53 не делится на 2, 3, 5, 7; следующий простой делитель 11 уже больше квадратного корня из 53."],["Введите наименьший простой делитель числа 91.","7","91 = 7·13; на 2, 3 и 5 оно не делится."],["Введите показатель степени двойки в разложении 48 = 2ᵏ·3.","4","48 = 2·2·2·2·3 = 2⁴·3."],["Введите число, равное 2²·3²·5.","180","4·9·5 = 180."],["Сколько положительных делителей у числа 25?","3","Делители: 1, 5, 25."]],function isPrime(n){if(!Number.isSafeInteger(n)||n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;},function divisors(n){const a=[];for(let d=1;d<=n;d++)if(n%d===0)a.push(d);return a;},function factorize(n){const a=[];for(let d=2;d*d<=n;d++)while(n%d===0){a.push(d);n/=d;}if(n>1)a.push(n);return a;},function sieveState(limit,step){
 const primes=[],crossed=new Set();let current=0;
 for(let p=2;p*p<=limit;p++)if(!crossed.has(p)){if(primes.length>=step)break;primes.push(p);current=p;for(let m=p*p;m<=limit;m+=p)crossed.add(m);}
 const done=!Array.from({length:Math.max(0,Math.floor(Math.sqrt(limit))-1)},(_,i)=>i+2).some(p=>!crossed.has(p)&&!primes.includes(p));
 const found=done?Array.from({length:limit-1},(_,i)=>i+2).filter(n=>!crossed.has(n)):primes;
 return {crossed,found,current,done};
},document);
