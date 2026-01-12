const display = document.getElementById("display");
let current = "";

function appendValue(val) {
  if (display.value === "0") current = "";
  current += val;
  display.value = current;
}

function appendOperator(op) {
  if (current === "") return;
  current += op;
  display.value = current;
}

function clearDisplay() {
  current = "";
  display.value = "0";
}

function applyFunc(func) {
  if (current === "") return;

  let value = parseFloat(current);
  if (isNaN(value)) return;

  let result;

  switch (func) {
    case "sin":
      result = Math.sin(value * Math.PI / 180);
      break;
    case "cos":
      result = Math.cos(value * Math.PI / 180);
      break;
    case "tan":
      result = Math.tan(value * Math.PI / 180);
      break;
    case "log":
      result = Math.log10(value);
      break;
    case "ln":
      result = Math.log(value);
      break;
    case "sqrt":
      result = Math.sqrt(value);
      break;
  }

  current = result.toString();
  display.value = current;
}

function calculate() {
  try {
    let exp = current
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/π/g, Math.PI);

    const result = eval(exp);
    current = result.toString();
    display.value = current;
  } catch {
    display.value = "Error";
    current = "";
  }
}
