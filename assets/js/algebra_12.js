'use strict';
    const $ = id => document.getElementById(id);
    const format = n => Number.isInteger(n) ? String(n) : String(+n.toFixed(6)).replace('.', ',');
    // Задание на область определения.
    function domainCheck(){
      const choice=$('domainFunction').value;
      const raw=$('domainX').value.trim();
      const feedback=$('domainFeedback');
      if(raw===''||!Number.isFinite(Number(raw))){ feedback.className='feedback bad'; feedback.textContent='Введите обычное число, которое хотите проверить.'; return; }
      const x=Number(raw); let ok=true, reason='',value=0;
      if(choice==='linear'){value=2*x+3;reason=`Число ${format(x)} допустимо. Значение функции: ${format(value)}. Эта формула определена для любого действительного x.`;}
      if(choice==='fraction'){ok=x!==0;if(ok){value=12/x;reason=`Число ${format(x)} допустимо. g(${format(x)}) = ${format(value)}.`;}else reason='x = 0 запрещено: делить на ноль нельзя. Поэтому ноль исключён из области определения.';}
      if(choice==='notebooks'){ok=x>=0 && Number.isInteger(x);if(ok){value=30*x;reason=`Можно купить ${format(x)} тетрадей. Стоимость равна ${format(value)} рублям.`;}else reason=`Число ${format(x)} нельзя использовать как количество целых тетрадей: нужны неотрицательные целые числа 0, 1, 2, … . Сама формула 30x вычисляется, но смысл задачи ограничивает x.`;}
      feedback.className='feedback '+(ok?'good':'bad');feedback.textContent=(ok?'Разрешено. ':'Не разрешено. ')+reason;
    }
    $('domainCheck').addEventListener('click',domainCheck);
    $('domainFunction').addEventListener('change',domainCheck);
    $('domainX').addEventListener('keydown',e=>{if(e.key==='Enter')domainCheck()});
    // Интерактивная функция и таблица значений.
    const slider=$('xSlider');
    for(let x=-5;x<=5;x++){
      const el=document.createElement('button');el.type='button';el.className='value-cell';el.dataset.x=String(x);el.setAttribute('aria-label',`Аргумент ${x}, значение функции ${2*x+3}`);
      const s=document.createElement('small');s.textContent=`x = ${x}`;const b=document.createElement('b');b.textContent=`${2*x+3}`;el.append(s,b);
      el.addEventListener('click',()=>{slider.value=String(x);drawFunction();});$('valueCells').appendChild(el);
    }
    const grid=$('graphGrid'),curve=$('graphCurve'),point=$('graphPoint');
    const NS='http://www.w3.org/2000/svg',left=48,right=537,plotTop=18,bottom=250;
    const xp=x=>left+(x+5)/10*(right-left);
    const yp=y=>bottom-(y+8)/22*(bottom-plotTop);
    function addSvg(target,tag,attrs,content){const el=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(content!==undefined)el.textContent=content;target.appendChild(el);return el;}
    for(let x=-5;x<=5;x++){
      addSvg(grid,'line',{x1:xp(x),x2:xp(x),y1:plotTop,y2:bottom,stroke:'#e2eaf5','stroke-width':1});
      addSvg(grid,'text',{x:xp(x),y:bottom+21,'text-anchor':'middle','font-size':11,fill:'#62728d'},x);
    }
    for(let y=-8;y<=14;y+=2){
      addSvg(grid,'line',{x1:left,x2:right,y1:yp(y),y2:yp(y),stroke:'#e2eaf5','stroke-width':1});
      addSvg(grid,'text',{x:left-9,y:yp(y)+4,'text-anchor':'end','font-size':11,fill:'#62728d'},y);
    }
    addSvg(grid,'line',{x1:left,x2:right,y1:yp(0),y2:yp(0),stroke:'#8d9fb9','stroke-width':2});
    addSvg(grid,'line',{x1:xp(0),x2:xp(0),y1:plotTop,y2:bottom,stroke:'#8d9fb9','stroke-width':2});
    addSvg(grid,'text',{x:right+10,y:yp(0)+4,'font-size':14,'font-style':'italic',fill:'#445671'},'x');
    addSvg(grid,'text',{x:xp(0)+9,y:plotTop-5,'font-size':14,'font-style':'italic',fill:'#445671'},'y');
    addSvg(curve,'path',{d:`M ${xp(-5)} ${yp(-7)} L ${xp(5)} ${yp(13)}`,fill:'none',stroke:'#6651dc','stroke-width':4,'stroke-linecap':'round'});
    const guideX=addSvg(point,'line',{stroke:'#63acba','stroke-dasharray':'4 5','stroke-width':1.5});
    const guideY=addSvg(point,'line',{stroke:'#63acba','stroke-dasharray':'4 5','stroke-width':1.5});
    const dotHalo=addSvg(point,'circle',{r:12,fill:'#6d58dc','fill-opacity':.18});
    const dot=addSvg(point,'circle',{r:6,fill:'#6751d6',stroke:'white','stroke-width':2});
    const dotLabel=addSvg(point,'text',{'font-size':14,'font-weight':800,fill:'#4935a8','text-anchor':'middle'});
    function drawFunction(){
      const x=Number(slider.value),y=2*x+3;
      $('xCurrent').textContent=format(x);$('machineInput').textContent=format(x);
      $('machineRule').textContent=`2 · (${format(x)}) + 3`;
      $('machineOutput').textContent=format(y);
      $('observation').textContent=`Сейчас f(${format(x)}) = ${format(y)}.`;
      for(const el of $('valueCells').children){const active=Number(el.dataset.x)===x;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active));}
      guideX.setAttribute('x1',xp(x));guideX.setAttribute('x2',xp(x));guideX.setAttribute('y1',yp(0));guideX.setAttribute('y2',yp(y));
      guideY.setAttribute('x1',xp(0));guideY.setAttribute('x2',xp(x));guideY.setAttribute('y1',yp(y));guideY.setAttribute('y2',yp(y));
      for(const el of [dotHalo,dot]){el.setAttribute('cx',xp(x));el.setAttribute('cy',yp(y));}
      dotLabel.setAttribute('x',Math.max(left+39,Math.min(right-39,xp(x))));dotLabel.setAttribute('y',yp(y)<45?yp(y)+29:yp(y)-16);
      dotLabel.textContent=`(${format(x)}; ${format(y)})`;
    }
    slider.addEventListener('input',drawFunction);drawFunction();
    // Самопроверка: варианты, правильные ответы и объяснения.
    const questions=[
      {q:'Для функции f(x) = 3x + 2 чему равно f(4)?',options:['12','14','9','6'],correct:1,explanation:'Подставляем x = 4: f(4) = 3 · 4 + 2 = 14.'},
      {q:'Могут ли два разных аргумента дать одно и то же значение функции?',options:['Нет, никогда','Да, могут','Только если это ноль','Только в таблице'],correct:1,explanation:'Да. Например, f(x) = x², где x² означает x · x: f(−2) = 4 и f(2) = 4. Нарушения нет: каждому отдельному x соответствует один ответ.'},
      {q:'Числу x = 1 одновременно соответствуют y = 5 и y = 7. Это функция?',options:['Да, потому что есть правило','Нет, одному x назначены два значения','Да, если x положителен','Всегда можно считать функцией'],correct:1,explanation:'Нет. Одному допустимому аргументу нельзя сопоставить два разных значения функции.'},
      {q:'Какие x допустимы, если x означает количество целых тетрадей?',options:['Любые числа','Только положительные дроби','0, 1, 2, 3, …','Только отрицательные целые'],correct:2,explanation:'Можно купить 0, 1, 2 и больше целых тетрадей. Отрицательные и дробные количества здесь не подходят.'},
      {q:'Почему в функции g(x) = 12/x нельзя брать x = 0?',options:['Потому что будет отрицательное число','Потому что все функции запрещают ноль','Потому что деление на ноль не определено','Потому что 12 слишком велико'],correct:2,explanation:'Подстановка x = 0 приводит к 12/0, а деление на ноль в обычной арифметике не определено.'},
      {q:'Что обозначает f(3) в записи функции f(x)?',options:['Произведение f · 3','Название оси координат','Значение функции при аргументе 3','Обязательно число 3'],correct:2,explanation:'f(3) это значение функции f, вычисленное для аргумента x = 3. Результат зависит от заданного правила.'}
    ];
    const selected=new Array(questions.length).fill(null);
    const questionNodes=[];
    questions.forEach((q,i)=>{
      const box=$('quizRoot').querySelectorAll('.question')[i];
      const choices=box.querySelector('.answers');
      const explain=box.querySelector('.question-explanation');
      [...choices.children].forEach((button,j)=>{
        button.addEventListener('click',()=>{
          selected[i]=j;
          [...choices.children].forEach((c,k)=>{
            c.classList.toggle('selected',k===j);
            c.setAttribute('aria-pressed',String(k===j));
          });
          if(explain.textContent){
            explain.textContent='';
            explain.className='question-explanation';
            $('quizScore').textContent='';
          }
        });
      });
      questionNodes.push({box,choices,explain});
    });
    $('scriptNotice').textContent='Интерактивная проверка работает. Выберите ответы и нажмите «Проверить все ответы».';
    $('scriptNotice').className='feedback good';
    $('gradeQuiz').addEventListener('click',()=>{
      let correct=0;
      questions.forEach((q,i)=>{
        const {explain}=questionNodes[i];
        if(selected[i]===q.correct)correct++;
        const unanswered=selected[i]===null;
        explain.className='question-explanation feedback '+(unanswered?'neutral':selected[i]===q.correct?'good':'bad');
        explain.textContent=(unanswered?'Ответ не выбран. ':selected[i]===q.correct?'Верно. ':'Неверно. ')+q.explanation;
      });
      $('quizScore').textContent=`Ваш результат: ${correct} из ${questions.length}`;
    });
    $('resetQuiz').addEventListener('click',()=>{
      selected.fill(null);
      questionNodes.forEach(({choices,explain})=>{[...choices.children].forEach(c=>{c.classList.remove('selected');c.setAttribute('aria-pressed','false');});explain.className='question-explanation';explain.textContent='';});
      $('quizScore').textContent='';
    });
