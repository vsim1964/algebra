(() => {
'use strict';
const by = id => document.getElementById(id);
const say = (id, text) => { by(id).textContent = text; };
const num = n => String(n).replace('-', '−');
const par = n => n < 0 ? '(' + num(n) + ')' : num(n);
function drawAB() {
 const a=by('a').valueAsNumber,b=by('b').valueAsNumber,s=by('operation').value==='+'?1:-1;
 const sign=s===1?'+':'−', opposite=s===1?'−':'+';
 const left=a**3+s*b**3, first=a+s*b, second=a*a-s*a*b+b*b;
 say('ab-out','a = '+num(a)+', b = '+num(b)+'. '+par(a)+'³ '+sign+' '+par(b)+'³ = '+num(left)+'.');
 say('ab-detail','('+num(a)+' '+sign+' '+par(b)+') · ('+par(a)+'² '+opposite+' '+par(a)+' · '+par(b)+' + '+par(b)+'²) = '+par(first)+' · '+par(second)+' = '+num(first*second)+'.');
}
for(const id of ['a','b'])by(id).addEventListener('input',drawAB);
by('operation').addEventListener('change',drawAB);
by('reset-ab').addEventListener('click',()=>{by('a').value=4;by('b').value=2;by('operation').value='-';drawAB();});
drawAB();
const steps=[
 ['8x³ − 27: общего числового множителя больше 1 нет.','(2x)³ − 3³: основания — 2x и 3.','(2x − 3)[(2x)² + (2x)·3 + 3²].','(2x − 3)(4x² + 6x + 9). Проверка умножением даёт 8x³ − 27.'],
 ['x³/8 + 27 = (x/2)³ + 3³.','Основания — x/2 и 3. Для суммы кубов в трёхчлене нужен минус.','(x/2 + 3)[(x/2)² − (x/2)·3 + 3²].','(x/2 + 3)(x²/4 − 3x/2 + 9).'],
 ['7x³ + 56 = 7(x³ + 8).','7(x³ + 2³). Основания — x и 2.','7(x + 2)(x² − 2x + 4).','Проверка: 7(x³ + 8) = 7x³ + 56.'],
 ['x⁶ − 64 = (x³)² − 8².','(x³ − 8)(x³ + 8). Оба множителя содержат куб числа 2.','(x − 2)(x² + 2x + 4)(x + 2)(x² − 2x + 4).','Два квадратных множителя равны (x ± 1)² + 3 и не имеют действительных корней.']]
let step=0;
function drawStep(){const lines=steps[by('step-choice').selectedIndex];by('step-out').replaceChildren(...lines.slice(0,step+1).map(line=>{const p=document.createElement('p');p.textContent=line;return p;}));by('step-next').disabled=step>=lines.length-1;}
function resetStep(){step=0;drawStep();}
by('step-choice').addEventListener('change',resetStep);
by('step-reset').addEventListener('click',resetStep);
by('step-next').addEventListener('click',()=>{if(step<steps[by('step-choice').selectedIndex].length-1)step++;drawStep();});
drawStep();
const cubes=[
 ['8x³','yes','8x³ = (2x)³.'],
 ['9x³','no','9 не является кубом рационального числа.'],
 ['−27x⁶y³','yes','−27x⁶y³ = (−3x²y)³.'],
 ['64x⁴','no','Показатель 4 не делится на 3.'],
 ['x⁹/125','yes','x⁹/125 = (x³/5)³.'],
 ['−x³','yes','−x³ = (−x)³.'],
 ['0','yes','0 = 0³.'],
 ['27x⁶y²','no','Показатель степени y равен 2 и не делится на 3.'],
 ['1/16','no','1/16 не является кубом рационального числа.']
];
by('cube-choice').replaceChildren(...cubes.map((c,i)=>new Option(c[0],String(i))));
function resetCube(){by('cube-answer').value='';say('cube-out','');}
by('cube-choice').addEventListener('change',resetCube);
by('cube-answer').addEventListener('change',()=>say('cube-out',''));
by('cube-reset').addEventListener('click',()=>{by('cube-choice').selectedIndex=0;resetCube();});
by('cube-check').addEventListener('click',()=>{const [,correct,why]=cubes[by('cube-choice').selectedIndex],answer=by('cube-answer').value;say('cube-out',answer===''?'Сначала выберите ответ.':(answer===correct?'Верно. ':'Неверно. ')+why);});
const tasks=[
 ['x³ − 64',['(x − 4)(x² + 4x + 16)','(x − 4)(x² − 4x + 16)','(x − 4)³'],0,'64 = 4³. При разности кубов средний член трёхчлена прибавляем.'],
 ['27x³ + 8',['(3x + 2)(9x² + 6x + 4)','(3x + 2)(9x² − 6x + 4)','(3x − 2)(9x² + 6x + 4)'],1,'a = 3x, b = 2. В трёхчлене вычитаем ab = 6x.'],
 ['8 − y⁶',['(y² − 2)(y⁴ + 2y² + 4)','(2 − y²)(4 − 2y² + y⁴)','(2 − y²)(4 + 2y² + y⁴)'],2,'a = 2, b = y². Сохраняйте порядок оснований.'],
 ['4x³ + 108',['4(x + 3)(x² − 3x + 9)','4(x − 3)(x² + 3x + 9)','4(x + 3)(x² + 3x + 9)'],0,'Вынесите 4; 27 = 3³.'],
 ['x³/27 − 1',['(x/3 − 1)(x²/9 − x/3 + 1)','(x/3 − 1)(x²/9 + x/3 + 1)','(x/27 − 1)(x²/729 + x/27 + 1)'],1,'x³/27 = (x/3)³.'],
 ['(x + 1)³ + 1',['(x + 2)(x² + 3x + 3)','x(x² + 3x + 3)','(x + 2)(x² + x + 1)'],2,'a = x + 1, b = 1. Упростите (x + 1)² − (x + 1) + 1.']
];
let current=0;
function drawTrain(){const [q,opts]=tasks[current];say('train-prompt','Разложите: '+q);by('train-answer').replaceChildren(new Option('Выберите множители',''),...opts.map((v,i)=>new Option(v,String(i))));say('train-out','');}
by('train-answer').addEventListener('change',()=>say('train-out',''));
by('train-hint').addEventListener('click',()=>say('train-out',tasks[current][3]));
by('train-next').addEventListener('click',()=>{current=(current+1)%tasks.length;drawTrain();});
by('train-check').addEventListener('click',()=>{const [,opts,k,why]=tasks[current],answer=by('train-answer').value;say('train-out',answer===''?'Сначала выберите разложение.':Number(answer)===k?'Верно: '+opts[k]+'. '+why:'Неверно. '+why+' Проверьте раскрытием скобок.');});
drawTrain();
const questions=[...document.querySelectorAll('.question')];
by('quiz-form').addEventListener('submit',event=>{event.preventDefault();let correct=0,answered=0;for(const item of questions){const selected=item.querySelector('input:checked'),ok=selected?.value===item.dataset.correct;answered+=Number(Boolean(selected));correct+=Number(ok);item.dataset.result=!selected?'empty':ok?'ok':'wrong';item.querySelector('.feedback').textContent=!selected?'Ответ не выбран.':ok?'Верно.':'Неверно.';item.querySelector('details').open=true;}say('quiz-score','Верно: '+correct+' из '+questions.length+'. Отвечено: '+answered+'.');});
by('quiz-form').addEventListener('reset',()=>{say('quiz-score','');for(const item of questions){delete item.dataset.result;item.querySelector('.feedback').textContent='';item.querySelector('details').open=false;}});
})();
