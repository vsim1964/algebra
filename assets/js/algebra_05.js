'use strict';
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
function el(name,attrs={},text){const x=document.createElementNS(NS,name);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,String(v));if(text!==undefined)x.textContent=text;return x;}
function svgText(svg,x,y,text,color='#354a6c',size=16,anchor='middle',weight=700){svg.append(el('text',{x,y,fill:color,'font-size':size,'font-weight':weight,'text-anchor':anchor},text));}
function cell(parent,x,y,fill,size=31){parent.append(el('rect',{x,y,width:size,height:size,rx:4,fill,stroke:'#ffffff','stroke-width':2}));}
for(let row=0;row<3;row++)for(let col=0;col<4;col++)cell($('tilesLeft'),101+col*31,49+row*31,'#9bbcff',29);
for(let row=0;row<4;row++)for(let col=0;col<3;col++)cell($('tilesRight'),469+col*31,42+row*31,'#a5ead2',29);
const example=$('areaExample');for(let row=0;row<3;row++)for(let col=0;col<6;col++)cell(example,220+col*40,45+row*40,col<4?'#9dbbff':'#f6c886',39);
svgText(example,298,190,'4 столбца','#2852a5',15);svgText(example,418,190,'2 столбца','#b5711e',15);
let law='swapSum';
function updateLaw(){const a=Number($('aSlider').value),b=Number($('bSlider').value),c=Number($('cSlider').value);$('aOut').textContent=a;$('bOut').textContent=b;$('cOut').textContent=c;const l=$('leftLaw'),r=$('rightLaw'),n=$('lawNote');const triple=law.startsWith('assoc');$('cGroup').hidden=!triple;let lhs,rhs,result;
 if(law==='swapSum'){lhs=`${a} + (${b})`;rhs=`${b} + (${a})`;result=a+b;}
 else if(law==='swapMul'){lhs=`${a} · (${b})`;rhs=`${b} · (${a})`;result=a*b;}
 else if(law==='assocSum'){lhs=`(${a} + ${b}) + ${c}`;rhs=`${a} + (${b} + ${c})`;result=a+b+c;}
 else{lhs=`(${a} · ${b}) · ${c}`;rhs=`${a} · (${b} · ${c})`;result=a*b*c;}
 l.textContent=`${lhs} = ${result}`;r.textContent=`${rhs} = ${result}`;n.textContent=`Оба способа дают ${result}. ${triple?'Группировка не изменила результат.':'Перестановка не изменила результат.'}`;
}
for(const button of document.querySelectorAll('[data-law]'))button.addEventListener('click',()=>{law=button.dataset.law;document.querySelectorAll('[data-law]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));updateLaw();});for(const id of ['aSlider','bSlider','cSlider'])$(id).addEventListener('input',updateLaw);updateLaw();
function drawArea(){const a=Number($('heightSlider').value),b=Number($('blueSlider').value),c=Number($('orangeSlider').value);$('heightOut').textContent=a;$('blueOut').textContent=b;$('orangeOut').textContent=c;const svg=$('areaLive');svg.replaceChildren();const width=48,top=32,left=65,unit=48;const start=370-(b+c)*unit/2;const step=unit*.85;const xx=370-(b+c)*step/2;const yy=153-a*step/2;
 for(let y=0;y<a;y++)for(let x=0;x<b+c;x++)cell(svg,xx+x*step,yy+y*step,x<b?'#88abf5':'#f5c078',step-.7);
 const topY=yy-12,bottomY=yy+a*step+30;svgText(svg,xx+b*step/2,topY,`${b} клеток`,'#315cbd',16);svgText(svg,xx+(b+c/2)*step,topY,`${c} клеток`,'#a65d17',16);
 svgText(svg,xx+(b+c)*step+34,yy+(a*step)/2,`${a} ряда`,'#45617b',15,'start');
 svgText(svg,370,Math.min(304,bottomY),`${a*b} + ${a*c} = ${a*(b+c)} клеток`,'#37518d',20);
 $('areaLeft').textContent=`${a} · (${b} + ${c}) = ${a*(b+c)}`;$('areaRight').textContent=`${a} · ${b} + ${a} · ${c} = ${a*(b+c)}`;
 $('areaNote').textContent=`Целая фигура: ${a*(b+c)} клеток. Синяя часть: ${a*b}; оранжевая: ${a*c}. ${a*b} + ${a*c} = ${a*(b+c)}.`;
}
for(const id of ['heightSlider','blueSlider','orangeSlider'])$(id).addEventListener('input',drawArea);drawArea();
const questions=[
 {q:'Чему равно 7 + 12 после перестановки слагаемых?',options:['12 − 7','12 + 7','7 · 12','7 − 12'],correct:1,why:'Переместительный закон сложения: 7 + 12 = 12 + 7.'},
 {q:'Какой пример иллюстрирует переместительный закон умножения?',options:['4 · 9 = 9 · 4','4 · 9 = 4 + 9','4 ÷ 9 = 9 ÷ 4','(4 + 9) = 4 · 9'],correct:0,why:'Меняются местами только множители, а произведение остаётся 36.'},
 {q:'Какая группировка удобнее для вычисления 4 · 25 · 7?',options:['4 · (25 + 7)','(4 · 25) · 7','4 · (25 − 7)','(4 + 25) · 7'],correct:1,why:'(4 · 25) · 7 = 100 · 7 = 700. Это сочетательный закон.'},
 {q:'Чему равно 5 · (10 − 3) после раскрытия скобок?',options:['5 · 10 − 3','5 + 10 − 3','5 · 10 − 5 · 3','5 · 10 + 5 · 3'],correct:2,why:'Распределительный закон для разности: 5 · 10 − 5 · 3 = 35.'},
 {q:'Как вынести общий множитель за скобки из 6 · 7 + 6 · 3?',options:['6 · (7 + 3)','6 · 7 · 3','6 + (7 · 3)','(6 + 7) · 3'],correct:0,why:'Общий множитель 6 умножает сумму 7 + 3. Получается 6 · 10 = 60.'},
 {q:'Какое из равенств неверно?',options:['(2 + 3) + 4 = 2 + (3 + 4)','2 · (3 + 4) = 2 · 3 + 2 · 4','9 − 4 = 4 − 9','3 · 5 = 5 · 3'],correct:2,why:'9 − 4 = 5, но 4 − 9 = −5. Вычитание не обладает переместительным законом.'},
 {q:'Выберите правильное равенство для a(b + c).',options:['ab + c','ab + ac','a + bc','abc'],correct:1,why:'Распределительный закон требует умножить a на оба слагаемых: ab + ac.'},
 {q:'Вычислите удобным способом 25 · 13 · 4.',options:['130','520','100','1300'],correct:3,why:'Переставляем множители и объединяем: (25 · 4) · 13 = 100 · 13 = 1300.'}
];
const chosen=Array(questions.length).fill(null),checked=Array(questions.length).fill(false),root=$('quizRoot');
function updateScore(){const correct=questions.reduce((s,q,i)=>s+(checked[i]&&chosen[i]===q.correct?1:0),0),done=checked.filter(Boolean).length;$('quizScore').textContent=`${correct} из ${questions.length}`;$('quizCount').textContent=`Проверено заданий: ${done} из ${questions.length}.`}
function renderQuiz(){root.replaceChildren();questions.forEach((q,i)=>{const card=document.createElement('article');card.className='question';const head=document.createElement('h3');const nb=document.createElement('span');nb.className='qnum';nb.textContent=i+1;head.append(nb,document.createTextNode(q.q));card.append(head);const choices=document.createElement('div');choices.className='answers';choices.setAttribute('role','group');choices.setAttribute('aria-label',`Вопрос ${i+1}`);q.options.forEach((option,j)=>{const button=document.createElement('button');button.type='button';button.className='answer'+(chosen[i]===j?' selected':'');button.textContent=option;button.setAttribute('aria-pressed',String(chosen[i]===j));button.addEventListener('click',()=>{chosen[i]=j;checked[i]=false;renderQuiz()});choices.append(button)});card.append(choices);const action=document.createElement('button');action.type='button';action.className='btn';action.style.marginTop='12px';action.textContent='Проверить';action.disabled=chosen[i]===null;action.addEventListener('click',()=>{checked[i]=true;renderQuiz()});card.append(action);const fb=document.createElement('div');fb.setAttribute('role','status');const good=chosen[i]===q.correct;fb.className='feedback'+(checked[i]?(good?' good':' bad'):'');if(checked[i])fb.textContent=(good?'Верно. ':'Неверно. ')+q.why;card.append(fb);root.append(card)});updateScore()}
$('gradeAll').addEventListener('click',()=>{for(let i=0;i<questions.length;i++)if(chosen[i]!==null)checked[i]=true;renderQuiz()});$('resetQuiz').addEventListener('click',()=>{chosen.fill(null);checked.fill(false);renderQuiz()});renderQuiz();
