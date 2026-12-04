'use strict';
(function(){
const modes=[{"n":2,"s":1,"label":"Квадрат суммы"},{"n":2,"s":-1,"label":"Квадрат разности"},{"n":3,"s":1,"label":"Куб суммы"},{"n":3,"s":-1,"label":"Куб разности"}];
const tasks=[["Коэффициент при x в (3x + 5)²",30,"2·3·5 = 30."],["Коэффициент при x в (4x − 2)²",-16,"−2·4·2 = −16."],["Коэффициент при x² в (2x + 3)³",36,"3·2²·3 = 36."],["Коэффициент при x в (x − 4)³",48,"3·1·4² = 48."],["Свободный член в (5x − 3)³",-27,"(−3)³ = −27."],["Коэффициент при x⁴ в (2x² + 1)²",4,"(2x²)² = 4x⁴."],["Степень многочлена (x² + 2x)³",6,"Степень ненулевого произведения: 2 + 2 + 2 = 6."],["Значение (101)³",1030301,"(100 + 1)³ = 1000000 + 30000 + 300 + 1 = 1030301."]];
function trim(p){const a=p.slice();while(a.length&&a[a.length-1]===0)a.pop();return a;}
function mul(p,q){if(!p.length||!q.length)return [];const r=Array(p.length+q.length-1).fill(0);p.forEach((a,i)=>q.forEach((b,j)=>r[i+j]+=a*b));return trim(r);}
function power(p,n){let r=[1];for(let i=0;i<n;i++)r=mul(r,p);return r;}
function val(p,x){return p.reduceRight((a,c)=>a*x+c,0);}
function poly(p){let s="";for(let i=p.length-1;i>=0;i--){const c=p[i];if(!c)continue;const n=Math.abs(c),l=i===0?"":i===1?"x":"x"+String(i).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]);s+=(s?(c<0?" − ":" + "):(c<0?"−":""))+(n===1&&l?"":n)+l;}return s||"0";}
function formula(n,s){return n===2?[1,2*s,1]:[1,3*s,3,s];}
function numeric(a,b,n,s){return formula(n,s).map((c,k)=>c*a**(n-k)*b**k);}
function coefExpansion(a,b,n,s){return trim(formula(n,s).map((c,k)=>c*a**(n-k)*b**k).reverse());}
function paths(n,s){return Array.from({length:2**n},(_,i)=>{const bits=i.toString(2).padStart(n,"0").split("").map(Number),k=bits.reduce((a,b)=>a+b,0);return {bits,k,sign:s**k};});}
function binomial(a,b,s){return "("+poly([0,a])+(s===1?" + ":" − ")+(b<0?"("+b+")":b)+")";}

const $=id=>document.getElementById(id),set=(id,v)=>{$(id).textContent=String(v);},num=id=>Number($(id).value),bind=(id,event,fn)=>$(id).addEventListener(event,fn);
function updateArea(){
 const a=num('areaA'),b=num('areaB'),side=230,x=64,y=45,u=side*a/(a+b),v=side-u;
 set('areaAOut',a);set('areaBOut',b);
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" stroke="#fff" stroke-width="2"/>';
 const text=(x,y,t,c,size=17)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="middle" font-size="'+size+'" fill="'+c+'" font-weight="700">'+t+'</text>';
 const size=Math.min(20,Math.max(11,Math.min(u,v)/2.6));
 $('areaPlot').innerHTML=rect(x,y,u,u,'#e9e3ff')+rect(x+u,y,v,u,'#dff7f2')+rect(x,y+u,u,v,'#dff7f2')+rect(x+u,y+u,v,v,'#fff0d6')+text(x+u/2,y+u/2,a*a,'#513fbe',size)+text(x+u+v/2,y+u/2,a*b,'#087e76',size)+text(x+u/2,y+u+v/2,a*b,'#087e76',size)+text(x+u+v/2,y+u+v/2,b*b,'#986111',size)+text(x+u/2,30,a,'#52617c')+text(x+u+v/2,30,b,'#52617c')+text(45,y+u/2,a,'#52617c')+text(45,y+u+v/2,b,'#52617c')+text(x+side/2,298,'Сторона: '+(a+b),'#52617c');
 set('areaResult','('+a+' + '+b+')² = '+a*a+' + '+2*a*b+' + '+b*b+' = '+(a+b)**2);
 set('areaCheck','Площадь целого: '+(a+b)**2+'. Сумма четырёх площадей: '+(a*a+a*b+a*b+b*b)+'.');
}
['areaA','areaB'].forEach(id=>bind(id,'input',updateArea));bind('areaReset','click',()=>{$('areaA').value=4;$('areaB').value=2;updateArea();});
function symbolic(n,k,c){if(!c)return '0';const ap=n-k,bp=k,letter=(s,p)=>p===0?'':s+(p===1?'':p===2?'²':'³'),l=letter('a',ap)+letter('b',bp);return(c<0?'−':'')+(Math.abs(c)===1&&l?'':Math.abs(c))+l;}
function symbolicSum(n,cs){let out='';cs.forEach((c,k)=>{if(!c)return;const t=symbolic(n,k,c);out+=!out?t:c<0?' − '+t.slice(1):' + '+t;});return out||'0';}
function modeTitle(m){return '(a '+(m.s===1?'+':'−')+' b)'+(m.n===2?'²':'³');}
let step=0;
function updatePath(){
 const m=modes[num('mode')],all=paths(m.n,m.s),counts=Array(m.n+1).fill(0);
 set('pathRaw',modeTitle(m));$('pathCards').replaceChildren();
 for(const p of all.slice(0,step)){counts[p.k]+=p.sign;const card=document.createElement('div');card.className='poly-group';const h=document.createElement('strong');h.textContent=p.bits.map(x=>x?(m.s===1?'b':'(−b)'):'a').join(' · ');const q=document.createElement('p');q.textContent='= '+symbolic(m.n,p.k,p.sign);card.append(h,q);$('pathCards').append(card);}
 set('pathInfo',step===all.length?'Все '+all.length+' произведений учтены. Объединяем одинаковые буквенные части.':'Учтено произведений: '+step+' из '+all.length+'.');
 set('pathResult',step?'Полученная сумма: '+symbolicSum(m.n,counts):'');$('pathNext').disabled=step===all.length;$('pathAll').disabled=step===all.length;
}
bind('mode','change',()=>{step=0;updatePath();});bind('pathNext','click',()=>{step=Math.min(2**modes[num('mode')].n,step+1);updatePath();});bind('pathAll','click',()=>{step=2**modes[num('mode')].n;updatePath();});bind('pathReset','click',()=>{step=0;updatePath();});
const controls=['a','b','evalX'];
function updateConstruct(){
 const m=modes[num('constructMode')],a=num('a'),b=num('b'),x=num('evalX'),cs=formula(m.n,m.s),terms=numeric(a,b,m.n,m.s),p=coefExpansion(a,b,m.n,m.s);
 controls.forEach(id=>set(id+'Out',num(id)));
 set('constructRaw',binomial(a,b,m.s)+(m.n===2?'²':'³'));
 $('constructRows').innerHTML=cs.map((c,k)=>{const ap=m.n-k,t=Array(ap+1).fill(0);t[ap]=terms[k];const sub=c+' · ('+poly([0,a])+')^'+ap+' · ('+b+')^'+k;const subClean=c+' · '+(ap?'('+poly([0,a])+')'+(ap===1?'':ap===2?'²':'³'):'1')+' · '+(k?'('+b+')'+(k===1?'':k===2?'²':'³'):'1');return '<tr><td>'+symbolic(m.n,k,c)+'</td><td>'+subClean+'</td><td>'+poly(t)+'</td></tr>';}).join('');
 set('constructResult','= '+poly(p));set('constructCheck','При x = '+x+': значение исходной степени = '+(a*x+m.s*b)**m.n+'; значение многочлена = '+val(p,x)+'.');
}
controls.forEach(id=>bind(id,'input',updateConstruct));bind('constructMode','change',updateConstruct);bind('constructReset','click',()=>{[2,3,2].forEach((v,i)=>{$(controls[i]).value=v;});$('constructMode').value=0;updateConstruct();});
function feedback(message,cls=''){set('taskFeedback',message);$('taskFeedback').className='feedback'+(cls?' '+cls:'');}
function resetTask(){const t=tasks[num('taskSelect')];set('taskFormula',t[0]);set('taskSolution',t[2]);$('taskAnswer').value='';$('taskDetails').open=false;feedback('Введите ответ.');}
function checkTask(){const raw=$('taskAnswer').value.trim().replace(/−/g,'-');if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){feedback('Введите целое число.');return;}const t=tasks[num('taskSelect')],ok=Number(raw)===t[1];feedback(ok?'Верно. '+t[2]:'Неверно. Проверьте коэффициенты, степени и знаки или откройте разбор.',ok?'good':'bad');}
bind('taskSelect','change',resetTask);bind('taskCheck','click',checkTask);bind('taskAnswer','input',()=>feedback('Нажмите «Проверить».'));bind('taskAnswer','keydown',e=>{if(e.key==='Enter')checkTask();});bind('taskNext','click',()=>{$('taskSelect').value=(num('taskSelect')+1)%tasks.length;resetTask();});bind('taskReset','click',resetTask);
const questions=[...document.querySelectorAll('.question')];
function count(){set('answered','Ответов выбрано: '+questions.filter(q=>q.querySelector('input:checked')).length+' из '+questions.length+'.');}
questions.forEach(q=>q.addEventListener('change',()=>{const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';set('score','Ответ изменён; проверьте результат заново.');count();}));
bind('grade','click',()=>{let score=0;for(const q of questions){const a=q.querySelector('input:checked'),ok=a&&a.value===q.dataset.correct,f=q.querySelector('.question-feedback');if(ok)score++;f.className='question-feedback '+(ok?'good':'bad');f.textContent=!a?'Ответ не выбран.':ok?'Верно.':'Неверно. Прочитайте объяснение.';}set('score','Ваш результат: '+score+' из '+questions.length);count();});
bind('reset','click',()=>{for(const q of questions){q.querySelectorAll('input').forEach(x=>x.checked=false);q.querySelector('details').open=false;const f=q.querySelector('.question-feedback');f.textContent='';f.className='question-feedback';}set('score','Готовы проверить себя?');count();});
updateArea();updatePath();updateConstruct();resetTask();count();
})();
