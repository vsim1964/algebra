"use strict";
const byId = (id) => document.getElementById(id);
const pair = byId("pair");
const pairOut = byId("pair-out");
const family = byId("family");
const check = byId("check");
const equations = [[2, 3, 12], [3, -2, 7], [4, 0, 8], [0, -3, 9]];
const show = (n) => String(n).replace("-", "−");
function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
function fraction(n, d) {
  if (d < 0) [n, d] = [-n, -d];
  const g = gcd(Math.abs(n), d);
  n /= g;
  d /= g;
  return d === 1 ? show(n) : show(n) + "/" + d;
}
function readNumber(value) {
  const clean = value.trim().replaceAll("−", "-").replace(",", ".");
  const decimal = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/;
  const parts = clean.split("/").map((s) => s.trim());
  if (parts.length > 2 || !parts.every((s) => decimal.test(s))) return NaN;
  const result = Number(parts[0]) / (parts.length === 2 ? Number(parts[1]) : 1);
  return Number.isFinite(result) && Math.abs(result) <= 1000000 ? result : NaN;
}
pair.addEventListener("submit", (event) => {
  event.preventDefault();
  const x = readNumber(pair.elements.x.value);
  const y = readNumber(pair.elements.y.value);
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    pairOut.textContent = "Введите два числа от −1 000 000 до 1 000 000. Знаменатель дроби не должен быть нулём.";
    return;
  }
  const left = 2 * x + 3 * y;
  const diff = Math.abs(left - 12);
  const approx = diff <= 1e-12;
  const displayed = left.toLocaleString("ru-RU", {maximumFractionDigits: 15});
  pairOut.textContent = approx
    ? "Левая часть равна 12 с точностью вычисления. Пара подходит."
    : "Левая часть: " + displayed + " (должно быть 12). Пара не подходит.";
});
pair.addEventListener("reset", () => { pairOut.textContent = ""; });
function solution(a, b, c, t) {
  return b === 0 ? [fraction(c, a), show(t)] : [show(t), fraction(c - a * t, b)];
}
function renderFamily() {
  const [a, b, c] = equations[Number(family.elements.equation.value)];
  const t = Number(family.elements.t.value);
  const [x, y] = solution(a, b, c, t);
  byId("family-out").textContent = (b === 0 ? "y" : "x") + " = t = " + show(t) + "; решение: (" + x + "; " + y + ").";
  const rows = [];
  for (let i = t - 2; i <= t + 2; i++) {
    const row = document.createElement("tr");
    for (const value of [show(i), ...solution(a, b, c, i)]) row.insertCell().textContent = value;
    if (i === t) row.classList.add("current");
    rows.push(row);
  }
  byId("family-rows").replaceChildren(...rows);
}
family.addEventListener("input", renderFamily);
family.addEventListener("change", renderFamily);
family.addEventListener("reset", () => queueMicrotask(renderFamily));
renderFamily();
const questions = [...check.querySelectorAll(".question")];
check.addEventListener("submit", (event) => {
  event.preventDefault();
  let score = 0;
  let empty = 0;
  questions.forEach((question) => {
    const chosen = question.querySelector("input:checked");
    const result = !chosen ? "empty" : chosen.value === question.dataset.correct ? "ok" : "wrong";
    score += Number(result === "ok");
    empty += Number(result === "empty");
    question.dataset.result = result;
    question.querySelector(".feedback").textContent = {empty: "Выберите ответ.", ok: "Верно.", wrong: "Пока неверно. Попробуйте ещё или откройте объяснение."}[result];
  });
  byId("score").textContent = "Верно: " + score + " из " + questions.length + ". Без ответа: " + empty + ".";
});
check.addEventListener("reset", () => {
  questions.forEach((question) => {
    delete question.dataset.result;
    question.querySelector(".feedback").textContent = "";
    question.querySelector("details").open = false;
  });
  byId("score").textContent = "";
});
