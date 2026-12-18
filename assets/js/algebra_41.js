"use strict";
(() => {
  const byId = id => document.getElementById(id);
  const build = byId("build-lab"), trial = byId("trial"), quiz = byId("check");
  const line = byId("plot-line"), markers = byId("plot-points"), probe = byId("trial-point");
  const configs = [
    { eq: [2, 3, 12], text: "2x + 3y = 12", range: [-3, 6, 3], start: [0, 6] },
    { eq: [2, -1, 0], text: "2x − y = 0", range: [-2, 2, 1], start: [0, 2] },
    { eq: [1, 0, 2], text: "x = 2", range: [-5, 5, 1], start: [-2, 3] },
    { eq: [0, 1, -3], text: "y = −3", range: [-6, 6, 1], start: [-3, 3] }
  ];
  const coord = (x, y) => [240 + 32 * x, 182 - 32 * y];
  const fmt = n => String(n).replace("-", "−");
  const pairText = ([x, y]) => "(" + fmt(x) + "; " + fmt(y) + ")";
  const svg = (type, attrs) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", type);
    Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k,v));
    return el;
  };
  const put = (el, attrs) => Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k,v));
  const current = () => configs[Number(build.elements.equation.value)];

  // Intersect the infinite line with the four edges of the plotting window.
  function limits(a, b, c) {
    const candidates = [];
    if (b) for (const x of [-6, 6]) candidates.push([x, (c - a*x)/b]);
    if (a) for (const y of [-5, 5]) candidates.push([(c - b*y)/a, y]);
    return candidates.filter(([x,y], i) => x >= -6 && x <= 6 && y >= -5 && y <= 5 &&
      candidates.findIndex(([u,v]) => x === u && y === v) === i);
  }
  function render() {
    const {eq:[a,b,c],text} = current();
    const point = t => b ? [t,(c-a*t)/b] : [c/a,t];
    const A = point(build.elements.a.valueAsNumber);
    const B = point(build.elements.b.valueAsNumber);
    const same = A[0] === B[0] && A[1] === B[1];
    const cut = limits(a,b,c);
    line.toggleAttribute("hidden", same || cut.length !== 2);
    if (cut.length === 2) {
      const [[x1,y1],[x2,y2]] = cut.map(p => coord(...p));
      put(line,{x1,y1,x2,y2});
    }
    markers.replaceChildren();
    (same ? [["A = B",A]] : [["A",A],["B",B]]).forEach(([label,p]) => {
      const [x,y] = coord(...p);
      markers.append(svg("circle",{cx:x,cy:y,r:6,fill:"#184d8b",stroke:"white","stroke-width":2}));
      const left = x > 397;
      const tag = svg("text",{x:x+(left?-10:10),y:y+(y<45?17:-10),"text-anchor":left?"end":"start"});
      tag.textContent=label;
      markers.append(tag);
    });
    byId("build-out").textContent = "A " + pairText(A) + ", B " + pairText(B) + ". " +
      (same ? "Точки совпали. Измените одну координату: для построения нужны две разные точки." :
        "Прямая " + text + " проходит через обе точки.");
    byId("plot-title").textContent = text + ". " + byId("build-out").textContent;
  }
  function clearTrial() {
    probe.setAttribute("hidden","");
    byId("trial-out").textContent = "";
    const {text}=current();
    byId("plot-title").textContent=text+". "+byId("build-out").textContent;
  }
  function install() {
    const {eq:[,b],range:[min,max,step],start} = current();
    [build.elements.a,build.elements.b].forEach((el,i)=>{
      put(el,{min,max,step});
      el.value=String(start[i]);
      byId(i?"coord-b":"coord-a").textContent=b?"x":"y";
    });
    render();
    clearTrial();
  }
  build.addEventListener("submit", e => e.preventDefault());
  build.elements.equation.addEventListener("change", install);
  build.addEventListener("input", e => {
    if(e.target.type==="range") {
      render();
      const result=byId("trial-out").textContent;
      if(result) byId("plot-title").textContent+=" "+result;
    }
  });
  build.addEventListener("reset", () => setTimeout(install,0));

  // Read integers, decimals or fractions and compare the equation exactly.
  function rational(raw) {
    const s=raw.trim().replaceAll("−","-").replace(",",".");
    if (s.length>30) return null;
    const fraction=/^([+-]?\d+)\s*\/\s*(\d+)$/.exec(s);
    if (fraction) return BigInt(fraction[2]) === 0n ? null : [BigInt(fraction[1]),BigInt(fraction[2])];
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) return null;
    const [whole,part=""]=s.split(".");
    const sign=whole.startsWith("-")?-1n:1n;
    return [sign*BigInt((whole.replace(/^[+-]/,"")+part)||"0"),10n**BigInt(part.length)];
  }
  function satisfies(eq,[p,q],[r,s]) {
    const [a,b,c]=eq.map(BigInt);
    return a*p*s+b*r*q===c*q*s;
  }
  trial.addEventListener("submit", e => {
    e.preventDefault();
    clearTrial();
    const xRaw=trial.elements.x.value.trim(), yRaw=trial.elements.y.value.trim();
    const x=rational(xRaw), y=rational(yRaw);
    const out=byId("trial-out");
    if (!x || !y) {
      out.textContent="Введите два числа. Можно использовать 2,5 или 10/3. Знаменатель не должен быть нулём.";
      return;
    }
    const [p,q]=x, [r,s]=y;
    const on=satisfies(current().eq,x,y);
    const xv=Number(p)/Number(q), yv=Number(r)/Number(s);
    const visible=p>=-6n*q && p<=6n*q && r>=-5n*s && r<=5n*s;
    out.textContent="P ("+xRaw+"; "+yRaw+"): "+(on?"на прямой, равенство верно.":"вне прямой, равенство неверно.")+
      (visible?"":" Точка за границами сетки.");
    if(visible) {
      const [cx,cy]=coord(xv,yv);
      put(probe,{cx,cy,fill:on?"#187044":"#9e372b"});
      probe.removeAttribute("hidden");
    }
    byId("plot-title").textContent+=" "+out.textContent;
  });
  trial.addEventListener("reset", clearTrial);

  quiz.addEventListener("submit", e => {
    e.preventDefault();
    let total=0,empty=0;
    const questions=[...quiz.querySelectorAll(".question")];
    questions.forEach(q=>{
      const chosen=q.querySelector("input:checked");
      const correct=chosen?.value===q.dataset.correct;
      total+=Number(correct); empty+=Number(!chosen);
      q.dataset.result=correct?"ok":chosen?"wrong":"empty";
      q.querySelector(".feedback").textContent=correct?"Верно.":chosen?"Ошибка. Посмотрите объяснение.":"Ответ не выбран.";
    });
    byId("score").textContent="Верно: "+total+" из "+questions.length+"."+(empty?" Без ответа: "+empty+".":"");
  });
  quiz.addEventListener("reset",()=>{
    quiz.querySelectorAll(".question").forEach(q=>{
      delete q.dataset.result;
      q.querySelector(".feedback").textContent="";
      q.querySelector("details").open=false;
    });
    byId("score").textContent="";
  });
  const intercepts=byId("intercepts"), steps=byId("steps"), advance=intercepts.querySelector("button");
  const walkthrough=[
    ["Ось x: y = 0, значит 3x = 6. Точка (2; 0).",
     "Ось y: x = 0, значит 2y = 6. Точка (0; 3).",
     "Точки разные. Проводим прямую через (2; 0) и (0; 3)."],
    ["Ось x: y = 0, значит 2x = 0. Точка (0; 0).",
     "Ось y: x = 0, значит −y = 0. Получили ту же точку (0; 0).",
     "Выберем x = 1: тогда y = 2. Проводим прямую через (0; 0) и (1; 2)."],
    ["Ось x: y = 0, уравнение требует x = 2. Точка (2; 0).",
     "Ось y: x = 0, но уравнение требует x = 2. Пересечения нет.",
     "При x = 2 можно выбрать y = 3. Проводим вертикальную прямую через (2; 0) и (2; 3)."]
  ];
  function clearSteps(){steps.replaceChildren();advance.disabled=false;}
  intercepts.elements.equation.addEventListener("change",clearSteps);
  intercepts.addEventListener("reset",clearSteps);
  intercepts.addEventListener("submit",e=>{
    e.preventDefault();
    const plan=walkthrough[Number(intercepts.elements.equation.value)], index=steps.children.length;
    if(index>=plan.length)return;
    const item=document.createElement("li");item.textContent=plan[index];steps.append(item);
    advance.disabled=steps.children.length===plan.length;
  });

  const practice=byId("practice"), practiceOut=byId("practice-out");
  const equations=[[1,2,5],[3,-1,0],[0,1,-2]];
  const equal=([n,d],[m,e])=>n*e===m*d;
  practice.addEventListener("submit",e=>{
    e.preventDefault();
    const [ax,ay,bx,by]=["ax","ay","bx","by"].map(k=>rational(practice.elements[k].value));
    if(!ax||!ay||!bx||!by){
      practiceOut.textContent="Введите все четыре координаты. Можно использовать дроби, например 3/2.";
      return;
    }
    const eq=equations[Number(practice.elements.equation.value)];
    const a=satisfies(eq,ax,ay), b=satisfies(eq,bx,by);
    const wrong=a?(b?"":"Вторая пара не удовлетворяет уравнению."):(b?"Первая пара не удовлетворяет уравнению.":"Ни одна пара не удовлетворяет уравнению.");
    practiceOut.textContent=wrong?wrong+" Проверьте подстановку.":equal(ax,bx)&&equal(ay,by)?
      "Обе пары подходят, но это одна и та же точка. Найдите другую.":"Верно. Обе точки подходят и различны: через них можно провести график.";
  });
  practice.addEventListener("input",()=>{practiceOut.textContent="";});
  practice.addEventListener("reset",()=>{practiceOut.textContent="";});
  install();
})();
