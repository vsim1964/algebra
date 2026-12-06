(function lessonApp(document,Option,steps,methods,tasks){
'use strict';
const by=id=>document.getElementById(id);
const say=(id,text)=>{by(id).textContent=text;};
const num=n=>String(n).replace('-', '−');
const coef=n=>n===1?'':n===-1?'−':num(n);
function drawKAX(){
 const k=by('k').valueAsNumber,a=by('a').valueAsNumber,x=by('x').valueAsNumber;
 const c=-k*a*a, left=k*x**3+c*x, right=k*x*(x-a)*(x+a);
 const polynomial=k===0?'0':coef(k)+'x³'+(c===0?'':(c<0?' − ':' + ')+(Math.abs(c)===1?'':Math.abs(c))+'x');
 const factors=k===0?'0':a===0?coef(k)+'x³':coef(k)+'x(x − '+a+')(x + '+a+')';
 say('kax-formula',polynomial+' = '+factors);
 const note=k===0?' Нулевой многочлен: обычное полное разложение неприменимо.':a===0?' При a = 0 три множителя x объединяются в x³.':'';
 say('kax-out','k = '+num(k)+', a = '+num(a)+', x = '+num(x)+'. Значение многочлена: '+num(left)+'. Значение произведения: '+num(right)+'.'+note);
}
for(const id of ['k','a','x'])by(id).addEventListener('input',drawKAX);
by('reset-kax').addEventListener('click',()=>{by('k').value=3;by('a').value=2;by('x').value=4;drawKAX();});
drawKAX();
let step=0;
function drawStep(){const lines=steps[by('step-choice').selectedIndex][1];by('step-out').replaceChildren(...lines.slice(0,step+1).map(line=>{const p=document.createElement('p');p.textContent=line;return p;}));by('step-next').disabled=step>=lines.length-1;}
function resetStep(){step=0;drawStep();}
by('step-choice').addEventListener('change',resetStep);
by('step-reset').addEventListener('click',resetStep);
by('step-next').addEventListener('click',()=>{if(step<steps[by('step-choice').selectedIndex][1].length-1)step++;drawStep();});
drawStep();
function resetMethod(){by('method-answer').value='';say('method-out','');}
by('method-choice').addEventListener('change',resetMethod);
by('method-answer').addEventListener('change',()=>say('method-out',''));
by('method-reset').addEventListener('click',()=>{by('method-choice').selectedIndex=0;resetMethod();});
by('method-check').addEventListener('click',()=>{const [,correct,why]=methods[by('method-choice').selectedIndex],answer=by('method-answer').value;say('method-out',answer===''?'Сначала выберите приём.':(Number(answer)===correct?'Верно. ':'Здесь удобнее другой приём. ')+why);});
let current=0;
function drawTrain(){const [q,opts]=tasks[current];say('train-prompt','Разложите: '+q);by('train-answer').replaceChildren(new Option('Выберите результат',''),...opts.map((v,i)=>new Option(v,String(i))));say('train-out','');}
by('train-answer').addEventListener('change',()=>say('train-out',''));
by('train-hint').addEventListener('click',()=>say('train-out',tasks[current][3]));
by('train-next').addEventListener('click',()=>{current=(current+1)%tasks.length;drawTrain();});
by('train-check').addEventListener('click',()=>{const [,opts,k,why]=tasks[current],answer=by('train-answer').value;say('train-out',answer===''?'Сначала выберите ответ.':Number(answer)===k?'Верно: '+opts[k]+'. '+why:'Неверно. '+why);});
drawTrain();
const questions=[...document.querySelectorAll('.question')];
by('quiz-form').addEventListener('submit',event=>{event.preventDefault();let correct=0,answered=0;for(const item of questions){const selected=item.querySelector('input:checked'),ok=selected?.value===item.dataset.correct;answered+=Number(Boolean(selected));correct+=Number(ok);item.dataset.result=!selected?'empty':ok?'ok':'wrong';item.querySelector('.feedback').textContent=!selected?'Ответ не выбран.':ok?'Верно.':'Неверно.';item.querySelector('details').open=true;}say('quiz-score','Верно: '+correct+' из '+questions.length+'. Отвечено: '+answered+'.');});
by('quiz-form').addEventListener('reset',()=>{say('quiz-score','');for(const item of questions){delete item.dataset.result;item.querySelector('.feedback').textContent='';item.querySelector('details').open=false;}});
})(document, Option, [["6x³ − 24x",["6x³ − 24x","Вынесем общий множитель: 6x(x² − 4).","Распознаём разность квадратов: 6x(x² − 2²).","6x(x − 2)(x + 2). Все переменные множители линейные."]],["3x² − 12x + 12",["3x² − 12x + 12","Вынесем 3: 3(x² − 4x + 4).","Распознаём полный квадрат: 3(x² − 2·x·2 + 2²).","3(x − 2)²."]],["x² + 5x + 6",["x² + 5x + 6","Разбиваем средний член: x² + 2x + 3x + 6.","Группируем: x(x + 2) + 3(x + 2).","Выносим общий двучлен: (x + 2)(x + 3)."]],["x⁶ − 64",["x⁶ − 64","Разность квадратов: (x³ − 8)(x³ + 8).","Разность и сумма кубов: (x − 2)(x² + 2x + 4)(x + 2)(x² − 2x + 4).","Оба квадратных трёхчлена равны (x ± 1)² + 3 и не имеют действительных корней."]]], [["12x³ − 18x²",0,"Оба одночлена содержат 6x²: 6x²(2x − 3)."],["ax + ay + bx + by",1,"Группируем по a и b, получаем общий двучлен x + y."],["x² − 49",2,"Это разность квадратов x и 7."],["x² + 6x + 9",3,"Это квадрат суммы x и 3."],["x³ + 27",4,"Это сумма кубов x и 3."],["x² + 7x + 12",5,"Разбиваем 7x на 3x + 4x, затем группируем."],["−5x² + 20",0,"Вынесем −5: −5(x² − 4), затем применим разность квадратов."]], [["4x³ − 36x",["4x(x − 3)(x + 3)","4(x − 3)(x + 3)","4x(x − 9)(x + 9)"],0,"Сначала 4x, затем x² − 9."],["2x² + 8x + 8",["2(x + 4)²","2(x + 2)²","(2x + 2)²"],1,"Вынесите 2, распознайте x² + 4x + 4."],["x² − x − 12",["(x − 3)(x + 4)","(x − 6)(x + 2)","(x − 4)(x + 3)"],2,"Разбейте −x на −4x + 3x."],["x⁴ − 81",["(x − 3)(x + 3)(x² + 9)","(x − 9)(x + 9)","(x² − 9)²"],0,"Сначала (x² − 9)(x² + 9), затем снова разность квадратов."],["5x³ + 40",["5(x + 2)(x² + 2x + 4)","5(x + 2)(x² − 2x + 4)","5(x + 2)³"],1,"Вынесите 5; примените сумму кубов."],["a² − b² + 2a + 2b",["(a − b)(a + b + 2)","(a + b)(a − b − 2)","(a + b)(a − b + 2)"],2,"Первые два члена дают (a + b)(a − b), последние два — 2(a + b)."],["−3x² + 27",["−3(x − 3)(x + 3)","3(x − 3)(x + 3)","−3(x − 9)(x + 9)"],0,"Вынесите −3, затем примените разность квадратов."]]);
