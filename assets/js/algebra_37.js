(() => {
'use strict';
const by=id=>document.getElementById(id);
const say=(id,text)=>{by(id).textContent=text;};
const num=n=>String(n).replace('-', '−');
const signed=n=>n<0?' − '+Math.abs(n):' + '+n;
function polynomial(a,b){
 let out='x²';
 if(a!==0)out+=(a<0?' − ':' + ')+(Math.abs(a)===1?'':Math.abs(a))+'x';
 if(b!==0)out+=signed(b);
 return out;
}
function drawAB(){
 const a=by('a').valueAsNumber,b=by('b').valueAsNumber;
 say('ab-out','a = '+num(a)+', b = '+num(b)+'. Коэффициент при x: a + b = '+num(a+b)+'. Свободный член: ab = '+num(a*b)+'.');
 say('ab-detail','(x'+signed(a)+')(x'+signed(b)+') = '+polynomial(a+b,a*b));
}
for(const id of ['a','b'])by(id).addEventListener('input',drawAB);
by('reset-ab').addEventListener('click',()=>{by('a').value=2;by('b').value=3;drawAB();});
drawAB();
const steps=[
 ['3x(2x − 1) − 2(x² + x)','= (6x² − 3x) − (2x² + 2x)','= 6x² − 3x − 2x² − 2x','= (6 − 2)x² + (−3 − 2)x = 4x² − 5x.'],
 ['(x + 3)² − (x − 3)²','= (x² + 6x + 9) − (x² − 6x + 9)','= x² + 6x + 9 − x² + 6x − 9','= 12x.'],
 ['(x + 2)(x² − 2x + 4) − x³','Распознаём формулу суммы кубов: a = x, b = 2.','= (x³ + 8) − x³','= 8.'],
 ['2[x − (3 − x)]² − 8x²','= 2(2x − 3)² − 8x²','= 2(4x² − 12x + 9) − 8x²','= 8x² − 24x + 18 − 8x² = −24x + 18.']
];
let step=0;
function drawStep(){const lines=steps[by('step-choice').selectedIndex];by('step-out').replaceChildren(...lines.slice(0,step+1).map(line=>{const p=document.createElement('p');p.textContent=line;return p;}));by('step-next').disabled=step>=lines.length-1;}
function resetStep(){step=0;drawStep();}
by('step-choice').addEventListener('change',resetStep);
by('step-reset').addEventListener('click',resetStep);
by('step-next').addEventListener('click',()=>{if(step<steps[by('step-choice').selectedIndex].length-1)step++;drawStep();});
drawStep();
const pairs=[
 [x=>(x+2)**2,x=>x*x+4*x+4,'По формуле квадрата суммы (x + 2)² = x² + 4x + 4 при всех x.'],
 [x=>x*x,x=>2*x,'Разность x² − 2x = x(x − 2) равна нулю только при x = 0 или x = 2. Это не тождество.'],
 [x=>(x-1)**2,x=>x*x-1,'Разность (x − 1)² − (x² − 1) = −2x + 2 равна нулю только при x = 1.'],
 [x=>(x-3)*(x+3),x=>x*x-9,'По формуле разности квадратов (x − 3)(x + 3) = x² − 9 при всех x.']
];
function drawPair(){const x=by('pair-x').valueAsNumber,[left,right,proof]=pairs[by('pair-choice').selectedIndex],l=left(x),r=right(x);say('pair-out','При x = '+num(x)+': первое значение = '+num(l)+', второе = '+num(r)+'. '+(l===r?'Совпадают при этом x.':'Не совпадают: тождества нет.'));say('pair-proof',proof);}
by('pair-choice').addEventListener('change',drawPair);
by('pair-x').addEventListener('input',drawPair);
by('pair-reset').addEventListener('click',()=>{by('pair-choice').selectedIndex=0;by('pair-x').value=2;drawPair();});
drawPair();
const tasks=[
 ['4x − (x − 2)',['3x + 2','3x − 2','5x − 2'],0,'Минус перед скобкой меняет оба знака: 4x − x + 2.'],
 ['(x + 2)² − 4x',['x² + 4x + 4','x² + 4','x² − 4'],1,'Раскройте квадрат суммы: x² + 4x + 4. Затем вычтите 4x.'],
 ['(2x − 1)(x + 3)',['2x² + 6x − 3','2x² − 5x − 3','2x² + 5x − 3'],2,'Четыре произведения: 2x² + 6x − x − 3.'],
 ['½(8x² − 2x) − 3x²',['x² − x','x² − 2x','4x² − x'],0,'Умножьте на ½ оба слагаемых и вычтите 3x².'],
 ['(a − b)(a + b) + b²',['a² − 2b²','a²','a² + b²'],1,'Произведение равно a² − b².'],
 ['(x − 2)(x² + 2x + 4) + 8',['x³ − 8','x³ + 16','x³'],2,'Произведение равно x³ − 8 по формуле разности кубов.'],
 ['(x + 1)² − x² − 2x − 1',['0','1','−2x'],0,'Раскройте квадрат суммы и объедините все подобные члены.']
];
let current=0;
function drawTrain(){const [q,opts]=tasks[current];say('train-prompt','Упростите: '+q);by('train-answer').replaceChildren(new Option('Выберите результат',''),...opts.map((v,i)=>new Option(v,String(i))));say('train-out','');}
by('train-answer').addEventListener('change',()=>say('train-out',''));
by('train-hint').addEventListener('click',()=>say('train-out',tasks[current][3]));
by('train-next').addEventListener('click',()=>{current=(current+1)%tasks.length;drawTrain();});
by('train-check').addEventListener('click',()=>{const [,opts,k,why]=tasks[current],answer=by('train-answer').value;say('train-out',answer===''?'Сначала выберите ответ.':Number(answer)===k?'Верно: '+opts[k]+'. '+why:'Неверно. '+why);});
drawTrain();
const questions=[...document.querySelectorAll('.question')];
by('quiz-form').addEventListener('submit',event=>{event.preventDefault();let correct=0,answered=0;for(const item of questions){const selected=item.querySelector('input:checked'),ok=selected?.value===item.dataset.correct;answered+=Number(Boolean(selected));correct+=Number(ok);item.dataset.result=!selected?'empty':ok?'ok':'wrong';item.querySelector('.feedback').textContent=!selected?'Ответ не выбран.':ok?'Верно.':'Неверно.';item.querySelector('details').open=true;}say('quiz-score','Верно: '+correct+' из '+questions.length+'. Отвечено: '+answered+'.');});
by('quiz-form').addEventListener('reset',()=>{say('quiz-score','');for(const item of questions){delete item.dataset.result;item.querySelector('.feedback').textContent='';item.querySelector('details').open=false;}});
})();
