'use strict';
(function(){
const $=id=>document.getElementById(id);
const pretty=n=>String(n).replace(/-/g,'−');
const sign=(a,b)=>a<b?'&lt;':a>b?'&gt;':'=';
const signText=(a,b)=>a<b?'меньше':a>b?'больше':'равно';
const NS='http://www.w3.org/2000/svg';
function svg(parent,name,attrs={},text){let n=document.createElementNS(NS,name);for(let k in attrs)n.setAttribute(k,String(attrs[k]));if(text!==undefined)n.textContent=text;parent.appendChild(n);return n;}
function clean(parent){parent.replaceChildren();}
function comparison(a,b){return a<b?'<' : a>b?'>' : '=';}
function numberLine(){let a=Number($('aRange').value),b=Number($('bRange').value);$('aOutput').textContent=pretty(a);$('bOutput').textContent=pretty(b);$('showA').textContent=pretty(a);$('showB').textContent=pretty(b);$('sign').textContent=comparison(a,b);
let canvas=$('numberLine');clean(canvas);const left=48,right=674,y=103,X=x=>left+(x+10)*(right-left)/20;svg(canvas,'line',{x1:25,y1:y,x2:708,y2:y,stroke:'#8397b6','stroke-width':2.5});svg(canvas,'path',{d:`M699 ${y-7} L710 ${y} L699 ${y+7}`,fill:'none',stroke:'#8397b6','stroke-width':2.5});for(let x=-10;x<=10;x++){let xx=X(x);svg(canvas,'line',{x1:xx,y1:y-5,x2:xx,y2:y+5,stroke:'#92a3be','stroke-width':1.6});if(x%2===0)svg(canvas,'text',{x:xx,y:y+23,'text-anchor':'middle','font-size':12,fill:'#5d7290'},pretty(x));}
let mark=(n,col,label,dy)=>{const px=X(n);svg(canvas,'circle',{cx:px,cy:y,r:9,fill:col,stroke:'#fff','stroke-width':2.5});svg(canvas,'line',{x1:px,x2:px,y1:y-14,y2:y-dy+11,stroke:col,'stroke-dasharray':'4 4','stroke-width':1.4});svg(canvas,'text',{x:px,y:y-dy,'text-anchor':'middle','font-size':21,'font-weight':800,fill:col},label)};
mark(a,'#7659d0',`a=${pretty(a)}`,58);mark(b,'#119b7b',`b=${pretty(b)}`,a===b?91:58);
let phrase=a===b?`Числа совпадают: ${pretty(a)} = ${pretty(b)}.`:a<b?`Число ${pretty(a)} расположено левее числа ${pretty(b)}, поэтому ${pretty(a)} < ${pretty(b)}.`:`Число ${pretty(a)} расположено правее числа ${pretty(b)}, поэтому ${pretty(a)} > ${pretty(b)}.`;$('numberExplanation').textContent=phrase;
}
function differenceChart(){let x=Number($('xRange').value),a=2*x+3,b=x+7,delta=a-b;$('xOutput').textContent=pretty(x);$('av').textContent=pretty(a);$('bv').textContent=pretty(b);$('diff').textContent=pretty(delta);$('exprSign').textContent=comparison(a,b);$('leftExpr').textContent=pretty(a);$('rightExpr').textContent=pretty(b);$('exprExplanation').textContent=delta===0?`При x = ${pretty(x)} оба выражения равны ${pretty(a)}.`:delta<0?`При x = ${pretty(x)} первое выражение меньше второго на ${pretty(-delta)}.`:`При x = ${pretty(x)} первое выражение больше второго на ${pretty(delta)}.`;
const plot=$('differenceChart');clean(plot);const L=63,R=688,T=20,B=236,X=n=>L+(n+6)*(R-L)/16,Y=n=>B-(n+10)*(B-T)/17;
for(let xx=-6;xx<=10;xx+=2){svg(plot,'line',{x1:X(xx),x2:X(xx),y1:T,y2:B,stroke:'#e4ebf5'});svg(plot,'text',{x:X(xx),y:B+21,'text-anchor':'middle','font-size':12,fill:'#5d6e88'},pretty(xx));}
for(let yy=-10;yy<=7;yy+=2){svg(plot,'line',{x1:L,x2:R,y1:Y(yy),y2:Y(yy),stroke:'#e4ebf5'});svg(plot,'text',{x:L-10,y:Y(yy)+4,'text-anchor':'end','font-size':12,fill:'#5d6e88'},pretty(yy));}
svg(plot,'line',{x1:L,x2:R,y1:Y(0),y2:Y(0),stroke:'#7488a8','stroke-width':1.8});svg(plot,'line',{x1:X(0),x2:X(0),y1:T,y2:B,stroke:'#7488a8','stroke-width':1.8});svg(plot,'path',{d:`M${X(-6)} ${Y(-10)} L${X(10)} ${Y(6)}`,fill:'none',stroke:'#4f63d3','stroke-width':3.5});svg(plot,'line',{x1:X(4),x2:X(4),y1:T,y2:B,stroke:'#10a080','stroke-dasharray':'5 5','stroke-width':2});svg(plot,'text',{x:X(4)+7,y:T+16,fill:'#0b836a','font-size':14,'font-weight':800},'x = 4');svg(plot,'circle',{cx:X(x),cy:Y(delta),r:8,fill:'#f3982d',stroke:'#fff','stroke-width':2.5});svg(plot,'text',{x:X(x)>=R-80?X(x)-11:X(x)+11,y:Y(delta)-12,'text-anchor':X(x)>=R-80?'end':'start','font-size':14,'font-weight':800,fill:'#af6916'},`(${pretty(x)}; ${pretty(delta)})`);svg(plot,'text',{x:R,y:B+37,'text-anchor':'end','font-size':12,fill:'#627694'},'Аргумент x');svg(plot,'text',{x:L+2,y:T-5,'font-size':12,fill:'#627694'},'Разность A − B');
}
const qs=[
{q:'Что верно для чисел −5 и −2?',answers:['−5 > −2','−5 < −2','−5 = −2','−5 ≥ −2'],correct:1,why:'−5 расположено левее −2 на числовой прямой, поэтому −5 < −2.'},
{q:'Какой знак делает запись 7 + 2 … 3 · 3 верной?',answers:['<','>','=','≠'],correct:2,why:'7 + 2 = 9 и 3 · 3 = 9, значит, значения равны.'},
{q:'Какое из утверждений верно?',answers:['4 > 4','4 < 4','4 ≥ 4','4 ≠ 4'],correct:2,why:'Знак ≥ допускает равенство: 4 больше либо равно 4.'},
{q:'Какое значение x делает равенство 2x + 3 = x + 7 верным?',answers:['3','4','5','7'],correct:1,why:'При x = 4 оба выражения равны 11. Их разность x − 4 равна нулю.'},
{q:'Какие значения x удовлетворяют условию 1 < x ≤ 5?',answers:['1 и 5','2 и 5','0 и 5','1 и 6'],correct:1,why:'Два и пять подходят: они больше 1 и не превышают 5. Само число 1 исключено.'},
{q:'Сравните 3/4 и 2/3.',answers:['3/4 < 2/3','3/4 = 2/3','3/4 > 2/3','Сравнить нельзя'],correct:2,why:'3/4 = 9/12, а 2/3 = 8/12. Следовательно, 9/12 > 8/12.'},
{q:'Как изменится знак неравенства −2 < 3 при умножении обеих сторон на −1?',answers:['2 < −3','2 > −3','2 = −3','Знак не изменяется'],correct:1,why:'Умножение обеих сторон на отрицательное число меняет направление знака: 2 > −3.'},
{q:'Поставщик A: 150 + 20n. Поставщик B: 100 + 30n. При n = 8 какая цена меньше?',answers:['Поставщик A','Поставщик B','Цены равны','Определить нельзя'],correct:0,why:'A(8) = 310, B(8) = 340. У поставщика A цена меньше.'}
];
const selected=new Array(qs.length).fill(null);const explanations=[];const options=[];
qs.forEach((q,i)=>{let root=document.createElement('article');root.className='question';let heading=document.createElement('h3');let span=document.createElement('span');span.className='question-number';span.textContent=i+1;heading.append(span,document.createTextNode(q.q));root.append(heading);let opt=document.createElement('div');opt.className='options';let buttons=[];q.answers.forEach((v,j)=>{let btn=document.createElement('button');btn.type='button';btn.className='option';btn.textContent=v;btn.setAttribute('aria-pressed','false');btn.addEventListener('click',()=>{selected[i]=j;buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)));explain.textContent='';explain.className='';$('score').textContent='';});buttons.push(btn);opt.append(btn);});root.append(opt);let explain=document.createElement('div');explain.setAttribute('aria-live','polite');root.append(explain);$('quiz').append(root);explanations.push(explain);options.push(buttons);});
$('checkQuiz').addEventListener('click',()=>{let total=0;qs.forEach((q,i)=>{const answer=selected[i],ex=explanations[i];if(answer===q.correct)total++;ex.className='feedback '+(answer===null?'bad':answer===q.correct?'good':'bad');ex.textContent=(answer===null?'Ответ не выбран. ':answer===q.correct?'Верно. ':'Пока неверно. ')+q.why;});$('score').textContent=`Ваш результат: ${total} из ${qs.length}`;});
$('resetQuiz').addEventListener('click',()=>{selected.fill(null);options.forEach(arr=>arr.forEach(btn=>btn.setAttribute('aria-pressed','false')));explanations.forEach(e=>{e.className='';e.textContent=''});$('score').textContent='';});
$('aRange').addEventListener('input',numberLine);$('bRange').addEventListener('input',numberLine);$('xRange').addEventListener('input',differenceChart);numberLine();differenceChart();
})();
