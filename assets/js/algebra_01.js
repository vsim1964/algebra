'use strict';
const $ = id => document.getElementById(id);
const NS='http://www.w3.org/2000/svg';
function svg(tag,attrs={},text){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;return e;}
function push(root,tag,attrs,text){const e=svg(tag,attrs,text);root.appendChild(e);return e;}
const samples=[
 {text:'7',nat:true,int:true,rat:true,info:'7 является натуральным числом. Также 7 = 7/1, значит, это целое и рациональное число.'},
 {text:'0',nat:false,int:true,rat:true,info:'0 в принятой здесь записи не входит в ℕ, но принадлежит ℤ и ℚ. Его можно представить как дробь 0/1.'},
 {text:'−4',nat:false,int:true,rat:true,info:'−4 не натуральное, но целое и рациональное число: −4 = −4/1.'},
 {text:'3/5',nat:false,int:false,rat:true,info:'3/5 = 0,6. Это рациональное число, но оно не целое.'},
 {text:'−2,5',nat:false,int:false,rat:true,info:'−2,5 = −5/2. Это отрицательное рациональное число, не являющееся целым.'},
 {text:'0,(3)',nat:false,int:false,rat:true,info:'0,(3) = 1/3. Бесконечная периодическая десятичная дробь является рациональным числом.'},
 {text:'√2',nat:false,int:false,rat:false,info:'√2 является иррациональным числом. Его нельзя представить в виде m/n при целых m и n ≠ 0.'},
 {text:'π',nat:false,int:false,rat:false,info:'Число π иррационально. Оно не принадлежит ℚ.'}
];
let chosenSample=0;
function paintSample(){const s=samples[chosenSample];document.querySelectorAll('[data-sample]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.sample)===chosenSample)));for(const [id,key] of [['isN','nat'],['isZ','int'],['isQ','rat']]){$(id).className='mark '+(s[key]?'yes':'no');$(id).textContent=({isN:'ℕ',isZ:'ℤ',isQ:'ℚ'})[id]+(s[key]?' ✓':' ✕');}$('classText').textContent=s.info;}
for(let i=0;i<samples.length;i++){const b=document.createElement('button');b.type='button';b.className='choice';b.dataset.sample=i;b.textContent=samples[i].text;b.addEventListener('click',()=>{chosenSample=i;paintSample()});$('numberChoices').appendChild(b);}paintSample();
function num(v){return Number.isInteger(v)?String(v):String(Math.round(v*10000)/10000).replace('.',',');}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t;}return a||1;}
function drawFraction(){let m=Number($('numerator').value),n=Number($('denominator').value);if(!Number.isFinite(m)||!Number.isFinite(n))return;m=Math.max(-6,Math.min(6,Math.round(m)));n=Math.max(1,Math.min(8,Math.round(n)));$('numerator').value=m;$('denominator').value=n;let q=m/n;let x=z=>390+z*52;let root=$('numberLine');root.replaceChildren();push(root,'rect',{x:12,y:25,width:756,height:121,rx:18,fill:'#f7faff'});push(root,'line',{x1:25,y1:82,x2:751,y2:82,stroke:'#91a3c5','stroke-width':2});push(root,'path',{d:'M751 82 l-10 -6 v12 z',fill:'#91a3c5'});for(let k=-6;k<=6;k++){let xx=x(k);push(root,'line',{x1:xx,y1:76,x2:xx,y2:88,stroke:'#91a3c5','stroke-width':1.5});push(root,'text',{x:xx,y:110,'text-anchor':'middle','font-size':14,fill:'#536786'},num(k));}let px=x(q);push(root,'line',{x1:px,y1:50,x2:px,y2:81,stroke:'#315fde','stroke-width':2,'stroke-dasharray':'4 4'});push(root,'circle',{cx:px,cy:82,r:8.5,fill:'#315fde',stroke:'white','stroke-width':3});push(root,'text',{x:Math.max(37,Math.min(746,px)),y:43,'text-anchor':'middle','font-size':16,'font-weight':850,fill:'#284eac'},num(q));$('fractionDisplay').textContent=`${m}/${n}`;let g=gcd(m,n),p=m/g,d=n/g;let exact=d===1?String(p):`${p}/${d}`;$('fractionExplain').textContent=`${m}/${n} = ${exact} = ${num(q)}. ${q<0?'Число расположено левее нуля.':q>0?'Число расположено правее нуля.':'Число находится в начале отсчёта.'} Все такие дроби являются рациональными числами.`;}
$('numerator').addEventListener('input',drawFraction);$('denominator').addEventListener('input',drawFraction);drawFraction();
const questions=[
 {q:'Какое из чисел принадлежит ℕ?',opts:['−3','0','5','1/2'],a:2,why:'В нашем курсе ℕ = {1, 2, 3, …}. Число 5 натуральное.'},
 {q:'К каким множествам принадлежит число −7?',opts:['Только ℕ','ℤ и ℚ','Только ℚ','Ни к одному'],a:1,why:'−7 целое и рациональное: −7 = −7/1, но не натуральное.'},
 {q:'Как записать десятичное число −0,8 обыкновенной дробью?',opts:['−4/5','−8/100','4/5','−5/4'],a:0,why:'−0,8 = −8/10 = −4/5.'},
 {q:'Какое утверждение о ℕ, ℤ, ℚ верно?',opts:['ℚ ⊂ ℤ ⊂ ℕ','ℕ ⊂ ℤ ⊂ ℚ','ℤ ⊂ ℕ ⊂ ℚ','Все три множества равны'],a:1,why:'Каждое натуральное число целое, каждое целое число рациональное.'},
 {q:'Чему равна периодическая десятичная дробь 0,(3)?',opts:['3/10','1/3','3/100','Иррациональному числу'],a:1,why:'0,(3) обозначает 0,3333…, то есть 1/3.'},
 {q:'Какое число не является рациональным?',opts:['4,2','−1,25','√2','0'],a:2,why:'√2 иррационально. Остальные числа можно записать отношением целых чисел.'}
];
const selected=Array(questions.length).fill(null),feedback=Array(questions.length).fill(false);
const quizPlace=$('quizPlace');
function renderQuiz(){quizPlace.replaceChildren();questions.forEach((q,i)=>{const card=document.createElement('article');card.className='quizcard';const title=document.createElement('h3');title.textContent=`${i+1}. ${q.q}`;card.appendChild(title);const choices=document.createElement('div');choices.className='answers';q.opts.forEach((text,j)=>{const b=document.createElement('button');b.type='button';b.className='answer';b.setAttribute('aria-pressed',String(selected[i]===j));b.textContent=text;b.addEventListener('click',()=>{selected[i]=j;feedback[i]=false;renderQuiz()});choices.appendChild(b)});card.appendChild(choices);if(feedback[i]){const msg=document.createElement('div');msg.className='feedback '+(selected[i]===q.a?'good':'bad');msg.setAttribute('role','status');msg.textContent=(selected[i]===q.a?'Верно. ':'Неверно. ')+q.why;card.appendChild(msg);}quizPlace.appendChild(card)});let n=feedback.filter(Boolean).length,c=questions.filter((q,i)=>feedback[i]&&selected[i]===q.a).length;$('quizScore').textContent=n?`Проверено ${n} из ${questions.length}. Верно ${c}.`:'Ответы ещё не проверены.';}
$('quizCheck').addEventListener('click',()=>{questions.forEach((q,i)=>{feedback[i]=selected[i]!==null});renderQuiz()});$('quizReset').addEventListener('click',()=>{selected.fill(null);feedback.fill(false);renderQuiz()});renderQuiz();
