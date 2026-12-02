'use strict';
(function lesson22(cases,tasks){
const $=id=>document.getElementById(id);
const set=(id,value)=>{$(id).textContent=String(value);};
const num=id=>Number($(id).value);
const fmt=n=>String(n).replace('-','−');
const sup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
const letter=(v,n)=>n===0?'':v+(n===1?'':sup(n));
function mono(c,m,n){if(c===0)return '0';const l=letter('x',m)+letter('y',n);return !l?fmt(c):(c===1?'':c===-1?'−':fmt(c))+l;}
const par=n=>n<0?'('+fmt(n)+')':fmt(n);
function values(ids){return ids.map(id=>{const v=num(id);set(id+'Out',fmt(v));return v;});}
function node(tag,cls,content){const el=document.createElement(tag);el.className=cls;el.textContent=content;return el;}
function updateMul(){
 const [a,m,n,b,p,q]=values(['a','m','n','b','p','q']),c=a*b;
 set('mulFormula','('+mono(a,m,n)+') · ('+mono(b,p,q)+') = '+mono(c,m+p,n+q));
 set('mulCoef',par(a)+' · '+par(b)+' = '+fmt(c));
 set('mulX',c===0?'—':m+' + '+p+' = '+(m+p));
 set('mulY',c===0?'—':n+' + '+q+' = '+(n+q));
 set('mulDegree',c===0?'Результат равен нулю, его степень не определена.': 'Степень результата: ('+m+' + '+n+') + ('+p+' + '+q+') = '+(m+n+p+q)+'.');
}
function updatePower(){
 const [c,r,s,k]=values(['c','r','s','k']),coef=c**k;
 const row=$('powerGroups');row.replaceChildren();
 for(let i=0;i<k;i++){
  if(i)row.append(node('span','times','·'));
  const g=node('span','factor-group','');
  g.append(node('span','mono-token',fmt(c)));
  if(c!==0&&r>0)g.append(node('span','mono-token letter',letter('x',r)));
  if(c!==0&&s>0)g.append(node('span','mono-token yletter',letter('y',s)));
  row.append(g);
 }
 set('powerFormula','('+mono(c,r,s)+')'+sup(k)+' = '+mono(coef,r*k,s*k));
 set('powerCoef',par(c)+sup(k)+' = '+fmt(coef));
 set('powerX',c===0?'—':r+' · '+k+' = '+r*k);
 set('powerY',c===0?'—':s+' · '+k+' = '+s*k);
 set('powerDegree',c===0?'Нулевой одночлен: степень не определена.':'Степень результата: ('+r+' + '+s+') · '+k+' = '+(r+s)*k+'.');
 const left=(BigInt(c)*(-2n)**BigInt(r)*3n**BigInt(s))**BigInt(k);
 const right=BigInt(coef)*(-2n)**BigInt(r*k)*3n**BigInt(s*k);
 set('evalFormula','При x = −2, y = 3: значение исходной степени = '+fmt(left)+', значение стандартного одночлена = '+fmt(right)+'.');
}
function resetCase(){const t=cases[num('caseSelect')];set('caseFormula',t[0]);$('caseAnswer').value='';$('caseFeedback').className='feedback';set('caseFeedback','Выберите ответ.');}
function checkCase(){const t=cases[num('caseSelect')],a=$('caseAnswer').value;if(!a){$('caseFeedback').className='feedback';set('caseFeedback','Сначала выберите ответ.');return;}const good=a===t[1];$('caseFeedback').className='feedback '+(good?'good':'bad');set('caseFeedback',(good?'Верно. ':'Неверно. ')+t[2]);}
const inputs=['taskCoef','taskX','taskY'];
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[4]+' Ответ: '+mono(t[1],t[2],t[3])+'.');inputs.forEach(id=>{$(id).value='';});$('taskDetails').open=false;$('taskFeedback').className='feedback';set('taskFeedback','Введите три числа.');}
function checkTask(){const t=tasks[num('taskSelect')],raw=inputs.map(id=>$(id).value.trim().replace(/−/g,'-')),v=raw.map(Number);if(raw.some((s,i)=>!/^[+-]?\d+$/.test(s)||!Number.isSafeInteger(v[i]))||v[1]<0||v[2]<0){$('taskFeedback').className='feedback';set('taskFeedback','Введите целый коэффициент и два целых неотрицательных показателя.');return;}const ok=v.map((x,i)=>x===t[i+1]),good=ok.every(Boolean);$('taskFeedback').className='feedback '+(good?'good':'bad');set('taskFeedback',good?'Верно: '+mono(...v)+'. '+t[4]:'Проверьте: '+['коэффициент','показатель x','показатель y'].filter((_,i)=>!ok[i]).join(', ')+'.');}
for(const id of ['a','m','n','b','p','q'])$(id).addEventListener('input',updateMul);
for(const id of ['c','r','s','k'])$(id).addEventListener('input',updatePower);
$('caseSelect').addEventListener('change',resetCase);
$('caseAnswer').addEventListener('change',()=>{$('caseFeedback').className='feedback';set('caseFeedback','Нажмите «Проверить».');});
$('caseCheck').addEventListener('click',checkCase);
$('caseNext').addEventListener('click',()=>{$('caseSelect').value=String((num('caseSelect')+1)%cases.length);resetCase();});
$('taskSelect').addEventListener('change',resetTask);$('taskCheck').addEventListener('click',checkTask);
for(const id of inputs){$(id).addEventListener('keydown',e=>{if(e.key==='Enter')checkTask();});$(id).addEventListener('input',()=>{$('taskFeedback').className='feedback';set('taskFeedback','Нажмите «Проверить».');});}
$('taskReset').addEventListener('click',resetTask);$('taskNext').addEventListener('click',()=>{$('taskSelect').value=String((num('taskSelect')+1)%tasks.length);resetTask();});
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
$('grade').addEventListener('click',()=>{let correct=0;for(const q of questions){const chosen=q.querySelector('input:checked'),good=chosen!==null&&chosen.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(good)correct++;f.className='question-feedback '+(good?'good':'bad');f.textContent=!chosen?'Ответ не выбран.':good?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+correct+' из '+questions.length);count();});
$('reset').addEventListener('click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';q.querySelector('details').open=false;}set('score','Готовы проверить себя?');count();});
updateMul();updatePower();resetCase();resetTask();count();
})([["(−2x²)·(3x³)","mul","Числовые множители перемножаются, показатели одинаковых переменных складываются: −6x⁵."],["(−2x²)³","pow","Коэффициент возводится в куб, показатель x умножается на 3: −8x⁶."],["(−3x)²","pow","Чётный внешний показатель даёт положительный коэффициент: 9x²."],["(2x²y)·(−5xy²)","mul","Перемножаем коэффициенты и складываем показатели каждой буквы: −10x³y³."],["2x² + 3x²","other","Это сложение, а не умножение и не возведение в степень. Изучаемые правила напрямую неприменимы."],["(x + y)²","other","Основание — сумма, а не одночлен. Правило степени произведения нельзя переносить на сумму."],["(−ab³)⁴","pow","Коэффициент −1 в четвёртой степени равен 1; получаем a⁴b¹²."],["(−x²)·(−y³)","mul","Коэффициент 1; разные буквенные множители сохраняются: x²y³."]],[["(3x²y)·(−2xy³)",-6,3,4,"3·(−2) = −6; 2+1 = 3; 1+3 = 4."],["(−2x²y)³",-8,6,3,"(−2)³ = −8; 2·3 = 6; 1·3 = 3."],["(−3xy²)²",9,2,4,"(−3)² = 9; 1·2 = 2; 2·2 = 4."],["(4x³)·(−2y²)",-8,3,2,"4·(−2) = −8; x³ и y² сохраняются."],["(−xy²)⁴",1,4,8,"(−1)⁴ = 1; 1·4 = 4; 2·4 = 8."],["((1/2)x²y)·(6xy)",3,3,2,"(1/2)·6 = 3; 2+1 = 3; 1+1 = 2."],["(−2x²)²·(3xy³)",12,5,3,"Сначала 4x⁴, затем 4x⁴·3xy³ = 12x⁵y³."],["(−2y³)³·(−xy)",8,1,10,"Сначала −8y⁹, затем (−8)·(−1) = 8; y⁹·y = y¹⁰."]]);
