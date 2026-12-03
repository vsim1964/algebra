"use strict";
const $=id=>document.getElementById(id);
const fmt=n=>Number.isInteger(n)?String(n):Number(n.toFixed(4)).toLocaleString("ru-RU");
function books(){
 const x=+$("books-x").value,k=+$("books-k").value;
 $("books-x-out").textContent=x;$("books-k-out").textContent=k;
 const a=x-k,b=120-x+k,valid=x>=k;
 $("books-bar1").setAttribute("width",Math.max(0,a)*2.5);
 $("books-bar2").setAttribute("width",valid?b*2.5:0);
 $("books-model").textContent=x+" − "+k+" =? 120 − "+x+" + "+k;
 const f=$("books-status");f.className="feedback "+(valid&&a===b?"good":"bad");
 f.textContent=!valid?"Недопустимо: в первом шкафу недостаточно книг.":"После переноса: "+a+" и "+b+". "+(a===b?"Равенство достигнуто.":"Разность: "+(a-b)+".");
}
["books-x","books-k"].forEach(id=>$(id).addEventListener("input",books));
$("books-solve").addEventListener("click",()=>{$("books-x").value=60+Number($("books-k").value);books()});
function tariff(){
 const c=+$("tariff-c").value,x=+$("tariff-x").value;
 $("tariff-c-out").textContent=c;$("tariff-x-out").textContent=x;
 const a=200+5*x,b=80+c*x;
 $("tariff-value").textContent="А: "+a+" руб. · Б: "+b+" руб.";
 const px=v=>36+334*v/120,py=v=>190-v/10;
 function line(id,x1,y1,x2,y2){const el=$(id);for(const [key,v] of Object.entries({x1,y1,x2,y2}))el.setAttribute(key,v)}
 line("tariff-a",px(0),py(200),px(120),py(800));
 line("tariff-b",px(0),py(80),px(120),py(80+120*c));
 line("tariff-guide",px(x),190,px(x),10);
 const r=c===5?null:120/(c-5),dot=$("tariff-dot");
 dot.setAttribute("visibility",r!==null&&r>=0&&r<=120?"visible":"hidden");
 if(r!==null){dot.setAttribute("cx",px(r));dot.setAttribute("cy",py(200+5*r))}
 $("tariff-root").textContent=c===5?"Одинаковые наклоны, разные начальные цены: равенства нет.":r<0?"Алгебраический корень "+fmt(r)+" отрицателен: допустимого объёма нет.":"Равенство при x = "+fmt(r)+". "+(Number.isInteger(r)?"":"Если единицы неделимы, точного целого объёма нет. ")+(r>120?"Точка вне отображаемого диапазона.":"");
}
["tariff-c","tariff-x"].forEach(id=>$(id).addEventListener("input",tariff));
function coeff(){
 const els=["a","b","c","d"].map(v=>$("coef-"+v)),out=$("coef-result");
 if(els.some(e=>e.value.trim()===""||!e.validity.valid)){out.textContent="Введите четыре целых числа от −1000 до 1000.";return}
 const [a,b,c,d]=els.map(e=>Number(e.value)),A=a-c,B=d-b;
 out.textContent=A!==0?"("+A+")x = "+B+"; x = "+B+"/"+A+" ≈ "+fmt(B/A)+". Единственный корень.":B!==0?"0 = "+B+". Решений нет.":"0 = 0. Любое действительное число является решением.";
}
["a","b","c","d"].forEach(v=>$("coef-"+v).addEventListener("input",coeff));
function rectangle(){
 const x=+$("rect-x").value,p=4*x+10,s=x*(x+5);
 $("rect-x-out").textContent=x;
 $("rect-shape").setAttribute("width",(x+5)*10);$("rect-shape").setAttribute("height",x*7);
 $("rect-width").textContent=x+" м";$("rect-length").textContent=(x+5)+" м";
 $("rect-result").textContent="P = "+p+" м; S = "+s+" м². "+(p===50?"Обе цели достигнуты.":"Периметр меняется на 4 м за каждый метр ширины; площадь меняется неодинаково.");
}
$("rect-x").addEventListener("input",rectangle);
const qs=[...document.querySelectorAll(".question")];
function score(){ $("score").textContent=qs.filter(q=>q.dataset.correct==="true").length+" / "+qs.length;$("answered").textContent="Введено: "+qs.filter(q=>q.querySelector("input").value.trim()!=="").length}
function grade(q){const input=q.querySelector("input"),f=q.querySelector(".question-feedback");if(input.value.trim()===""||!input.validity.valid){delete q.dataset.correct;f.className="question-feedback bad";f.textContent="Введите число.";return}const ok=Math.abs(Number(input.value)-Number(q.dataset.answer))<1e-8;q.dataset.correct=String(ok);f.className="question-feedback "+(ok?"good":"bad");f.textContent=ok?"Верно. Проверьте также своё уравнение.":"Пока неверно. Проверьте модель и вычисления."}
qs.forEach(q=>{q.querySelector(".check-one").addEventListener("click",()=>{grade(q);score()});q.querySelector("input").addEventListener("input",()=>{delete q.dataset.correct;q.querySelector(".question-feedback").textContent="";score()})});
$("grade-all").addEventListener("click",()=>{qs.forEach(grade);score()});
$("reset-all").addEventListener("click",()=>{qs.forEach(q=>{q.querySelector("input").value="";q.querySelector(".question-feedback").textContent="";delete q.dataset.correct;q.querySelector("details").open=false});score()});
books();tariff();coeff();rectangle();score();
