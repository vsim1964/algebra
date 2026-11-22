"use strict";
    const leftInput=document.getElementById('leftInput');
    const rightInput=document.getElementById('rightInput');
    const leftClosed=document.getElementById('leftClosed');
    const rightClosed=document.getElementById('rightClosed');
    const liveLine=document.getElementById('liveLine');
    const liveInequality=document.getElementById('liveInequality');
    const liveInterval=document.getElementById('liveInterval');
    const liveError=document.getElementById('liveError');
    const svgNS='http://www.w3.org/2000/svg';
    function el(tag,attrs={},text=''){
      const node=document.createElementNS(svgNS,tag);
      for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));
      if(text!==null&&text!=='')node.textContent=String(text);
      return node;
    }
    function renderLine(){
      const l=Number(leftInput.value),r=Number(rightInput.value);
      const ok=leftInput.value!==''&&rightInput.value!==''&&Number.isInteger(l)&&Number.isInteger(r)&&l>=-9&&r<=9&&l<r&&l<=9&&r>=-9;
      if(!ok){liveError.textContent='Введите целые числа от −9 до 9, причём левая граница должна быть меньше правой.';return}
      liveError.textContent='';
      const lc=leftClosed.checked,rc=rightClosed.checked;
      liveInequality.textContent=`${l} ${lc?'≤':'<'} x ${rc?'≤':'<'} ${r}`;
      liveInterval.textContent=`${lc?'[':'('}${l}; ${r}${rc?']':')'}`;
      liveLine.setAttribute('aria-label',`Промежуток от ${l} до ${r}. Левая граница ${lc?'включена':'исключена'}, правая ${rc?'включена':'исключена'}.`);
      liveLine.replaceChildren();
      const x=n=>46+(n+10)*(828/20);
      liveLine.append(el('rect',{x:10,y:24,width:900,height:132,rx:13,fill:'#f7f9ff'}));
      liveLine.append(el('line',{x1:38,y1:95,x2:895,y2:95,stroke:'#a1b1cc','stroke-width':2.5}));
      liveLine.append(el('path',{d:'M895 95 l-11 -7 v14 z',fill:'#a1b1cc'}));
      for(let n=-10;n<=10;n++){
        const xx=x(n);
        liveLine.append(el('line',{x1:xx,y1:88,x2:xx,y2:102,stroke:'#9fb1cd','stroke-width':1.5}));
        if(n%2===0||n===l||n===r)liveLine.append(el('text',{x:xx,y:125,'font-size':n===l||n===r?18:15,'font-weight':n===l||n===r?900:650,'text-anchor':'middle',fill:n===l||n===r?'#183f98':'#6f819e'},n));
      }
      liveLine.append(el('line',{x1:x(l),y1:95,x2:x(r),y2:95,stroke:'#356af7','stroke-width':10}));
      for(const [n,closed] of [[l,lc],[r,rc]]){
        liveLine.append(el('circle',{cx:x(n),cy:95,r:10,fill:closed?'#356af7':'#fff',stroke:closed?'#fff':'#356af7','stroke-width':closed?3:4}));
      }
      liveLine.append(el('text',{x:(x(l)+x(r))/2,y:53,'font-size':20,'font-weight':850,'text-anchor':'middle',fill:'#2557cd'},liveInterval.textContent));
    }
    for(const control of [leftInput,rightInput,leftClosed,rightClosed])control.addEventListener('input',renderLine);
    renderLine();

    const questions=[
      {title:'1. Как записать неравенство −2 ≤ x < 4?',options:['(−2; 4)','[−2; 4]','[−2; 4)','(−2; 4]'],right:2,why:'Число −2 включено, поэтому слева квадратная скобка. Число 4 исключено, поэтому справа круглая.'},
      {title:'2. Какая запись соответствует условию x > 3?',options:['[3; +∞)','(3; +∞)','(−∞; 3)','(3; +∞]'],right:1,why:'Значение 3 не входит, потому что стоит строгий знак >. У бесконечности скобка всегда круглая.'},
      {title:'3. Какие границы входят в отрезок [1; 7]?',options:['Только 1','Только 7','Ни одна','Обе, 1 и 7'],right:3,why:'Квадратные скобки у обеих границ означают, что и 1, и 7 включены в отрезок.'}
    ];
    const host=document.getElementById('questions');
    const progress=document.getElementById('quizProgress');
    const result=document.getElementById('quizResult');
    const answerFields=[];
    function buildQuiz(){
      host.replaceChildren();answerFields.length=0;
      questions.forEach((q,qi)=>{
        const section=document.createElement('div');section.className='question';
        const p=document.createElement('div');p.className='q-title';p.textContent=q.title;section.append(p);
        const answers=document.createElement('div');answers.className='answers';
        q.options.forEach((opt,oi)=>{
          const label=document.createElement('label');label.className='answer';
          const input=document.createElement('input');input.type='radio';input.name=`q${qi}`;input.value=oi;input.addEventListener('change',countAnswered);
          const span=document.createElement('span');span.textContent=opt;
          label.append(input,span);answers.append(label);
        });
        const feedback=document.createElement('div');feedback.className='feedback';feedback.setAttribute('aria-live','polite');
        section.append(answers,feedback);host.append(section);answerFields.push(feedback);
      });
      result.style.display='none';result.textContent='';countAnswered();
    }
    function countAnswered(){
      const answered=questions.reduce((n,_,i)=>n+Number(Boolean(host.querySelector(`input[name="q${i}"]:checked`))),0);
      progress.textContent=`${answered} из ${questions.length} выбрано`;
    }
    document.getElementById('checkQuiz').addEventListener('click',()=>{
      let score=0,answered=0;
      questions.forEach((q,i)=>{
        const input=host.querySelector(`input[name="q${i}"]:checked`),feedback=answerFields[i];
        const correct=input&&Number(input.value)===q.right;
        if(input)answered++;
        if(correct)score++;
        feedback.className=`feedback show ${correct?'correct':'incorrect'}`;
        feedback.textContent=`${correct?'Верно.':'Неверно.'} ${q.why}`;
      });
      result.style.display='block';
      result.textContent=answered<questions.length?`Вы ответили на ${answered} из ${questions.length} вопросов. Правильных ответов: ${score}. Заполните пропуски и проверьте ещё раз.`:`Результат: ${score} из ${questions.length}. ${score===3?'Все верно. Вы уверенно различаете виды промежутков.':score===2?'Хороший результат. Разберите объяснение к неверному ответу.':'Повторите схему скобок и попробуйте снова.'}`;
    });
    document.getElementById('resetQuiz').addEventListener('click',buildQuiz);
    buildQuiz();
