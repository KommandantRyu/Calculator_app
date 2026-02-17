const display = document.getElementById("display");
const historyDisplay = document.getElementById("history");
const buttons = document.querySelectorAll(".btn");

let expression = "";
let lastAnswer = 0;
let angleMode = "Deg";

// Factorial
function factorial(n) {
  if (n < 0 || !Number.isInteger(n)) return NaN;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

// Degrees → Radians (needs to be global for eval)
function toRad(x) {
  return x * Math.PI / 180;
}

// Evaluate expression safely
function evaluateExpression(expr) {
  try {
    // Constants & operators
    expr = expr
      .replace(/π/g, "Math.PI")
      .replace(/÷/g, "/")
      .replace(/×/g, "*")
      .replace(/−/g, "-")
      .replace(/\^/g, "**")
      .replace(/Ans/g, lastAnswer)
      .replace(/√\(/g, "Math.sqrt(")
      .replace(/log\(/g, "Math.log10(")
      .replace(/ln\(/g, "Math.log(");

    // Trig functions
    expr = expr.replace(/(sin|cos|tan)\((.*?)\)/g, (_, fn, val) => {
      return angleMode === "Deg"
        ? `Math.${fn}(toRad(${val}))`
        : `Math.${fn}(${val})`;
    });

    // Factorial
    expr = expr.replace(/(\d+)!/g, (_, n) => factorial(Number(n)));

    return eval(expr);
  } catch {
    return "Error";
  }
}

// Button handling
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    let value = btn.dataset.val;

    // Angle toggle
    if (value === "Deg" || value === "Rad") {
      angleMode = value;
      return;
    }

    // Clear
    if (value === "CE") {
      expression = "";
      display.textContent = "0";
      historyDisplay.textContent = "";
      return;
    }

    // Equals
    if (value === "=") {
      const result = evaluateExpression(expression);
      historyDisplay.textContent = expression;
      display.textContent = result;
      lastAnswer = result;
      expression = result.toString();
      return;
    }

    // Power button
    if (value === "xʸ") value = "^";

    // EXP → scientific notation
    if (value === "EXP") value = "*10**";

    expression += value;
    display.textContent = expression;
  });
});
