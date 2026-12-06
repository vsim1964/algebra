(() => {
'use strict';
const by = id => document.getElementById(id);
const say = (id, text) => { by(id).textContent = text; };
const num = n => String(n).replace('-', '−');
const par = n => n < 0 ? '(' + num(n) + ')' : num(n);
function drawAB() {
  const a = by('a').valueAsNumber, b = by('b').valueAsNumber;
  say('ab-out', 'a = ' + num(a) + ', b = ' + num(b) + '. ' + par(a) + '² − ' + par(b) + '² = ' + num(a*a-b*b) + '; (' + num(a-b) + ') · (' + num(a+b) + ') = ' + num((a-b)*(a+b)) + '.');
}
for (const id of ['a','b']) by(id).addEventListener('input', drawAB);
by('reset-ab').addEventListener('click', () => { by('a').value = 7; by('b').value = 3; drawAB(); });
drawAB();
const steps = [
 ['9x² − 25: общего числового множителя больше 1 нет.', '(3x)² − 5²: основания квадратов — 3x и 5.', '(3x − 5)(3x + 5). Проверка: 9x² − 25.'],
 ['12x² − 75 = 3(4x² − 25).', '3[(2x)² − 5²].', '3(2x − 5)(2x + 5). Проверка: 3(4x² − 25) = 12x² − 75.'],
 ['x⁴ − 16 = (x²)² − 4².', '(x² − 4)(x² + 4). Первый множитель тоже разность квадратов.', '(x − 2)(x + 2)(x² + 4). Дальше над действительными числами не раскладываем.'],
 ['x²/9 − 4: основания квадратов имеют рациональные коэффициенты.', '(x/3)² − 2².', '(x/3 − 2)(x/3 + 2). Проверка: x²/9 − 4.']
];
let step = 0;
function drawStep() {
 const lines = steps[by('step-choice').selectedIndex];
 by('step-out').replaceChildren(...lines.slice(0,step+1).map(line => { const p=document.createElement('p'); p.textContent=line; return p; }));
 by('step-next').disabled=step===lines.length-1;
}
function resetStep(){step=0;drawStep();}
by('step-choice').addEventListener('change',resetStep);
by('step-reset').addEventListener('click',resetStep);
by('step-next').addEventListener('click',()=>{step++;drawStep();});
drawStep();
const squares = [
 ['49x²','yes','49x² = (7x)².'],
 ['12x²','no','12 не является квадратом рационального числа.'],
 ['16x³','no','Показатель 3 нечётный.'],
 ['x⁴/9','yes','x⁴/9 = (x²/3)².'],
 ['−4x²','no','Квадрат действительного коэффициента неотрицателен.'],
 ['36x⁴y²','yes','36x⁴y² = (6x²y)².'],
 ['0','yes','0 = 0².'],
 ['25x⁶y','no','Показатель y равен 1, он нечётный.']
];
by('square-choice').replaceChildren(...squares.map((s,i)=>new Option(s[0],String(i))));
function resetSquare(){by('square-answer').value='';say('square-out','');}
by('square-choice').addEventListener('change',resetSquare);
by('square-answer').addEventListener('change',()=>say('square-out',''));
by('square-reset').addEventListener('click',()=>{by('square-choice').selectedIndex=0;resetSquare();});
by('square-check').addEventListener('click',()=>{
 const [expr,correct,why]=squares[by('square-choice').selectedIndex], answer=by('square-answer').value;
 say('square-out',answer===''?'Сначала выберите ответ.':(answer===correct?'Верно. ':'Неверно. ')+why);
});
const tasks = [
 ['x² − 64',['(x − 8)(x + 8)','(x − 64)(x + 64)','(x − 8)²'],0,'64 = 8².'],
 ['4x² − 81',['(4x − 9)(4x + 9)','(2x − 9)(2x + 9)','(9 − 2x)(9 + 2x)'],1,'4x² = (2x)²; 81 = 9².'],
 ['9 − y⁴',['(y² − 3)(y² + 3)','(3 − y)(3 + y)','(3 − y²)(3 + y²)'],2,'9 = 3²; y⁴ = (y²)².'],
 ['5x² − 45',['5(x − 3)(x + 3)','5(x − 9)(x + 9)','(5x − 3)(5x + 3)'],0,'Сначала вынесите 5.'],
 ['x²/4 − 1',['(x/4 − 1)(x/4 + 1)','(x/2 − 1)(x/2 + 1)','(x/2 − 1)²'],1,'x²/4 = (x/2)².'],
 ['(x+1)² − 9',['(x + 1 − 9)(x + 1 + 9)','(x + 4)²','(x − 2)(x + 4)'],2,'a = x + 1, b = 3.']
];
let current=0;
function drawTrain(){
 const [q,opts]=tasks[current];
 say('train-prompt','Разложите: '+q);
 by('train-answer').replaceChildren(new Option('Выберите множители',''),...opts.map((v,i)=>new Option(v,String(i))));
 say('train-out','');
}
by('train-answer').addEventListener('change',()=>say('train-out',''));
by('train-hint').addEventListener('click',()=>say('train-out',tasks[current][3]));
by('train-next').addEventListener('click',()=>{current=(current+1)%tasks.length;drawTrain();});
by('train-check').addEventListener('click',()=>{
 const [,opts,k,why]=tasks[current], answer=by('train-answer').value;
 say('train-out',answer===''?'Сначала выберите разложение.':Number(answer)===k?'Верно: '+opts[k]+'. '+why:'Неверно. '+why+' Проверьте знаки и коэффициенты.');
});
drawTrain();
const questions=[...document.querySelectorAll('.question')];
by('quiz-form').addEventListener('submit',event=>{
 event.preventDefault(); let correct=0, answered=0;
 for(const item of questions){
  const selected=item.querySelector('input:checked'), ok=selected?.value===item.dataset.correct;
  answered+=Number(Boolean(selected));correct+=Number(ok);
  item.dataset.result=!selected?'empty':ok?'ok':'wrong';
  item.querySelector('.feedback').textContent=!selected?'Ответ не выбран.':ok?'Верно.':'Неверно.';
  item.querySelector('details').open=true;
 }
 say('quiz-score','Верно: '+correct+' из '+questions.length+'. Отвечено: '+answered+'.');
});
by('quiz-form').addEventListener('reset',()=>{
 say('quiz-score','');
 for(const item of questions){delete item.dataset.result;item.querySelector('.feedback').textContent='';item.querySelector('details').open=false;}
});
})();
