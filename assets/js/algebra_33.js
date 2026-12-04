'use strict';
(function(){
const cases=[{"p":[1,6,9],"note":"Квадраты x² и 9 дают основания x и 3. Средний член 6x совпадает с удвоенным произведением."},{"p":[9,-24,16],"note":"Основания 3x и 4, удвоенное произведение 24x, знак минус."},{"p":[4,10,9],"note":"Крайние члены — квадраты, но средний должен быть ±12x. Формула полного квадрата не подходит."},{"p":[16,-40,25],"note":"Крайние члены — (4x)² и 5²; средний член −2·4x·5."},{"p":[2,12,18],"note":"Сначала выносим 2. В скобках остаётся x² + 6x + 9."},{"p":[-4,12,-9],"note":"Выносим −1, чтобы коэффициент при x² стал положительным; получаем −(2x − 3)²."},{"p":[2,4,2],"note":"Выносим общий коэффициент 2: 2(x + 1)²."},{"p":[1,0,9],"note":"При ненулевых основаниях средний член не может исчезнуть. Сумма двух квадратов здесь не является квадратом линейного двучлена."}];
const tasks=[["Число k в равенстве x² + 12x + k = (x + 6)²",36,"6² = 36."],["Коэффициент при x в (5x − 2)²",-20,"−2·5·2 = −20."],["Число k в разложении 16x² − 24x + 9 = (4x − k)²",3,"3² = 9; 2·4·3 = 24."],["Коэффициент k в 9x² + kx + 49 = (3x + 7)²",42,"2·3·7 = 42."],["Общий положительный целый множитель коэффициентов 12x² − 48x + 48 при полном вынесении",12,"НОД(12,48,48) = 12; остаётся (x − 2)²."],["Корень уравнения 4x² + 20x + 25 = 0, умноженный на 2",-5,"(2x + 5)² = 0; 2x = −5."],["Число, дополняющее x² − 10x до полного квадрата",25,"(−10/2)² = 25."],["Наименьшее значение x² + 4x + 7",3,"x² + 4x + 7 = (x + 2)² + 3."]];
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function poly(A,B,C){let out="";for(const [c,l] of [[A,"x²"],[B,"x"],[C,""]]){if(!c)continue;out+=(out?(c<0?" − ":" + "):(c<0?"−":""))+(Math.abs(c)===1&&l?"":Math.abs(c))+l;}return out||"0";}
function rootText(n){const r=Math.sqrt(n);return Number.isInteger(r)?String(r):"√"+n;}
function squareText(A,B,C){const a=rootText(A),c=rootText(C),left=a==="1"?"x":a+"x";return "("+left+(C===0?"":(B<0?" − ":" + ")+c)+")²";}
function recognize(A,B,C){const ok=A>0&&C>=0&&B*B===4*A*C;return {ok,integer:ok&&Number.isInteger(Math.sqrt(A))&&Number.isInteger(Math.sqrt(C)),expected: A>0&&C>=0?2*Math.sqrt(A*C):null};}
function splitFactor(A,B,C){const g=gcd(gcd(A,B),C)||1;return {g,A:A/g,B:B/g,C:C/g};}
function expand(a,b){return [a*a,2*a*b,b*b];}
function evaluate(A,B,C,x){return A*x*x+B*x+C;}
function factorForLesson(A,B,C){const f=splitFactor(A,B,C);let g=f.g;if(A<0)g=-g;const p=[A/g,B/g,C/g],r=recognize(...p);return {g,p,r,text:r.ok?(g===1?"":g===-1?"−":String(g)+" · ")+squareText(...p):null};}

const $=id=>document.getElementById(id),set=(id,v)=>{$(id).textContent=String(v);},num=id=>Number($(id).value),bind=(id,event,fn)=>$(id).addEventListener(event,fn);
const coefIds=['coefA','coefB','coefC'];
function updateCoef(){
 const [A,B,C]=coefIds.map(num),r=recognize(A,B,C);
 coefIds.forEach(id=>set(id+'Out',num(id)));
 set('coefRaw',poly(A,B,C));set('coefLeft',B*B);set('coefRight',4*A*C);
 set('coefInfo',r.ok?(C===0?'Получен квадрат одночлена.':r.integer?'Полный квадрат с целыми коэффициентами.':'Полный квадрат с действительными, но не целыми коэффициентами.'): 'Условие B² = 4AC не выполнено. Трёхчлен не является квадратом линейного выражения.');
 set('coefResult',r.ok?squareText(A,B,C):'');
}
coefIds.forEach(id=>bind(id,'input',updateCoef));bind('coefReset','click',()=>{[4,12,9].forEach((v,i)=>{$(coefIds[i]).value=v;});updateCoef();});
let step=0;
function addCard(label,line){const card=document.createElement('div');card.className='poly-group';const h=document.createElement('strong');h.textContent=label;const p=document.createElement('p');p.textContent=line;card.append(h,p);$('stepCards').append(card);}
function updateStep(){
 const e=cases[num('example')],f=factorForLesson(...e.p),[A,B,C]=f.p;
 set('stepRaw',poly(...e.p));$('stepCards').replaceChildren();
 const messages=['Начните с поиска общего множителя.','Проверяем коэффициенты после вынесения общего множителя.','Находим основания двух квадратов.','Сравниваем средний член с удвоенным произведением.','Результат. '+e.note];
 set('stepInfo',messages[step]);
 if(step>=1)addCard('Общий множитель',f.g===1?'Нет нетривиального общего целого множителя.':f.g+' · ('+poly(A,B,C)+')');
 if(step>=2){addCard('Первый квадрат','('+rootText(A)+'x)² = '+poly(A,0,0));addCard('Последний квадрат',rootText(C)+'² = '+C);}
 if(step>=3)addCard('Проверка среднего члена','B² = '+B*B+'; 4AC = '+4*A*C+'. '+(f.r.ok?'Совпадают.':'Не совпадают.'));
 set('stepResult',step===4?(f.r.ok?f.text:'Формула полного квадрата не подходит.'):'');
 set('stepCheck',step===4?(f.r.ok?'Обратная проверка: '+f.g+' · ('+poly(A,B,C)+') = '+poly(...e.p)+'.':'Нужен другой способ разложения, если оно возможно.'):'');
 $('stepNext').disabled=step===4;$('stepAll').disabled=step===4;
}
bind('example','change',()=>{step=0;updateStep();});bind('stepNext','click',()=>{step=Math.min(4,step+1);updateStep();});bind('stepAll','click',()=>{step=4;updateStep();});bind('stepReset','click',()=>{step=0;updateStep();});
const controls=['k','c','evalX'];
function updateComplete(){
 const k=num('k'),c=num('c'),x=num('evalX'),r=c-k*k;
 controls.forEach(id=>set(id+'Out',num(id)));set('completeRaw',poly(1,2*k,c));
 const square='(x'+(k<0?' − '+Math.abs(k):k>0?' + '+k:'')+')²';
 set('completeResult',square+(r<0?' − '+Math.abs(r):r>0?' + '+r:''));
 set('completeCheck','При x = '+x+': исходный многочлен = '+evaluate(1,2*k,c,x)+'; выделенный квадрат с остатком = '+((x+k)**2+r)+'.');
 set('completeMin','Наименьшее значение: '+r+' при x = '+(-k)+'.');
 const l=43,t=14,w=355,h=220,minX=-10,maxX=10,minY=Math.min(0,r)-5,maxY=Math.max(0,(minX+k)**2+r,(maxX+k)**2+r)+5;
 const sx=x=>l+(x-minX)*w/(maxX-minX),sy=y=>t+h-(y-minY)*h/(maxY-minY);
 const points=Array.from({length:161},(_,i)=>{const z=minX+i/8;return sx(z).toFixed(2)+','+sy((z+k)**2+r).toFixed(2);}).join(' ');
 let svg='<rect x="'+l+'" y="'+t+'" width="'+w+'" height="'+h+'" rx="5" fill="#f8faff"/>';
 for(let i=-10;i<=10;i+=5)svg+='<path d="M'+sx(i)+' '+t+'V'+(t+h)+'" stroke="#dbe2ef"/><text x="'+sx(i)+'" y="253" text-anchor="middle" font-size="12" fill="#52617c">'+i+'</text>';
 for(let i=0;i<=4;i++){const y=minY+(maxY-minY)*i/4;svg+='<path d="M'+l+' '+sy(y)+'H'+(l+w)+'" stroke="#dbe2ef"/><text x="39" y="'+(sy(y)+4)+'" text-anchor="end" font-size="11" fill="#52617c">'+Math.round(y)+'</text>';}
 svg+='<path d="M'+sx(0)+' '+t+'V'+(t+h)+'M'+l+' '+sy(0)+'H'+(l+w)+'" stroke="#8993ac" stroke-width="1.6"/><polyline points="'+points+'" fill="none" stroke="#6850d9" stroke-width="3" stroke-linejoin="round"/><circle cx="'+sx(-k)+'" cy="'+sy(r)+'" r="6" fill="#087e76"/><circle cx="'+sx(x)+'" cy="'+sy((x+k)**2+r)+'" r="5" fill="#d29024" stroke="white" stroke-width="1.5"/>';
 $('completePlot').innerHTML=svg;
}
controls.forEach(id=>bind(id,'input',updateComplete));bind('completeSquare','click',()=>{$('c').value=num('k')**2;updateComplete();});bind('completeReset','click',()=>{[2,7,0].forEach((v,i)=>{$(controls[i]).value=v;});updateComplete();});
function feedback(message,cls=''){set('taskFeedback',message);$('taskFeedback').className='feedback'+(cls?' '+cls:'');}
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskAnswer').value='';$('taskDetails').open=false;feedback('Введите ответ.');}
function checkTask(){const raw=$('taskAnswer').value.trim().replace(/−/g,'-');if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){feedback('Введите целое число.');return;}const t=tasks[num('taskSelect')],ok=Number(raw)===t[1];feedback(ok?'Верно. '+t[2]:'Неверно. Проверьте основания квадратов и средний член или откройте разбор.',ok?'good':'bad');}
bind('taskSelect','change',resetTask);bind('taskCheck','click',checkTask);bind('taskAnswer','input',()=>feedback('Нажмите «Проверить».'));bind('taskAnswer','keydown',e=>{if(e.key==='Enter')checkTask();});bind('taskNext','click',()=>{$('taskSelect').value=(num('taskSelect')+1)%tasks.length;resetTask();});bind('taskReset','click',resetTask);
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
bind('grade','click',()=>{let score=0;for(const q of questions){const a=q.querySelector('input:checked'),ok=a&&a.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(ok)score++;f.className='question-feedback '+(ok?'good':'bad');f.textContent=!a?'Ответ не выбран.':ok?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+score+' из '+questions.length);count();});
bind('reset','click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);q.querySelector('details').open=false;const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';}set('score','Готовы проверить себя?');count();});
updateCoef();updateStep();updateComplete();resetTask();count();
})();
