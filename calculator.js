const expression = document.getElementById("expression");
const result = document.getElementById("result");

function appendValue(value) {
  if (expression.innerText === "0" && !isNaN(value)) {
    expression.innerText = value;
  } else {
    expression.innerText += value;
  }
}

function clearDisplay() {
  expression.innerText = "0";
  result.innerText = "";
}

function deleteLast() {
  expression.innerText = expression.innerText.slice(0, -1);
  if (expression.innerText === "") expression.innerText = "0";
}

function calculate() {
  try {
    let exp = expression.innerText.replace(/×/g, "*").replace(/÷/g, "/");
    let res = Function("return " + exp)();
    if (res === Infinity || isNaN(res)) {
      result.innerText = "Error";
    } else {
      result.innerText = res;
    }
  } catch {
    result.innerText = "Error";
  }
}

document.addEventListener("keydown", (e) => {
  if ((/^[0-9]$/).test(e.key)) appendValue(e.key);
  else if (["+", "-", "*", "/", "(", ")", "."].includes(e.key))
    appendValue(e.key);
  else if (e.key === "Enter" || e.key === "=") calculate();
  else if (e.key === "Backspace") deleteLast();
  else if (e.key === "Escape") clearDisplay();
});
