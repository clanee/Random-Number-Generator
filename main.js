const minValue = document.getElementById("minValue");
const maxValue = document.getElementById("maxValue");
const countBtn = document.getElementById("countBtn");
const result = document.getElementById("result");

function getRandomNumber(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min)) + min;
}

countBtn.addEventListener("click", () => {
  let start = Number(minValue.value);
  let end = Number(maxValue.value);
  result.innerHTML = getRandomNumber(start, end);
});
