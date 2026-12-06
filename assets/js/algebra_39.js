(function lessonApp(document,Option,steps,tasks){
'use strict';
const by=id=>document.getElementById(id);
const say=(id,text)=>{by(id).textContent=text;};
const num=n=>String(n).replace('-', '−');
const choose=(n,k)=>{if(k<0||k>n)return 0;let c=1;for(let i=1;i<=Math.min(k,n-k);i++)c=c*(n-i+1)/i;return c;};
function drawTriangle(){
 const n=by('n').valueAsNumber;
 by('k').max=String(n);
 if(by('k').valueAsNumber>n)by('k').value=String(n);
 const k=by('k').valueAsNumber;
 const rows=[];
 for(let i=0;i<=n;i++){
  const row=document.createElement('div');row.className='pascal-row';
  const label=document.createElement('span');label.className='pascal-label';label.textContent='n = '+i;
  const cells=document.createElement('div');cells.className='pascal-cells';
  for(let j=0;j<=i;j++){const cell=document.createElement('span');cell.textContent=String(choose(i,j));if(i===n&&(j===k||j===n-k))cell.className='selected';if(i===n-1&&(j===k||j===k-1))cell.className='parent';cells.append(cell);}
  row.append(label,cells);rows.push(row);
 }
 by('triangle').replaceChildren(...rows);
 say('pascal-out','n = '+n+', k = '+k+'. C('+n+','+k+') = '+choose(n,k)+'. Симметричный индекс: '+(n-k)+'. Сумма строки: '+2**n+'.');
 say('pascal-detail',n===0?'Нулевая строка: C(0,0) = 1.':k===0||k===n?'Крайний коэффициент равен 1.':'C('+n+','+k+') = '+choose(n-1,k-1)+' + '+choose(n-1,k)+' = '+choose(n,k)+'.');
}
for(const id of ['n','k'])by(id).addEventListener('input',drawTriangle);
by('reset-nk').addEventListener('click',()=>{by('n').value=5;by('k').max='5';by('k').value=2;drawTriangle();});
drawTriangle();
let step=0;
function drawStep(){const lines=steps[by('step-choice').selectedIndex][1];by('step-out').replaceChildren(...lines.slice(0,step+1).map(line=>{const p=document.createElement('p');p.textContent=line;return p;}));by('step-next').disabled=step>=lines.length-1;}
function resetStep(){step=0;drawStep();}
by('step-choice').addEventListener('change',resetStep);
by('step-reset').addEventListener('click',resetStep);
by('step-next').addEventListener('click',()=>{if(step<steps[by('step-choice').selectedIndex][1].length-1)step++;drawStep();});
drawStep();
function drawPower(){
 const a=by('a').valueAsNumber,b=by('b').valueAsNumber,n=by('power').valueAsNumber;
 const terms=Array.from({length:n+1},(_,k)=>choose(n,k)*(a**(n-k))*(b**k));
 const total=terms.reduce((s,t)=>s+t,0),direct=(a+b)**n;
 const expression=terms.map((t,i)=>i===0?num(t):t<0?' − '+Math.abs(t):' + '+t).join('');
 say('power-formula','('+num(a)+(b<0?' − '+Math.abs(b):' + '+b)+')'+(n===0?'⁰':n===1?'¹':n===2?'²':n===3?'³':String(n).replace(/[0-9]/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]))+' = '+expression+' = '+num(total));
 say('power-out','a = '+num(a)+', b = '+num(b)+', n = '+n+'. Прямое вычисление: '+num(direct)+'. Сумма членов бинома: '+num(total)+'. '+(direct===total?'Значения совпадают.':'Значения не совпадают.'));
}
for(const id of ['a','b','power'])by(id).addEventListener('input',drawPower);
by('reset-power').addEventListener('click',()=>{by('a').value=2;by('b').value=-1;by('power').value=3;drawPower();});
drawPower();
let current=0;
function drawTrain(){const [q,opts]=tasks[current];say('train-prompt',q);by('train-answer').replaceChildren(new Option('Выберите ответ',''),...opts.map((v,i)=>new Option(v,String(i))));say('train-out','');}
by('train-answer').addEventListener('change',()=>say('train-out',''));
by('train-hint').addEventListener('click',()=>say('train-out',tasks[current][3]));
by('train-next').addEventListener('click',()=>{current=(current+1)%tasks.length;drawTrain();});
by('train-check').addEventListener('click',()=>{const [,opts,k,why]=tasks[current],answer=by('train-answer').value;say('train-out',answer===''?'Сначала выберите ответ.':Number(answer)===k?'Верно: '+opts[k]+'. '+why:'Неверно. '+why);});
drawTrain();
const questions=[...document.querySelectorAll('.question')];
by('quiz-form').addEventListener('submit',event=>{event.preventDefault();let correct=0,answered=0;for(const item of questions){const selected=item.querySelector('input:checked'),ok=selected?.value===item.dataset.correct;answered+=Number(Boolean(selected));correct+=Number(ok);item.dataset.result=!selected?'empty':ok?'ok':'wrong';item.querySelector('.feedback').textContent=!selected?'Ответ не выбран.':ok?'Верно.':'Неверно.';item.querySelector('details').open=true;}say('quiz-score','Верно: '+correct+' из '+questions.length+'. Отвечено: '+answered+'.');});
by('quiz-form').addEventListener('reset',()=>{say('quiz-score','');for(const item of questions){delete item.dataset.result;item.querySelector('.feedback').textContent='';item.querySelector('details').open=false;}});
})(document, Option, [["(a + b)³",["(a + b)³ = (a + b)²(a + b).","Подставим известный квадрат: (a² + 2ab + b²)(a + b).","Умножим на a: a³ + 2a²b + ab².","Умножим на b: a²b + 2ab² + b³.","Объединим подобные члены: a³ + 3a²b + 3ab² + b³."]],["(a + b)⁴",["(a + b)⁴ = (a + b)³(a + b).","Строка коэффициентов куба: 1, 3, 3, 1.","Умножение на a даёт коэффициенты 1, 3, 3, 1, 0.","Умножение на b даёт коэффициенты 0, 1, 3, 3, 1.","Складываем: 1, 4, 6, 4, 1. Результат: a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴."]],["(2x − 1)³",["Используем (a + b)³ при a = 2x, b = −1.","(2x)³ + 3(2x)²(−1) + 3(2x)(−1)² + (−1)³.","8x³ − 12x² + 6x − 1."]],["(x + 2)⁵",["Строка n = 5: 1, 5, 10, 10, 5, 1.","x⁵ + 5x⁴·2 + 10x³·2² + 10x²·2³ + 5x·2⁴ + 2⁵.","x⁵ + 10x⁴ + 40x³ + 80x² + 80x + 32."]]], [["(x + 1)³",["x³ + 3x² + 3x + 1","x³ + 1","x³ + 2x² + 2x + 1"],0,"Строка n = 3: 1, 3, 3, 1."],["(x − 1)⁴",["x⁴ + 4x³ + 6x² + 4x + 1","x⁴ − 4x³ + 6x² − 4x + 1","x⁴ − 1"],1,"Подставьте b = −1; чётные степени дают плюс, нечётные — минус."],["(2x + 3)³",["8x³ + 27","8x³ + 18x² + 27x + 27","8x³ + 36x² + 54x + 27"],2,"3·(2x)²·3 = 36x²; 3·2x·3² = 54x."],["Коэффициент при a³b² в (a + b)⁵",["10","5","20"],0,"Нужно выбрать две позиции для b среди пяти."],["Коэффициент при x² в (x − 2)⁴",["12","24","−24"],1,"Средний член равен 6x²(−2)² = 24x²."],["(x/2 + 1)³",["x³/2 + 3x²/2 + 3x/2 + 1","x³/8 + 3x²/2 + 3x/2 + 1","x³/8 + 3x²/4 + 3x/2 + 1"],2,"(x/2)² = x²/4; (x/2)³ = x³/8."],["Сумма коэффициентов (a + b)⁷",["128","49","14"],0,"Подставьте a = b = 1 и вычислите 2⁷."],["Коэффициент при a⁴b² в (a + b)⁶",["30","15","6"],1,"C(6,2) = 6·5/2 = 15."]]);
