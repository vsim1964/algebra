(() => {
'use strict';
const by = id => document.getElementById(id);
const value = id => by(id).valueAsNumber;
const num = x => String(x).replace('-', '−');
const sub = x => x < 0 ? '(' + num(x) + ')' : num(x);

const ns = 'http://www.w3.org/2000/svg';
function svgItem(name, attrs, content) {
  const el = document.createElementNS(ns, name);
  for (const [key, val] of Object.entries(attrs)) el.setAttribute(key, val);
  if (content !== undefined) el.textContent = content;
  return el;
}
function drawArea() {
  const a = value('area-a');
  by('area-b').max = String(a);
  const b = value('area-b');
  const d = a - b, scale = 9, svg = by('area-svg');
  svg.replaceChildren();
  function rect(x, y, w, h, fill, dashed = false) {
    if (w && h) svg.append(svgItem('rect', {x,y,width:w,height:h,fill,stroke:'#465c76','stroke-dasharray':dashed ? '4 3' : 'none'}));
  }
  function label(x,y,t) { svg.append(svgItem('text', {x,y,fill:'#16243b'}, t)); }
  rect(25, 25, a*scale, a*scale, 'none');
  rect(25, 25 + b*scale, a*scale, d*scale, '#bcd8f6');
  rect(25, 25, d*scale, b*scale, '#f6cf86');
  rect(25+d*scale, 25, b*scale, b*scale, 'none', true);
  label(165, 94, '→');
  rect(220, 25, a*scale, d*scale, '#bcd8f6');
  rect(220+a*scale, 25, b*scale, d*scale, '#f6cf86');
  label(25, 161, 'a = ' + a + ', b = ' + b);
  label(220, 161, (a+b) + ' × ' + d);
  by('area-out').textContent = a + '² − ' + b + '² = ' + (a+b) + ' · ' + d + ' = ' + (a*a-b*b) +
    (d === 0 ? '. Высота прямоугольника равна нулю.' : b === 0 ? '. Ничего вырезать не нужно.' : '.');
}
for (const id of ['area-a','area-b']) by(id).addEventListener('input', drawArea);
drawArea();

let step = 0;
function drawProof() {
  const a = value('proof-a'), b = value('proof-b');
  const lines = [
    'Подстановка: (' + sub(a) + ' − ' + sub(b) + ')(' + sub(a) + ' + ' + sub(b) + ').',
    'Четыре произведения: ' + num(a*a) + ' + ' + sub(a*b) + ' + ' + sub(-a*b) + ' − ' + b*b + '.',
    'Средние члены: ' + num(a*b) + ' + ' + sub(-a*b) + ' = 0.',
    'Разность квадратов: ' + a*a + ' − ' + b*b + ' = ' + num(a*a-b*b) + '.'
  ];
  by('proof-out').replaceChildren(...lines.slice(0, step + 1).map(s => {
    const p = document.createElement('p'); p.textContent = s; return p;
  }));
  by('proof-next').disabled = step === lines.length - 1;
}
for (const id of ['proof-a','proof-b']) by(id).addEventListener('input', () => { step = 0; drawProof(); });
by('proof-next').addEventListener('click', () => { step++; drawProof(); });
by('proof-reset').addEventListener('click', () => { step = 0; drawProof(); });
drawProof();

const pairs = [
  { options:['x + 5','x − 3','3 + x','2x + 3'], correct:2, formula:'x² − 9' },
  { options:['2x − 4','x − 4','4 − 2x','2x + 4'], correct:0, formula:'4x² − 16' },
  { options:['t − 5','5 − 2t','5 + t','−t + 5'], correct:3, formula:'25 − t²' }
];
const pair = () => pairs[by('pair-a').selectedIndex];
function drawPair() {
  by('pair-b').replaceChildren(new Option('Выберите выражение',''), ...pair().options.map((s,i) => new Option(s,String(i))));
  by('pair-out').textContent = '';
}
by('pair-a').addEventListener('change', drawPair);
by('pair-b').addEventListener('change', () => { by('pair-out').textContent = ''; });
by('pair-check').addEventListener('click', () => {
  const answer = by('pair-b').value;
  by('pair-out').textContent = answer === '' ? 'Сначала выберите вторую скобку.' :
    Number(answer) === pair().correct ? 'Верно. Произведение равно ' + pair().formula + '.' :
    'Не совпадает. Одна часть должна остаться той же, а вторая поменять знак.';
});
drawPair();

const tasks = [[19,21],[48,52],[97,103],[-3,7],[-11,-9],[8,8],[-5,5],[995,1005]];
let current = 0;
const task = () => tasks[current];
function factors([l,r]) { return num(l) + ' · ' + sub(r); }
function drawTrain() {
  by('train-prompt').textContent = 'Вычислите: ' + factors(task()) + '.';
  by('train-answer').value = '';
  by('train-out').textContent = '';
}
function midpoint([l,r]) { return [(l+r)/2,(r-l)/2]; }
by('train-hint').addEventListener('click', () => {
  const [a,b] = midpoint(task());
  by('train-out').textContent = 'Середина: ' + num(a) + '. Расстояние до каждого множителя: ' + b + '.';
});
by('train-next').addEventListener('click', () => { current = (current + 1) % tasks.length; drawTrain(); });
by('train-form').addEventListener('submit', event => {
  event.preventDefault();
  const raw = by('train-answer').value.trim().replace(/^−/, '-');
  if (!raw) { by('train-out').textContent = 'Введите ответ.'; return; }
  const digits = raw.replaceAll(' ', '').replaceAll('\u00a0', '').replaceAll('\u202f', '');
  if (!/^[+-]?\d+$/.test(digits)) { by('train-out').textContent = 'Введите целое число.'; return; }
  const [a,b] = midpoint(task());
  by('train-out').textContent = Number(digits) === a*a-b*b ?
    'Верно: ' + sub(a) + '² − ' + b + '² = ' + num(a*a-b*b) + '.' :
    'Пока неверно. Найдите середину и расстояние от неё до каждого множителя.';
});
drawTrain();

const questions = [...document.querySelectorAll('.question')];
by('quiz-form').addEventListener('submit', event => {
  event.preventDefault();
  let correct = 0, answered = 0;
  for (const item of questions) {
    const selected = item.querySelector('input:checked');
    const ok = selected?.value === item.dataset.correct;
    answered += Number(Boolean(selected));
    correct += Number(ok);
    item.dataset.result = !selected ? 'empty' : ok ? 'ok' : 'wrong';
    item.querySelector('.feedback').textContent = !selected ? 'Ответ не выбран.' : ok ? 'Верно.' : 'Неверно.';
    item.querySelector('details').open = true;
  }
  by('quiz-score').textContent = 'Верно: ' + correct + ' из ' + questions.length + '. Отвечено: ' + answered + '.';
});
by('quiz-form').addEventListener('reset', () => {
  by('quiz-score').textContent = '';
  for (const item of questions) {
    delete item.dataset.result;
    item.querySelector('.feedback').textContent = '';
    item.querySelector('details').open = false;
  }
});
})();
