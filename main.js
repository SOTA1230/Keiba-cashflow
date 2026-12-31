"use strict";
const investment = document.getElementById("investment");
const collect = document.getElementById("collect");
const result = document.getElementById("result");

function showResult() {
  result.textContent = Number(collect.value) - Number(investment.value);
}

investment.addEventListener("input", showResult);
collect.addEventListener("input", showResult);
