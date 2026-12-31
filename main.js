"use strict";
const investment = document.getElementById("investment");
const collect = document.getElementById("collect");
const result = document.getElementById("result");

investment.addEventListener("input", () => {
  result.textContent = investment.value;
});
