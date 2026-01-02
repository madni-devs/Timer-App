const count = document.getElementById("count");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const getBtn = document.getElementById("getBtn");
const clearBtn = document.getElementById("clearBtn");
const timeDiv = document.getElementById("times");
let intervalId;
let Elem;
let num = 1;

const countFunc = () => {
  count.innerText = num++;
};
startBtn.addEventListener("click", () => {
  intervalId = setInterval(countFunc, 1000);
});
stopBtn.addEventListener("click", () => {
  Elem = document.createElement("p");
  Elem.innerText = `Stop Time Is ${count.innerText}`;
  timeDiv.append(Elem);
  clearInterval(intervalId);
});
resetBtn.addEventListener("click", () => {
  count.innerText = 0;
  num = 1;
  clearInterval(intervalId);
});
getBtn.addEventListener("click", () => {
  Elem = document.createElement("p");
  Elem.innerText = `Stop Time Is ${count.innerText}`;
  timeDiv.append(Elem);
});
clearBtn.addEventListener("click", () => {
  timeDiv.innerHTML = ""
});
